import assert from "node:assert/strict";
import { test } from "node:test";
import { headerTheme } from "./header-theme.ts";

test("the header takes the ground of the section under it", () => {
  assert.equal(headerTheme("cobalt"), "cobalt");
  assert.equal(headerTheme("ivory"), "ivory");
});

test("sections that are not rebuilt yet still get a readable header", () => {
  assert.equal(headerTheme("dark"), "cobalt");
  for (const old of ["light", "mauve", "", undefined])
    assert.equal(headerTheme(old), "ivory");
});
