import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { icsEvent, shiftHours } from "./calendar.ts";

describe("icsEvent", () => {
  it("keeps the Concord clock and gives a hearing an hour", () => {
    const body = icsEvent({ uid: "hearing-1", title: "HB 1 hearing", start: "2026-03-04T10:30:00", place: "Room 100, LOB" });
    assert.match(body, /DTSTART;TZID=America\/New_York:20260304T103000/);
    assert.match(body, /DTEND;TZID=America\/New_York:20260304T113000/);
    assert.match(body, /LOCATION:Room 100\\, LOB/);
  });

  it("uses the given end", () => {
    const body = icsEvent({ uid: "meet-1", title: "Board", start: "2026-03-04T14:00:00", end: "2026-03-04T15:30:00" });
    assert.match(body, /DTEND;TZID=America\/New_York:20260304T153000/);
  });

  it("makes a dateless clock an all-day event", () => {
    const body = icsEvent({ uid: "day-1", title: "Session", start: "2026-03-04T00:00:00" });
    assert.match(body, /DTSTART;VALUE=DATE:20260304/);
    assert.match(body, /DTEND;VALUE=DATE:20260305/);
  });
});

describe("shiftHours", () => {
  it("crosses midnight without changing the clock zone", () => {
    assert.equal(shiftHours("2026-03-04T23:30:00", 1), "2026-03-05T00:30:00");
  });
});
