import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ROW, milestoneSlots, windingPath } from "./milestones-layout.ts";

describe("milestoneSlots", () => {
  it("makes one slot per milestone, one row apart, centred in its row", () => {
    const slots = milestoneSlots(6);
    assert.equal(slots.length, 6);
    assert.deepEqual(
      slots.map((s) => s.y),
      [50, 150, 250, 350, 450, 550].map((y) => (y * ROW) / 100),
    );
  });
  it("alternates the card side and sways the badge toward the opposite one", () => {
    const [a, b, c] = milestoneSlots(3);
    assert.deepEqual([a.side, b.side, c.side], ["right", "left", "right"]);
    assert.ok(a.x < 50 && b.x > 50 && c.x === a.x);
  });
  it("returns no slots for no milestones", () => {
    assert.deepEqual(milestoneSlots(0), []);
  });
});

describe("windingPath", () => {
  it("starts at the first badge and ends at the last", () => {
    const slots = milestoneSlots(6);
    const d = windingPath(slots);
    assert.ok(d.startsWith(`M${slots[0].x} ${slots[0].y}`));
    assert.ok(d.endsWith(`${slots[5].x} ${slots[5].y}`));
  });
  it("has one curve between each pair of badges", () => {
    assert.equal(windingPath(milestoneSlots(6)).match(/C/g)?.length, 5);
  });
  it("is empty for fewer than two badges", () => {
    assert.equal(windingPath(milestoneSlots(1)), "");
  });
});
