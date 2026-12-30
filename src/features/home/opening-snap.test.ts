import assert from "node:assert/strict";
import { describe, it, test } from "node:test";
import {
  OPENING_REVEAL_TIMING,
  openingTransitionEnd,
  tiersStartFor,
} from "./opening-snap.ts";

describe("openingTransitionEnd", () => {
  it("computes the exact decoupled transition end shared by opening and header-motion", () => {
    assert.equal(openingTransitionEnd(756, 0), 756);
    assert.equal(openingTransitionEnd(456, 300), 756);
    assert.equal(openingTransitionEnd(0, 756), 756);
    assert.equal(openingTransitionEnd(-200, 956), 756);
    assert.equal(openingTransitionEnd(629.4, 0), 630);
    assert.equal(openingTransitionEnd(1080, 0), 1080);
  });
});

test("with the opening hidden, the page's content starts at the top", () => {
  assert.equal(openingTransitionEnd(0, 500, true), 0);
  assert.equal(openingTransitionEnd(-100, 900), 800);
});

test("the mark arrives last and the real logo takes over at the end", () => {
  const t = OPENING_REVEAL_TIMING;
  assert.ok(t.tiersStart > t.taglineFadeEnd);
  assert.equal(t.tiersEnd, t.wordmarkEnd);
  assert.equal(t.crossfadeEnd, t.wordmarkEnd);
  assert.ok(t.crossfadeStart > t.tiersStart);
});

test("the header controls and the board follow without a gap", () => {
  const t = OPENING_REVEAL_TIMING;
  assert.ok(Math.abs(t.headerSlideY) <= 24);
  assert.ok(t.boardFadeStart < t.boardFadeEnd && t.boardFadeEnd <= 1);
  assert.ok(t.headerEnterStart < t.headerEnterEnd && t.headerEnterEnd <= 1);
});

test("the roof and base are shut before the hero shows the same shape, and leave under it", () => {
  const t = OPENING_REVEAL_TIMING;
  assert.ok(t.frameShutStart < t.frameMoveEnd);
  assert.ok(t.frameMoveEnd < t.frameShutEnd);
  assert.ok(t.frameShutEnd <= t.boardFadeStart);
  assert.ok(t.frameFadeStart > t.boardFadeStart);
  assert.ok(t.frameFadeStart < t.boardFadeEnd);
});

test("with no letter to land on, the tiers start as soon as the letters are gone", () => {
  assert.equal(tiersStartFor(17), OPENING_REVEAL_TIMING.tiersStart);
  assert.equal(tiersStartFor(0), OPENING_REVEAL_TIMING.taglineFadeEnd);
});
