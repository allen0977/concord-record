import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { journalCite, rollCalls } from "./rollcall.ts";

describe("rollCalls", () => {
  it("reads a House floor count and skips a committee calendar mark", () => {
    const calls = rollCalls([
      { body: "H", text: "Ought to Pass with Amendment 2025-1934h: MA RC 192-164 05/22/2025 HJ 15 P. 31" },
      { body: "H", text: "Majority Committee Report: Ought to Pass 05/06/2025 (Vote 9-6; RC)" },
      { body: "S", text: "Ought to Pass with Amendment #2025-0144s, RC 15Y-8N, MA; OT3rdg; 01/30/2025; SJ 4" },
    ]);
    assert.equal(calls.length, 2);
    assert.equal(calls[0].yeas, 192);
    assert.equal(calls[0].nays, 164);
    assert.equal(calls[0].result, "Adopted");
    assert.equal(calls[0].when, "May 22, 2025");
    assert.match(calls[0].url, /HJ%2015%20May%2022,%202025\.PDF$/);
    assert.equal(calls[1].chamber, "Senate");
    assert.equal(calls[1].yeas, 15);
    assert.equal(calls[1].nays, 8);
    assert.equal(calls[1].motion, "Ought to Pass with Amendment #2025-0144s");
  });

  it("links a journal on a voice vote, and ignores a committee mark", () => {
    const voice = journalCite("H", "Ought to Pass: MA VV 01/08/2026 HJ 3 P. 4");
    assert.equal(voice?.journal, "House Journal 3");
    assert.match(voice?.url ?? "", /HJ%2003%20January%208,%202026\.PDF$/);
    assert.equal(journalCite("H", "Majority Committee Report: Ought to Pass 05/06/2025 (Vote 9-6; RC)"), null);
    const senate = journalCite("S", "Ought to Pass, MA; 01/30/2025; SJ 4");
    assert.equal(senate?.journal, "Senate Journal 4");
  });
});
