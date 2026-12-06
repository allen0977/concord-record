import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { deskExit, deskKind } from "./desk.ts";

describe("governor's desk", () => {
  it("holds a bill that was enrolled and not yet signed", () => {
    const desk = deskKind("02", [
      { at: "2026-05-18T11:20:15", text: "Enrolled Adopted, VV, (In recess 05/14/2026); SJ 13" },
    ]);
    assert.deepEqual(desk, { kind: "signature", at: "2026-05-18T11:20:15" });
  });

  it("lets a signature go, even when the House posts the enrollment later", () => {
    const lines = [
      { at: "2026-04-28T09:46:24", text: "Enrolled Adopted, VV, (In recess 04/23/2026); SJ 11" },
      { at: "2026-05-12T12:06:34", text: "Signed by Governor Ayotte 05/08/2026; Chapter 43" },
      { at: "2026-07-21T13:03:12", text: "Enrolled (in recess of) 04/23/2026 HJ 11 P. 82" },
    ];
    assert.equal(deskKind("05", lines), null);
    assert.deepEqual(deskExit("05", lines), { kind: "signed", at: "2026-05-12T12:06:34" });
  });

  it("keeps a veto that has not been sustained", () => {
    const lines = [{ at: "2026-05-28T10:11:05", text: "Vetoed by Governor Ayotte 05/22/2026" }];
    assert.equal(deskKind("07", lines)?.kind, "veto");
    assert.equal(deskExit("07", lines), null);
  });

  it("drops a veto once the chamber sustains it", () => {
    const lines = [
      { at: "2026-05-28T10:11:05", text: "Vetoed by Governor Ayotte 05/22/2026" },
      { at: "2026-08-19T10:43:37", text: "Veto Sustained 08/19/2026: RC 152-167 Lacking Necessary Two-Thirds Vote" },
    ];
    assert.equal(deskKind("07", lines), null);
    assert.equal(deskExit("07", lines)?.kind, "sustained");
  });

  it("does not treat an enrolled-bill amendment as enrollment", () => {
    const lines = [{ at: "2026-04-30", text: "Enrolled Bill Amendment # 2026-1557e Adopted, VV" }];
    assert.equal(deskKind("02", lines), null);
    assert.equal(deskExit("02", lines), null);
  });
});
