import assert from "node:assert/strict";
import { test } from "node:test";
import { switcherRuns, tabForKey } from "./switcher.ts";

const running = {
  motion: true,
  entered: true,
  chosen: false,
  paused: false,
  held: false,
  onScreen: true,
  tabVisible: true,
};

test("the switcher runs only when nothing holds it", () => {
  assert.equal(switcherRuns(running), true);
  for (const off of [
    { motion: false },
    { entered: false },
    { chosen: true },
    { paused: true },
    { held: true },
    { onScreen: false },
    { tabVisible: false },
  ])
    assert.equal(switcherRuns({ ...running, ...off }), false);
});

test("arrow keys wrap around the tabs", () => {
  assert.equal(tabForKey("ArrowRight", 2, 3), 0);
  assert.equal(tabForKey("ArrowLeft", 0, 3), 2);
  assert.equal(tabForKey("End", 0, 3), 2);
  assert.equal(tabForKey("Enter", 0, 3), undefined);
});

test("up, down and Home move too", () => {
  assert.equal(tabForKey("ArrowDown", 0, 3), 1);
  assert.equal(tabForKey("ArrowUp", 1, 3), 0);
  assert.equal(tabForKey("Home", 2, 3), 0);
});
