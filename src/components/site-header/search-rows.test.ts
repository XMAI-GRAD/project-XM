import { test } from "node:test";
import assert from "node:assert/strict";
import { searchView } from "./search-rows.ts";
import { fold, type SearchEntry } from "../search.ts";

const entry = (
  kind: SearchEntry["kind"],
  title: string,
  extra: Partial<SearchEntry> = {},
): SearchEntry => ({
  kind,
  title,
  href: `/${kind}/${title}`,
  terms: fold(title),
  ...extra,
});

const fields = ["Kiến trúc", "Thủ công", "Âm nhạc", "Văn học", "Điện ảnh"].map(
  (t) => entry("field", t),
);
const spaces = Array.from({ length: 7 }, (_, i) =>
  entry("space", `Không gian ${i + 1}`),
);
const projects = [entry("project", "Dự án gian hàng")];
const all = [...spaces, ...fields, ...projects];

test("a group shows five rows and a more row when it has more and is not expanded", () => {
  const view = searchView(all, "gian", new Set());
  const space = view.groups.find((g) => g.kind === "space")!;
  assert.equal(space.total, 7);
  assert.equal(space.rows.length, 6);
  assert.deepEqual(space.rows[5], { type: "more", kind: "space" });
  const project = view.groups.find((g) => g.kind === "project")!;
  assert.equal(project.rows.length, 1);
  assert.equal(
    project.rows.some((r) => r.type === "more"),
    false,
  );
});

test("an expanded group lists every entry and no more row", () => {
  const view = searchView(all, "gian", new Set(["space" as const]));
  const space = view.groups.find((g) => g.kind === "space")!;
  assert.equal(space.rows.length, 7);
  assert.equal(
    space.rows.some((r) => r.type === "more"),
    false,
  );
});

test("no more row when the total is exactly five", () => {
  const five = spaces.slice(0, 5);
  const view = searchView(five, "gian", new Set());
  assert.equal(view.groups[0].rows.length, 5);
  assert.equal(
    view.rows.some((r) => r.type === "more"),
    false,
  );
});

test("rows flatten the groups in visual order", () => {
  const view = searchView(all, "gian", new Set());
  assert.equal(view.rows.length, 7);
  assert.deepEqual(
    view.rows.map((r) => r.type),
    ["entry", "entry", "entry", "entry", "entry", "more", "entry"],
  );
});

test("matches sums the group totals, not the visible rows", () => {
  assert.equal(searchView(all, "gian", new Set()).matches, 8);
  assert.equal(searchView(all, "gian", new Set(["space" as const])).matches, 8);
});

test("empty query: no matches, shortcuts are the five fields", () => {
  const view = searchView(all, "", new Set());
  assert.equal(view.matches, 0);
  assert.equal(view.shortcuts, true);
  assert.equal(view.groups.length, 1);
  assert.equal(view.groups[0].kind, "field");
  assert.equal(view.groups[0].total, 5);
  assert.equal(view.rows.length, 5);
  assert.ok(
    view.rows.every((r) => r.type === "entry" && r.entry.kind === "field"),
  );
});

test("a query with no match shows the fields as shortcuts", () => {
  const view = searchView(all, "zzzz", new Set());
  assert.equal(view.matches, 0);
  assert.equal(view.shortcuts, true);
  assert.deepEqual(
    view.groups.map((g) => g.kind),
    ["field"],
  );
});

test("a query with matches is not shortcuts", () => {
  assert.equal(searchView(all, "gian", new Set()).shortcuts, false);
});

test("enter opens the active row, else the first row when there are matches", () => {
  const view = searchView(all, "gian", new Set());
  assert.deepEqual(view.enter(-1), view.rows[0]);
  assert.deepEqual(view.enter(2), view.rows[2]);
  assert.deepEqual(view.enter(99), view.rows[0]);
  assert.deepEqual(view.enter(5), { type: "more", kind: "space" });
});

test("enter on bare shortcuts opens only the active one", () => {
  const view = searchView(all, "", new Set());
  assert.equal(view.enter(-1), undefined);
  assert.deepEqual(view.enter(0), view.rows[0]);
  const none = searchView(all, "zzzz", new Set());
  assert.equal(none.enter(-1), undefined);
  assert.deepEqual(none.enter(1), none.rows[1]);
});
