import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
const dir = new URL("./art/", import.meta.url);
const files = existsSync(dir)
  ? readdirSync(dir).filter((f) => f.endsWith(".tsx"))
  : [];
const read = (name: string) =>
  readFileSync(new URL(`${name}.tsx`, dir), "utf8");
const count = (name: string, pattern: RegExp) =>
  [...read(name).matchAll(pattern)].length;
const layers = (name: string) =>
  [...read(name).matchAll(/data-layer="([^"]+)"/g)].map((m) => m[1]);

test("every drawing of the designer's set exists", () => {
  assert.equal(files.length, 82);
});

test("drawings use token colors, no id except one gradient, and served photos", () => {
  const css = readFileSync("src/app/globals.css", "utf8");
  assert.ok(files.length);
  for (const file of files) {
    const source = readFileSync(new URL(file, dir), "utf8");
    assert.doesNotMatch(source, /#[0-9a-f]{3,8}\b/i, file);
    if (file !== "chevron-bar.tsx") assert.doesNotMatch(source, /\sid="/, file);
    for (const [, name] of source.matchAll(/var\((--[\w-]+)\)/g))
      assert.ok(css.includes(`${name}:`), `${file}: ${name} is not a token`);
    for (const [, src] of source.matchAll(/"(\/[\w/-]+\.webp)"/g))
      assert.ok(existsSync(`public${src}`), `${file}: public${src}`);
  }
});

test("no shape or layer is lost", () => {
  const shapes = {
    "logo-compact": 21,
    "logo-wordmark": 37,
    "network-wide": 115,
    "network-tall": 103,
    "mandala-vivid": 110,
    "mandala-cobalt": 57,
    figures: 336,
    collaborate: 94,
    groups: 10,
    functions: 3,
    "partner-ha-noi": 4,
    "partner-bao-tang-ha-noi": 37,
    "partner-bureau-of-accreditation": 32,
    "partner-ktsvn": 9,
    "partner-british-council": 1,
    "partner-un-habitat": 26,
    "partner-unesco": 12,
  };
  for (const [name, n] of Object.entries(shapes))
    assert.equal(count(name, /<path/g), n, name);
  assert.deepEqual(layers("network-wide"), [
    "roof",
    "base",
    "nodes",
    "links",
    "people",
    "matrix-1",
    "matrix-2",
  ]);
  // Print (QC p. 1) has the lower matrix behind the base; the set's file has it in front.
  assert.deepEqual(layers("network-tall"), [
    "matrix-2",
    "roof",
    "base",
    "nodes",
    "links",
    "people",
    "matrix-1",
  ]);
  assert.deepEqual(layers("field-thu-cong-my-nghe"), [
    "base",
    "accent-1",
    "accent-2",
    "backing",
    "photo",
    "roof",
  ]);
  // The badges are placed as separate elements (Task 11).
  assert.deepEqual(layers("milestones"), ["line", "label-gaps", "ends"]);
});

test("the wordmark and the header logo have the same 17 letters", () => {
  const letters = (name: string) =>
    [...read(name).matchAll(/data-letter="(\d+)"/g)].map((m) => Number(m[1]));
  const all = Array.from({ length: 17 }, (_, i) => i);
  assert.deepEqual(letters("logo-wordmark"), all);
  // The last E of CREATIVE is two paths in the compact logo.
  assert.deepEqual(letters("logo-compact"), [...all.slice(0, 15), 14, 15, 16]);
  assert.equal(count("logo-wordmark", /data-tagline/g), 20);
  // Below 640 px the mark lands on the symbol instead.
  for (const logo of ["logo-compact", "logo-symbol"])
    assert.equal(count(logo, /data-tier="(roof|middle|base)"/g), 3, logo);
});
