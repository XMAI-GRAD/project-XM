# Landing Page Redesign Implementation Plan

> **For agentic workers:** One fresh session per task (see "How tasks run"), with superpowers:test-driven-development inside each task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild Home (`/vi`) and the shell around it (header, search, menu, footer) with the designer's final brand set, and remove every old drawing, color and type size from them.

**Architecture:** The designer's SVGs become generated React components with token colors. Each Home section is rewritten in place, under its current export name, as a server component inside one shared `SectionMotion` wrapper that plays the entrance from data attributes. Only the opening, hero switcher, fields, groups, milestones, network and talks have their own motion code, and their logic lives in small pure modules with tests.

**Tech Stack:** Next.js 16.4 (App Router), React 19.3, CSS Modules + Tailwind 4 tokens, GSAP 3.15 (ScrollTrigger, SplitText, DrawSVG), Lenis, `yaml`, `node --test`.

**Spec:** [SPEC.md](../../SPEC.md) (behavior, data shapes, palette) and [DESIGN.md](../../DESIGN.md) (tokens, layouts, components, motion). Read SPEC Part 1 → Home and DESIGN.md Sections 2, 5, 6 and 7 before any task.

**Date:** 2026-12-29

## Global Constraints

- **Read the Next docs first:** `node_modules/next/dist/docs/01-app/`. This version differs from what you know.
- **Designer material only.** If a graphic has no source in DESIGN.md Section 7.1, leave it out and ask. Nothing comes from the TVC.
- **Tokens only.** No raw hex in a component, no legacy token (SPEC Part 3, Legacy tokens) in new code.
- **No text in a component.** Copy comes from `data/*.yaml` through `src/content/`, interface text from `src/i18n/dictionaries/vi.json`.
- **Motion:** only `transform`, `opacity` and `clip-path`. Values and order are in DESIGN.md Section 5. Hidden start states are set in `useGSAP`, never in CSS. Everything is behind `gsap.matchMedia(MOTION)`.
- **On Home, never use `start: "top 78%"`.** Use `homeEnter(target, 0.78)` from `src/features/home/motion/gsap.ts`, which allows for the opening.
- **Leave alone:** `src/features/home/motion/gsap.ts`, `OVERSHOOT_EASE`, `src/components/wipe-*`, the Phudu weights in the layout, and the four other pages. Legacy pages depend on them. Also the database, routes, `src/features/auth/`, `src/lib/supabase/` and the `v1` branch.
- **Shared files have one owner.** `globals.css`: Tasks 1 and 15. `vi.json`, `home.yaml`, `src/content/`: Tasks 2 and 15. `projects.yaml`: Task 9. `page.tsx`: Tasks 1, 7, 10 and 15. A task that needs a change there stops and asks.
- **Tests:** the runner is `node --experimental-strip-types --test`. It has no JSX, no DOM and no `@/` alias, and local imports need the `.ts` ending. SPEC rules out E2E tests, so don't add jsdom, Playwright or any other dependency. Pure logic, validators and generated files are tested red → green. What a browser shows is checked by hand and recorded as evidence.
- **Every rebuilt section sets its own ground and text color**, because the page wrapper keeps the old ones until Task 15.
- **Without JavaScript** the halftone photos inside the drawings do not load. The vector drawing, every text and every link are there. That is the expected result, not a bug.
- **Text limits, contrast pairs and the 44 px target size** are in DESIGN.md Sections 2.A, 2.D and 6.

### "Finish" — the last three steps of every task

1. Run `pnpm format:check && pnpm lint && pnpm typecheck && pnpm test && pnpm build`. **Output:** the command's last lines, all green.
2. Check the built page in a browser (`pnpm build && pnpm start`) at 360, 390, 768, 1024, 1490 × 714 and 1920 × 1080; then once each with reduced motion, keyboard only, and JavaScript off. Put the section next to its print source. **Output:** one screenshot per width, plus one next to the print page, saved in the session's scratch folder and listed in the report. Say what differs from print and why.
3. Commit with the message given in the task. **Output:** the commit hash.

If a real screen forces a value to change, update DESIGN.md in the same commit.

## Review Focus

1. **Reduced motion, click on the header logo:** the opening is hidden, so the page must return to the top, not stay where it is. → Task 6
2. **A content edit that no longer fits a drawing** (a seventh group, a fourth figure, a two-line title): the build fails with a clear line instead of a broken layout. → Task 2
3. **A quick pass over the field rows, or a second choice while the roof is shutting:** the picture ends on the last field pointed at. → Task 3
4. **A 2026 entry added to the timeline:** it still shows, in the last badge. → Task 11
5. **A page that is not rebuilt yet under the new header** (`data-header="dark"`, `"mauve"` or none): the header stays readable. → Task 4

---

## Before starting

