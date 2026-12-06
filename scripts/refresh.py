#!/usr/bin/env python3
"""Read the General Court again. Keep the previous record if the new one is the wrong size.

Writes into a staging folder, then replaces the live files only if the read is big enough.
A failed read updates read-status.json and leaves the bills where they were.
"""

from __future__ import annotations

import json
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


def accept(new: dict, old: dict | None, towns: int, calls: int, old_calls: int | None) -> str:
    bills = int(new.get("billCount") or 0)
    titled = int(new.get("titledBillCount") or 0)
    members = int(new.get("memberCount") or 0)
    if bills < 800 or titled < 400 or members < 380 or members > 450:
        return "The new read is the wrong size, so the previous record was kept."
    if towns < 200:
        return "The new read is missing towns, so the previous record was kept."
    if old:
        if bills < int(old.get("billCount") or 0) * 0.85:
            return "The new read has too few bills, so the previous record was kept."
        if members < int(old.get("memberCount") or 0) * 0.9:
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
    ran = subprocess.run([sys.executable, str(ROOT / "scripts" / "ingest-gc.py")], cwd=ROOT, env={**dict(**{k: v for k, v in __import__("os").environ.items()}), "CONCORD_OUT": str(STAGING)})
    if ran.returncode != 0:
        write_status(False, "The read did not finish, so the previous record was kept.", success)
        return ran.returncode or 1
    try:
        new, towns, calls = counts(STAGING)
        old = json.loads((LIVE / "meta.json").read_text(encoding="utf-8")) if (LIVE / "meta.json").exists() else None
        old_calls = None
        if (LIVE / "rollcalls.json").exists():
            old_calls = len(json.loads((LIVE / "rollcalls.json").read_text(encoding="utf-8")).get("calls") or [])
        reason = accept(new, old, towns, calls, old_calls)
    except (OSError, json.JSONDecodeError, KeyError, TypeError):
        reason = "The new read could not be counted, so the previous record was kept."
    if reason:
        write_status(False, reason, success)
        return 1
    promote()
    write_status(True, "", new.get("generatedAt") or now())
    return 0


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "check":
        assert accept({"billCount": 10, "titledBillCount": 10, "memberCount": 10}, None, 10, 0, None)
        assert accept({"billCount": 2000, "titledBillCount": 1000, "memberCount": 400}, {"billCount": 3000, "memberCount": 406}, 230, 10, 100).startswith("The new read has too few")
        assert accept({"billCount": 2200, "titledBillCount": 1300, "memberCount": 406}, {"billCount": 2234, "memberCount": 406}, 230, 80, 90) == ""
        print("ok")
    else:
        sys.exit(main())
