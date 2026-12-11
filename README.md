# project-xm

The public website of the Trung tâm Điều phối các Hoạt động Sáng tạo Hà Nội (Hanoi Creative City), made as a graduation project. It presents the centre, its five fields and services, projects and events, and the collaboration flows, in Vietnamese, and ships as a website and an installable PWA. [SPEC.md](SPEC.md) is the source of truth; [DESIGN.md](DESIGN.md) describes the design system.

## Stack

- Next.js 16 (App Router, Cache Components)
- React 19, TypeScript
- Tailwind CSS 4
- Supabase (Auth and Postgres)
- Vercel
- pnpm

## Getting started

Requires Node 22+ and pnpm.

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open http://localhost:3000. It redirects to `/vi`.

## Scripts

| Script              | What it does                     |
| ------------------- | -------------------------------- |
| `pnpm dev`          | Start the dev server             |
| `pnpm build`        | Production build                 |
| `pnpm test`         | Unit tests (Node test runner)    |
| `pnpm lint`         | ESLint                           |
| `pnpm typecheck`    | TypeScript check                 |
| `pnpm format`       | Format all files with Prettier   |
| `pnpm format:check` | Check formatting without writing |

## Project structure

```
src/
  app/[lang]/     # routes (Vietnamese slugs under /vi)
  i18n/           # locale config and UI strings (vi.json)
  content/        # typed, validated reader of data/*.yaml
  features/       # home, about, sectors, projects, collaborate, auth
  lib/supabase/   # Supabase clients
  components/     # shell (header, footer) and shared pieces
data/             # all page content as YAML (SPEC Part 2)
public/           # icons, cursor, content images
supabase/
  migrations/     # SQL migrations; the only way to change the DB schema
```

## Workflow

- Branches: `main` ← `dev` ← feature branches off `dev`; `v1` is the frozen v1 snapshot.
- Every change goes spec → issue → branch → PR into `dev`; a human reviews and merges.
- Commit messages look like `type(scope): one-line summary`.
- Before pushing: `pnpm format:check && pnpm lint && pnpm typecheck && pnpm test && pnpm build`.
- Work is tracked on the [project board](https://github.com/orgs/XMAI-GRAD/projects/1).
