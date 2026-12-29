import assert from "node:assert/strict";
import { test } from "node:test";
import { letterMove, unionBox } from "./letter-move.ts";

test("a wordmark letter lands exactly on its letter in the header", () => {
  const from = { x: 100, y: 200, width: 135, height: 196 };
  const to = { x: 24, y: 18, width: 20.2, height: 29.2 };
  const m = letterMove(from, to);
  assert.deepEqual([from.x + m.x, from.y + m.y], [to.x, to.y]);
  assert.ok(Math.abs(from.width * m.scaleX - to.width) < 1e-9);
  assert.ok(Math.abs(from.height * m.scaleY - to.height) < 1e-9);
});
test("a letter with no partner on screen stays put, so it can fade", () => {
  const from = { x: 100, y: 200, width: 135, height: 196 };
  const empty = { x: 0, y: 0, width: 0, height: 0 };
  assert.deepEqual(letterMove(from, empty), {
    x: 0,
    y: 0,
    scaleX: 1,
    scaleY: 1,
  });
});
test("a letter drawn as two paths has one box around both", () => {
  assert.deepEqual(
    unionBox([
      { x: 10, y: 5, width: 4, height: 20 },
      { x: 12, y: 2, width: 10, height: 6 },
    ]),
    { x: 10, y: 2, width: 12, height: 23 },
  );
});
test("paths that are not rendered add nothing to the box", () => {
  const empty = { x: 0, y: 0, width: 0, height: 0 };
  assert.deepEqual(unionBox([empty, empty]), empty);
  assert.deepEqual(unionBox([]), empty);
  assert.deepEqual(unionBox([empty, { x: 3, y: 4, width: 5, height: 6 }]), {
    x: 3,
    y: 4,
    width: 5,
    height: 6,
  });
});
