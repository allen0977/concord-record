import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { asQuery } from "./query.ts";

describe("asQuery", () => {
  it("keeps a number typed into the search box", () => {
    assert.equal(asQuery(6, 120), "6");
    assert.equal(asQuery("District 6", 120), "District 6");
    assert.equal(asQuery(undefined, 120), "");
  });
});
