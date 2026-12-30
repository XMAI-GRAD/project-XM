<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project rules

Read `SPEC.md` first. It is the source of truth. If your change alters behavior it describes, update it in the same PR.

- **Content:**
  - All content lives in YAML files in `data/` (SPEC Part 2), with images and files in `public/fields/`, `public/spaces/`, `public/projects/<slug>/`, `public/media/` and `public/downloads/`.
  - Read it only through `src/content/`, which is typed and validated at build.
  - Never hardcode content text in components.
- **DB.** The DB holds user data only, keyed by slug. The existing tables still serve the `v1` branch and production, so don't drop or alter them (SPEC Part 2).
- **Validate input on the server:**
  - every user-supplied slug, against the content slug sets;
  - every `lang`, with `hasLocale`.
- **Supabase:**
  - Never use the `service_role` / secret key.
  - Schema changes go only in new files in `supabase/migrations/`. Never edit an applied migration.
  - A new table follows this order: create → enable RLS → policies → `revoke all … from anon, authenticated` → explicit grants.
- **Query errors.** Query functions throw on a Supabase `error`. postgrest returns errors instead of throwing, so without this an outage looks like empty data.
- **Session and DB reads.** Read `cookies()`, the session or the DB only inside a Suspense boundary, a Server Action or a Route Handler. Error boundaries use `catchError` from `next/error`, so that `redirect()` and `notFound()` still work.
- **Server Actions:**
  - check the user with `getUser()` and validate the input;
  - return `{ ok: true, data } | { ok: false, error: <code> }`;
  - never send raw DB errors or display strings to the client.
- **UI strings.** Every UI string goes in `src/i18n/dictionaries/vi.json`. v2 is Vietnamese-only.
- **Motion:**
  - Use GSAP + ScrollTrigger + Lenis only, via `useGSAP`.
  - Every animation respects `prefers-reduced-motion`.
- **Theme.** There is no dark mode.
- **Design rules.** They apply to every page and component (`DESIGN.md`, Section 2):
  - Type is small and light, in the type roles of Section 2.C. No display sizes. In page CSS, use `--size-title`, `--size-headline`, `--size-subheading` and `--size-number`.
  - A headline has no full stop at the end. Its lines break only between complete phrases, placed by hand in `data/`.
  - A Vietnamese compound word (`điểm hẹn`, `đồng hành`, `Hà Nội`) never splits over two lines, in any text. If one splits, add it to `src/content/no-break.ts`. Never fix it in a component.
  - Text is solid, never outlined.
  - The figures of one group stand in one row, never stacked.
  - Every component's left and right edges stand on the layout grid (`.columns`), with no one-off offsets.
  - Color matches meaning: everything about a field uses that field's color, through `fieldTone()`. Everything else is cobalt and ivory, apart from the exceptions in Section 2.A.
- **Workflow:** every feature or behavior change goes spec → issue → branch → PR → review → merge into `dev`.
  - The issue body is the spec: **Goal**, **Done when** (a checklist), **Depends on**, **Spec** (pointers into `SPEC.md`). See #4–#6.
  - A large or multi-agent task also gets a plan in `docs/plans/YYYY-MM-DD-<topic>.md`. It never contradicts `SPEC.md`.
  - Assign yourself the issue before starting.
  - A trivial fix (typo, dependency bump, formatting) skips the spec: open an issue, then a PR.
  - A human reviews and merges. The author agent never merges its own PR.
- **Commits:** `type(scope): one-line summary`, e.g. `feat(map): draw route segments`. Types: `feat`, `fix`, `docs`, `chore`, `refactor`. Branch names are free. This overrides any personal or global ticket-prefix commit rule.
- **Branches:** branch off `dev` and open PRs into `dev`. Never target `main`; it only gets release PRs from `dev`. `v1` is the frozen v1 snapshot: never commit to it.
- **PRs:** put `Closes #<n>` in the description so the issue closes on merge.
- **Before pushing:** run `pnpm format:check && pnpm lint && pnpm typecheck && pnpm test && pnpm build` (`pnpm format` fixes formatting).
