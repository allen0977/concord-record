import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { moved } from "./watch.ts";

describe("moved", () => {
  it("is quiet when the docket line is the one you marked", () => {
    const mark = { action: "2026-10-14T14:24:31", plain: "The House voted ought to pass." };
    assert.equal(moved(mark, mark), false);
  });

  it("notices a new action or a new sentence", () => {
    const mark = { action: "2026-10-14T14:24:31", plain: "The House voted ought to pass." };
    assert.equal(moved(mark, { ...mark, action: "2026-11-01T09:00:00" }), true);
    assert.equal(moved(mark, { ...mark, plain: "Signed by the governor." }), true);
  });
});
