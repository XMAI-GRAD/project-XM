import assert from "node:assert/strict";
import { test } from "node:test";
import { stageAt } from "./stage.ts";

test("the ends of the stage are the first step arriving and the last one leaving", () => {
  assert.deepEqual(stageAt(0, 5), { index: 0, offset: -1 });
  assert.deepEqual(stageAt(1, 5), { index: 4, offset: 1 });
});

test("the print stands whole around the middle of every step", () => {
  for (let i = 0; i < 5; i++)
    for (const at of [0.35, 0.5, 0.65])
      assert.deepEqual(stageAt((i + at) / 5, 5), { index: i, offset: 0 });
});

test("a progress outside the stage stays on its ends", () => {
  assert.deepEqual(stageAt(-1, 5), stageAt(0, 5));
  assert.deepEqual(stageAt(2, 5), stageAt(1, 5));
});
