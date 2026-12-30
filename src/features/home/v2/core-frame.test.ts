import assert from "node:assert/strict";
import { test } from "node:test";
import { growFrame, loudness } from "./core-frame.ts";

// Home at 1677 × 900, with the slot in the middle of the screen.
const slot = { left: 318, right: 827, top: 68, bottom: 832 };
const text = { left: 1115, right: 1624, top: 68, bottom: 832 };
const full = { width: 1677, height: 943 };
const way = 382 + 450 + 943 / 2;

test("the video grows from the slot to the whole screen and never covers the text", () => {
  assert.deepEqual(growFrame(0, way, slot, text, full), {
    left: 318,
    right: 827,
    height: 764,
  });
  assert.deepEqual(growFrame(1, way, slot, text, full), {
    left: 0,
    right: 1677,
    height: 943,
  });
  let last = 827 - 318;
  for (let p = 0; p <= 1; p += 0.01) {
    const frame = growFrame(p, way, slot, text, full);
    const width = frame.right - frame.left;
    assert.ok(width >= last - 1e-9, `narrower at ${p}`);
    // No wider than the video itself, or the frame would show an empty edge.
    assert.ok(width / frame.height <= full.width / full.height + 1e-9);
    const textBottom = text.bottom - p * way;
    if (textBottom > 450 - frame.height / 2)
      assert.ok(frame.right < text.left, `over the text at ${p}`);
    last = width;
  }
});

test("the sound is full in the middle and gone when the video is out of sight", () => {
  assert.equal(loudness(0, 943, 900), 1);
  assert.equal(loudness(921.5, 943, 900), 0);
  assert.equal(loudness(-2000, 943, 900), 0);
  assert.ok(loudness(600, 943, 900) < loudness(-400, 943, 900));
});
