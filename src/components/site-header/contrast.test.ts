import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const css = readFileSync(
  "src/components/site-header/site-header.module.css",
  "utf8",
);
const globals = readFileSync("src/app/globals.css", "utf8");

const token = (name: string) => {
  const match = globals.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6});`));
  assert.ok(match, `--${name} hex token missing in globals.css`);
  return match[1];
};

const navNumberOpacity = () => {
  const rule = css.match(/\.navNumber\s*\{([^}]*)\}/);
  assert.ok(rule, ".navNumber rule missing");
  const match = rule[1].match(/opacity:\s*([\d.]+)/);
  assert.ok(match, ".navNumber has no opacity");
  return Number(match[1]);
};

const channels = (hex: string) =>
  [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

const luminance = (hex: string) =>
  channels(hex)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);

const blend = (fg: string, bg: string, alpha: number) => {
  const mixed = channels(fg).map(
    (c, i) => alpha * c + (1 - alpha) * channels(bg)[i],
  );
  return (
    "#" +
    mixed
      .map((c) =>
        Math.round(c * 255)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
};

const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

test(".navNumber meets WCAG AA 4.5:1 on the ivory header", () => {
  const ivory = token("ivory");
  const shown = blend(token("cobalt-700"), ivory, navNumberOpacity());
  const ratio = contrast(shown, ivory);
  assert.ok(
    ratio >= 4.5,
    `contrast ${ratio.toFixed(2)}:1 (${shown} on ${ivory}) is below 4.5:1`,
  );
});

test(".navNumber meets WCAG AA 4.5:1 on the cobalt header", () => {
  const cobalt = token("cobalt-500");
  const shown = blend(token("ivory"), cobalt, navNumberOpacity());
  const ratio = contrast(shown, cobalt);
  assert.ok(
    ratio >= 4.5,
    `contrast ${ratio.toFixed(2)}:1 (${shown} on ${cobalt}) is below 4.5:1`,
  );
});
