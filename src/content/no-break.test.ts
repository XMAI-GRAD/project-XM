import { strict as assert } from "node:assert";
import { test } from "node:test";
import { noBreak, noBreakAll } from "./no-break.ts";

const shown = (text: string) => noBreak(text).replaceAll("\u00a0", "_");

test("compound words, names and pairs stay whole", () => {
  assert.equal(
    shown("Brand Guideline · biểu trưng, màu sắc và kiểu chữ"),
    "Brand_Guideline · biểu_trưng, màu_sắc và kiểu_chữ",
  );
  assert.equal(
    shown("Hà Nội — điểm hẹn kết nối công – tư và Đồng hành"),
    "Hà_Nội_— điểm_hẹn kết_nối công_–_tư và Đồng_hành",
  );
});

test("a number keeps its noun and & starts a line", () => {
  assert.equal(shown("Mạng lưới 128 Không gian"), "Mạng_lưới 128_Không_gian");
  assert.equal(shown("Kiến trúc & Đô thị"), "Kiến_trúc &_Đô_thị");
  assert.equal(shown("từ tháng 12/2024, lần 6"), "từ tháng_12/2024, lần_6");
  assert.equal(shown("tại mùa 2024"), "tại mùa_2024");
});

test("other values pass through", () => {
  assert.deepEqual(noBreakAll({ a: ["tọa đàm", 1, true], b: undefined }), {
    a: ["tọa\u00a0đàm", 1, true],
    b: undefined,
  });
});
