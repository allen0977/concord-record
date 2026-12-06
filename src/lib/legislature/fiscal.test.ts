import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { fiscalNote } from "./fiscal.ts";

const INTRODUCED = `FISCAL NOTE AS INTRODUCED AN ACT something. FISCAL IMPACT: This bill does not provide funding. Estimated State Impact FY 2025 FY 2026 FY 2027 FY 2028 Revenue $0 $0 $0 $0 Revenue Fund(s) None Expenditures* $0 $13,000 $0 $0 Funding Source(s) Various Agency Funds Appropriations* $0 $0 $0 $0 Funding Source(s) None *Expenditure = Cost of bill METHODOLOGY: The department estimates a one-time cost.`;

describe("fiscal note", () => {
  it("keeps a cost apart from an appropriation", () => {
    const note = fiscalNote(INTRODUCED);
    assert.equal(note?.version, "as introduced");
    assert.equal(note?.unfunded, true);
    assert.deepEqual(
      note?.lines.filter((line) => line.who === "State").map((line) => [line.kind, line.value]),
      [
        ["Revenue", "$0"],
        ["Cost", "FY 2026 $13,000. $0 in the other years on the note"],
        ["Appropriation", "$0"],
      ],
    );
  });

  it("does not turn an indeterminable increase into a dollar", () => {
    const note = fiscalNote(
      "FISCAL NOTE AS AMENDED BY THE HOUSE (AMENDMENT #1h) AN ACT x. FISCAL IMPACT: Estimated Political Subdivision Impact FY 2025 FY 2026 County Revenue $0 $0 County Expenditures $0 Indeterminable Increase METHODOLOGY: maybe overtime.",
    );
    assert.equal(note?.version, "as amended by the House");
    assert.equal(note?.lines.find((line) => line.kind === "Cost")?.value, "FY 2026 Indeterminable increase. $0 in the other year on the note");
  });

  it("keeps a one-sentence note that says there is no impact", () => {
    const note = fiscalNote("FISCAL NOTE AS INTRODUCED AN ACT x. FISCAL IMPACT: The department states this bill will have no fiscal impact.");
    assert.equal(note?.none, true);
    assert.equal(note?.lines.length, 0);
  });

  it("returns nothing when the bill has no fiscal note", () => {
    assert.equal(fiscalNote("This act takes effect 60 days after its passage. The fee shall be $1,000."), null);
  });
});
