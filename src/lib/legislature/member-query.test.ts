import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { memberMatches, memberTerms } from "./member-query.ts";

const aldrich = { name: "Glen C Aldrich", county: "Belknap", city: "Concord", party: "R", district: "6" };
const sixteen = { name: "Someone Else", county: "Hillsborough", city: "Nashua", party: "D", district: "16" };

describe("member search", () => {
  it("treats 6 as district 6, not 16", () => {
    const terms = memberTerms("6");
    assert.equal(memberMatches(aldrich, terms, "Glen C. Aldrich"), true);
    assert.equal(memberMatches(sixteen, terms, "Someone Else"), false);
  });

  it("ignores the word district", () => {
    const terms = memberTerms("District 6");
    assert.deepEqual(terms, ["6"]);
    assert.equal(memberMatches(aldrich, terms, "Glen C. Aldrich"), true);
  });

  it("can require the county and the district", () => {
    const terms = memberTerms("belknap 6");
    assert.equal(memberMatches(aldrich, terms, "Glen C. Aldrich"), true);
    assert.equal(memberMatches({ ...aldrich, county: "Cheshire" }, terms, "Glen C. Aldrich"), false);
  });
});
