import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { keyFor, splitOfficial } from "./shorthand.ts";

function codes(text: string): string[] {
  return splitOfficial(text).flatMap((part) => (part.kind === "code" ? [part.code.id] : []));
}

describe("splitOfficial", () => {
  it("marks the codes and leaves the rest as text", () => {
    const parts = splitOfficial("Ought to Pass: MA VV");
    assert.deepEqual(
      parts.map((part) => part.value),
      ["Ought to Pass: ", "MA", " ", "VV"],
    );
    assert.deepEqual(codes("Ought to Pass: MA VV"), ["ma", "vv"]);
  });

  it("does not match eff. inside effective", () => {
    assert.deepEqual(codes("Effective 01/01/2027"), []);
    assert.deepEqual(codes("Chapter 12; Eff. 01/01/2027"), ["eff"]);
  });

  it("keeps the longer code when a shorter one starts at the same place", () => {
    assert.deepEqual(codes("Referred to OT3rdg"), ["ot3"]);
  });
});

describe("keyFor", () => {
  it("lists a phrase that appears, once", () => {
    const key = keyFor(["Laid on Table: MA VV", "Another line with MA"]);
    assert.equal(key.phrases.some((phrase) => phrase.id === "table"), true);
    assert.deepEqual(
      key.codes.map((code) => code.id),
      ["ma", "vv"],
    );
  });
});
