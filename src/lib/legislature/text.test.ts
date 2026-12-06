import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { textExcerpt } from "./text.ts";

describe("textExcerpt", () => {
  const body = `${"The preamble repeats itself. ".repeat(12)}The general court finds that school nurses shall be licensed. Nothing in this section changes funding.`;

  it("quotes the wording when the word is not already on the surface", () => {
    const quote = textExcerpt(body, ["nurses"], "relative to school funding");
    assert.match(quote, /school nurses shall be licensed/);
    assert.match(quote, /^…/);
  });

  it("stays quiet when the title already says it", () => {
    assert.equal(textExcerpt(body, ["school"], "school funding"), "");
  });
});
