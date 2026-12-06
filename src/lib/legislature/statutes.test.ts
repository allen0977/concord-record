import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { citesIn, statuteUrl } from "./statutes.ts";

describe("statute cites", () => {
  it("keeps the chapter and the section, once", () => {
    const cites = citesIn("Amend RSA 91-A:5 and RSA 170-E:4. RSA 91-A:5 again. See RSA 261:88 and RSA 463:8-a.");
    assert.deepEqual(cites, [
      { chapter: "91-A", section: "5" },
      { chapter: "170-E", section: "4" },
      { chapter: "261", section: "88" },
      { chapter: "463", section: "8-a" },
    ]);
  });

  it("links a chapter to the official contents page", () => {
    assert.equal(statuteUrl("91-A", "VI"), "https://gc.nh.gov/rsa/html/NHTOC/NHTOC-VI-91-A.htm");
    assert.equal(statuteUrl("91-A", ""), "");
  });
});
