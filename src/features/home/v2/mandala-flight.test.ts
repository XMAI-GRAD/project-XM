import { test } from "node:test";
import assert from "node:assert/strict";
import { mandalaFlight } from "./mandala-flight.ts";

const colors = ["cobalt", "jade", "cyan", "amber", "vermilion"];
const dots = (counts: number[]) =>
  counts.flatMap((n, c) =>
    Array.from({ length: n }, (_, i) => ({
      x: i * 10,
      y: c * 10,
      size: 5,
      color: colors[c],
    })),
  );
const mandala = dots([22, 22, 22, 22, 22]);

for (const [name, targets, left] of [
  // 12 or 5 nodes, plus two matrices with 5 diamonds of each color.
  ["wide", dots([13, 12, 13, 12, 12]), 48],
  ["tall", dots([11, 11, 11, 11, 11]), 55],
] as const)
  test(`every ${name} diamond comes from one mandala diamond of its color`, () => {
    const { starts, rest } = mandalaFlight(targets, mandala);
    assert.equal(new Set([...starts, ...rest]).size, 110);
    assert.equal(rest.length, left);
    starts.forEach((from, i) =>
      assert.equal(mandala[from].color, targets[i].color),
    );
  });
