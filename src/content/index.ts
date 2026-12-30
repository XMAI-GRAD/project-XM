import "server-only";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";
import {
  contentFiles,
  type Content,
  type Field,
  type Project,
  type Space,
  type Status,
} from "./types.ts";
import { noBreakAll } from "./no-break.ts";
import { validateContent } from "./validate.ts";

export * from "./types.ts";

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

// No-break spaces keep compound words whole on every page (DESIGN.md 2.D).
const content = noBreakAll(
  Object.fromEntries(contentFiles.map((name) => [name, read(`${name}.yaml`)])),
) as unknown as Content;

// public/ isn't shipped with the deployed functions (next.config.ts), so file checks
// and warnings run in dev and `next build` only.
const buildOrDev =
  process.env.NODE_ENV !== "production" ||
  process.env.NEXT_PHASE === "phase-production-build";

// Runs when the module loads, so a bad YAML edit fails `next build`.
const errors = validateContent(
  content,
  buildOrDev
    ? (src) => existsSync(join(process.cwd(), "public", src))
    : undefined,
);
if (errors.length)
  throw new Error(`data/ content is invalid:\n- ${errors.join("\n- ")}`);

const sampleCount = content.spaces.items.filter((s) => s.sample).length;
if (sampleCount && buildOrDev)
  console.warn(
    `data/spaces.yaml: ${sampleCount} sample spaces (placeholders until the roster arrives).`,
  );

/** Page copy, typed per page. */
export interface Pages {
  site: Content["site"];
  home: Content["home"];
  about: Content["about"];
  sectors: Pick<Content["fields"], "title" | "subtitle" | "partA"> & {
    services: Omit<Content["services"], "items">;
  };
  projects: Omit<Content["projects"], "items">;
  collaborate: Content["collaborate"];
}

const { items: fieldItems, ...fieldsPage } = content.fields;
const { items: serviceItems, ...servicesPage } = content.services;
const { items: projectItems, ...projectsPage } = content.projects;
const pages: Pages = {
  site: content.site,
  home: content.home,
  about: content.about,
  sectors: { ...fieldsPage, services: servicesPage },
  projects: projectsPage,
  collaborate: content.collaborate,
};

export const getPage = <K extends keyof Pages>(name: K): Pages[K] =>
  pages[name];

/** The five fields, in file order (01–05). */
export const getFields = (): Field[] => fieldItems;
export const getField = (slug: string) =>
  fieldItems.find((f) => f.slug === slug);

export const getServices = () => serviceItems;

export const getSpaces = (): Space[] => content.spaces.items;

/** The points on Home's map, and the site they are credited to. */
export const getMap = () => content.map;

/** Newest first by start date; undated items follow, in file order. */
const byDate = [...projectItems].sort((a, b) =>
  a.date && b.date
    ? b.date.localeCompare(a.date)
    : a.date
      ? -1
      : b.date
        ? 1
        : 0,
);
export const getProjects = (filter?: {
  field?: string;
  status?: Status;
}): Project[] =>
  byDate.filter(
    (p) =>
      (!filter?.field || p.fields.includes(filter.field)) &&
      (!filter?.status || p.status === filter.status),
  );
export const getProject = (slug: string) =>
  projectItems.find((p) => p.slug === slug);
/** Home's three featured projects, in their `featured` order. */
export const getFeaturedProjects = (): Project[] =>
  projectItems
    .filter((p) => p.featured !== undefined)
    .sort((a, b) => a.featured! - b.featured!);

export const getMedia = () => content.media;

/** Valid slugs: check every user-supplied slug against these. */
export const fieldSlugs: ReadonlySet<string> = new Set(
  fieldItems.map((f) => f.slug),
);
export const spaceSlugs: ReadonlySet<string> = new Set(
  content.spaces.items.map((s) => s.slug),
);
export const projectSlugs: ReadonlySet<string> = new Set(
  projectItems.map((p) => p.slug),
);
