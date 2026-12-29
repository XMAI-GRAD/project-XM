import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

const dirs = [
  "src/features/about/",
  "src/features/home/",
  "src/features/home/v2/",
  "src/components/brand/",
  "src/components/brand/art/",
  "src/components/site-header/",
  "src/components/site-footer/",
];

const skipped = new Set(["src/features/home/v2/field-art.ts"]);

const scanned: string[] = [
  ...dirs.flatMap((dir) =>
    existsSync(dir)
      ? readdirSync(dir, { withFileTypes: true })
          .filter((entry) => entry.isFile())
          .map((entry) => `${dir}${entry.name}`)
          .filter((file) => /\.(ts|tsx|css)$/.test(file))
          .filter((file) => !file.endsWith(".test.ts"))
          .filter((file) => !skipped.has(file))
      : [],
  ),
  "src/app/[lang]/page.tsx",
];

const colors =
  "navy|seashell|frosted-blue|dark-cyan|brick-red|sunflower-gold|lime|mauve";

const patterns: RegExp[] = [
  new RegExp(`--(${colors})`),
  new RegExp(
    `\\b(bg|text|border|fill|stroke|outline|ring|decoration|from|to|via)-(${colors})\\b`,
  ),
  /#[0-9a-f]{6}\b/i,
  /features\/home\/art|OVERSHOOT_EASE/,
];

const relativeImport = /from "\.\.?\/(art|glyphs)"/;

const offendersIn = (file: string) => {
  const lines = readFileSync(file, "utf8").split("\n");
  const rules = file.startsWith("src/components/brand/")
    ? patterns
    : [...patterns, relativeImport];
  const found: string[] = [];
  lines.forEach((line, index) => {
    for (const rule of rules) {
      const global = new RegExp(rule.source, rule.flags.replace("g", "") + "g");
      for (const match of line.matchAll(global))
        found.push(`${file}:${index + 1}: ${match[0]}`);
    }
  });
  return found;
};

test("Home, Giới thiệu and the shell use nothing from the old design", () => {
  const offenders = scanned.flatMap(offendersIn);
  assert.deepEqual(offenders, []);
});

test("the scan reads the files it should", () => {
  assert.ok(scanned.includes("src/features/about/about-page.tsx"));
  assert.ok(scanned.includes("src/features/home/home.module.css"));
  assert.ok(scanned.includes("src/features/home/v2/hero.tsx"));
  assert.ok(scanned.includes("src/components/site-header/site-header.tsx"));
  assert.ok(scanned.includes("src/app/[lang]/page.tsx"));
});

test("the custom cursor is gone", () => {
  assert.equal(existsSync("public/cursor.svg"), false);
  const css = readFileSync("src/app/globals.css", "utf8");
  assert.doesNotMatch(css, /cursor\.svg|cursor:\s*(url|pointer|text)/);
});
