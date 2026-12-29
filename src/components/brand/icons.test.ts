import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

const PNG_SIGNATURE = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);

const bytes = (path: string) => {
  assert.ok(existsSync(path), `${path} is missing`);
  return readFileSync(path);
};

const text = (path: string) => {
  assert.ok(existsSync(path), `${path} is missing`);
  return readFileSync(path, "utf8");
};

const pngSize = (buf: Buffer) => ({
  width: buf.readUInt32BE(16),
  height: buf.readUInt32BE(20),
});

const icoEntries = (buf: Buffer) => {
  assert.equal(buf.readUInt16LE(0), 0, "ICO reserved field is not 0");
  assert.equal(buf.readUInt16LE(2), 1, "file is not an ICO");
  const count = buf.readUInt16LE(4);
  return Array.from({ length: count }, (_, i) => {
    const at = 6 + i * 16;
    const size = buf.readUInt32LE(at + 8);
    const offset = buf.readUInt32LE(at + 12);
    return {
      width: buf[at] || 256,
      data: buf.subarray(offset, offset + size),
    };
  });
};

test("favicon.ico contains 16, 32 and 48 px entries", () => {
  const widths = icoEntries(bytes("src/app/favicon.ico")).map((e) => e.width);
  for (const wanted of [16, 32, 48])
    assert.ok(
      widths.includes(wanted),
      `favicon.ico has no ${wanted} px entry (has ${widths})`,
    );
});

test("favicon.ico 16, 32 and 48 px PNG entries are RGBA", () => {
  const entries = icoEntries(bytes("src/app/favicon.ico")).filter(
    (e) =>
      [16, 32, 48].includes(e.width) &&
      e.data.subarray(0, 8).equals(PNG_SIGNATURE),
  );
  for (const entry of entries)
    assert.equal(
      entry.data[25],
      6,
      `favicon.ico ${entry.width} px PNG color type is not RGBA (6)`,
    );
});

const sizes: [string, number, number][] = [
  ["public/icons/icon-192.png", 192, 192],
  ["public/icons/icon-512.png", 512, 512],
  ["public/icons/icon-maskable-512.png", 512, 512],
  ["src/app/apple-icon.png", 180, 180],
  ["src/app/[lang]/opengraph-image.png", 1200, 630],
];

for (const [path, width, height] of sizes) {
  test(`${path} is ${width}x${height}`, () => {
    const size = pngSize(bytes(path));
    assert.deepEqual(size, { width, height });
  });
}

test("opengraph-image.alt.txt exists and is non-empty", () => {
  const alt = text("src/app/[lang]/opengraph-image.alt.txt");
  assert.ok(alt.trim().length > 0, "opengraph-image.alt.txt is empty");
  // Next puts the file into the meta tag as it is, newline included.
  assert.equal(
    alt,
    alt.trim(),
    "opengraph-image.alt.txt has a trailing newline",
  );
});

test("manifest.ts uses the light theme colors", () => {
  const source = text("src/app/manifest.ts");
  assert.doesNotMatch(source, /#0d1855|#fff6f1/i);
  const background = source.match(/background_color:\s*["']([^"']+)["']/i);
  const theme = source.match(/theme_color:\s*["']([^"']+)["']/i);
  assert.ok(background, "manifest.ts has no background_color");
  assert.ok(theme, "manifest.ts has no theme_color");
  assert.equal(background[1].toLowerCase(), "#fef0ea");
  assert.equal(theme[1].toLowerCase(), "#fef0ea");
});

test("layout.tsx sets the light themeColor and no icons metadata", () => {
  const source = text("src/app/[lang]/layout.tsx");
  assert.doesNotMatch(source, /#0d1855|#fff6f1/i);
  const theme = source.match(/themeColor:\s*["']([^"']+)["']/i);
  assert.ok(theme, "layout.tsx has no themeColor");
  assert.equal(theme[1].toLowerCase(), "#fef0ea");
  assert.doesNotMatch(source, /\bicons\s*:/);
});
