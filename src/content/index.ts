import "server-only";
import { parse } from "yaml";

// Interim (issue #99): only the footer's site.yaml remains while v2's content model
// (SPEC Part 2, issue #100) replaces the v1 files.
export type Localized<T = string> = { vi: T; en: T };

/** Accent colors a text mark can set on a word: `{gold:word}` (src/features/home/rich-text.tsx). */
export const tones = [
  "navy",
  "red",
  "gold",
  "lime",
  "frosted",
  "mauve",
  "cyan",
] as const;
export type Tone = (typeof tones)[number];

export interface Pages {
  site: {
    brand: Localized;
    designation: Localized;
    fullName: Localized;
    tagline: Localized;
    motto: Localized;
    mottoShort: Localized;
    contact: {
      address: Localized<string[]>;
      hours: Localized<string[]>;
      phone: string;
      email: string;
    };
    credits: Localized;
    madeBy: Localized;
  };
}

// Bundled as text (next.config.ts rule), so `next dev` reloads content when a YAML file
// changes; files read with fs at runtime are not watched. Read `.default` per module:
// the glob's `import: "default"` option yields undefined in `next build` (Next 16.4).
const files = import.meta.glob<{ default: string }>("/data/**/*.yaml", {
  query: "?raw",
  eager: true,
});
const read = (file: string): unknown => {
  const text = files[`/data/${file}`]?.default;
  if (text === undefined) throw new Error(`data/${file} is missing`);
  return parse(text);
};

const pages = { site: read("site.yaml") } as unknown as Pages;

const isEmpty = (v: unknown) => {
  const parts = Array.isArray(v) ? v : [v];
  return (
    parts.length === 0 || parts.some((p) => typeof p !== "string" || !p.trim())
  );
};

// Runs when the module loads, so a bad YAML edit fails `next build`.
function validate(): string[] {
  const errors: string[] = [];
  const walk = (where: string, value: unknown): void => {
    if (!value || typeof value !== "object") return;
    if ("vi" in value) {
      const text = value as Localized<unknown>;
      if (isEmpty(text.vi)) errors.push(`${where}: empty "vi"`);
      return;
    }
    for (const [k, v] of Object.entries(value)) walk(`${where}.${k}`, v);
  };
  for (const [name, page] of Object.entries(pages)) walk(name, page);
  return errors;
}

const errors = validate();
if (errors.length)
  throw new Error(`data/ content is invalid:\n- ${errors.join("\n- ")}`);

export const getPage = <K extends keyof Pages>(name: K): Pages[K] =>
  pages[name];
