import assert from "node:assert/strict";
import { test } from "node:test";
import {
  closed,
  opened,
  openShutter,
  request,
  shutterTravel,
} from "./shutter.ts";

test("a change made while closing lands on the latest field", () => {
  const s = request(request(openShutter("a"), "b"), "c");
  assert.equal(s.phase, "closing");
  assert.deepEqual(closed(s), { shown: "c", target: "c", phase: "opening" });
});

test("a change made while opening shuts the roof again", () => {
  const s = request(closed(request(openShutter("a"), "b")), "c");
  assert.deepEqual(opened(s), { shown: "b", target: "c", phase: "closing" });
});

test("an undisturbed change ends open on the new field", () => {
  assert.deepEqual(
    opened(closed(request(openShutter("a"), "b"))),
    openShutter("b"),
  );
});

test("asking for the field on show does nothing", () => {
  assert.deepEqual(request(openShutter("a"), "a"), openShutter("a"));
});

test("roof and base each travel half of the gap", () => {
  assert.deepEqual(shutterTravel(300, 890), { roof: 295, base: -295 });
});
