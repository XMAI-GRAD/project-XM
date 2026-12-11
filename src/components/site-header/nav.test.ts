import assert from "node:assert/strict";
import { test } from "node:test";
import { navItems } from "./nav.ts";

// Only the keys navItems reads; the cast skips the rest of the dictionary.
const nav = {
  about: "Giới thiệu",
  sectors: "Lĩnh vực & Dịch vụ",
  projects: "Dự án & Sự kiện",
  collaborate: "Hợp tác & Liên hệ",
} as Parameters<typeof navItems>[1];

test("the nav has four numbered links, 01–04, with no network page", () => {
  const items = navItems("vi", nav);
  assert.deepEqual(
    items.map((i) => [i.number, i.label, i.href]),
    [
      ["01", "Giới thiệu", "/vi/gioi-thieu"],
      ["02", "Lĩnh vực & Dịch vụ", "/vi/linh-vuc-dich-vu"],
      ["03", "Dự án & Sự kiện", "/vi/du-an-su-kien"],
      ["04", "Hợp tác & Liên hệ", "/vi/hop-tac-lien-he"],
    ],
  );
  assert.ok(!items.some((i) => i.href.includes("mang-luoi")));
});
