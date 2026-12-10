import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { draftName, effectLine, takeEffect } from "./draft.ts";

describe("draftName", () => {
  it("reads the name on the first lines", () => {
    assert.equal(draftName("HB 112-FN - AS AMENDED BY THE SENATE\n2025 SESSION"), "As amended by the Senate.");
    assert.equal(draftName("HB 186-FN-A - AS INTRODUCED\n"), "As introduced.");
    assert.equal(draftName("CHAPTER 43\nHB 221"), "The chapter.");
    assert.equal(draftName("01/29/2026\n\nA bill with no banner"), "The state did not name this draft.");
  });

  it("uses the state's title when the text has no banner", () => {
    assert.equal(draftName("A bill", "As Amended by the House"), "As amended by the House.");
  });
});

describe("takeEffect", () => {
  it("keeps one statement and refuses two", () => {
    assert.equal(
      takeEffect("3 Effective Date. This act shall take effect 60 days after its passage.\n"),
      "This act shall take effect 60 days after its passage.",
    );
    assert.equal(
      takeEffect("This section shall take effect July 1, 2026. This act shall take effect upon its passage.\n"),
      "several",
    );
    assert.equal(takeEffect("No date is stated.\n"), "");
  });

  it("ignores the fiscal note, and a signature that already names the day", () => {
    const text = "This act shall take effect July 1, 2026.\nFISCAL NOTE\nThis act shall take effect in 2099.\n";
    assert.equal(takeEffect(text), "This act shall take effect July 1, 2026.");
    assert.equal(effectLine(text, "Signed. Effective July 1, 2026."), "");
  });
});
