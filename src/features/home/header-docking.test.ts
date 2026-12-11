import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { resolveUnscaledSize } from "./header-docking.ts";

describe("header-docking", () => {
  it("resolves untransformed CSS width/height for a scaled link and falls back cleanly", () => {
    // Even when link is scaled to 0.293x (rect=85.3), computed CSS width/height stay unscaled (200x85.3)
    assert.deepEqual(
      resolveUnscaledSize({
        cssWidth: "200px",
        cssHeight: "85.3px",
        fallbackWidth: 200,
        fallbackHeight: 85.3,
      }),
      { width: 200, height: 85.3 },
    );
    // Fallback when CSS returns "auto" or empty
    assert.deepEqual(
      resolveUnscaledSize({
        cssWidth: "auto",
        cssHeight: "",
        fallbackWidth: 200,
        fallbackHeight: 85.3,
      }),
      { width: 200, height: 85.3 },
    );
  });
});
