import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { formatRead, formatWhen, roomOnly } from "./format.ts";

describe("formatRead", () => {
  it("shows a UTC stamp in Eastern time", () => {
    assert.equal(formatRead("2026-12-02T03:39:55Z"), "Dec 1, 2026, 10:39 PM EST");
  });

  it("treats a stamp with no zone as UTC", () => {
    assert.equal(formatRead("2026-12-02T03:39:55"), "Dec 1, 2026, 10:39 PM EST");
  });
});

describe("formatWhen", () => {
  it("does not shift a hearing clock, which is already Eastern", () => {
    assert.equal(formatWhen("2026-04-07T09:15:00"), "Apr 7, 2026 · 9:15 AM");
  });
});

describe("roomOnly", () => {
  it("drops a clock that was copied into the room", () => {
    assert.equal(roomOnly("9:15 AM, LOB 302"), "LOB 302");
  });
});
