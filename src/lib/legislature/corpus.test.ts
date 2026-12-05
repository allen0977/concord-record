import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { citizensCountUrl } from "./civic.ts";
import { CorpusError, readBills, readDockets, readHearings, readLookups, readMeetings, readMembers, readMeta, readRollCalls, readTowns } from "./corpus.ts";
import { describeBill } from "./plain.ts";

const root = new URL("../../data/legislature/", import.meta.url);

function file(name: string): string {
  return readFileSync(new URL(name, root), "utf8");
}

describe("corpus shape", () => {
  it("names the file when the JSON is broken", () => {
    assert.throws(() => readBills("{"), (error: unknown) => error instanceof CorpusError && /bills\.json is not valid JSON/.test(error.message));
  });

  it("rejects a list that is not a list", () => {
    assert.throws(() => readBills("{}"), /bills\.json must be a list/);
  });

  it("rejects a bill missing the fields a page will read", () => {
    assert.throws(() => readBills(JSON.stringify([{ id: "2026-1" }])), /bill 2026-1 is missing number/);
  });

  it("rejects a repeated bill id", () => {
    const bill = {
      id: "2026-1",
      number: "HB 1",
      year: 2026,
      sponsors: [],
      topics: [],
      origin: "H",
      generalCode: "02",
      title: "",
      officialUrl: "https://gc.nh.gov",
      houseStatus: "",
      senateStatus: "",
      chapter: "",
    };
    assert.throws(() => readBills(JSON.stringify([bill, bill])), /repeats 2026-1/);
  });

  it("rejects a docket line that is not an object", () => {
    assert.throws(() => readDockets(JSON.stringify({ "2026-1": ["nope"] })), /docket 2026-1 line 0/);
  });
});

describe("the current snapshot", () => {
  const bills = readBills(file("bills.json"));
  const dockets = readDockets(file("dockets.json"));

  it("loads every file the site serves", () => {
    assert.ok(bills.length > 1000);
    assert.equal(typeof dockets[bills[0].id], "object");
    assert.ok(readHearings(file("hearings.json")).length > 1000);
    assert.ok(readMeetings(file("meetings.json")).length > 0);
    assert.ok(readMembers(file("members.json")).length > 100);
    assert.ok(readLookups(file("lookups.json")).topics.length > 0);
    assert.match(readMeta(file("meta.json")).generatedAt, /Z$/);
    const towns = readTowns(file("towns.json"));
    assert.ok(towns.towns.some((town) => town.town === "Bow" && town.senator?.roster === "matched"));
    const rolls = readRollCalls(file("rollcalls.json"));
    assert.ok(rolls.calls.length > 100);
    assert.ok(rolls.ballots.length > 1000);
  });

  it("still reads HB 112 as passed by the House and tabled by the Senate", () => {
    const bill = bills.find((item) => item.number === "HB 112");
    assert.ok(bill);
    const outcome = describeBill(bill, dockets[bill.id] ?? []);
    assert.equal(outcome.sentence, "Passed the House. The Senate laid it on the table.");
    assert.equal(outcome.moving, true);
    assert.equal(citizensCountUrl(bill.number, dockets[bill.id] ?? [], bill.year), "https://www.citizenscount.org/bills/hb-112-2025");
  });
});
