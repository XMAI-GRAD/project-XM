import assert from "node:assert/strict";
import { test } from "node:test";
import { odometerParts } from "./odometer.ts";

test("splits a figure into rolling digits and fixed marks", () => {
  assert.deepEqual(odometerParts("1.000+"), [
    { digit: 1 },
    { mark: "." },
    { digit: 0 },
    { digit: 0 },
    { digit: 0 },
    { mark: "+" },
  ]);
  assert.deepEqual(odometerParts("128"), [
    { digit: 1 },
    { digit: 2 },
    { digit: 8 },
  ]);
});
