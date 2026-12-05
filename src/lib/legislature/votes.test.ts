import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { CorpusError, readRollCalls, readTowns } from "./corpus.ts";
import { countsDisagree, findTown, voteWord } from "./votes.ts";

describe("town lookup", () => {
  const towns = [{ town: "Bow" }, { town: "East Kingston" }];

  it("matches a town and nothing else", () => {
    assert.equal(findTown(towns, "bow")?.town, "Bow");
    assert.equal(findTown(towns, "  East   Kingston ")?.town, "East Kingston");
    assert.equal(findTown(towns, "Tara Reardon"), null);
    assert.equal(findTown(towns, ""), null);
  });
});

describe("roll-call words", () => {
  it("says excused without calling it a nay", () => {
    assert.equal(voteWord("Not Voting/Excused"), "Excused");
    assert.equal(voteWord("Not Voting/Not Excused"), "Not voting");
    assert.equal(voteWord("Yea"), "Yea");
  });

  it("notices when the published count and the names disagree", () => {
    assert.equal(countsDisagree({ yea: 193, nay: 152, namedYea: 193, namedNay: 152 }), false);
    assert.equal(countsDisagree({ yea: 193, nay: 152, namedYea: 190, namedNay: 152 }), true);
  });
});

describe("town and roll-call files", () => {
  it("rejects a town file that is not a list", () => {
    assert.throws(() => readTowns("{}"), (error: unknown) => error instanceof CorpusError && /towns.json must list towns/.test(String(error)));
  });

  it("rejects a ballot that is not a triple", () => {
    const raw = JSON.stringify({ fetchedAt: "2026-12-04T00:00:00Z", calls: [], ballots: [["only"]] });
    assert.throws(() => readRollCalls(raw), /ballot 0 is not a triple/);
  });
});
