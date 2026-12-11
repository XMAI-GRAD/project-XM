import assert from "node:assert/strict";
import { test } from "node:test";
import type { Space } from "../../content/types.ts";
import { filterSpaces, onMap, toLatLng } from "./spaces.ts";

const space = (over: Partial<Space>): Space => ({
  slug: "a",
  name: "A",
  fields: ["thiet-ke-ung-dung"],
  address: "1 Phố Huế",
  ...over,
});
const spaces = [
  space({ slug: "x", name: "Đồng Xuân Studio", address: "Hàng Đào" }),
  space({
    slug: "y",
    name: "Xưởng Gốm",
    fields: ["thu-cong-my-nghe", "kien-truc-do-thi"],
    address: "Bát Tràng",
    mapPosition: { x: 10, y: 20 },
  }),
];
const slugs = (list: Space[]) => list.map((s) => s.slug);

test("no field and no query keeps every space", () => {
  assert.deepEqual(slugs(filterSpaces(spaces, {})), ["x", "y"]);
});

test("the field filter keeps spaces that list the field", () => {
  assert.deepEqual(slugs(filterSpaces(spaces, { field: "kien-truc-do-thi" })), [
    "y",
  ]);
});

test("search matches name or address, ignoring case and diacritics", () => {
  assert.deepEqual(slugs(filterSpaces(spaces, { query: "dong xuan" })), ["x"]);
  assert.deepEqual(slugs(filterSpaces(spaces, { query: "BAT TRANG" })), ["y"]);
  assert.deepEqual(slugs(filterSpaces(spaces, { query: "  " })), ["x", "y"]);
});

test("field and query combine", () => {
  assert.deepEqual(
    slugs(filterSpaces(spaces, { field: "thu-cong-my-nghe", query: "xuong" })),
    ["y"],
  );
  assert.deepEqual(
    slugs(filterSpaces(spaces, { field: "thu-cong-my-nghe", query: "dong" })),
    [],
  );
});

test("a space without mapPosition is in the list but not on the map", () => {
  assert.deepEqual(slugs(onMap(spaces)), ["y"]);
});

test("toLatLng flips y for Leaflet's simple CRS", () => {
  assert.deepEqual(toLatLng({ x: 10, y: 20 }, 680), [660, 10]);
});
