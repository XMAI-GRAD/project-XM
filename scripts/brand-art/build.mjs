// Turns the designer's SVG set into React components under src/components/brand/art.
// Usage: node scripts/brand-art/build.mjs <designer set folder>
import { execFileSync } from "node:child_process";
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";
import { fileURLToPath } from "node:url";
import { colours, entries, photos } from "./manifest.mjs";

const SET = process.argv[2];
if (!SET)
  throw new Error(
    "usage: node scripts/brand-art/build.mjs <designer set folder>",
  );
const ART = new URL("../../src/components/brand/art/", import.meta.url);
const PUBLIC = new URL("../../public/", import.meta.url);

const SVGO_CONFIG = `export default { floatPrecision: 2, multipass: true, plugins: [ { name: "preset-default", params: { overrides: { cleanupIds: false, collapseGroups: false, mergePaths: false, convertColors: false, moveElemsAttrsToGroup: false, moveGroupAttrsToElems: false, removeHiddenElems: false } } } ] };\n`;
const cfgDir = mkdtempSync(join(tmpdir(), "brand-art-"));
const cfgFile = join(cfgDir, "svgo.config.mjs");
writeFileSync(cfgFile, SVGO_CONFIG);

const LOGO_PATHS = {
  "logo-compact": 21,
  "logo-symbol": 3,
  "logo-wordmark": 37,
};

const pascal = (name) =>
  name
    .split("-")
    .map((p) => p[0].toUpperCase() + p.slice(1))
    .join("");
const camel = (name) => name.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const layersOf = (svg) =>
  [...svg.matchAll(/data-layer="([^"]+)"/g)].map((m) => m[1]);
const pathCount = (svg) => (svg.match(/<path\b/g) || []).length;

// Removes every <g> whose data-layer starts with prefix, matching nested <g> by depth.
function dropLayers(svg, prefix) {
  let out = svg;
  for (;;) {
    let hit = null;
    for (const m of out.matchAll(/<g\b[^>]*>/g)) {
      if (m[0].includes(`data-layer="${prefix}`)) {
        hit = m;
        break;
      }
    }
    if (!hit) return out;
    const start = hit.index;
    const openEnd = start + hit[0].length;
    if (hit[0].endsWith("/>")) {
      out = out.slice(0, start) + out.slice(openEnd);
      continue;
    }
    let depth = 1;
    let end = -1;
    for (const m of out.slice(openEnd).matchAll(/<(\/?)g\b[^>]*?(\/?)>/g)) {
      if (m[1]) depth -= 1;
      else if (!m[2]) depth += 1;
      if (depth === 0) {
        end = openEnd + m.index + m[0].length;
        break;
      }
    }
    if (end < 0) throw new Error(`unclosed <g> for ${prefix}`);
    out = out.slice(0, start) + out.slice(end);
  }
}

// Moves one layer behind all others, where the set's file stacks it differently from print.
function sendToBack(svg, layer) {
  const group = new RegExp(`<g\\b[^>]*data-layer="${layer}"[^>]*>.*?</g>`, "s");
  const hit = group.exec(svg);
  if (!hit || /<g\b/.test(hit[0].slice(2)))
    throw new Error(`no flat layer ${layer}`);
  return svg
    .replace(hit[0], "")
    .replace(/<svg\b[^>]*>/, (root) => root + hit[0]);
}

// Logo paths carry data-tagline or data-letter/data-tier so the header and
// wordmark can animate single letters. Indices are checked by path count.
function logoAttrs(name, i) {
  if (name === "logo-compact") {
    if (i <= 13) return ` data-letter="${i}"`;
    if (i === 14 || i === 15) return ' data-letter="14"';
    if (i === 16) return ' data-letter="15"';
    if (i === 17) return ' data-letter="16"';
    return ` data-tier="${["roof", "base", "middle"][i - 18]}"`;
  }
  if (name === "logo-symbol")
    return ` data-tier="${["roof", "base", "middle"][i]}"`;
  // logo-wordmark
  if (i <= 19) return ' data-tagline=""';
  return ` data-letter="${i - 20}"`;
}

