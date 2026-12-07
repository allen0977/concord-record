import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { houseSeats } from "./seats.ts";

describe("houseSeats", () => {
  it("names the higher second district as floterial", () => {
    assert.deepEqual(houseSeats(["10", "10", "27"]), { kind: "floterial", base: "10", extra: "27" });
  });

  it("does not call a city's wards a floterial", () => {
    const seats = houseSeats(["15", "16", "30"]);
    assert.equal(seats.kind, "several");
  });
});
