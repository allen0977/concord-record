import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { asQuery, parseSearch, stringifySearch } from "./query.ts";

describe("asQuery", () => {
  it("keeps a number typed into the search box", () => {
    assert.equal(asQuery(6, 120), "6");
    assert.equal(asQuery("District 6", 120), "District 6");
    assert.equal(asQuery(undefined, 120), "");
  });

  it("writes a copyable address and still reads an old quoted one", () => {
    assert.equal(stringifySearch({ q: "Lino M. Avellani", chamber: "", county: "", page: 1 }), "?q=Lino+M.+Avellani");
    assert.equal(stringifySearch({ q: "6", page: 2 }), "?q=6&page=2");
    assert.equal(parseSearch("?q=%226%22").q, "6");
    assert.equal(parseSearch("?q=Lino+M.+Avellani").q, "Lino M. Avellani");
  });
});
