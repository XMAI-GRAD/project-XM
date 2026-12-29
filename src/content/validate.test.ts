import { strict as assert } from "node:assert";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { parse } from "yaml";
import { contentFiles, type Content } from "./types.ts";
import { isDate, validateContent } from "./validate.ts";

// The real data/ files: they must pass, and each mutation below must be caught.
const load = (): Content =>
  Object.fromEntries(
    contentFiles.map((name) => [
      name,
      parse(readFileSync(join(process.cwd(), "data", `${name}.yaml`), "utf8")),
    ]),
  ) as unknown as Content;

const errorsAfter = (mutate: (c: Content) => void) => {
  const c = load();
  mutate(c);
  return validateContent(c);
};
const caught = (errors: string[], pattern: RegExp) =>
  assert.ok(
    errors.some((e) => pattern.test(e)),
    `expected an error matching ${pattern}, got:\n${errors.join("\n")}`,
  );

test("the content in data/ is valid", () => {
  assert.deepEqual(validateContent(load()), []);
});

test("no map leftovers: spaces carry no mapPosition, no network page", () => {
  const c = load() as unknown as Record<string, unknown>;
  const spaces = (c.spaces as { items: object[] }).items;
  assert.ok(spaces.every((s) => !("mapPosition" in s)));
  assert.ok(!(contentFiles as readonly string[]).includes("network"));
  assert.ok(!existsSync(join(process.cwd(), "data", "network.yaml")));
  assert.ok(!existsSync(join(process.cwd(), "data", "map-calibration.yaml")));
});

test("isDate accepts real days only", () => {
  assert.ok(isDate("2027-01-31"));
  assert.ok(!isDate("2027-02-31"));
  assert.ok(!isDate("2027-1-3"));
  assert.ok(!isDate(20270131));
});

test("empty text fails", () => {
  caught(
    errorsAfter((c) => (c.home.hero.title[1] = "  ")),
    /home\.hero\.title\[1\]: empty text/,
  );
});

test("Home copy must fit the drawings it sits on", () => {
  caught(
    errorsAfter((c) => c.home.hero.title.pop()),
    /home\.hero\.title: needs exactly 3 lines \(found 2\)/,
  );
  caught(
    errorsAfter((c) => c.home.network.groups.push("Nhóm thứ bảy")),
    /home\.network\.groups: needs exactly 6 groups \(found 7\)/,
  );
  caught(
    errorsAfter((c) => c.home.network.figures.pop()),
    /home\.network\.figures: needs exactly 3 figures \(found 2\)/,
  );
  caught(
    errorsAfter((c) => c.home.functions.items.pop()),
    /home\.functions\.items: needs exactly 3 functions \(found 2\)/,
  );
});

test("a paragraph that parsed as a mapping fails", () => {
  caught(
    errorsAfter(
      (c) => ((c.fields.items[0].body as unknown[])[0] = { "(tiêu biểu": "x" }),
    ),
    /fields thiet-ke-ung-dung body\[0\]: must be text/,
  );
  caught(
    errorsAfter((c) => ((c.home.hero.title as unknown[])[0] = { a: "x" })),
    /home\.hero\.title\[0\]: must be text/,
  );
});

test("duplicate or malformed slugs fail", () => {
  caught(
    errorsAfter((c) => (c.projects.items[1].slug = c.projects.items[0].slug)),
    /projects: duplicate slug/,
  );
  caught(
    errorsAfter((c) => (c.spaces.items[0].slug = "Không gian")),
    /kebab-case/,
  );
});

test("a reference to an unknown field fails", () => {
  caught(
    errorsAfter((c) => c.projects.items[0].fields.push("am-nhac")),
    /"am-nhac" is not a field/,
  );
  caught(
    errorsAfter((c) => (c.spaces.items[0].fields = ["am-nhac"])),
    /spaces .*"am-nhac" is not a field/,
  );
});

test("featured projects must be exactly 1, 2 and 3", () => {
  caught(
    errorsAfter((c) => {
      const second = c.projects.items.find((p) => p.featured === 2)!;
      second.featured = 1;
    }),
    /featured must be 1, 2 and 3/,
  );
});

test("bad dates fail", () => {
  caught(
    errorsAfter((c) => (c.projects.items[0].date = "2027-13-01")),
    /date must be YYYY-MM-DD/,
  );
  caught(
    errorsAfter((c) => {
      c.projects.items[0].date = "2027-05-10";
      c.projects.items[0].endDate = "2027-05-01";
    }),
    /endDate must be YYYY-MM-DD, after a date/,
  );
});

test("unknown status, kind and roof fail", () => {
  caught(
    errorsAfter(
      (c) => ((c.projects.items[0] as { status: string }).status = "done"),
    ),
    /status must be one of/,
  );
  caught(
    errorsAfter(
      (c) => ((c.projects.items[0] as { kind: string }).kind = "talk"),
    ),
    /kind must be/,
  );
  caught(
    errorsAfter(
      (c) => ((c.fields.items[0] as { roof: string }).roof = "chua-tran-quoc"),
    ),
    /roof must be one of/,
  );
});

test("each roof needs a distinct field even when the lists are reordered", () => {
  assert.deepEqual(
    errorsAfter((c) => c.fields.items.reverse()),
    [],
  );
  caught(
    errorsAfter((c) => c.fields.items.pop()),
    /fields\.items: needs exactly 5 fields/,
  );
  caught(
    errorsAfter((c) => (c.fields.items[1].roof = c.fields.items[0].roof)),
    /fields: duplicate roof/,
  );
});

test("missing files fail when files are checked", () => {
  const c = load();
  c.about.downloads[0].file = "/downloads/brand-catalogue.pdf";
  c.projects.items[0].images.push({
    src: "/projects/x/cover.jpg",
    width: 2400,
    height: 1600,
    alt: "Ảnh",
  });
  const errors = validateContent(c, () => false);
  caught(errors, /missing file public\/downloads\/brand-catalogue\.pdf/);
  caught(errors, /missing file public\/projects\/x\/cover\.jpg/);
  // Without a file checker (production runtime), files aren't checked.
  assert.deepEqual(validateContent(c), []);
});

test("a select without options fails", () => {
  caught(
    errorsAfter((c) => {
      const field = c.collaborate.flows[1].steps[0].fields[0];
      field.type = "select";
      delete field.options;
    }),
    /a select needs options/,
  );
});
