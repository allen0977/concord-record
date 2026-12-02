import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { citizensCountUrl } from "./civic.ts";

describe("citizensCountUrl", () => {
  it("uses the introduction year, not the session year", () => {
    const url = citizensCountUrl("HB 112", [{ text: "Introduced 01/08/2025 and referred to Education" }], 2026);
    assert.equal(url, "https://www.citizenscount.org/bills/hb-112-2025");
  });

  it("finds the date when words sit between Introduced and the day", () => {
    const url = citizensCountUrl("HB 733", [{ text: "Introduced (in recess of) 01/09/2025 and referred to Judiciary" }], 2026);
    assert.equal(url, "https://www.citizenscount.org/bills/hb-733-2025");
  });

  it("falls back to the session year when no introduction line exists", () => {
    assert.equal(citizensCountUrl("SB 1", [], 2026), "https://www.citizenscount.org/bills/sb-1-2026");
  });
});
