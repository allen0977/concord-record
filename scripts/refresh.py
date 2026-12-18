#!/usr/bin/env python3
"""Read the General Court again. Keep the previous record if the new one is the wrong size.

Writes into a staging folder, then replaces the live files only if the read is big enough.
When the public dump is current-session only and drops prior years, those years are kept
from the live record and filed beside the dump years (see DECISIONS.md). That merge runs
on the first rollover and on later nights while the dump stays on the same newest year.
A failed read updates read-status.json and leaves the bills where they were.
"""

from __future__ import annotations

import json
import os
import shutil
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LIVE = ROOT / "src" / "data" / "legislature"
STAGING = ROOT / "data" / "staging"
FILES = [
    "bills.json",
    "dockets.json",
    "hearings.json",
    "lookups.json",
    "meetings.json",
    "members.json",
    "meta.json",
    "rollcalls.json",
    "towns.json",
]


def accept(
    new: dict,
    old: dict | None,
    towns: int,
    calls: int,
    old_calls: int | None,
    *,
    prior_years_merged: bool = False,
) -> str:
    bills = int(new.get("billCount") or 0)
    titled = int(new.get("titledBillCount") or 0)
    members = int(new.get("memberCount") or 0)
    # Empty or clearly broken dumps — never promote.
    if bills < 50 or titled < 10 or members < 150 or members > 450:
        return "The new read is the wrong size, so the previous record was kept."
    # Mid-session floor: a full biennium dump is large. Current-session-only dumps
    # are small on their own; they only pass after prior years are merged in.
    if not prior_years_merged and (bills < 800 or titled < 400 or members < 380):
        return "The new read is the wrong size, so the previous record was kept."
    if towns < 200:
        return "The new read is missing towns, so the previous record was kept."
    if old:
        if bills < int(old.get("billCount") or 0) * 0.85:
            return "The new read has too few bills, so the previous record was kept."
        # Roster rebuilds for a new session and stays smaller early on; do not
        # demand the old seat count while prior years are being filed beside it.
        if not prior_years_merged and members < int(old.get("memberCount") or 0) * 0.9:
            return "The new read has too few legislators, so the previous record was kept."
    if old_calls is not None and old_calls > 50 and calls == 0:
        return "The new read dropped the roll calls, so the previous record was kept."
    return ""


def now() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def load_status() -> dict:
    path = LIVE / "read-status.json"
    if not path.exists():
        return {"lastAttempt": "", "lastSuccess": "", "ok": True, "error": ""}
    return json.loads(path.read_text(encoding="utf-8"))


def write_status(ok: bool, error: str, success: str) -> None:
    LIVE.mkdir(parents=True, exist_ok=True)
    payload = {"lastAttempt": now(), "lastSuccess": success, "ok": ok, "error": error}
    (LIVE / "read-status.json").write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")


def load_json(path: Path) -> object:
    return json.loads(path.read_text(encoding="utf-8"))


def write_json(path: Path, payload: object) -> None:
    path.write_text(json.dumps(payload, separators=(",", ":")), encoding="utf-8")


def bill_years(bills: list) -> set[int]:
    years: set[int] = set()
    for bill in bills:
        try:
            years.add(int(bill["year"]))
        except (KeyError, TypeError, ValueError):
            continue
    return years


def year_counts(bills: list) -> dict[int, int]:
    counts: dict[int, int] = {}
    for bill in bills:
        try:
            year = int(bill["year"])
        except (KeyError, TypeError, ValueError):
            continue
        counts[year] = counts.get(year, 0) + 1
    return counts


def year_from_bill_id(bill_id: str) -> int | None:
    head = str(bill_id).split("-", 1)[0]
    if head.isdigit():
        return int(head)
    return None


def call_year(call_id: str) -> int | None:
    return year_from_bill_id(call_id)


def prior_years_to_keep(
    staging_years: set[int],
    live_years: set[int],
    staging_counts: dict[int, int],
    live_counts: dict[int, int],
) -> set[int] | None:
    """Years to keep from live when the dump omits them.

    Returns None when there is nothing to merge, or when a shared year shrank
    hard enough that the dump looks truncated (leave staging alone for accept).
    """
    if not staging_years or not live_years:
        return None
    keep = live_years - staging_years
    if not keep:
        return None
    # Shared years must not collapse — that is a bad current-session read, not
    # the normal "dump is current session only" shape.
    for year in staging_years & live_years:
        live_n = live_counts.get(year, 0)
        staging_n = staging_counts.get(year, 0)
        if live_n > 50 and staging_n < live_n * 0.85:
            return None
    return keep


