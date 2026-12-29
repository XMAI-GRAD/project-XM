import assert from "node:assert/strict";
import { test } from "node:test";
import { badgeReach, milestoneBadges } from "./milestones-layout.ts";

const entry = (year: string) => ({ year, body: `Mốc ${year}` });
const now = ["2019", "2021", "2022", "2023", "2024", "2025"].map(entry);

test("six entries share the four printed badges", () => {
  assert.deepEqual(
    milestoneBadges(now).map((b) => [b.tone, b.first, b.last]),
    [
      ["red", "2019", undefined],
      ["blue", "2021", "2023"],
      ["green", "2024", undefined],
      ["amber", "2025", undefined],
    ],
  );
});

test("a 2026 entry joins the last badge, and no entry is lost", () => {
  const badges = milestoneBadges([...now, entry("2026")]);
  assert.equal(badges.length, 4);
  assert.deepEqual([badges[3].first, badges[3].last], ["2025", "2026"]);
  assert.equal(badges.flatMap((b) => b.items).length, 7);
});

test("a badge without entries is left out", () => {
  assert.deepEqual(
    milestoneBadges([entry("2024")]).map((b) => b.tone),
    ["green"],
  );
});

test("the line reaches the badges at their place along the printed path", () => {
  // Path: M82.72 176.05 h76.69 v180.02 h585.54; badge centres x 159.02, 159.06, 392.43, 631.26.
  const round = (n: number) => Math.round(n * 1000) / 1000;
  assert.deepEqual(
    (["red", "blue", "green", "amber"] as const).map((t) =>
      round(badgeReach[t]),
    ),
    [0.091, 0.305, 0.581, 0.865],
  );
});
