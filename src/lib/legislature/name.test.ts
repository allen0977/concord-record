import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { formatPerson } from "./name.ts";

describe("formatPerson", () => {
  it("adds a period to a single-letter middle name", () => {
    assert.equal(formatPerson("Glen C Aldrich"), "Glen C. Aldrich");
  });

  it("does not add a second period", () => {
    assert.equal(formatPerson("Joe H. Alexander"), "Joe H. Alexander");
  });

  it("leaves a real middle name alone", () => {
    assert.equal(formatPerson("Mary Jane Smith"), "Mary Jane Smith");
  });

  it("keeps a suffix after the last name", () => {
    assert.equal(formatPerson("John A Smith Jr."), "John A. Smith Jr.");
  });
});