def relink_members(members: list, bills: list) -> list:
    member_bills: dict[str, list[dict]] = {}
    for bill in bills:
        for sponsor in bill.get("sponsors") or []:
            member_id = sponsor.get("id") or ""
            if not member_id:
                continue
            member_bills.setdefault(member_id, []).append(
                {"billId": bill["id"], "prime": bool(sponsor.get("prime")), "number": bill.get("number") or ""}
            )
    out = []
    for member in members:
        linked = member_bills.get(member.get("id") or "", [])
        out.append({**member, "bills": linked, "billCount": len(linked)})
    return out


def merge_prior_sessions() -> bool:
    """Keep live bills (and related rows) for years the dump no longer ships.

    Returns True when prior years were folded into staging (first rollover or
    any later night while the dump stays current-session only).
    """
    if not (LIVE / "bills.json").exists() or not (STAGING / "bills.json").exists():
        return False

    staging_bills = load_json(STAGING / "bills.json")
    live_bills = load_json(LIVE / "bills.json")
    if not isinstance(staging_bills, list) or not isinstance(live_bills, list):
        return False

    staging_years = bill_years(staging_bills)
    live_years = bill_years(live_bills)
    keep_years = prior_years_to_keep(
        staging_years,
        live_years,
        year_counts(staging_bills),
        year_counts(live_bills),
    )
    if not keep_years:
        return False

    print(
        f"keeping prior years from live: dump years {sorted(staging_years)}; "
        f"keeping {sorted(keep_years)}"
    )

    kept_bills = [bill for bill in live_bills if int(bill.get("year") or 0) in keep_years]
    merged_bills = kept_bills + staging_bills
    write_json(STAGING / "bills.json", merged_bills)

    staging_dockets = load_json(STAGING / "dockets.json")
    live_dockets = load_json(LIVE / "dockets.json")
    if isinstance(staging_dockets, dict) and isinstance(live_dockets, dict):
        merged_dockets = dict(staging_dockets)
        for key, rows in live_dockets.items():
            year = year_from_bill_id(key)
            if year in keep_years and key not in merged_dockets:
                merged_dockets[key] = rows
        write_json(STAGING / "dockets.json", merged_dockets)
        docket_count = sum(len(rows) for rows in merged_dockets.values())
    else:
        docket_count = 0

    staging_hearings = load_json(STAGING / "hearings.json")
    live_hearings = load_json(LIVE / "hearings.json")
    if isinstance(staging_hearings, list) and isinstance(live_hearings, list):
        staging_keys = {
            (item.get("billId"), item.get("at"), item.get("kind"), (item.get("place") or "")[:40])
            for item in staging_hearings
        }
        merged_hearings = list(staging_hearings)
        for item in live_hearings:
            year = year_from_bill_id(str(item.get("billId") or ""))
            if year not in keep_years:
                continue
            token = (item.get("billId"), item.get("at"), item.get("kind"), (item.get("place") or "")[:40])
            if token in staging_keys:
                continue
            merged_hearings.append(item)
        merged_hearings.sort(key=lambda item: item.get("at") or "0000")
        write_json(STAGING / "hearings.json", merged_hearings)
        hearing_count = len(merged_hearings)
    else:
        hearing_count = 0

    staging_roll = load_json(STAGING / "rollcalls.json")
    live_roll = load_json(LIVE / "rollcalls.json")
    if isinstance(staging_roll, dict) and isinstance(live_roll, dict):
        staging_calls = list(staging_roll.get("calls") or [])
        live_calls = list(live_roll.get("calls") or [])
        staging_ids = {call.get("id") for call in staging_calls if call.get("id")}
        merged_calls = list(staging_calls)
        for call in live_calls:
            call_id = call.get("id") or ""
            year = call_year(call_id)
            if year in keep_years and call_id not in staging_ids:
                merged_calls.append(call)
        staging_ballots = list(staging_roll.get("ballots") or [])
        live_ballots = list(live_roll.get("ballots") or [])
        kept_call_ids = {
            call.get("id")
            for call in merged_calls
            if year_from_bill_id(str(call.get("id") or "")) in keep_years
        }
        staging_ballot_keys = {(row[0], row[1]) for row in staging_ballots if isinstance(row, list) and len(row) >= 2}
        merged_ballots = list(staging_ballots)
        for row in live_ballots:
            if not isinstance(row, list) or len(row) < 2:
                continue
            call_id = row[0]
            if call_id not in kept_call_ids:
                continue
            key = (row[0], row[1])
            if key in staging_ballot_keys:
                continue
            merged_ballots.append(row)
        write_json(
            STAGING / "rollcalls.json",
            {
                "fetchedAt": staging_roll.get("fetchedAt") or now(),
                "source": staging_roll.get("source") or live_roll.get("source") or "",
                "calls": merged_calls,
                "ballots": merged_ballots,
            },
        )

    staging_members = load_json(STAGING / "members.json")
    if isinstance(staging_members, list):
        write_json(STAGING / "members.json", relink_members(staging_members, merged_bills))

    # Lookups: if the dump's subject list shrank hard (closed connection → thin file),
    # keep the wider live list so topic labels still resolve.
    if (STAGING / "lookups.json").exists() and (LIVE / "lookups.json").exists():
        staging_lookups = load_json(STAGING / "lookups.json")
        live_lookups = load_json(LIVE / "lookups.json")
        if isinstance(staging_lookups, dict) and isinstance(live_lookups, dict):
            staging_subjects = staging_lookups.get("subjects") or []
            live_subjects = live_lookups.get("subjects") or []
            if isinstance(staging_subjects, list) and isinstance(live_subjects, list):
                if len(staging_subjects) < max(20, int(len(live_subjects) * 0.5)):
                    staging_lookups["subjects"] = live_subjects
                    print(
                        f"keeping previous subject list "
                        f"({len(staging_subjects)} new, {len(live_subjects)} live)"
                    )
                    write_json(STAGING / "lookups.json", staging_lookups)

    # Towns: ingest already copies live on a failed town crawl; if staging is still thin, copy again.
    if (LIVE / "towns.json").exists():
        live_towns = load_json(LIVE / "towns.json")
        staging_towns = load_json(STAGING / "towns.json") if (STAGING / "towns.json").exists() else {"towns": []}
        live_n = len((live_towns or {}).get("towns") or []) if isinstance(live_towns, dict) else 0
        staging_n = len((staging_towns or {}).get("towns") or []) if isinstance(staging_towns, dict) else 0
        if live_n >= 200 and staging_n < 200:
            shutil.copy2(LIVE / "towns.json", STAGING / "towns.json")
            print(f"keeping previous towns.json ({staging_n} new, {live_n} live)")

    meetings = load_json(STAGING / "meetings.json") if (STAGING / "meetings.json").exists() else []
    members = load_json(STAGING / "members.json") if (STAGING / "members.json").exists() else []
    staging_meta = load_json(STAGING / "meta.json") if (STAGING / "meta.json").exists() else {}
    sources = staging_meta.get("sources") if isinstance(staging_meta, dict) else None
    if not sources and (LIVE / "meta.json").exists():
        live_meta = load_json(LIVE / "meta.json")
        sources = live_meta.get("sources") if isinstance(live_meta, dict) else []
    meta = {
        "generatedAt": now(),
        "billCount": len(merged_bills),
        "titledBillCount": sum(1 for bill in merged_bills if bill.get("titled")),
        "docketCount": docket_count,
        "hearingCount": hearing_count,
        "meetingCount": len(meetings) if isinstance(meetings, list) else 0,
        "memberCount": len(members) if isinstance(members, list) else 0,
        "sources": sources or [],
        "mergedPriorYears": sorted(keep_years),
        "dumpYears": sorted(staging_years),
    }
    write_json(STAGING / "meta.json", meta)
    print(
        f"merged staging: {meta['billCount']} bills "
        f"({meta['titledBillCount']} titled), {meta['memberCount']} members"
    )
    return True


