#!/usr/bin/env python3
"""Read the published wording of bills from the session floor on.

One bill at a time. A bill already stored for its session is not asked again.
Each session is its own file: src/data/legislature/texts/2026.json, then 2027.json.
One call asks for at most 40. The workflow repeats that and commits each batch.
It stops as soon as the state's site stops answering.
"""

from __future__ import annotations

import argparse
import json
import re
import time
import urllib.request
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BILLS = ROOT / "src" / "data" / "legislature" / "bills.json"
TEXT_DIR = ROOT / "src" / "data" / "legislature" / "texts"
SESSION = ROOT / "src" / "data" / "legislature" / "session.json"
SKIPPED = ROOT / "data" / "raw" / "text-skipped.json"
BASE = "https://gc.nh.gov/bill_status/legacy/bs2016/"
LIMIT = 200_000
BATCH = 40
PAUSE = 4.0
GAP = 2.0

UA = "ConcordRecord/1.0 (NH legislative archive; asks only for a bill it does not have yet)"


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
    label = "Official text"
    if title:
        parts = re.sub(r"\s+", " ", title.group(1)).split("—")
        if len(parts) > 1:
            label = parts[-1].split("-")[0].strip() or label
    clipped = len(text) > LIMIT
    return {"label": label, "url": url, "text": text[:LIMIT], "clipped": clipped}, "ok"


def main() -> int:
    parser = argparse.ArgumentParser(description="Read wording for sessions from the floor year on.")
    parser.add_argument("--limit", type=int, default=BATCH, help=f"How many new bills to ask for. Capped at {BATCH}.")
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
    pending = [bill for bill in bills if bill["id"] not in have and bill["id"] not in skipped]
    batch = pending[:limit]
    print(f"{len(have)} already stored, {len(skipped)} had no text, {len(pending)} new. Asking for {len(batch)}.", flush=True)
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
            skipped[bill["id"]] = "no published text"
            save(SKIPPED, skipped)
            misses += 1
            print(f"{bill.get('number', bill['id'])} has no wording to store.", flush=True)
            continue
        year = int(bill["year"])
        slot = files.setdefault(year, {})
        slot[bill["id"]] = payload
        have[bill["id"]] = payload
        save(year_path(year), slot)
        kept += 1
        print(f"{bill.get('number', bill['id'])} stored ({payload['label']}).", flush=True)

    print(f"stored {kept}, skipped {misses}, {len(have)} on file.", flush=True)
    return 2 if stopped else 0


if __name__ == "__main__":
    raise SystemExit(main())
