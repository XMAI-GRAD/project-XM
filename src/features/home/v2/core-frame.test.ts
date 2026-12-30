import assert from "node:assert/strict";
import { test } from "node:test";
import { growFrame, loudness } from "./core-frame.ts";

// Home at 1677 × 900 under a header of 77, with the slot in the middle of the free screen.
const middle = 488.5;
const box = (left: number, right: number, height: number) => ({
  left,
  right,
  top: middle - height / 2,
  bottom: middle + height / 2,
});
const slot = box(319, 820, 751);
const beside = box(57, 1092, (1035 * 9) / 16);
const text = box(1115, 1605, 751);
const full = box(100, 1563, 823);
const way = 375 + 675 + 411 - 360;

test("the video opens beside the text, then grows, and never covers the text", () => {
  const at = (scrolled: number) =>
    growFrame(scrolled, way, slot, beside, text, full);
  assert.deepEqual(at(0), { left: 319, right: 820, height: 751 });
  assert.deepEqual(at(way), { left: 100, right: 1563, height: 823 });
  let last = 0;
  for (let scrolled = 0; scrolled <= way; scrolled += 5) {
    const frame = at(scrolled);
    const width = frame.right - frame.left;
    assert.ok(width >= last - 1e-9, `narrower at ${scrolled}`);
    // No wider than the picture itself, or the frame would show an empty edge.
    assert.ok(width / frame.height <= 16 / 9 + 1e-3);
    if (text.bottom - scrolled > middle - frame.height / 2)
      assert.ok(frame.right < text.left, `over the text at ${scrolled}`);
    // The whole picture shows well before the text has gone by.
    if (scrolled > 400) assert.ok(width / frame.height > 1.77);
    last = width;
  }
});

test("the sound is full in the middle and gone when the video is out of sight", () => {
  assert.equal(loudness(0, 823, 823), 1);
  assert.equal(loudness(823, 823, 823), 0);
  assert.equal(loudness(-2000, 823, 823), 0);
  assert.ok(loudness(600, 823, 823) < loudness(-400, 823, 823));
});
