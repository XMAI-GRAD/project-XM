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
const slotHeight = (1035 * 9) / 16;
const slot = box(57, 1092, slotHeight);
const text = box(1115, 1605, slotHeight);
const full = box(149, 1527, 775);
const way = slotHeight / 2 + 360 + 387.5 - 180;

test("the video starts at full 16:9 beside the text, then grows, and never covers the text", () => {
  const at = (scrolled: number) => growFrame(scrolled, way, slot, text, full);
  assert.deepEqual(at(0), { left: 57, right: 1092, height: slotHeight });
  assert.deepEqual(at(way), { left: 149, right: 1527, height: 775 });
  let last = 0;
  for (let scrolled = 0; scrolled <= way; scrolled += 5) {
    const frame = at(scrolled);
    const width = frame.right - frame.left;
    assert.ok(width >= last - 1e-9, `narrower at ${scrolled}`);
    // The whole 16:9 picture shows from the start to the end.
    assert.ok(Math.abs(width / frame.height - 16 / 9) < 1e-3);
    if (text.bottom - scrolled > middle - frame.height / 2)
      assert.ok(frame.right < text.left, `over the text at ${scrolled}`);
    last = width;
  }
});

test("the sound is full in the middle and gone when the video is out of sight", () => {
  assert.equal(loudness(0, 823, 823), 1);
  assert.equal(loudness(823, 823, 823), 0);
  assert.equal(loudness(-2000, 823, 823), 0);
  assert.ok(loudness(600, 823, 823) < loudness(-400, 823, 823));
});
