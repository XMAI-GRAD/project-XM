import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { formatFigure, parseFigure } from "./figure.ts";

describe("parseFigure", () => {
  it("reads a plain number", () => {
    assert.deepEqual(parseFigure("128"), { target: 128, suffix: "" });
  });
  it("reads a plus suffix", () => {
    assert.deepEqual(parseFigure("500+"), { target: 500, suffix: "+" });
  });
  it("reads a Vietnamese thousands dot", () => {
    assert.deepEqual(parseFigure("1.000+"), { target: 1000, suffix: "+" });
  });
  it("returns null for non-numbers", () => {
    assert.equal(parseFigure("nhiều"), null);
  });
});

describe("formatFigure", () => {
  it("groups thousands with a dot, keeps the suffix", () => {
    assert.equal(formatFigure(1000, "+"), "1.000+");
    assert.equal(formatFigure(999, ""), "999");
    assert.equal(formatFigure(0, "+"), "0+");
  });
});
