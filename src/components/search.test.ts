import assert from "node:assert/strict";
import { test } from "node:test";
import { findEntries, fold, search, type SearchEntry } from "./search.ts";

const items = [{ name: "Hồ Hoàn Kiếm" }, { name: "Đền Ngọc Sơn" }];
const names = (q: string) => search(items, q).map((i) => i.name);

test("fold drops case, diacritics and extra spaces", () => {
  assert.equal(fold("  Đền   NGỌC Sơn "), "den ngoc son");
});

test("search ignores case and diacritics", () => {
  assert.deepEqual(names("ho hoan"), ["Hồ Hoàn Kiếm"]);
  assert.deepEqual(names("đền"), ["Đền Ngọc Sơn"]);
  assert.deepEqual(names("DEN NGOC"), ["Đền Ngọc Sơn"]);
});

test("an empty query or no match returns nothing", () => {
  assert.deepEqual(names("   "), []);
  assert.deepEqual(names("pho"), []);
});

const entry = (
  kind: SearchEntry["kind"],
  title: string,
  more = "",
): SearchEntry => ({
  kind,
  title,
  href: `/${title}`,
  terms: fold(`${title} ${more}`),
});
const entries = [
  entry("project", "Triển lãm gốm nghệ thuật “Hiện linh”"),
  entry("field", "Thủ công Mỹ nghệ", "Thủ công Mỹ nghệ Đương đại"),
  entry("space", "Không gian mẫu 01", "Địa chỉ mẫu"),
  entry("project", "Nhạc hội Âm Vang Kinh Kỳ"),
];
const found = (q: string) =>
  findEntries(entries, q).map((g) => [g.kind, g.items.map((i) => i.title)]);

test("findEntries groups by kind: spaces, fields, then projects", () => {
  assert.deepEqual(found("nghe"), [
    ["field", ["Thủ công Mỹ nghệ"]],
    ["project", ["Triển lãm gốm nghệ thuật “Hiện linh”"]],
  ]);
});

test("findEntries ignores case and diacritics and needs every word", () => {
  assert.deepEqual(found("DUONG DAI"), [["field", ["Thủ công Mỹ nghệ"]]]);
  assert.deepEqual(found("am vang"), [
    ["project", ["Nhạc hội Âm Vang Kinh Kỳ"]],
  ]);
  assert.deepEqual(found("am vang gom"), []);
  assert.deepEqual(found("dia chi"), [["space", ["Không gian mẫu 01"]]]);
});

test("findEntries finds nothing for an empty query and keeps to the limit", () => {
  assert.deepEqual(found("  "), []);
  const many = Array.from({ length: 8 }, (_, i) =>
    entry("space", `Không gian ${i}`),
  );
  assert.equal(findEntries(many, "khong gian")[0].items.length, 5);
  assert.equal(findEntries(many, "khong gian", 3)[0].items.length, 3);
});

test("a group keeps its total when only five rows show", () => {
  const spaces = Array.from({ length: 8 }, (_, i) => ({
    kind: "space" as const,
    title: `Không gian ${i}`,
    href: "/vi#mang-luoi",
    terms: `khong gian ${i}`,
  }));
  const [group] = findEntries(spaces, "không gian");
  assert.equal(group.items.length, 5);
  assert.equal(group.total, 8);
});

test("an endless limit returns every row", () => {
  const spaces = Array.from({ length: 8 }, (_, i) => ({
    kind: "space" as const,
    title: `Không gian ${i}`,
    href: "/vi#mang-luoi",
    terms: `khong gian ${i}`,
  }));
  assert.equal(findEntries(spaces, "không gian", Infinity)[0].items.length, 8);
});