def counts(path: Path) -> tuple[dict, int, int]:
    meta = json.loads((path / "meta.json").read_text(encoding="utf-8"))
    towns = json.loads((path / "towns.json").read_text(encoding="utf-8"))
    calls = json.loads((path / "rollcalls.json").read_text(encoding="utf-8"))
    return meta, len(towns.get("towns") or []), len(calls.get("calls") or [])


def promote() -> None:
    for name in FILES:
        shutil.copy2(STAGING / name, LIVE / name)


def main() -> int:
    previous = load_status()
    success = previous.get("lastSuccess") or ""
    if STAGING.exists():
        shutil.rmtree(STAGING)
    STAGING.mkdir(parents=True)
    env = {**os.environ, "CONCORD_OUT": str(STAGING)}
    ran = subprocess.run([sys.executable, str(ROOT / "scripts" / "ingest-gc.py")], cwd=ROOT, env=env)
    if ran.returncode != 0:
        write_status(False, "The read did not finish, so the previous record was kept.", success)
        return ran.returncode or 1
    try:
        prior_years_merged = merge_prior_sessions()
        new, towns, calls = counts(STAGING)
        old = json.loads((LIVE / "meta.json").read_text(encoding="utf-8")) if (LIVE / "meta.json").exists() else None
        old_calls = None
        if (LIVE / "rollcalls.json").exists():
            old_calls = len(json.loads((LIVE / "rollcalls.json").read_text(encoding="utf-8")).get("calls") or [])
        reason = accept(new, old, towns, calls, old_calls, prior_years_merged=prior_years_merged)
    except (OSError, json.JSONDecodeError, KeyError, TypeError, ValueError):
        reason = "The new read could not be counted, so the previous record was kept."
    if reason:
        write_status(False, reason, success)
        return 1
    promote()
    write_status(True, "", new.get("generatedAt") or now())
    return 0


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "check":
        # Mid-session floors still refuse a thin dump.
        assert accept({"billCount": 10, "titledBillCount": 10, "memberCount": 10}, None, 10, 0, None)
        assert accept(
            {"billCount": 2000, "titledBillCount": 1000, "memberCount": 400},
            {"billCount": 3000, "memberCount": 406},
            230,
            10,
            100,
        ).startswith("The new read has too few")
        assert (
            accept(
                {"billCount": 2200, "titledBillCount": 1300, "memberCount": 406},
                {"billCount": 2234, "memberCount": 406},
                230,
                80,
                90,
            )
            == ""
        )
        # Prior years merged: smaller new roster is allowed; empty bills are not.
        assert (
            accept(
                {"billCount": 2360, "titledBillCount": 1500, "memberCount": 237},
                {"billCount": 2234, "memberCount": 406},
                259,
                419,
                419,
                prior_years_merged=True,
            )
            == ""
        )
        assert accept(
            {"billCount": 100, "titledBillCount": 50, "memberCount": 237},
            {"billCount": 2234, "memberCount": 406},
            259,
            419,
            419,
            prior_years_merged=True,
        ).startswith("The new read has too few")
        assert accept(
            {"billCount": 20, "titledBillCount": 5, "memberCount": 237},
            None,
            259,
            0,
            None,
            prior_years_merged=True,
        )
        # Same max year as live: still keep prior years the dump omits.
        assert prior_years_to_keep({2027}, {2025, 2026, 2027}, {2027: 132}, {2025: 847, 2026: 1387, 2027: 132}) == {
            2025,
            2026,
        }
        # First rollover (dump newer than live max) still merges.
        assert prior_years_to_keep({2027}, {2025, 2026}, {2027: 132}, {2025: 847, 2026: 1387}) == {2025, 2026}
        # Truncated current session: shared year shrank — do not merge.
        assert (
            prior_years_to_keep({2027}, {2025, 2026, 2027}, {2027: 40}, {2025: 847, 2026: 1387, 2027: 132}) is None
        )
        # Full dump covering live years: nothing to keep.
        assert prior_years_to_keep({2025, 2026}, {2025, 2026}, {2025: 847, 2026: 1387}, {2025: 847, 2026: 1387}) is None
        print("ok")
    else:
        sys.exit(main())
