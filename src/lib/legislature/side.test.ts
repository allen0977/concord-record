import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { sponsorSide } from "./side.ts";

describe("sponsorSide", () => {
  it("reads one party, ignoring case and blanks", () => {
    assert.equal(sponsorSide(["R", "r", ""]), "R");
    assert.equal(sponsorSide(["D"]), "D");
  });

  it("calls a mix of both parties Both", () => {
    assert.equal(sponsorSide(["D", "R"]), "both");
  });

  it("does not invent a party when none is recorded", () => {
    assert.equal(sponsorSide(["", ""]), "");
    assert.equal(sponsorSide(["I"]), "");
  });

  it("treats an independent alongside a major party as mixed", () => {
    assert.equal(sponsorSide(["R", "I"]), "both");
  });
});
