// The build checks of SPEC Part 2, as a pure function so tests can run them without
// the bundler. index.ts calls it when content loads; any error fails `next build`.
import {
  formFieldTypes,
  projectKinds,
  roofs,
  statuses,
  type Content,
  type Photo,
} from "./types.ts";

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** A real YYYY-MM-DD day: round-trips, so 2026-02-31 fails instead of rolling over. */
export const isDate = (d: unknown): d is string =>
  typeof d === "string" &&
  /^\d{4}-\d{2}-\d{2}$/.test(d) &&
  new Date(Date.parse(d) || 0).toISOString().slice(0, 10) === d;

const includes = <T extends string>(list: readonly T[], value: unknown) =>
  (list as readonly unknown[]).includes(value);

/**
 * Every problem in the content, as readable lines. `fileExists` checks a public/ path
 * (e.g. "/fields/x.jpg"); leave it out to skip file checks (they run in dev and build).
 */
export function validateContent(
  c: Content,
  fileExists?: (src: string) => boolean,
): string[] {
  const errors: string[] = [];
  const fail = (line: string) => errors.push(line);

  // Text: no empty strings anywhere (an optional field is left out, not left blank).
  const walk = (where: string, value: unknown): void => {
    if (typeof value === "string") {
      if (!value.trim()) fail(`${where}: empty text`);
    } else if (Array.isArray(value))
      value.forEach((v, i) => walk(`${where}[${i}]`, v));
    else if (value && typeof value === "object")
      for (const [k, v] of Object.entries(value)) walk(`${where}.${k}`, v);
  };
  for (const [name, file] of Object.entries(c)) walk(name, file);

  // Lists of text (paragraphs, examples…) hold only text. An unquoted line with ": " in
  // it, such as "(tiêu biểu: …)", parses as a mapping instead and can't be rendered.
  const texts = (where: string, list: unknown) => {
    if (list === undefined) return;
    if (!Array.isArray(list)) return fail(`${where}: must be a list`);
    list.forEach((v, i) => {
      if (typeof v !== "string")
        fail(
          `${where}[${i}]: must be text (put a line containing ": " in quotes)`,
        );
    });
  };
  const file = (where: string, src: string | undefined) => {
    if (src && fileExists && !fileExists(src))
      fail(`${where}: missing file public${src}`);
  };
  const photo = (where: string, p: Photo | undefined) => {
    if (!p) return;
    file(where, p.src);
    if (!(p.width > 0 && p.height > 0))
      fail(`${where}: width and height must be positive`);
    const { source } = p;
    if (!source) return;
    for (const url of [source.url, source.license?.url])
      if (url !== undefined && !url.startsWith("https://"))
        fail(`${where}: source links must be https URLs`);
    if (source.url && !source.license)
      fail(`${where}: a photo from the web needs its license`);
    if (source.url && !source.author)
      fail(`${where}: a photo from the web needs its author`);
  };
  const unique = (where: string, values: string[], what: string) => {
    const seen = new Set<string>();
    for (const v of values) {
      if (seen.has(v)) fail(`${where}: duplicate ${what} "${v}"`);
      seen.add(v);
    }
  };
  const slugs = (where: string, values: string[]) => {
    unique(where, values, "slug");
    for (const v of values)
      if (!slugPattern.test(v))
        fail(`${where}: slug "${v}" must be kebab-case without diacritics`);
  };

  // Fields
  const fields = c.fields.items;
  slugs(
    "fields",
    fields.map((f) => f.slug),
  );
  unique(
    "fields",
    fields.map((f) => f.code),
    "code",
  );
  unique(
    "fields",
    fields.map((f) => f.roof),
    "roof",
  );
  const fieldSlugs = new Set(fields.map((f) => f.slug));
  const aboutRoofs = new Set(c.about.roofs.items.map((r) => r.slug));
  for (const f of fields) {
    if (!includes(roofs, f.roof))
      fail(`fields ${f.slug}: roof must be one of ${roofs.join(", ")}`);
    else if (!aboutRoofs.has(f.roof))
      fail(`fields ${f.slug}: roof "${f.roof}" isn't in about.roofs`);
    photo(`fields ${f.slug} image`, f.image);
    texts(`fields ${f.slug} body`, f.body);
    texts(`fields ${f.slug} examples`, f.examples);
  }
  texts("about.intro", c.about.intro);
  for (const r of c.about.roofs.items)
    if (!includes(roofs, r.slug))
      fail(`about.roofs: "${r.slug}" must be one of ${roofs.join(", ")}`);
  unique("about.roofs", [...c.about.roofs.items.map((r) => r.slug)], "roof");

  const fieldRefs = (where: string, refs: string[]) => {
    for (const ref of refs)
      if (!fieldSlugs.has(ref)) fail(`${where}: "${ref}" is not a field`);
  };

  // Spaces
  const spaces = c.spaces.items;
  slugs(
    "spaces",
    spaces.map((s) => s.slug),
  );
  for (const s of spaces) {
    fieldRefs(`spaces ${s.slug}`, s.fields);
    photo(`spaces ${s.slug} image`, s.image);
  }

  // Home's map: [latitude, longitude], in or around Hà Nội
  if (!c.map.source.url.startsWith("https://"))
    fail("map.source: url must start with https://");
  photo("map.picture", c.map.picture);
  for (const { name, at } of c.map.items) {
    const [lat, lng] = Array.isArray(at) ? at : [NaN, NaN];
    if (!(lat > 20.5 && lat < 21.5 && lng > 105.2 && lng < 106.5))
      fail(`map "${name}": at must be [latitude, longitude] around Hà Nội`);
  }

  // Projects
  const projects = c.projects.items;
  slugs(
    "projects",
    projects.map((p) => p.slug),
  );
  for (const p of projects) {
    const where = `projects ${p.slug}`;
    if (!includes(projectKinds, p.kind))
      fail(`${where}: kind must be ${projectKinds.join(" or ")}`);
    if (!includes(statuses, p.status))
      fail(`${where}: status must be one of ${statuses.join(", ")}`);
    fieldRefs(where, p.fields);
    if (p.date !== undefined && !isDate(p.date))
      fail(`${where}: date must be YYYY-MM-DD`);
    if (
      p.endDate !== undefined &&
      !(isDate(p.endDate) && p.date !== undefined && p.endDate >= p.date)
    )
      fail(`${where}: endDate must be YYYY-MM-DD, after a date`);
    p.images.forEach((img, i) => photo(`${where} images[${i}]`, img));
    texts(`${where} body`, p.body);
    texts(
      `${where} sections`,
      p.sections?.flatMap(({ title, body }) => [title, body]),
    );
    texts(`${where} partners`, p.partners);
    texts(`${where} titleLines`, p.titleLines);
    if (p.titleLines && p.titleLines.join(" ") !== p.title)
      fail(`${where}: titleLines must join into the title`);
  }
  const featured = projects
    .filter((p) => p.featured !== undefined)
    .map((p) => p.featured)
    .sort();
  if (featured.join() !== "1,2,3")
    fail(
      `projects: featured must be 1, 2 and 3, once each (found ${featured.join(", ") || "none"})`,
    );
  for (const s of statuses)
    if (!c.projects.statuses[s]) fail(`projects.statuses: missing "${s}"`);

  // Home copy that sits on a drawing: each item has its own place, so counts are fixed.
  const exactly = (where: string, list: unknown[], n: number, what: string) => {
    if (list.length !== n)
      fail(`${where}: needs exactly ${n} ${what} (found ${list.length})`);
  };
  const { hero, functions, network } = c.home;
  texts("home.hero.title", hero.title);
  texts("home.functions.title", functions.title);
  texts("home.projects.title", c.home.projects.title);
  texts("home.network.title", network.title);
  exactly("home.hero.title", hero.title, 2, "lines");
  exactly("home.network.groups", network.groups, 6, "groups");
  exactly("home.network.figures", network.figures, 3, "figures");
  exactly("home.functions.items", functions.items, 3, "functions");
  file("home.functions.video", functions.video.src);
  photo("home.functions.video poster", functions.video.poster);

  // Media
  file("media.video", c.media.video.src);
  photo("media.video poster", c.media.video.poster);
  c.media.talks.forEach((t, i) => {
    photo(`media.talks[${i}] image`, t.image);
    if (t.recording?.startsWith("/")) file(`media.talks[${i}]`, t.recording);
  });
  c.media.pressPhotos.forEach((p, i) => photo(`media.pressPhotos[${i}]`, p));

  // About copy and artwork
  texts("about.heading", c.about.heading);
  exactly("about.heading", c.about.heading, 2, "lines");
  exactly("about.timeline.items", c.about.timeline.items, 6, "milestones");
  texts("about.governance.title", c.about.governance.title);
  exactly("about.governance.title", c.about.governance.title, 2, "lines");
  exactly("about.operators.items", c.about.operators.items, 4, "operators");
  c.about.operators.items.forEach((operator, i) => {
    const where = `about.operators.items[${i}]`;
    if (!operator.image?.src || !operator.image.alt)
      fail(`${where}: missing image or alt text`);
    photo(where, operator.image);
    const isLocalCredit = operator.source === operator.image?.src;
    if (
      !operator.credit ||
      !operator.source ||
      (!isLocalCredit && !operator.source.startsWith("https://"))
    )
      fail(`${where}: needs an image source and credit`);
    if (
      operator.license &&
      operator.license !== "https://creativecommons.org/licenses/by/2.0/"
    )
      fail(`${where}: license must match the CC BY 2.0 credit`);
  });

  // Published files have one destination. Omit both until a link is public.
  c.about.downloads.forEach((d, i) => {
    const where = `about.downloads[${i}]`;
    if (!d.description) fail(`${where}: missing description`);
    if (d.file && d.driveUrl) fail(`${where}: choose file or driveUrl`);
    if (d.file && !/^\/downloads\/[\w-]+\.pdf$/i.test(d.file))
      fail(`${where}: file must be a PDF in /downloads/`);
    if (
      d.driveUrl &&
      !/^https:\/\/drive\.google\.com\/file\/d\/[\w-]+(?:\/view)?(?:\?[^\s#]*)?$/.test(
        d.driveUrl,
      )
    )
      fail(`${where}: expected a Google Drive file link`);
    file(where, d.file);
  });

  // Collaboration flows
  const flows = c.collaborate.flows;
  unique(
    "collaborate.flows",
    flows.map((f) => f.code),
    "code",
  );
  slugs(
    "collaborate.flows",
    flows.map((f) => f.slug),
  );
  for (const flow of flows) {
    const names = flow.steps.flatMap((s) => s.fields.map((f) => f.name));
    unique(`collaborate ${flow.slug}`, names, "field name");
    for (const step of flow.steps)
      for (const f of step.fields) {
        const where = `collaborate ${flow.slug} ${f.name}`;
        if (!includes(formFieldTypes, f.type))
          fail(`${where}: type must be one of ${formFieldTypes.join(", ")}`);
        if (
          f.type === "select" &&
          f.options !== "fields" &&
          !(Array.isArray(f.options) && f.options.length)
        )
          fail(`${where}: a select needs options (a list, or "fields")`);
      }
  }

  return errors;
}
