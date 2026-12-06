import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { billPath } from "./path.ts";

describe("billPath", () => {
  it("walks oldest first and parks the governor on the center", () => {
    const steps = billPath([
      { when: "Jan 7, 2026", body: "House", reading: "Signed by the governor on January 7, 2026." },
      { when: "Jan 8, 2025", body: "House", reading: "Introduced in the House." },
      { when: "Mar 1, 2025", body: "House", reading: "" },
      { when: "Jun 1, 2025", body: "Senate", reading: "The Senate voted ought to pass." },
    ]);
    assert.deepEqual(
      steps.map((step) => step.side),
      ["senate", "house", "center"],
    );
    assert.equal(steps[0].when, "Jun 1, 2025");
    assert.equal(steps[2].label.startsWith("Signed"), true);
  });
});
