import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { acceptSearch, classifySearch, cleanMark, cleanPath, concordDay, doorLabel, isWithheld, reportFrom, tablesFrom, windowStart } from "./traffic.ts";

const topics = ["Education", "Housing"];
const towns = ["Bow", "East Kingston"];

describe("classifySearch", () => {
  it("keeps a bill number and drops the filing suffix", () => {
    assert.deepEqual(classifySearch("HB 112", topics, towns), { kind: "number", value: "HB 112" });
    assert.deepEqual(classifySearch("hb112", topics, towns), { kind: "number", value: "HB 112" });
    assert.deepEqual(classifySearch("SB 651-FN", topics, towns), { kind: "number", value: "SB 651" });
  });

  it("matches a topic or a town we already list, and keeps any other phrase", () => {
    assert.deepEqual(classifySearch("education", topics, towns), { kind: "topic", value: "Education" });
    assert.deepEqual(classifySearch("east kingston", topics, towns), { kind: "town", value: "East Kingston" });
    assert.deepEqual(classifySearch("property tax", topics, towns), { kind: "words", value: "property tax" });
    assert.equal(classifySearch("   ", topics, towns), null);
  });

  it("drops an email, a phone number, and a street, and keeps a year", () => {
    assert.deepEqual(classifySearch("a@b.com", topics, towns), { kind: "withheld", value: "" });
    assert.equal(isWithheld("(603) 555-1212"), true);
    assert.deepEqual(classifySearch("10 Knox Road", topics, towns), { kind: "withheld", value: "" });
    assert.deepEqual(classifySearch("2026 session", topics, towns), { kind: "words", value: "2026 session" });
    assert.deepEqual(classifySearch("6", topics, towns), { kind: "words", value: "6" });
  });

  it("refuses a kind it does not know and a value that is too long", () => {
    assert.equal(acceptSearch("poem", "property tax"), null);
    assert.equal(acceptSearch("words", "x".repeat(81)), null);
    assert.deepEqual(acceptSearch("words", "a@b.com"), { kind: "withheld", value: "" });
    assert.deepEqual(acceptSearch("withheld", "secret"), { kind: "withheld", value: "" });
  });
});

describe("visit fields", () => {
  it("keeps a path and drops a query string", () => {
    assert.equal(cleanPath("/bill/2026-2779?q=secret"), "/bill/2026-2779");
    assert.equal(cleanPath("https://evil.example"), null);
    assert.equal(cleanPath("//bills"), null);
  });

  it("keeps a campaign mark made of ordinary letters", () => {
    assert.equal(cleanMark("Reddit"), "reddit");
    assert.equal(cleanMark("launch!"), "launch");
    assert.equal(cleanMark(12), "");
  });

  it("names a door from the path", () => {
    assert.equal(doorLabel("/upcoming"), "Speak");
    assert.equal(doorLabel("/bill/2026-1"), "A bill");
    assert.equal(doorLabel("/nope"), "Somewhere else");
  });

  it("uses the Concord date, including the evening that is still yesterday in UTC", () => {
    assert.equal(concordDay(new Date("2026-12-10T03:30:00Z")), "2026-12-09");
    assert.equal(concordDay(new Date("2026-12-10T05:30:00Z")), "2026-12-10");
    assert.equal(windowStart(28, new Date("2026-12-10T15:00:00Z")), "2026-11-13");
  });
});

describe("a tally", () => {
  it("reads the pipeline rows and adds a door up", () => {
    const tables = tablesFrom({
      results: [
        { type: "ok", response: { result: { rows: [[{ type: "text", value: "/upcoming" }, { type: "text", value: "reddit" }, { type: "text", value: "launch" }, { type: "text", value: "phone" }, { type: "integer", value: "2" }]] } } },
        { type: "error" },
      ],
    });
    assert.equal(tables.length, 1);
    const report = reportFrom([{ path: "/upcoming", source: "reddit", campaign: "launch", screen: "phone", n: 2 }, { path: "/bill/2026-1", source: "", campaign: "", screen: "desk", n: 1 }], [{ kind: "words", value: "property tax", source: "", n: 3 }], "2026-11-13");
    assert.equal(report.visits, 3);
    assert.equal(report.phone, 2);
    assert.equal(report.doors[0].label, "Speak");
    assert.equal(report.bills[0].path, "/bill/2026-1");
    assert.equal(report.kinds.find((kind) => kind.kind === "words")?.n, 3);
    assert.equal(report.words[0].value, "property tax");
  });
});
