import { test } from "node:test";
import assert from "node:assert/strict";
import { fieldTone } from "./field-tone.ts";

test("each field has the color of its poster", () => {
  assert.deepEqual(
    [
      "thiet-ke-ung-dung",
      "kien-truc-do-thi",
      "thu-cong-my-nghe",
      "nghe-thuat-bieu-dien",
      "my-thuat-thi-giac",
    ].map(fieldTone),
    ["cobalt", "jade", "vermilion", "amber", "cyan"],
  );
  assert.equal(fieldTone("linh-vuc-moi"), "cobalt");
});
