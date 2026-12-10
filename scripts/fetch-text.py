#!/usr/bin/env python3
"""Read the published wording of bills from the session floor on.

A bill with no text is asked. A bill with no hash is asked once, so the draft
can be named. After that, a bill is asked only when a docket line is dated
after the day the words were fetched. The body is replaced only when the words
changed, and the draft it replaced is kept once.

One call asks for at most 40. It stops as soon as the state's site stops answering.
A text that is still clipped after it has a hash waits for a new docket line,
so one long bill does not fill every batch.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import re
import time
import urllib.request
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BILLS = ROOT / "src" / "data" / "legislature" / "bills.json"
DOCKETS = ROOT / "src" / "data" / "legislature" / "dockets.json"
TEXT_DIR = ROOT / "src" / "data" / "legislature" / "texts"
SESSION = ROOT / "src" / "data" / "legislature" / "session.json"
SKIPPED = ROOT / "data" / "raw" / "text-skipped.json"
BASE = "https://gc.nh.gov/bill_status/legacy/bs2016/"
LIMIT = 200_000
BATCH = 40
PAUSE = 4.0
GAP = 2.0

UA = "ConcordRecord/1.0 (NH legislative archive; asks only for a bill whose docket moved, or whose wording has no hash yet)"


class BillText(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.depth = 0
        self.parts: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = {key: (value or "") for key, value in attrs}
        if self.depth == 0 and "bill-text" in values.get("class", "").split():
            self.depth = 1
            return
        if not self.depth:
            return
        self.depth += 1
        if tag in {"p", "br", "tr", "h1", "h2", "h3", "li"}:
            self.parts.append("\n")

    def handle_endtag(self, tag: str) -> None:
        if not self.depth:
            return
        self.depth -= 1
        if self.depth == 0:
            self.parts.append("\n")

    def handle_data(self, data: str) -> None:
        if self.depth:
            self.parts.append(data)


def clean(html: str) -> str:
    parser = BillText()
    parser.feed(html)
    raw = "".join(parser.parts)
    lines = [re.sub(r"[ \t]+", " ", line).strip() for line in raw.splitlines()]
    return re.sub(r"\n{3,}", "\n\n", "\n".join(line for line in lines if line)).strip()


def fetch(url: str) -> str:
    request = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "text/html"})
    with urllib.request.urlopen(request, timeout=40) as response:
        return response.read().decode("utf-8", "replace")


def floor() -> int:
    try:
        raw = json.loads(SESSION.read_text(encoding="utf-8"))
        year = int(raw.get("floor", 2026))
    except (OSError, ValueError, json.JSONDecodeError):
        year = 2026
    return year


def year_path(year: int) -> Path:
    return TEXT_DIR / f"{year}.json"


def load_stored() -> tuple[dict, dict[int, dict]]:
    have: dict = {}
    files: dict[int, dict] = {}
    if not TEXT_DIR.exists():
        return have, files
    for path in TEXT_DIR.glob("*.json"):
        if not path.stem.isdigit():
            continue
        year = int(path.stem)
        if year < floor():
            continue
        data = load_json(path)
        files[year] = data
        have.update(data)
    return have, files


def load_json(path: Path) -> dict:
    if not path.exists():
        return {}
    try:
        parsed = json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError:
        return {}
    return parsed if isinstance(parsed, dict) else {}


def save(path: Path, payload: dict) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(".json.tmp")
    tmp.write_text(json.dumps(payload, separators=(",", ":")), encoding="utf-8")
    tmp.replace(path)


def digest(text: str) -> str:
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def now() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def docket_days() -> dict[str, str]:
    latest: dict[str, str] = {}
    for bill_id, rows in load_json(DOCKETS).items():
        if not isinstance(rows, list):
            continue
        days = [row.get("at", "")[:10] for row in rows if isinstance(row, dict) and isinstance(row.get("at"), str)]
        latest[bill_id] = max(days) if days else ""
    return latest


def label_of(title: str, text: str) -> str:
    if "—" in title:
        rest = title.split("—", 1)[1].split("- NH")[0].strip(" -")
        if rest:
            return rest
    for line in text.splitlines()[:8]:
        if re.search(r"AS AMENDED BY THE SENATE", line, re.I):
            return "As Amended by the Senate"
        if re.search(r"AS AMENDED BY THE HOUSE", line, re.I):
            return "As Amended by the House"
        if re.search(r"AS INTRODUCED", line, re.I):
            return "As Introduced"
        if re.search(r"VERSION ADOPTED BY BOTH BODIES", line, re.I):
            return "Version Adopted by Both Bodies"
        if re.search(r"FINAL VERSION", line, re.I):
            return "Final Version"
        if re.match(r"CHAPTER\s+\d+", line.strip(), re.I):
            return "Chapter"
    return ""


def due(bill_id: str, stored: dict | None, skipped: dict, docket_day: str) -> bool:
    if stored is None:
        mark = skipped.get(bill_id)
        if mark is None or isinstance(mark, str):
            return True
        previous = str(mark.get("docketAt") or "") if isinstance(mark, dict) else ""
        return bool(docket_day) and docket_day > previous
    if not stored.get("hash"):
        return True
    fetched = str(stored.get("fetchedAt") or "")[:10]
    return bool(docket_day) and bool(fetched) and docket_day > fetched


def apply(stored: dict | None, payload: dict, fetched_at: str) -> tuple[dict, str]:
    new_hash = payload["hash"]
    if stored and stored.get("hash") == new_hash:
        stored["checkedAt"] = fetched_at
        return stored, "same"
    if stored and stored.get("text") and digest(stored["text"]) == new_hash:
        stored["hash"] = new_hash
        if payload["label"]:
            stored["label"] = payload["label"]
        stored["url"] = payload["url"]
        stored["clipped"] = payload["clipped"]
        stored["fetchedAt"] = stored.get("fetchedAt") or fetched_at
        stored["checkedAt"] = fetched_at
        return stored, "named"
    fresh = {
        "label": payload["label"] or "Official text",
        "url": payload["url"],
        "text": payload["text"],
        "clipped": payload["clipped"],
        "hash": new_hash,
        "fetchedAt": fetched_at,
        "checkedAt": fetched_at,
    }
    if stored and stored.get("text"):
        fresh["prior"] = {"label": stored.get("label") or "", "text": stored["text"], "at": stored.get("fetchedAt") or ""}
        return fresh, "replaced"
    return fresh, "new"


def read_one(bill: dict) -> tuple[dict | None, str]:
    """Return (wording, reason). reason is 'ok', 'miss', or 'down'."""
    try:
        page = fetch(bill["officialUrl"])
    except Exception:
        return None, "down"
    links = re.findall(r'href="(billText\.aspx\?[^"]*txtFormat=html[^"]*)"', page, re.I)
    if not links:
        return None, "miss"
    href = links[-1].replace("&" + "amp;", "&")
    url = href if href.startswith("http") else BASE + href
    time.sleep(GAP)
    try:
        body = fetch(url)
    except Exception:
        return None, "down"
    text = clean(body)
    if len(text) < 40:
        return None, "miss"
    title = re.search(r"<title>(.*?)</title>", body, re.I | re.S)
    title_text = re.sub(r"\s+", " ", title.group(1)).strip() if title else ""
    clipped = len(text) > LIMIT
    kept = text[:LIMIT]
    return {"label": label_of(title_text, kept), "url": url, "text": kept, "clipped": clipped, "hash": digest(kept)}, "ok"


def main() -> int:
    parser = argparse.ArgumentParser(description="Read wording for sessions from the floor year on.")
    parser.add_argument("--limit", type=int, default=BATCH, help=f"How many bills to ask for. Capped at {BATCH}.")
    args = parser.parse_args()
    limit = max(0, min(args.limit, BATCH))
    oldest = floor()

    bills = [
        bill
        for bill in json.loads(BILLS.read_text(encoding="utf-8"))
        if isinstance(bill.get("year"), int) and bill["year"] >= oldest and bill.get("titled") and bill.get("officialUrl")
    ]
    have, files = load_stored()
    skipped = load_json(SKIPPED)
    days = docket_days()
    pending = [bill for bill in bills if due(bill["id"], have.get(bill["id"]), skipped, days.get(bill["id"], ""))]
    pending.sort(key=lambda bill: (0 if bill["id"] not in have else 1 if not have[bill["id"]].get("hash") else 2, bill["id"]))
    batch = pending[:limit]
    unnamed = sum(1 for bill in pending if bill["id"] in have and not have[bill["id"]].get("hash"))
    print(f"{len(have)} stored, {unnamed} unnamed, {len(pending)} due. Asking for {len(batch)}.", flush=True)
    if not batch:
        return 3

    kept = 0
    misses = 0
    stopped = False
    for index, bill in enumerate(batch):
        if index:
            time.sleep(PAUSE)
        payload, reason = read_one(bill)
        if reason == "down":
            print(f"{bill.get('number', bill['id'])} did not answer. Stopping so we do not keep asking.", flush=True)
            stopped = True
            break
        if reason == "miss":
            skipped[bill["id"]] = {"reason": "no published text", "docketAt": days.get(bill["id"], "")}
            save(SKIPPED, skipped)
            misses += 1
            print(f"{bill.get('number', bill['id'])} has no wording to store.", flush=True)
            continue
        year = int(bill["year"])
        slot = files.setdefault(year, {})
        stored, how = apply(slot.get(bill["id"]), payload, now())
        slot[bill["id"]] = stored
        have[bill["id"]] = stored
        save(year_path(year), slot)
        kept += 1
        print(f"{bill.get('number', bill['id'])} {how} ({stored['label']}).", flush=True)

    print(f"checked {kept}, skipped {misses}, {len(have)} on file.", flush=True)
    return 2 if stopped else 0


if __name__ == "__main__":
    raise SystemExit(main())