function jsxAttr(file, key, value) {
  if (key === "href") {
    const served = photos[value];
    if (!served) throw new Error(`${file}: unknown href ${value}`);
    return `href={eager ? "${served}" : undefined} data-href={eager ? undefined : "${served}"}`;
  }
  if (key.includes(":") || key === "style" || key === "class")
    throw new Error(`${file}: attribute ${key} is not allowed`);
  if (
    (key === "fill" || key === "stroke") &&
    value !== "none" &&
    !/^(var\(--[\w-]+\)|url\(#[\w-]+\))$/.test(value)
  )
    throw new Error(`${file}: ${key}="${value}" is neither none nor a token`);
  if (key.startsWith("data-") || key.startsWith("aria-"))
    return `${key}="${value}"`;
  return `${camel(key)}="${value}"`;
}

function convert(entry) {
  const file = entry.src;
  const source = readFileSync(join(SET, entry.src), "utf8");
  const sourceClean = entry.dropLayers
    ? dropLayers(source, entry.dropLayers)
    : source;

  const optimised = execFileSync(
    "npx",
    [
      "--yes",
      "svgo@4",
      "--config",
      cfgFile,
      "-i",
      join(SET, entry.src),
      "-o",
      "-",
    ],
    { encoding: "utf8", maxBuffer: 1 << 28 },
  );
  const svg = entry.dropLayers
    ? dropLayers(optimised, entry.dropLayers)
    : optimised;

  // Safety: SVGO must keep every path and every layer, in the same order.
  if (pathCount(sourceClean) !== pathCount(svg))
    throw new Error(
      `${file}: path count changed ${pathCount(sourceClean)} -> ${pathCount(svg)}`,
    );
  if (JSON.stringify(layersOf(sourceClean)) !== JSON.stringify(layersOf(svg)))
    throw new Error(`${file}: data-layer list changed`);

  const root = /<svg\b([^>]*)>/.exec(svg);
  const viewBox = root && /viewBox="([^"]+)"/.exec(root[1]);
  if (!viewBox) throw new Error(`${file}: no viewBox`);

  const stacked = entry.back ? sendToBack(svg, entry.back) : svg;
  let body = stacked.slice(
    root.index + root[0].length,
    stacked.lastIndexOf("</svg>"),
  );
  if (!entry.gradient) body = body.replace(/\sid="[^"]*"/g, "");
  body = body.replace(/\sxmlns="[^"]*"/g, "");
  if (
    /<!--|<\?|<!\[CDATA|<style|<text/.test(body) ||
    (!entry.gradient && /<defs/.test(body))
  )
    throw new Error(`${file}: unsupported markup`);

  body = body.replace(/#[0-9a-fA-F]+\b/g, (hex) => {
    const token = colours[hex.toLowerCase()];
    if (!token) throw new Error(`${file}: unknown colour ${hex}`);
    return token;
  });
  if (!entry.gradient && /url\(/.test(body))
    throw new Error(`${file}: url() is not supported`);

  if (entry.name in LOGO_PATHS) {
    if (pathCount(body) !== LOGO_PATHS[entry.name])
      throw new Error(`${file}: expected ${LOGO_PATHS[entry.name]} paths`);
    let i = -1;
    body = body.replace(/<path\b/g, () => {
      i += 1;
      return `<path${logoAttrs(entry.name, i)}`;
    });
  }

  body = body.replace(
    /<([a-zA-Z][\w-]*)((?:\s+[^\s=/>]+="[^"]*")*)\s*(\/?)>/g,
    (_, tag, attrs, slash) => {
      const parts = [...attrs.matchAll(/\s+([^\s=/>]+)="([^"]*)"/g)].map(
        ([, k, v]) => jsxAttr(file, k, v),
      );
      return `<${tag}${parts.map((p) => ` ${p}`).join("")}${slash}>`;
    },
  );
  body = body.trim();

  const hasPhoto = /<image\b/.test(body);
  const component = `${pascal(entry.name)}Art`;
  const signature = hasPhoto
    ? "({ eager, ...props }: ArtProps)"
    : "(props: ArtProps)";
  return `// Generated by scripts/brand-art/build.mjs from ${file}. Do not edit.
import type { ArtProps } from "../art-props";

export function ${component}${signature} {
  return (
    <svg viewBox="${viewBox[1]}" aria-hidden="true" focusable="false" {...props}>
      ${body}
    </svg>
  );
}
`;
}

mkdirSync(ART, { recursive: true });
for (const entry of entries) {
  writeFileSync(new URL(`${entry.name}.tsx`, ART), convert(entry));
}
execFileSync("pnpm", ["exec", "prettier", "--write", fileURLToPath(ART)], {
  stdio: "inherit",
});

// Photos: copy the designer's webp files byte for byte to their served path.
for (const [href, served] of Object.entries(photos)) {
  const dest = new URL(`.${served}`, PUBLIC);
  mkdirSync(new URL(".", dest), { recursive: true });
  copyFileSync(join(SET, "halftone", basename(href)), dest);
}
console.log(
  `wrote ${entries.length} drawings and ${Object.keys(photos).length} photos`,
);