- [x] **Owner merges [PR #132](https://github.com/XMAI-GRAD/project-XM/pull/132)** (v2 cleanup). It removes the old map and Explore code, `network.yaml`, `mapPosition`, the `[data-layer]` colors that would clash with the new drawings, and the docking helpers. This plan does not repeat any of that. **Output:** `dev` contains the merge.
- [x] **Bring in the docs of this plan** (SPEC.md, DESIGN.md, PRODUCT.md, this file). If they conflict with #132: DESIGN.md, and SPEC's Header and Home lines, take this plan's text. Everything else takes #132's. **Output:** the docs commit, first on the branch of PR 1.
- [x] **Open one issue per PR below**, in the template of `AGENTS.md` (Goal, Done when, Depends on, Spec). **Output:** seven issue numbers.

## Order of work

Two tasks in the same wave touch different files, so they can run at the same time. Never run more than two.

| Wave | Tasks                                         | PR into `dev` · branch                                          |
| ---- | --------------------------------------------- | --------------------------------------------------------------- |
| 1    | 1 Drawings and tokens · 2 Content             | **PR 1** (#133) · `feature/landing-1-foundation`                |
| 2    | 3 Motion primitives                           | PR 1                                                            |
| 3    | 4 Header, search, menu · 5 Footer             | **PR 2** (#134) · `feature/landing-2-shell`                     |
| 4    | 6 Opening · 7 Hero                            | **PR 3** (#135) · `feature/landing-3-opening-hero`              |
| 5    | 8 Five fields · 9 Featured projects           | **PR 4** (#136) · `feature/landing-4-fields-projects`           |
| 6    | 10 Manifesto, groups, figures · 11 Milestones | **PR 5** (#137) · `feature/landing-5-groups-milestones`         |
| 7    | 12 Network · 13 Talks                         | **PR 6** (#138) · `feature/landing-6-network-talks-collaborate` |
| 8    | 14 Collaborate                                | PR 6                                                            |
| 9    | 15 Cleanup, icons, final check                | **PR 7** (#139) · `feature/landing-7-cleanup`                   |

- Each PR branch starts from the one before it, so a wave never waits for a review. After a PR is squash-merged, move the next branch onto `dev`.
- The owner reviews and merges every PR. The author never merges its own.
- **Known gap between PR 2 and PR 3:** the header has the new logo and the opening still has the old one, so the opening stands still. `opening-motion.tsx` already handles that by leaving the artwork in place.

### How tasks run

- One fresh session per task, in its own worktree, on its own branch `<PR branch>-t<number>` cut from the PR branch. Two sessions never share a branch or a folder.
- The session's brief holds the task text, the Global Constraints, the issue number and the path of the designer's set. Each session serves the site on its own port.
- The coordinating session reads the diff and the outputs, merges the task branch into the PR branch, and runs the full check there again. Only then does the next wave start.
- A step without its output is not done and goes back.

---

### Task 1: Tokens, type roles and brand drawings

**Files:**

- Modify: `src/app/globals.css`, `src/app/[lang]/page.tsx` (mount `LazyPhotos` once, inside `HomeOpeningMotion`)
- Create: `scripts/brand-art/build.mjs`, `scripts/brand-art/manifest.mjs`
- Create (generated): `src/components/brand/art/*.tsx`, 30 files
- Create: `src/components/brand/art-props.ts`, `src/components/brand/fields.ts`, `src/components/brand/lazy-photos.tsx`
- Create (copied): `public/fields/<slug>.webp` × 5, `public/media/halftone/{network-people,network-walkers,collaborate-table}.webp`
- Test: `src/components/brand/art.test.ts`

**Interfaces:**

- Consumes: the designer's set. It is outside the repo; the task brief gives its path.
- Produces:
  - `type ArtProps = SVGProps<SVGSVGElement> & { eager?: boolean }`
  - One component per drawing, named after the file plus `Art`: `LogoCompactArt`, `LogoSymbolArt`, `LogoWordmarkArt`, `FunctionsArt`, `GroupsArt`, `FiguresArt`, `MilestonesArt`, `NetworkWideArt`, `NetworkTallArt`, `TicketCobaltArt`, `TicketVermilionArt`, `CollaborateArt`, `Field<Slug>Art` × 5, `Glyph<Slug>Art` × 5, `MandalaVividArt`, `MandalaCobaltArt`, `HalfLogoArt`, `YearBadge{Red,Blue,Green,Amber}Art`, `Divider5DiamondsArt`. Import from `@/components/brand/art/<file>`; there is no barrel file, so a client component never pulls in all of them.
  - `fieldDrawings` and `fieldGlyphs: Record<string, ComponentType<ArtProps>>` in `fields.ts`, keyed by field slug. For server components only.
  - `<LazyPhotos />`: gives each `image[data-href]` its `href` when its drawing is within one screen of the viewport.
  - CSS classes `type-page-title`, `type-headline`, `type-subheading`, `type-number`, `type-body`, `type-kicker` (DESIGN.md 2.C) and `columns` (the 4 / 8 / 12 column grid of 2.E). Variables `--grid-margin`, `--grid-gutter`, `--section-y` (never plain `--gutter`: ten old style files set their own), and all 21 colors plus `--cobalt-line`.

- [x] **Step 1: Write the failing test** `src/components/brand/art.test.ts`. **Output:** the file.

```ts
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

test("every drawing for Home and the shell exists", () => {
  assert.equal(files.length, 30);
});

test("drawings use token colors, no id and served photos", () => {
  const css = readFileSync("src/app/globals.css", "utf8");
  assert.ok(files.length);
  for (const file of files) {
    const source = readFileSync(new URL(file, dir), "utf8");
    assert.doesNotMatch(source, /#[0-9a-f]{3,8}\b/i, file);
    assert.doesNotMatch(source, /\sid="/, file);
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
```

- [x] **Step 2: Run it.** `node --experimental-strip-types --test src/components/brand/art.test.ts`. **Output:** four failures, the first `0 !== 30`.
- [x] **Step 3: Write the converter.** `node scripts/brand-art/build.mjs <designer set>/picked`. For each manifest entry it runs `npx --yes svgo@4`, maps the hex values to tokens (the table in SPEC Part 3), removes `id`s, renames attributes for JSX, points halftones at their served path, and writes the component. **Output:** the two scripts and 30 generated files.
  - SVGO settings: `floatPrecision: 2`, `multipass: true`, `preset-default` with `cleanupIds`, `collapseGroups`, `mergePaths`, `convertColors`, `moveElemsAttrsToGroup`, `moveGroupAttrsToElems` and `removeHiddenElems` off. These settings were tried on 18 of the files: no shape or layer is lost, and all of Home's drawings together compress to about 42 KB. Rounding the numbers without SVGO gives about 150 KB.
  - An unknown hex value stops the script with the file name.
  - Every component is `aria-hidden="true" focusable="false"` and spreads its props on `<svg>`. A drawing with a halftone writes `data-href`, or `href` when `eager` is set.
  - Manifest extras: drop the `badge-*` layers of `milestones`; tag the logo paths. In `logo-compact`, paths 0–13 are letters 0–13, 14 **and** 15 are letter 14, 16 is 15, 17 is 16; then 18 is the roof, 19 the base, 20 the middle tier. In `logo-symbol`, 0 is the roof, 1 the base, 2 the middle tier. In `logo-wordmark`, paths 0–19 are the UNESCO line (`data-tagline`) and 20–36 are letters 0–16.
- [x] **Step 4: Add the tokens and classes to `globals.css`** next to the old ones. Focus ring: `--cobalt-700`, and `--ivory` inside `[data-header="cobalt"]` and `[data-theme="cobalt"]`. `::selection`: ivory on `--cobalt-500`. Leave the body color, cursor and `.meta` for Task 15. **Output:** the diff.
- [x] **Step 5: Run the test again.** **Output:** 4 passing.
- [x] **Step 6: Finish.** The page itself must look unchanged. Also render the 30 drawings on one temporary page and compare them with `picked/preview.png` and `preview-2.png`, then delete that page. Commit: `feat(brand): add the designer's palette, type roles and drawings`

---

### Task 2: Content for Home

**Files:**

- Modify: `src/content/types.ts`, `src/content/validate.ts`, `data/home.yaml`, `src/i18n/dictionaries/vi.json`
- Modify (one line each, so the old sections still build): `src/features/home/v2/hero.tsx`, `src/features/home/v2/network.tsx`
- Test: `src/content/validate.test.ts`

**Interfaces:**

- Produces:
  - `home.hero.title: string[]` (three lines) and `home.network.manifesto: { headline: string; body: string }`
  - New `vi.json` keys: `nav.logo` "Hanoi Creative City, về trang chủ" · `search.open` "Mở tìm kiếm" · `search.close` "Đóng tìm kiếm" · `search.seeAll` "Xem tất cả" · `home.pauseMotion` "Tạm dừng chuyển động"

- [x] **Step 1: Write the failing tests.** In the existing "empty text fails" test, change the edit to `c.home.hero.title[1] = "  "` and the pattern to `/home\.hero\.title\[1\]: empty text/`. Then add the test below. **Output:** the test file.

```ts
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
```

- [x] **Step 2: Run** `pnpm test`. **Output:** both tests fail, because `title` is still a string and the checks don't exist.
- [x] **Step 3: Change the types, the checks and the YAML.** **Output:** the diff.
  - Title lines: `Điều phối nguồn lực.` / `Kết nối sáng tạo` / `Hà Nội.` Manifesto: the client's two sentences, unchanged. Remove the comments about `{gold:…}` and `{glyph-…}` marks.
  - Old hero: `text={hero.title.join(" ")}`. Old network: headline and body with a space between.
- [x] **Step 4: Run** `pnpm test`. **Output:** all passing.
- [x] **Step 5: Finish.** Home must look the same, apart from the drawn `à`, which is now plain. Commit: `feat(content): shape Home copy for the new design`

---

### Task 3: Motion primitives

**Files:**

- Create: `src/features/home/motion/odometer.ts`, `src/features/home/motion/shutter.ts`, `src/features/home/motion/unfold.ts`, `src/features/home/motion/section-motion.tsx`
- Create: `src/components/brand/odometer.tsx`, `src/components/brand/odometer.module.css`, `src/components/brand/wipe.module.css`
- Test: `src/features/home/motion/odometer.test.ts`, `src/features/home/motion/shutter.test.ts`

**Interfaces:**

- Consumes: `homeEnter`, `MOTION`, `gsap`, `useGSAP` from `motion/gsap.ts`.
- Produces:
  - `odometerParts(value: string): ({ digit: number } | { mark: string })[]`
  - `<Odometer value="1.000+" />`: the value as plain text for screen readers, the strips `aria-hidden`. Without script, and under reduced motion, it shows the final value.
  - `interface Shutter { shown: string; target: string; phase: "open" | "closing" | "opening" }` with `openShutter(slug)`, `request(s, slug)`, `closed(s)` and `opened(s)`, each returning a `Shutter`
  - `shutterTravel(roofBottom: number, baseTop: number): { roof: number; base: number }`
  - `unfold(heading: Element): gsap.core.Timeline` (primitive 2). It splits lines when it plays, not at setup, and undoes the split at the end, so a resize never leaves old line breaks.
  - `<SectionMotion as="section" | "footer" | "div" {...props}>`: plays once at `homeEnter(root, 0.78)`, whole entrance capped at `1.2s`, in the order below. A section only marks its parts:

| Attribute                               | Primitive | Effect                                            |
| --------------------------------------- | --------- | ------------------------------------------------- |
| `data-rule` (`="y"` for a vertical one) | 1         | Line draws in                                     |
| `data-unfold`                           | 2         | Headline unfolds by line                          |
| `data-shutter`                          | 3         | `roof` and `base` layers start shut and open once |
| `data-open`                             | —         | Picture opens from the bottom by `clip-path`      |
| `data-wave`                             | 6         | Its `path` children scale in from the center      |
| `data-roll`                             | 5         | An `Odometer` rolls                               |
| `data-text`                             | —         | Fades in over `0.3s`, last                        |

- `wipe.module.css`: classes `wipe` (the link or card) and `fill` (primitive 8), in CSS for hover and `:focus-visible`

- [x] **Step 1: Write the failing tests.** **Output:** two test files.

```ts
test("splits a figure into rolling digits and fixed marks", () => {
  assert.deepEqual(odometerParts("1.000+"), [
    { digit: 1 },
    { mark: "." },
    { digit: 0 },
    { digit: 0 },
    { digit: 0 },
    { mark: "+" },
  ]);
  assert.deepEqual(odometerParts("128"), [
    { digit: 1 },
    { digit: 2 },
    { digit: 8 },
  ]);
});
```

```ts
test("a change made while closing lands on the latest field", () => {
  const s = request(request(openShutter("a"), "b"), "c");
  assert.equal(s.phase, "closing");
  assert.deepEqual(closed(s), { shown: "c", target: "c", phase: "opening" });
});
test("a change made while opening shuts the roof again", () => {
  const s = request(closed(request(openShutter("a"), "b")), "c");
  assert.deepEqual(opened(s), { shown: "b", target: "c", phase: "closing" });
});
test("asking for the field on show does nothing", () => {
  assert.deepEqual(request(openShutter("a"), "a"), openShutter("a"));
});
test("roof and base each travel half of the gap", () => {
  assert.deepEqual(shutterTravel(300, 890), { roof: 295, base: -295 });
});
```

- [x] **Step 2: Run** `pnpm test`. **Output:** both files fail with "Cannot find module".
- [x] **Step 3: Implement the pure modules**, then run the tests. **Output:** all passing.
- [x] **Step 4: Implement `unfold`, `Odometer`, `wipe.module.css` and `SectionMotion`.** Use GSAP `SplitText` with `type: "lines"` and **without** `mask`, which clips Vietnamese accents. The clip values are in DESIGN.md Section 5.A, row 2. **Output:** the files.
- [x] **Step 5: Finish.** Check on a temporary page (deleted afterwards) with the lines `KẾT NỐI`, `ẨM` and `NGUỒN LỰC`: every accent is whole once its line has settled. While a line is still being uncovered, the clip shows its accents last; that is the effect. Commit: `feat(motion): add the print-style motion primitives`

**For the tasks that use these parts:**

- `SectionMotion`: the attributes work on any element inside it, or straight on a generated drawing. `data-roll` goes on a parent of `Odometer`. Never nest one `SectionMotion` in another.
- `SectionMotion` starts when the **top** of its element is `78%` down the screen, and everything inside it plays then. In a section taller than the screen the lower parts would play before they are visible. Give such a section two or more `SectionMotion as="div"` side by side, each around the parts that are seen together (Tasks 8 to 14). The footer does this for its large name.
- A `data-unfold` line starts below its own box, so near the end of the page it makes the page longer while it moves. Put `overflow: clip` on the section to stop that.
- `smooth-scroll.tsx` recalculates every ScrollTrigger after a page change and whenever the page height changes. Sections don't need their own refresh.
- Put `data-header="ivory"` or `"cobalt"` on the section itself. Any other value gets the ivory header, except the old `"dark"`, which gets cobalt.
- `unfold` and `data-unfold`: static text only, with no link or client component inside, because undoing the split rewrites the heading's HTML. A timeline plays once; make a new one to play it again (Task 4's menu), inside a `gsap.context` that can be reverted.
- `data-shutter`, `data-open`, `data-wave` and `data-roll` act on a whole drawing. To move one layer of a drawing (Tasks 10 and 13), select `[data-layer="…"]` in the section's own motion code.
- `data-shutter` moves only the roof and base. If the drawing has something between them (`people` in Task 14), hide that layer in the section's motion code until the halves part. In Task 13 the wave already does this, because the matrix and mandala start at scale 0.
- `data-text` ends at `opacity: 1`, so don't put it on an element with its own opacity.
- `unfold` wraps each split line in its own div while it runs, so `:nth-of-type` stops matching. Place lines with a data attribute, as `data-line` in `hero.tsx`.
- Everything that must wait for the entrance needs one of the attributes. A part without one is visible before the rest.
- A link target on Home must be a `main[id]` or `section[id]`. `opening-motion.tsx` corrects only those, so a link from another page lands in the right place.
- Wipe: `wipe` on the link or card, and an empty `<span>` with `fill` inside it. `--wipe-fill` and `--wipe-text` set the colors. To wipe only the text area (Task 9), put `fill` inside a `position: relative` text wrapper.

---

### Task 4: Header, search panel and menu

**Files:**

- Modify: everything in `src/components/site-header/`, and `src/components/search.ts`
- Create: `src/components/site-header/header-theme.ts`
- Test: `src/components/site-header/header-theme.test.ts`, `src/components/search.test.ts`

**Interfaces:**

- Consumes: `LogoCompactArt`, `LogoSymbolArt`, `unfold`, the `vi.json` keys of Task 2.
- Produces:
  - `headerTheme(marked?: string): "ivory" | "cobalt"`
  - `findEntries(entries, query, limit?)` returns `{ kind, items, total }[]`; `limit: Infinity` returns everything
  - The logo stays inside `[data-header-logo]` and keeps its size while the page scrolls. Task 6 measures the `[data-letter]` and `[data-tier]` paths of the logo that is on screen; the other one is hidden with `display: none`.
  - `--header-h` keeps its name and value, because every page clears the header with it.

- [x] **Step 1: Write the failing tests.** **Output:** the test files.

```ts
test("the header takes the ground of the section under it", () => {
  assert.equal(headerTheme("cobalt"), "cobalt");
  assert.equal(headerTheme("ivory"), "ivory");
});
test("sections that are not rebuilt yet still get a readable header", () => {
  assert.equal(headerTheme("dark"), "cobalt");
  for (const old of ["light", "mauve", "", undefined])
    assert.equal(headerTheme(old), "ivory");
});
```

```ts
test("a group keeps its total when only five rows show", () => {
  const spaces = Array.from({ length: 8 }, (_, i) => ({
    kind: "space" as const,
    title: `Không gian ${i}`,
    href: "/vi#mang-luoi",
    terms: `khong gian ${i}`,
  }));
  const [group] = findEntries(spaces, "không gian");
  assert.equal(group.items.length, 5);
  assert.equal(group.total, 8);
});
```

- [x] **Step 2: Run** `pnpm test`. **Output:** "Cannot find module" and `undefined !== 8`.
- [x] **Step 3: Implement both**, then run the tests. **Output:** all passing.
- [x] **Step 4: Rebuild the header** from DESIGN.md 7.0. Filled with the section's ground, `1px` rule below, colors switch in `0.2s`. A `◆` drawn as SVG before the current page's number. Below 1280 px the email goes first, then the links; below 640 px the logo is `LogoSymbolArt`, with a search button and the Menu pill. The logo link's accessible name is `nav.logo`. **Output:** the diff.
- [x] **Step 5: Rebuild the search panel.** Keep the combobox behavior. Add the total in each group's kicker, "Xem tất cả" to show the rest of the group in place, the five fields as shortcuts before typing and with no result, and full screen on a phone. **Output:** the diff.
- [x] **Step 6: Rebuild the menu** as an ivory `<dialog>`: links in `type-headline`, each starting one column further right, then contacts and channels. Primitives 1 and 2 to open, `0.2s` to close. Keep the focus and Lenis handling. **Output:** the diff.
- [x] **Step 7: Finish.** Also scroll all four legacy pages from top to bottom and confirm the header is readable everywhere. Commit: `feat(shell): rebuild the header, search and menu`

---

### Task 5: Footer

**Files:**

- Modify: `src/components/site-footer/site-footer.tsx`, `src/components/site-footer/site-footer.module.css`
- Delete if nothing imports it: `src/components/footer-motion.tsx`
- Leave: `src/components/site-footer/unit-lockup.tsx` (Giới thiệu uses it)

**Interfaces:**

- Consumes: `SectionMotion` (`as="footer"`), `LogoCompactArt`, `HalfLogoArt`.
- Produces: `SiteFooter({ lang })`, unchanged for its callers, marked `data-header="cobalt"`.

- [x] **Step 1: Rebuild the footer** from DESIGN.md 7.0: four cells divided by `--cobalt-300` rules, credits, `HalfLogoArt` flush with the **right** edge behind the cells, then the name in Phudu 600 at `min(10.3vw, 198px)` on one line, `aria-hidden`, and on three lines at `22.5vw` on a phone. The logo is all ivory: set `fill` on its paths in CSS. Channels without a URL are plain text. "UNESCO City of Design" is live text beside the logo. **Output:** the diff.
- [x] **Step 2: Finish.** Check the footer on Home and on one legacy page. This is the first real use of `SectionMotion`: on Home, check that it plays once after the opening, with Lenis on, and that it also plays after a jump to the footer by keyboard. There is no unit test: this task has no logic. Commit: `feat(shell): rebuild the footer`

---

### Task 6: Opening

> **As built:** the logo link, the opening's phases and `takeHomeEntry` work again. With no letter to land on (a phone), the tiers start at `taglineFadeEnd`. `homeEnter` now lets the hero start at `boardFadeEnd`, before the opening ends. A link from another page to a section on Home landed too high, since before this redesign; that is fixed in its own commit, in `smooth-scroll.tsx` and `opening-motion.tsx`.

**Files:**

- Modify: `src/features/home/opening.tsx`, `opening-motion.tsx`, `opening-motion.module.css`, `opening-snap.ts`, `opening-snap.test.ts`, the opening rules in `home.module.css`, `src/components/site-header/brand-link.tsx`
- Create: `src/features/home/letter-move.ts`, `src/features/home/letter-move.test.ts`
- Delete: `src/features/home/opening-morph.ts`, `opening-morph.test.ts`, and `header-docking.ts` with its test once nothing imports them

**Interfaces:**

- Consumes: `LogoWordmarkArt` (`data-letter`, `data-tagline`), and the header logo of Task 4 (`data-letter`, `data-tier`).
- Produces:
  - `interface Box { x: number; y: number; width: number; height: number }` and `letterMove(from: Box, to: Box): { x: number; y: number; scaleX: number; scaleY: number }`, for a transform with its origin at the box's top left corner
  - `openingTransitionEnd(openingBottom: number, scrollY: number, hidden?: boolean): number`
  - `HomeOpeningMotion`, `Opening`, `OPENING_SCROLL_VH` and the `[data-opening]` marker keep their names: `homeEnter`, `page.tsx` and `brand-link.tsx` use them.

- [x] **Step 1: Write the failing tests.** Replace the `detailFade*` assertions in `opening-snap.test.ts`. **Output:** the test files.

```ts
test("a wordmark letter lands exactly on its letter in the header", () => {
  const from = { x: 100, y: 200, width: 135, height: 196 };
  const to = { x: 24, y: 18, width: 20.2, height: 29.2 };
  const m = letterMove(from, to);
  assert.deepEqual([from.x + m.x, from.y + m.y], [to.x, to.y]);
  assert.ok(Math.abs(from.width * m.scaleX - to.width) < 1e-9);
  assert.ok(Math.abs(from.height * m.scaleY - to.height) < 1e-9);
});
test("a letter with no partner on screen stays put, so it can fade", () => {
  const from = { x: 100, y: 200, width: 135, height: 196 };
  const empty = { x: 0, y: 0, width: 0, height: 0 };
  assert.deepEqual(letterMove(from, empty), {
    x: 0,
    y: 0,
    scaleX: 1,
    scaleY: 1,
  });
});
test("with the opening hidden, the page's content starts at the top", () => {
  assert.equal(openingTransitionEnd(0, 500, true), 0);
  assert.equal(openingTransitionEnd(-100, 900), 800);
});
test("the mark arrives last and the real logo takes over at the end", () => {
  const t = OPENING_REVEAL_TIMING;
  assert.ok(t.tiersStart > t.taglineFadeEnd);
  assert.equal(t.tiersEnd, t.wordmarkEnd);
  assert.equal(t.crossfadeEnd, t.wordmarkEnd);
  assert.ok(t.crossfadeStart > t.tiersStart);
});
```

- [x] **Step 2: Run** `pnpm test`. **Output:** the new tests fail.
- [x] **Step 3: Implement the pure parts.** `OPENING_REVEAL_TIMING` keeps `wordmarkEnd: 0.72` and its board and header values, drops `detailFade*`, and gains `taglineFadeEnd: 0.3`, `tiersStart: 0.5`, `tiersEnd: 0.72`, `crossfadeStart: 0.66`, `crossfadeEnd: 0.72` (all are scroll progress). **Output:** tests passing.
- [x] **Step 4: Rewrite `opening-motion.tsx`** without MorphSVG. Keep the scrubbed timeline, the board and header reveal, the focus handling (`revealFocusedContent`), the resize rebuild and `takeHomeEntry`. Replace the letter code: move the 17 wordmark letters with `letterMove`, measured from their on-screen boxes; fade the UNESCO line; bring the roof in from above, the base from below and the middle tier by scale; cross-fade to the real logo. **Below 640 px** the header shows only the mark, so the letters have nowhere to land: they fade out with the UNESCO line, and the three tiers land on `LogoSymbolArt`. If the header logo is missing altogether, leave the artwork still. **Output:** the diff. The file should end up much shorter than its 618 lines.
- [x] **Step 5: Make the opening ivory** (`data-header="ivory"`, no petal). Under `prefers-reduced-motion: reduce`, hide it with `display: none` in CSS, so it never flashes. `brand-link.tsx` and the entry code pass `hidden` when `opening.getClientRects().length === 0`. **Output:** the diff.
- [x] **Step 6: Finish.** Also check: screenshots at scroll progress 0, 0.3, 0.6, 0.72 and 1, at 390 and at 1490 px; turning a phone sideways across 640 px rebuilds the opening; the logo doesn't jump at the hand-over; with reduced motion, the header logo returns to the top; Tab from the address bar reaches the content, not a hidden control; opening `/vi` from another page by the logo lands past the opening. Commit: `feat(home): rebuild the opening with the new logo`

---

### Task 7: Hero

> **As built:** `hero-motion.tsx` is deleted, because `SectionMotion` does its job. `fields.module.css` lost the overlap that only the media reel needed.

**Files:**

- Modify: `src/features/home/v2/hero.tsx`, `hero-motion.tsx`, `function-switcher.tsx`, `hero.module.css`, `src/app/[lang]/page.tsx` (remove `MediaReel`)
- Create: `src/features/home/v2/switcher.ts`, `src/features/home/v2/switcher.test.ts`
- Delete: `src/features/home/v2/media-reel.tsx`, `reel-motion.tsx`, `reel.module.css`

**Interfaces:**

- Consumes: `FunctionsArt`, `unfold`, `home.hero.title: string[]`.
- Produces: `Hero({ lang })`; `switcherRuns(state): boolean`; `tabForKey(key: string, active: number, count: number): number | undefined`.

- [x] **Step 1: Write the failing tests.** **Output:** `switcher.test.ts`.

```ts
const running = {
  motion: true,
  entered: true,
  chosen: false,
  paused: false,
  held: false,
  onScreen: true,
  tabVisible: true,
};
test("the switcher runs only when nothing holds it", () => {
  assert.equal(switcherRuns(running), true);
  for (const off of [
    { motion: false },
    { entered: false },
    { chosen: true },
    { paused: true },
    { held: true },
    { onScreen: false },
    { tabVisible: false },
  ])
    assert.equal(switcherRuns({ ...running, ...off }), false);
});
test("arrow keys wrap around the tabs", () => {
  assert.equal(tabForKey("ArrowRight", 2, 3), 0);
  assert.equal(tabForKey("ArrowLeft", 0, 3), 2);
  assert.equal(tabForKey("End", 0, 3), 2);
  assert.equal(tabForKey("Enter", 0, 3), undefined);
});
```

- [x] **Step 2: Run** `pnpm test`. **Output:** "Cannot find module".
- [x] **Step 3: Implement `switcher.ts`**, moving the key map out of `function-switcher.tsx`. **Output:** tests passing.
- [x] **Step 4: Rebuild the hero** from DESIGN.md 7.1, section 1. Each title line is its own block inside one `<h1>`, starting in columns 1, 2 and 4 from 768 px. The tabs are the diamonds: place three buttons over `FunctionsArt`, centered at 13.8% / 76.2%, 50% / 23.8% and 86.2% / 76.2% of the drawing, each 27.6% × 47.6% of it. The pause button is `44 × 44px` with `aria-pressed`. On a phone, show only the active diamond, with the rail and three small tabs below it. **Output:** the diff.
- [x] **Step 5: Remove the media reel** from the page and delete its files. **Output:** the diff.
- [x] **Step 6: Finish.** Also check that no accent is clipped in the title, and that the switcher stays still after a choice. Commit: `feat(home): rebuild the hero and drop the media reel`

---

### Task 8: Five fields

**Files:**

- Modify: `src/features/home/v2/fields-list.tsx`, `fields-list-motion.tsx`, `fields.module.css`
- Create: `src/features/home/v2/field-scene.tsx`, `src/features/home/v2/field-tone.ts`, `src/features/home/v2/field-tone.test.ts`
- Leave: `src/features/home/v2/field-art.ts` (three legacy pages import it)

**Interfaces:**

- Consumes: `FieldThietKeUngDungArt` and the four other field drawings, `fieldGlyphs`, `Divider5DiamondsArt`, `openShutter` / `request` / `closed` / `opened` / `shutterTravel`.
- Produces: `FieldsList({ lang })`; `fieldTone(slug: string): "cobalt" | "jade" | "vermilion" | "amber" | "cyan"`; `<FieldScene active={slug} first={ReactNode} />`.

- [x] **Step 1: Write the failing test.** **Output:** `field-tone.test.ts`.

```ts
test("each field has the color of its poster", () => {
  assert.deepEqual(
    [
      "thiet-ke-ung-dung",
      "kien-truc-do-thi",
      "thu-cong-my-nghe",
      "nghe-thuat-bieu-dien",
      "my-thuat-thi-giac",
    ].map(fieldTone),
    ["cobalt", "jade", "vermilion", "amber", "cyan"],
  );
  assert.equal(fieldTone("linh-vuc-moi"), "cobalt");
});
```

- [x] **Step 2: Run** `pnpm test`, implement `field-tone.ts`, run it again. **Output:** the failure, then the pass.
- [x] **Step 3: Rebuild the section** from DESIGN.md 7.1, section 2. The section title is an `<h2>` in the kicker role with `Divider5DiamondsArt`. Rows are links, `96px` or taller. On a phone each row has its `56px` glyph and there is no composition. **Output:** the diff.
- [x] **Step 4: Build `FieldScene`.** Only the first composition is in the page's HTML. From 768 px, load the other four with `next/dynamic` once the browser is idle (`requestIdleCallback`, or a timeout where it doesn't exist, as in Safari). Keep only the current and the next photo `eager`. A row changes the scene after `80ms` of hover, or at once on focus. The `Shutter` functions decide what shows; call `closed` and `opened` only when the matching tween ends. The shut roof and base cover only a band of the photo, so hide the `photo` and `backing` layers while shut. `LazyPhotos` sees only the drawings that are on the page at the start, so these four load their photo through `eager`. **Output:** the diff.
- [x] **Step 5: Finish.** Also check: sweep the pointer over all five rows quickly, and the scene ends on the last one; each composition keeps the poster's offsets when open. Record the network log: one field photo before the first scroll, none on a phone. Commit: `feat(home): rebuild the five fields with the poster scenes`

---

### Task 9: Featured projects

**Files:**

- Modify: `src/features/home/v2/featured-projects.tsx`, `projects.module.css`
- Create: `src/features/home/v2/featured-picture.ts`, `src/features/home/v2/featured-picture.test.ts`
- Delete: `src/features/home/v2/projects-motion.tsx`

**Interfaces:**

- Consumes: `fieldDrawings`, `MandalaVividArt`, `SectionMotion`, `wipe.module.css`, `project.images`.
- Produces: `FeaturedProjects({ lang })`; `featuredPicture(project: Pick<Project, "images" | "fields">): { kind: "photo"; photo: Photo } | { kind: "field"; slug: string } | { kind: "mandala" }`.

- [x] **Step 1: Write the failing test.** **Output:** `featured-picture.test.ts`.

```ts
const photo = {
  src: "/projects/x/a.webp",
  width: 735,
  height: 904,
  alt: "Ảnh",
};
test("a project shows its photo, then its first field, then the mandala", () => {
  assert.deepEqual(
    featuredPicture({ images: [photo], fields: ["thu-cong-my-nghe"] }),
    { kind: "photo", photo },
  );
  assert.deepEqual(
    featuredPicture({
      images: [],
      fields: ["thu-cong-my-nghe", "my-thuat-thi-giac"],
    }),
    { kind: "field", slug: "thu-cong-my-nghe" },
  );
  assert.deepEqual(featuredPicture({ images: [], fields: [] }), {
    kind: "mandala",
  });
});
```

- [x] **Step 2: Run** `pnpm test`, implement it, run it again. **Output:** the failure, then the pass.
- [x] **Step 3: Rebuild the section** from DESIGN.md 7.1, section 3: three cards of 4 columns aligned at the top, each picture at its own proportions (735 : 904, 1484 : 1337, 722 : 948), so the lower edges step. Number, title, field name and status label below. The whole card is one link named by its title. Photos use `next/image`. The wipe covers the text area only. **Output:** the diff.
- [x] **Step 4: Finish.** Commit: `feat(home): rebuild the featured projects`
- [x] **Step 5: Add the two pictures.** The owner confirmed on 2026-12-29 that both may be published. **Output:** the two files, their `images` entries in `data/projects.yaml`, and screenshots of Home and both detail pages, whose galleries show them too. Commit: `feat(content): add the festival and map pictures`
  - `public/projects/le-hoi-thiet-ke-sang-tao-ha-noi/festival-pavilion.webp`, 735 × 904, alt "Sân lát đá nhìn từ trên cao: các vách gỗ hoa văn xếp vòng quanh một bục tròn có cây ở giữa, hai người đang ngồi nghỉ".
  - `public/projects/ban-do-128-khong-gian-sang-tao/map-128.webp`, 1484 × 1337, alt "Bản đồ trung tâm Hà Nội với các chấm tròn đánh dấu không gian sáng tạo quanh Ba Đình, Văn Miếu và Hoàn Kiếm".

---

### Task 10: Manifesto, groups and figures

**Files:**

- Create: `src/features/home/v2/manifesto.tsx`, `manifesto.module.css`, `groups.tsx`, `groups.module.css`
- Modify: `src/app/[lang]/page.tsx` (replace `<Network>` with `<Manifesto>` and `<Groups>`)
- Delete: `src/features/home/v2/network.tsx`, `network.module.css`, `figure.ts`, `figure.test.ts`, `src/features/home/motion/count-up.tsx`

**Interfaces:**

- Consumes: `MandalaCobaltArt`, `GroupsArt`, `FiguresArt`, `Odometer`, `SectionMotion`, `home.network`.
- Produces: `Manifesto()` with `data-header="cobalt"` (it needs no `lang`: all its copy is content); `Groups({ lang })` with `data-header="ivory"`.

- [x] **Step 1: Build the manifesto** from DESIGN.md 7.1, section 4. The mandala sits flush in the lower left corner at about 31% of the width. **Output:** the diff.
- [x] **Step 2: Build the groups.** An `<ol>` in the content's order, each name placed over its diamond. Centers, as % of the drawing, with every diamond 20.2% × 23.3% of it: 1 `23.1 / 11.7` · 2 `89.7 / 11.7` · 3 `10.1 / 49.9` · 4 `76.5 / 49.9` · 5 `23.2 / 88.2` · 6 `89.9 / 88.3`. A name may be wider than its diamond, as in print. On a phone, use two columns of three diamonds without the links. **Output:** the diff.
- [x] **Step 3: Build the figures** as a `<dl>` over `FiguresArt`, at least `304px` wide so each cap reaches `270px`. All are centered at 49.7% across. Numbers on the roof halves at 22.4%, 52.5% and 82.5% down, in ivory; labels on the light halves at 35.0%, 65.0% and 95.1%, in `--cobalt-700`, `24px`. **Output:** the diff.
- [x] **Step 4: Finish.** Also check that `1.000+` rolls to the right value and a screen reader reads it once. There is no new unit test: `odometerParts` and the counts are covered by Tasks 2 and 3. Commit: `feat(home): rebuild the manifesto, groups and figures`

---

### Task 11: Milestones

**Files:**

- Modify: `src/features/home/v2/milestones.tsx`, `milestones-layout.ts`, `milestones-layout.test.ts`, `milestones-motion.tsx`, `milestones.module.css`

**Interfaces:**

- Consumes: `MilestonesArt`, `YearBadge{Red,Blue,Green,Amber}Art`, `shutterTravel`, `Odometer`, `about.timeline.items`.
- Produces: `Milestones({ lang })`; `milestoneBadges(items: { year: string; body: string }[]): { tone: "red" | "blue" | "green" | "amber"; first: string; last?: string; items: { year: string; body: string }[] }[]`.

- [x] **Step 1: Write the failing tests**, replacing the winding-line tests. **Output:** the test file.

```ts
const entry = (year: string) => ({ year, body: `Mốc ${year}` });
const now = ["2019", "2021", "2022", "2023", "2024", "2025"].map(entry);
test("six entries share the four printed badges", () => {
  assert.deepEqual(
    milestoneBadges(now).map((b) => [b.tone, b.first, b.last]),
    [
      ["red", "2019", undefined],
      ["blue", "2021", "2023"],
      ["green", "2024", undefined],
      ["amber", "2025", undefined],
    ],
  );
});
test("a 2026 entry joins the last badge, and no entry is lost", () => {
  const badges = milestoneBadges([...now, entry("2026")]);
  assert.equal(badges.length, 4);
  assert.deepEqual([badges[3].first, badges[3].last], ["2025", "2026"]);
  assert.equal(badges.flatMap((b) => b.items).length, 7);
});
test("a badge without entries is left out", () => {
  assert.deepEqual(
    milestoneBadges([entry("2024")]).map((b) => b.tone),
    ["green"],
  );
});
```

- [x] **Step 2: Run** `pnpm test`, implement it, run it again. The badges cover up to 2019, 2020–2023, 2024, and 2025 onward. **Output:** the failure, then the pass.
- [x] **Step 3: Rebuild the section** from DESIGN.md 7.1, section 6. From 1280 px: `MilestonesArt` across the content width, badges at a fixed `150px`, centered at 11.7%, 11.7%, 43.8% and 76.7% of it. First year on the roof half, second year, if any, on the light half. Below 1280 px: one vertical line with the badges stacked. One `<ol>` holds all entries in order. **Output:** the diff.
- [x] **Step 4: Motion.** The line draws with the scroll (DrawSVG, `scrub: true`); each badge opens once as the line reaches it; the years roll. **Output:** the diff.
- [x] **Step 5: Finish.** Also add a temporary 2026 entry to `about.yaml`, take a screenshot, and remove it. Commit: `feat(home): rebuild the milestones on the printed line`

---

### Task 12: Network

> **As built:** the entrance starts when the middle of the scene reaches 78% of the screen, because on a phone the flight would otherwise run off it. On the phone drawing the lower matrix sits behind the base, as in print; `build.mjs` moves it there, and `art.test.ts` checks it.

**Files:**

- Modify: `src/features/home/v2/teaser.tsx`, `teaser-motion.tsx`, `teaser.module.css`
- Create: `src/features/home/v2/mandala-flight.ts`, `src/features/home/v2/mandala-flight.test.ts`
- Delete: `src/features/home/v2/teaser-graph.ts`

**Interfaces:**

- Consumes: `NetworkWideArt`, `NetworkTallArt`, `MandalaVividArt`, `unfold`, `home.pauseMotion`.
- Produces: `Teaser({ lang })` with `id="mang-luoi"`; `interface Dot { x: number; y: number; size: number; color: string }`; `mandalaFlight(targets: readonly Dot[], mandala: readonly Dot[]): { starts: number[]; rest: number[] }`. `starts[i]` is the mandala diamond that becomes target `i`; `rest` are the ones left over.

- [x] **Step 1: Write the failing test.** **Output:** `mandala-flight.test.ts`.

```ts
const colors = ["cobalt", "jade", "cyan", "amber", "vermilion"];
const dots = (counts: number[]) =>
  counts.flatMap((n, c) =>
    Array.from({ length: n }, (_, i) => ({
      x: i * 10,
      y: c * 10,
      size: 5,
      color: colors[c],
    })),
  );
const mandala = dots([22, 22, 22, 22, 22]);

for (const [name, targets, left] of [
  // 12 or 5 nodes, plus two matrices with 5 diamonds of each color.
  ["wide", dots([13, 12, 13, 12, 12]), 48],
  ["tall", dots([11, 11, 11, 11, 11]), 55],
] as const)
  test(`every ${name} diamond comes from one mandala diamond of its color`, () => {
    const { starts, rest } = mandalaFlight(targets, mandala);
    assert.equal(new Set([...starts, ...rest]).size, 110);
    assert.equal(rest.length, left);
    starts.forEach((from, i) =>
      assert.equal(mandala[from].color, targets[i].color),
    );
  });
```

- [x] **Step 2: Run** `pnpm test`, implement it, run it again. For each target, take the nearest unused mandala diamond of its color. **Output:** the failure, then the pass.
- [x] **Step 3: Rebuild the section** from DESIGN.md 7.1, section 7: headline in columns 1–4, the wide drawing in 5–12; the tall one on a phone. Both are in the HTML and CSS shows one; a hidden drawing never loads its photo. `scroll-margin-top` is the header height. **Output:** the diff.
- [x] **Step 4: Build the entrance.** The printed drawing is the real content. Its nodes and matrix diamonds are tweened **from** the mandala's positions, so it always ends exactly on the print. The leftover mandala diamonds shrink to nothing. Then the links draw and the people fade in, `1.2s` in total, once. `MandalaVividArt` is hidden until the script needs it, so without script only the printed drawing shows. **Output:** the diff.
- [x] **Step 5: Build the drift.** One shared movement of up to `6px` for the `nodes` and `links` layers together, so a link never comes loose; `6–9s`. Stops on hover, off screen, in a hidden tab and with the pause button. A node grows to `1.25×` on hover. **Output:** the diff.
- [x] **Step 6: Finish.** Also check: open `/vi#mang-luoi` directly, and follow the hero button; both land with the headline below the header. Compare the end state with the print at 1920. Commit: `feat(home): rebuild the network with the printed scene`

---

### Task 13: Talks

> **As built:** `talks-motion.tsx` is new. It waves the matrix and scales the mandala as one shape, which `data-wave` cannot do.

**Files:**

- Modify: `src/features/home/v2/talks.tsx`, `talks.module.css`

**Interfaces:**

- Consumes: `TicketCobaltArt`, `TicketVermilionArt`, `SectionMotion`, `getMedia().talks`.
- Produces: `Talks({ lang })` with `data-header="cobalt"`.

- [x] **Step 1: Rebuild the section** from DESIGN.md 7.1, section 8. Tickets alternate cobalt and vermilion by index. The drawing is the upper half; the lower half is HTML on ivory: kind, title, a rule, then `Sắp có`, or a link "Xem bản ghi" when `recording` exists. Leave the video out. No number, date, gate, price or barcode: the site has none. **Output:** the diff.
- [x] **Step 2: Motion.** Each ticket opens once. The matrix uses the diamond wave; the mandala scales in as one shape, to stay under 120 moving diamonds. **Output:** the diff.
- [x] **Step 3: Finish.** Also add a temporary third talk with a recording to `media.yaml`, take a screenshot, and remove it: the row must wrap and the link must have an ivory focus ring only where it sits on cobalt. No unit test: there is no logic. Commit: `feat(home): rebuild the talks as printed tickets`

---

### Task 14: Collaborate

> **As built:** `collaborate-motion.tsx` stays, with new content. It keeps the people and the matrices hidden until the halves part, and opens the matrices last, which `data-shutter` cannot do.

**Files:**

- Modify: `src/features/home/v2/collaborate.tsx`, `collaborate.module.css`
- Delete: `src/features/home/v2/collaborate-motion.tsx`

**Interfaces:**

- Consumes: `CollaborateArt`, `SectionMotion`, `wipe.module.css`, `home.collaborate`, `collaborate.flows`.
- Produces: `Collaborate({ lang })` with `data-header="ivory"`.

- [x] **Step 1: Rebuild the section** from DESIGN.md 7.1, section 9: the drawing in columns 1–5, `90svh` tall at most; the headline and three rows in 7–12, linking to `?luong=1`, `2` and `3`. On a phone: headline, rows, drawing. **Output:** the diff.
- [x] **Step 2: Finish.** Follow each row: the matching form opens. No unit test: there is no logic. Commit: `feat(home): rebuild the call to collaborate`

---

### Task 15: Cleanup, icons and final check

> **Found while building parts 3 and 4:**
>
> - With JavaScript off, a drawing's photo never loads (`lazy-photos.tsx` sets its `href`), so a field drawing shows only its roof and base. Decide on a `<noscript>` copy or accept it.
> - The browser warns that Home preloads the CSS of three other pages without using it. It was there before part 4.
> - `home.viewProject` in `vi.json` has no users left.
> - Part 6: `home.talkVideo` and `home.talksRow` in `vi.json` and the `MapMark` drawing have no users left either.
> - A `gsap.timeline` with `scrollTrigger: { once: true }` can crash the page when a visitor arrives far down (link, reload, back): several such triggers remove themselves during one refresh. `SectionMotion` no longer uses `once`. Tasks 10 to 14 leave it out of every timeline they add, and check a reload at the end of Home.

**Files:**

- Create: `src/components/brand/no-legacy.test.ts`, `src/app/[lang]/opengraph-image.png`, `src/app/[lang]/opengraph-image.alt.txt`
- Replace: `public/icons/icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `src/app/favicon.ico`, and the Apple touch icon from #132
- Modify: `src/features/home/home.module.css`, `src/app/globals.css`, `src/app/manifest.ts`, `src/app/[lang]/layout.tsx` (theme color), `src/i18n/dictionaries/vi.json`, `src/features/home/rich-text.tsx`, `src/content/types.ts` (`tones`), `SPEC.md`
- Delete: `public/cursor.svg`, `src/features/home/glyphs.ts`, and each file in `src/features/home/art/` that nothing imports

**Interfaces:**

- Produces: `RichText` with only `{b:…}`, which the Giới thiệu page needs later.

- [x] **Step 1: Write the failing test.** It reads every `.tsx` and `.css` file directly in `src/features/home/`, in `src/features/home/v2/` (except `field-art.ts` and what it imports), `src/components/brand/`, `src/components/site-header/`, `src/components/site-footer/` (except `unit-lockup.tsx` and its rules) and `src/app/[lang]/page.tsx`. **Output:** the test, and the list of leftovers it reports.

```ts
test("Home and the shell use nothing from the old design", () => {
  for (const [file, source] of rebuiltFiles()) {
    assert.doesNotMatch(
      source,
      /--(navy|seashell|frosted-blue|dark-cyan|brick-red|sunflower-gold|lime|mauve)/,
      file,
    );
    assert.doesNotMatch(source, /#[0-9a-f]{6}\b/i, file);
    assert.doesNotMatch(source, /features\/home\/art|OVERSHOOT_EASE/, file);
  }
});
```

- [x] **Step 2: Remove the leftovers** until it passes. In `home.module.css`, set the `.host` and `.home` ground to `--ivory` (until then the old ground shows for a moment while the opening fades) and the text to `--cobalt-700`, and drop `--u`, `.at`, `.section` and the other comp rules nothing uses. Then delete each unused drawing, the cursor and its CSS, and unused `vi.json` keys (`temporaryPhoto`, `talkVideo`, `talksRow`, `playFunctions`, …), checking each name with `grep` first. Keep whatever the legacy pages still import. **Output:** the passing test, and the list of deleted files.
- [x] **Step 3: Make the icons** from `logo-symbol.svg` on ivory; on the maskable one the mark stays inside the central 80%. Make the share image at 1200 × 630: ivory, the full logo on the left, part of the network drawing on the right. Set the theme and background colors to `#FEF0EA`. **Output:** the images, and the manifest diff.
- [x] **Step 4: Check the whole page.** **Output:** a table with a result for each line, attached to PR 7.
  - [x] Every section at rest matches its print source, side by side.
  - [x] The header matches the ground below it all the way down.
  - [x] No sideways scroll at 320 px; everything works at 200% zoom.
  - [x] One `<h1>`, no skipped heading level.
  - [x] Keyboard only, reduced motion, JavaScript off: all content is readable and reachable.
  - [ ] Lighthouse on Home, mobile: LCP at most 2.5 s, CLS at most 0.1, accessibility 100. Measured 2026-12-29: CLS 0 and accessibility 100 pass. LCP is 4.3 s in the default simulation (2.2 s with applied throttling), so this line does not pass.
  - [x] The four legacy pages look as they did, apart from the header and footer.
  - [x] SPEC's "Before the defense" list is run again. #132 ticked it for the old design, so clear the ticks and set them from this run.
- [x] **Step 5: Finish.** Commit: `chore(home): remove the old design and refresh the icons`

---

## Old drawings and what replaces them

| Old                                               | Replaced by                        | Task |
| ------------------------------------------------- | ---------------------------------- | ---- |
| `Logo`, `SearchFrame`                             | `LogoCompactArt`, `LogoSymbolArt`  | 4    |
| `FooterLogo`                                      | `LogoCompactArt`, `HalfLogoArt`    | 5    |
| `OpeningWordmark`, `OpeningPetal`                 | `LogoWordmarkArt`                  | 6    |
| `AboutPetal`, the drawn `à`, the color dots       | `FunctionsArt`                     | 7    |
| `HeroSkyline`, `HeroWave`, the media reel         | Nothing, until a real video exists | 7    |
| The five marks in `field-art.ts` (on Home only)   | Field compositions and glyphs      | 8    |
| The giant word, the strip, the stacked cards      | Three cards with pictures          | 9    |
| The group cards                                   | `GroupsArt`, `FiguresArt`          | 10   |
| `AboutYear2019`–`AboutYear2025`, the winding line | `MilestonesArt`, the year badges   | 11   |
| `MapMark` and the drawn graph                     | `NetworkWideArt`, `NetworkTallArt` | 12   |
| The video card and talk cards                     | Two printed tickets                | 13   |
| `public/cursor.svg`                               | The system cursor                  | 15   |

## Defaults chosen in this plan

Say so before the task starts if you want something else.

| #   | Default                                                                                                                                         | Task |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ---- |
| D1  | Seven PRs into `dev`, each on top of the last, instead of one large PR or fifteen small ones                                                    | all  |
| D2  | No browser tests in the repo (SPEC); screenshots and recorded checks instead                                                                    | all  |
| D3  | "Xem tất cả" in search opens the rest of the group in place, since spaces have no list page                                                     | 4    |
| D4  | Under reduced motion the opening is hidden, not shown as a still                                                                                | 6    |
| D5  | The festival photo and the map also appear in the galleries of their detail pages. The owner confirmed on 2026-12-29 that both may be published | 9    |
| D6  | A 2026 milestone joins the last badge, as the print groups 2025–2026                                                                            | 11   |
| D7  | On phones the opening's letters fade out and only the mark lands in the header, because the phone header has no lettering                       | 6    |

## Not in this plan

- Giới thiệu, Lĩnh vực & Dịch vụ, Dự án & Sự kiện, Hợp tác & Liên hệ. They keep their look inside the new shell. Forms that show an address, the event panel and the poster copy of the fields land with them.
- The release PR from `dev` to `main`.
- The field photos and halftones come from the designer's posters; this plan takes them as cleared.
