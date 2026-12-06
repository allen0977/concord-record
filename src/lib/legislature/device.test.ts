import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { billsSearchFor, focusLabel, parseFocus } from "./device.ts";

describe("parseFocus", () => {
  it("keeps a topic or a chamber and drops anything else", () => {
    assert.deepEqual(parseFocus('{"kind":"topic","value":"Education"}'), { kind: "topic", value: "Education" });
    assert.deepEqual(parseFocus('{"kind":"chamber","value":"S"}'), { kind: "chamber", value: "S" });
    assert.equal(parseFocus('{"kind":"chamber","value":"X"}'), null);
    assert.equal(parseFocus("Education"), null);
    assert.equal(parseFocus(null), null);
  });

  it("opens bills on that list and names it in a sentence", () => {
    const topic = parseFocus('{"kind":"topic","value":"Housing"}');
    assert.equal(billsSearchFor(topic).topic, "Housing");
    assert.equal(billsSearchFor(topic).chamber, "");
    assert.equal(focusLabel({ kind: "chamber", value: "H" }), "the House");
  });
});
