import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { compareBills } from "./sort.ts";

const hb2 = { number: "HB 2", numberKey: "HB2", lastAction: "2026-01-01" };
const hb10 = { number: "HB 10", numberKey: "HB10", lastAction: "2026-06-01" };
const sb1 = { number: "SB 1", numberKey: "SB1", lastAction: "2026-03-01" };

describe("compareBills", () => {
  it("puts the latest action first", () => {
    const rows = [hb2, sb1, hb10].sort((a, b) => compareBills(a, b, "recent", ""));
    assert.deepEqual(rows.map((row) => row.number), ["HB 10", "SB 1", "HB 2"]);
  });

  it("orders bill numbers numerically", () => {
    const rows = [hb10, sb1, hb2].sort((a, b) => compareBills(a, b, "number", ""));
    assert.deepEqual(rows.map((row) => row.number), ["HB 2", "HB 10", "SB 1"]);
  });

  it("keeps an exact number at the top in either order", () => {
    const rows = [hb10, hb2].sort((a, b) => compareBills(a, b, "number", "hb2"));
    assert.equal(rows[0].number, "HB 2");
  });
});
