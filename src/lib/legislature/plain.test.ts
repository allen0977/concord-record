import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { describeBill, hearingFactLabel, readDocketLine, type BillFacts } from "./plain.ts";

const house: BillFacts = { origin: "H", generalCode: "02", houseStatus: "", senateStatus: "", chapter: "" };

describe("describeBill", () => {
  it("starts from no recorded action", () => {
    const outcome = describeBill(house, []);
    assert.equal(outcome.sentence, "Still in the House.");
    assert.equal(outcome.moving, true);
  });

  it("lets a chamber vote outrank a committee recommendation", () => {
    const outcome = describeBill(house, [
      { body: "H", text: "Committee Report: Ought to Pass (Vote 18-0; CC) 01/10/2026 HC 2" },
      { body: "H", text: "Ought to Pass: MA VV 01/15/2026 HJ 3" },
    ]);
    assert.equal(outcome.sentence, "The House voted ought to pass.");
  });

  it("does not let a later hearing notice replace a kill vote", () => {
    const outcome = describeBill(house, [
      { body: "H", text: "Inexpedient to Legislate: MA VV 02/01/2026 HJ 4" },
      { body: "H", text: "Public Hearing: 03/01/2026 10:00 am LOB 301" },
    ]);
    assert.equal(outcome.sentence, "The House voted it inexpedient to legislate. That ends the bill.");
    assert.equal(outcome.moving, false);
    assert.equal(outcome.kind, "dead");
  });

  it("ignores a pending motion", () => {
    const outcome = describeBill(house, [{ body: "H", text: "Pending Motion: Inexpedient to Legislate 02/01/2026" }]);
    assert.equal(outcome.sentence, "Still in the House.");
    assert.equal(outcome.moving, true);
  });

  it("says a House bill laid on the Senate table is still moving", () => {
    const outcome = describeBill(
      { ...house, generalCode: "03" },
      [
        { body: "H", text: "Ought to Pass: MA VV 01/08/2026 HJ 2" },
        { body: "S", text: "Laid on Table: MA VV 03/01/2026 SJ 5" },
      ],
    );
    assert.equal(outcome.sentence, "Passed the House. The Senate laid it on the table.");
    assert.equal(outcome.moving, true);
  });

  it("reads a signature, including the chapter and the effective date", () => {
    const outcome = describeBill(
      { ...house, generalCode: "05", chapter: "12" },
      [{ body: "H", text: "Signed by Governor 06/01/2026; Chapter 12; Eff. 01/01/2027" }],
    );
    assert.equal(outcome.sentence, "Signed into law as Chapter 12. It takes effect Jan 1, 2027.");
    assert.equal(outcome.kind, "law");
    assert.equal(outcome.moving, false);
  });

  it("uses the general code when the docket never says signed", () => {
    const outcome = describeBill({ ...house, generalCode: "05", chapter: "4" }, []);
    assert.equal(outcome.sentence, "Signed into law as Chapter 4.");
  });
});

describe("readDocketLine", () => {
  it("does not treat a committee recommendation as the chamber vote", () => {
    assert.equal(
      readDocketLine("Committee Report: Inexpedient to Legislate (Vote 10-8) 01/02/2026", "H"),
      "The committee recommended inexpedient to legislate. That is a recommendation until the chamber votes it.",
    );
  });
});

describe("hearingFactLabel", () => {
  it("does not call a past date the next hearing", () => {
    assert.equal(hearingFactLabel("2026-04-07T09:15:00", "2026-12-02"), "Last hearing on the record");
    assert.equal(hearingFactLabel("2026-12-03T09:15:00", "2026-12-02"), "Next hearing");
  });
});
