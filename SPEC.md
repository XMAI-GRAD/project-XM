# project-xm — Spec (v2)

Short context, written to paste into AI prompts. It has three parts:

1. Scope & flows
2. Data & API contract
3. Assets, color & motion

If a change alters behavior described here, update this file in the same PR. Coding rules for AI live in [`AGENTS.md`](AGENTS.md). The v2 build plan is [`docs/plans/2026-12-11-v2-content-and-layout.md`](docs/plans/2026-12-11-v2-content-and-layout.md).

- **Repo:** https://github.com/XMAI-GRAD/project-XM (public)
- **Board:** https://github.com/orgs/XMAI-GRAD/projects/2
- **v2 deadline:** to be confirmed.
- **Content source:** the brief "NỘI DUNG WEB HANOI CREATIVE CITY · bản 10/12/2026" (kept outside the repo). Its text is copied into the YAML files in `data/`.
- **v1:** the first version (the "Mạch nối ngàn năm" explorer: 12 points, map, accounts, comments) is frozen on the branch `v1` at `c7169bb`. Nothing from v1's content carries into v2 unless the new brief repeats it (Part 2).

---

## Part 1 — Scope & user flows

### What it is

The website of **Hanoi Creative City — UNESCO City of Design**, run by the Trung tâm Điều phối các Hoạt động Sáng tạo Hà Nội. It is a graduation project by a graphic-design student. It ships as a website and an installable PWA, **in Vietnamese only**.

v2 is the Centre's public front door. A visitor should be able to:

- understand what the Centre does (three functions, five fields, six participant groups);
- find a member space in the **Mạng lưới 128 Không gian Văn hóa Sáng tạo**;
- discover projects and events;
- start a collaboration (join the network, book space at Hanoi Museum, or partner).

**Motion and design are the focus; code is secondary.**

- **Audience:** the defense committee (desktop or projector) and public visitors.
- **Design:** our existing design system stays: palette, ratio, Phudu + Inter, the designer's drawn glyphs, marks, logo and cursor (Part 3). v2 adopts new **layouts** and **animations** from two references (Part 3, References). There are no new comps from the designer; where a screen has no comp, it follows the references with our tokens.
- **Desktop first** at a 1920 px reference, responsive down to 360 px. There are no separate mobile comps.

### Sitemap

```
/vi                         Trang chủ (Home)
├── gioi-thieu              01 Giới thiệu
├── linh-vuc-dich-vu        02 Lĩnh vực & Dịch vụ (five fields, three services)
├── mang-luoi-khong-gian    03 Mạng lưới Không gian (map of the 128 spaces)
├── du-an-su-kien           04 Dự án & Sự kiện
│   └── [slug]              Project or event detail
└── hop-tac-lien-he         05 Hợp tác & Liên hệ (three forms)
```

- **Header (desktop):** logo + the quick-contact email `lienhe@hanoicreativecity.com` · a search pill in the centre ("Tìm không gian, lĩnh vực, sự kiện...") · the five numbered links 01–05 · a **Menu** pill. It is fixed and switches its colors to suit the section under it.
- **Menu:** the Menu pill opens a full-screen menu with the five numbered links, the contact emails and the social channels. Escape and the close button close it; focus returns to the pill.
- **Footer:** four columns, the credits, and a full-width **HANOI CREATIVE CITY** wordmark (Part 1, Screens).
- **`sitemap.xml`:** every public page, including each project/event detail page.
- **Removed from v1:** `/[lang]/explore/*`, `/maps`, `/events`, `/join` and `/about`, with no redirects. `/en/*` no longer exists. Accounts and login are not yet specified for v2 (Open below).

### Screens

Each screen lists its sections in order. The layout source for each is in the plan.

**Home (`/vi`)**

1. **Hero:**
   - the label "TRUNG TÂM ĐIỀU PHỐI CÁC HOẠT ĐỘNG SÁNG TẠO HÀ NỘI · UNESCO City of Design";
   - the headline "ĐIỀU PHỐI NGUỒN LỰC. KẾT NỐI SÁNG TẠO HÀ NỘI.", the lead, and two CTAs: **[Khám phá 128 Không gian →]** goes to `/vi/mang-luoi-khong-gian`, **[Đề xuất Hợp tác]** to `/vi/hop-tac-lien-he`;
   - the **three core functions** as a switcher, "01 / 03 Điều phối · 02 / 03 Kết nối · 03 / 03 Cung cấp Dịch vụ". It advances automatically with a progress line and shows the selected function's text.
2. **Media reel:** the 20-second motion-identity video in a card that grows to full width on scroll. It shows a placeholder until the video exists.
3. **Five fields:** a list of the five fields with big rows. Each row links to its section on `/vi/linh-vuc-dich-vu`, and there is a "Xem tất cả" link.
4. **Featured projects:** the section title as a giant word that holds while a strip of the five fields' marks passes over it, then the **three featured projects** as stacked cards (01/03–03/03), each linking to its detail page: Lễ hội Thiết kế Sáng tạo Hà Nội; Công bố Bản đồ 128 Không gian Sáng tạo; Triển lãm Sáng tạo trẻ trên chất liệu làng nghề Phú Xuyên.
5. **Network:** the manifesto "Không chỉ là một danh hiệu. Chúng tôi kết nối con người, không gian và sáng kiến trong một mạng lưới mở.", the **six participant groups** as cards, and the figures **128 Không gian Thành viên · 500+ Đơn vị Đồng hành · 1.000+ Nhà Sáng tạo**.
6. **Milestones ("Mốc thời gian"):** the six milestones 2019 · 2021 · 2022 · 2023 · 2024 · 2025, read from the same `timeline` in `data/about.yaml` as the Giới thiệu page (which keeps its own timeline). A winding line with the designer's year badges, and a card for each year.
7. **Network teaser:** a statement with an animated graph of linked nodes, and a CTA to the network map.
8. **Talks & media:** a horizontal row of cards for the talks "Giúp nhau làm nghề" and "Di sản tự sinh" and the video.
9. **Collaborate CTA:** a big call to propose a collaboration, with links to the three flows on `/vi/hop-tac-lien-he`.

**Giới thiệu (`/vi/gioi-thieu`)**

- **Opening:** the heading "Hà Nội gia nhập hệ thống Thành phố Sáng tạo của UNESCO", the introduction (the hanoicreativecity.com/gioi-thieu-2 article; the final text is pending), and the founding paragraph (Decision 5067/QĐ-UBND).
- **Timeline:** 2019–2025. The 2022 entry adds "Nghị quyết 09-NQ/TU".
- **"Triết lý 5 Nếp Mái Hà Nội":** five roof shapes from 1049 to 2010 (Chùa Một Cột · Đình Mông Phụ · Khuê Văn Các · Bảo tàng Lịch sử · Bảo tàng Hà Nội), each tied to one of the five fields.
- **Operating structure:** the Coordination Board and the Advisory Council, and two download buttons (Brand Catalogue, 36 pages, PDF; Brand Profile, 28 pages, PDF). A button whose file isn't in `public/downloads/` yet is shown disabled with "Sắp có".
- **Operators:** UBND Thành phố Hà Nội · Sở Văn hóa và Thể thao · Bảo tàng Hà Nội · Tạp chí Kiến trúc.

**Lĩnh vực & Dịch vụ (`/vi/linh-vuc-dich-vu`)**

- An editorial two-column page.
  - **Left column (sticky):** an index 01–05 and the active field's roof module and image.
  - **Right column:** the long content.
- **Part A, the five fields** (each an anchor, e.g. `#thiet-ke-ung-dung`): the long name, its roof, the body text and examples. Clicking the index scrolls to a field; scrolling updates the index.
- **Part B, the three service groups at Hanoi Museum:** spatial infrastructure; coordination, co-organisation and advisory; communications. The CTA **[Đăng ký Sử dụng Dịch vụ →]** goes to `/vi/hop-tac-lien-he?luong=2`.

**Mạng lưới Không gian (`/vi/mang-luoi-khong-gian`)**

- An interactive mini map of the member spaces, on our own map artwork (Part 3, Map).
- A list beside the map, filterable by field and searchable by name or address. Selecting a space in either place highlights it in both and opens its card.
- A space marked `sample` (a placeholder until the real roster arrives) shows "Dữ liệu mẫu" on its card. While any exist, the page says it contains sample data.

**Dự án & Sự kiện (`/vi/du-an-su-kien`)**

- **Two filter rows:** the five fields, and the status (**Đang diễn ra · Sắp tới 2027 · Đã thực hiện 2024–2026**). Filters live in the URL query (`?linh-vuc=<field slug>&trang-thai=<status>`).
- **Group 1, the four proposed key events of 2027:** Lễ hội Thiết kế Sáng tạo 2027 – Nhịp Đô Thị Mới · Nhạc hội Âm Vang Kinh Kỳ · Tết Sáng Tạo Hà Nội · Tuần lễ Sân Khấu Mở Hà Nội.
- **Group 2, the project archive 2024–2026:** projects across the five fields.
- **Group 3, the media & dialogue library:** the motion-identity video, recordings of the talks, and press photos.

**Project or event detail (`/vi/du-an-su-kien/[slug]`)**

- A header with the title, subtitle, field mark, dates, venue and partners.
- For events: the schedule and a **[Đăng ký tham gia]** button that opens the registration form.
- The body and an image gallery.

**Hợp tác & Liên hệ (`/vi/hop-tac-lien-he`)**

- **Three flow cards**, each opening a **multi-step form**. `?luong=1|2|3` opens one directly.
  - **Luồng 01, join the 128-space network** (creative hubs, galleries, craft workshops, university spaces): unit name · field · address · activity profile.
  - **Luồng 02, book space and co-organise at Hanoi Museum** (artists, curators, cultural organisations): indoor or outdoor zone · expected dates · proposal summary.
  - **Luồng 03, business, international and press partnerships** (sponsors, UCCN partners, cultural institutes, media): organisation · contact · partnership type · message.
- **The four-step process:** (01) online receipt → (02) expert consultation through the Advisory Council → (03) coordination of space, procedures and partners → (04) delivery and communications.

**Footer (every page)**

- **Column 1, headquarters:** the Hanoi Museum grounds, Phạm Hùng, Hà Nội · 09:00–17:00 (Tuesday–Sunday) · hotline 0984 997 579.
- **Column 2, specialist contacts:** Ban Điều phối Mạng lưới (`mangluoi@`), Ban Dịch vụ Không gian (`khonggian@`), Hợp tác Quốc tế (`hoptac@`), all at `hanoicreativecity.com`.
- **Column 3, official channels:** Facebook · Instagram · YouTube · LinkedIn. A channel without a URL yet shows as plain text.
- **Column 4, legal:** the supervisory body, Sở Văn hóa và Thể thao TP. Hà Nội · Member of the UNESCO Creative Cities Network, Design (since 2019).
- **Credits:** "© 2026 Hanoi Creative City." and the team's signature line, kept from v1.
- The full-width **HANOI CREATIVE CITY** wordmark.

Supporting routes: a Vietnamese 404 for unknown paths and slugs.

### Flows

- **Browse:** every page is readable without logging in.
- **Search (header):** matches spaces (name, address), fields (short and long names) and projects/events (title), ignoring case and diacritics. Results are grouped by type and link to the space on the map, the field's anchor, or the detail page.
- **Forms:**
  - native validation (`required`, `type="email"`, `maxlength`);
  - moving between steps keeps the answers;
  - after submitting, a confirmation explains the four steps;
  - where submissions go is open (below).
- **Downloads:** a plain link to the PDF in `public/downloads/`.

### Open (not yet specified)

These are decided after the new UI is reviewed, and this spec gets updated then. Until that review, the plan's UI phase builds without them.

- Accounts and login for v2, and what (if anything) people can save or comment on.
- Where the collaboration forms and event registration submit, and who receives them.

### Out of scope

- English or any other language; runtime machine translation
- Map APIs, tile services, API keys, routing or directions
- 3D/WebGL rendering
- CMS or admin dashboard
- Offline mode, push notifications
- Dark/light mode (one designed theme only)
- E2E tests
- Analytics

---

## Part 2 — Data & API contract

### Content: YAML in `data/`

All text is Vietnamese: plain strings, not `{ vi, en }` objects. Where the brief repeats something v1 already had, the v1 text is reused as is: the founding paragraph, the timeline, the operators, the headquarters address, the hours and the hotline.

| File                    | Holds                                                                                                             |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `data/site.yaml`        | Brand, full name, designation, quick-contact email, footer columns, social channels, credits, signature           |
| `data/home.yaml`        | Home: hero, the three functions, section titles, manifesto, figures, the six groups, CTAs                         |
| `data/about.yaml`       | Giới thiệu: heading, introduction, founding paragraph, timeline, the five roofs, governance, downloads, operators |
| `data/fields.yaml`      | The five fields (shared by Home, Lĩnh vực & Dịch vụ, filters and search)                                          |
| `data/services.yaml`    | The three service groups and the service CTA                                                                      |
| `data/spaces.yaml`      | The member spaces of the network (sample entries until the roster arrives)                                        |
| `data/projects.yaml`    | Projects and events (detail pages, filters, Home's featured three)                                                |
| `data/media.yaml`       | The motion-identity video, the talks and press photos                                                             |
| `data/collaborate.yaml` | Hợp tác & Liên hệ: intro, the three flows (labels, audiences, fields), the four steps                             |
| `data/network.yaml`     | Mạng lưới Không gian: title, subtitle, sample-data note                                                           |

- **List files** (`fields`, `services`, `projects`, `spaces`) keep their items under `items:`, next to that page's own copy (title, subtitle, status labels…).
- **Content vs UI strings:** copy from the brief goes in YAML. Interface text goes in `src/i18n/dictionaries/vi.json`: nav labels, buttons, form labels, filter labels, empty states, aria labels.
- When the designer changes text or images, they edit YAML and push assets. Logic code doesn't change.

**Getting data:** read content only through `src/content/`, which imports the YAML as text through the bundler (so `next dev` reloads an edit) and parses it with the `yaml` package.

```ts
getPage(name)                          // typed per page: site, home, about, sectors, projects, network, collaborate
getFields(): Field[]                   // in file order (01–05)
getField(slug: string): Field | undefined
getServices(): Service[]
getSpaces(filter?: { field?: string }): Space[]
getProjects(filter?: { field?: string; status?: Status }): Project[]   // newest start date first; undated ones after, in file order
getProject(slug: string): Project | undefined
getFeaturedProjects(): Project[]       // Home's three, in `featured` order
getMedia(): Media                      // the video, the talks, press photos
fieldSlugs, spaceSlugs, projectSlugs: ReadonlySet<string>   // validate every user-supplied slug
```

**Shapes:**

```ts
interface Photo {
  src: string; // "/fields/…", "/spaces/…", "/projects/<slug>/…", "/media/…"
  temporary?: boolean; // a stand-in until the real photo arrives
  width: number;
  height: number;
  alt: string;
}

interface Field {
  slug: string; // "thiet-ke-ung-dung", "kien-truc-do-thi", "thu-cong-my-nghe", "nghe-thuat-bieu-dien", "my-thuat-thi-giac"
  code: string; // "01"…"05"
  name: string; // Home and filters: "Thiết kế ứng dụng"
  longName: string; // detail: "Thiết kế Ứng dụng & Truyền thông Sáng tạo"
  roof: Roof; // which of the five roofs this field pairs with
  body: string[]; // paragraphs
  examples: string[]; // named projects and programmes
  image?: Photo;
}
type Roof =
  | "bao-tang-ha-noi"
  | "bao-tang-lich-su"
  | "dinh-mong-phu"
  | "chua-mot-cot"
  | "khue-van-cac";

interface Service {
  code: string;
  name: string;
  subtitle?: string;
  body: string;
} // subtitle: the brief's own label, e.g. "Spatial Infrastructure"

interface Space {
  slug: string;
  name: string;
  fields: string[]; // field slugs
  address: string;
  district?: string;
  mapPosition?: { x: number; y: number }; // on the map artwork; see Part 3, Map
  sample?: boolean; // true for placeholder entries
  image?: Photo;
}

type Status = "dang-dien-ra" | "sap-toi" | "da-thuc-hien";
interface Project {
  slug: string;
  kind: "event" | "project";
  title: string;
  subtitle?: string;
  fields: string[]; // field slugs
  status: Status;
  date?: string; // YYYY-MM-DD; absent while "dự kiến" with no date
  endDate?: string; // YYYY-MM-DD
  venue?: string;
  partners?: string[];
  schedule?: { time: string; title: string }[]; // events
  summary?: string;
  body?: string[];
  featured?: number; // 1–3: position among Home's featured projects
  proposed?: boolean; // shown with "Dự kiến"
  images: Photo[];
}
```

Text marks (`RichText`): `{glyph-…:x}` swaps `x` for a designer-drawn glyph (`x` is what screen readers hear), and `{b:…}` renders `<strong>`.

**Build check.** `src/content/` validates all YAML when it loads, so **a bad edit fails the build on the Vercel preview, not on prod.** The build fails when any of these happens:

- a slug is duplicated within its file, or a field `code` isn't unique;
- a `fields` entry isn't a field slug;
- `featured` positions aren't exactly 1, 2 and 3;
- a `date` or `endDate` isn't a real `YYYY-MM-DD` day, or `endDate` is before `date`;
- any text is empty (an optional field is left out, not left blank);
- a `kind`, `status`, `roof` or form-field `type` isn't one of its allowed values, or a select has no options;
- an image, video or download file is missing. A download without `file` shows "Sắp có" instead.

The build logs how many spaces are `sample`.

### Database

The Supabase projects and every applied migration stay as they are: `profiles`, `favorites`, `comments`, `contact_submissions` and `get_stats()` still serve the `v1` branch and production until v2 is released. **Don't drop or alter them.** v2's use of the database is open (Part 1, Open). A schema change follows `AGENTS.md`.

### API contract

Content comes from `src/content/` at build time. Server Actions and queries for v2 are specified with the open items in Part 1. They follow the rules in `AGENTS.md`: check the user, validate input, and return `{ ok: true, data } | { ok: false, error }`.

---

## Part 3 — Assets, color & motion

### References

v2 takes layout and motion from two references. It does **not** take their colors, fonts, images or text. Notes and frames are kept outside the repo, in `D:\XMAI GRAD\research\`.

- **"The Dots" video** (`the-dots-video/README.md`): the page skeleton. That covers the fixed header with email, search and Menu; the hero with a three-step switcher; the media reel that grows to full width; the big-row list with hover preview; the giant word over an image strip; the stacked cards; the manifesto band with the card grid; the statement with a node graph; the horizontal card row; the big CTA; the four-column footer with a giant wordmark; and the sticky-index detail page.
- **"Fyrtel Główna" Behance case study** (`fyrtel-glowna-reference/README.md`): the components and motion. That covers line icons that draw themselves; the icon-morph loader; the district map with hover fill; year and news cards with a wipe-up hover; the logo lockup with a sliding sub-unit name; and the event announcement layout.

### Color (source of truth)

This section is the source of truth for color. `DESIGN.md`, `globals.css` and every component follow it. Token names are plain (`navy-500`, `seashell`); don't name them by meaning.

| Token            | Hex       | Share | Role                                     |
| ---------------- | --------- | ----- | ---------------------------------------- |
| `navy-500`       | `#0d1855` | ~12%  | Primary (deep navy)                      |
| `navy-400`       | `#273991` | ~4%   | Navy ramp                                |
| `navy-300`       | `#394fa0` | ~2%   | Navy ramp                                |
| `navy-200`       | `#5c76ba` | ~2%   | Navy ramp                                |
| `seashell`       | `#fff6f1` | ~40%  | The "white": background of most surfaces |
| `frosted-blue`   | `#9ceaff` | ~10%  | Accent                                   |
| `dark-cyan`      | `#008b86` | ~10%  | Accent                                   |
| `brick-red`      | `#b7262a` | ~5%   | Accent                                   |
| `sunflower-gold` | `#fec35a` | ~5%   | Accent                                   |
| `lime`           | `#cbdb2b` | ~5%   | Accent                                   |
| `mauve`          | `#dbb8ff` | ~5%   | Accent                                   |
| `mauve-100`      | `#e6cdff` | —     | Light mauve surface                      |

**Ratio: 20% navy ramp · 40% seashell · 40% accents** (palette confirmed by the designer, 2026-11-07). Keep it in mind when building from a reference.

- The reference's black areas become **seashell with navy type** or **navy bands**, staying within the ratio.
- Its lavender, yellow and blue panels become **mauve**, **lime or sunflower gold**, and **navy-400 or frosted blue**.
- The plan holds the per-section mapping. The designer can override it.

**Text on color:**

- Seashell text on navy (any step) and on brick red.
- Navy (`navy-500`) text on seashell and on every other accent.
- Dark cyan with any text, and seashell on `navy-200`, reach only about 4:1. Use them for large or bold text only.

### Theme

- One designed theme on a seashell background. No dark/light mode.
- Ignore the OS dark setting: set a fixed `color-scheme: light`.

### Motion

- **One stack for everyone: GSAP + ScrollTrigger + Lenis** (smooth scroll), through `@gsap/react` (`useGSAP`). Don't mix in Framer Motion or other animation libraries, and no 3D/WebGL.
- **Reduced motion:** every animation respects `prefers-reduced-motion` (`gsap.matchMedia`). Content appears with no tween, auto-advancing switchers stop, and there's no smooth scroll.
- **Opening:** the existing opening wordmark morph into the header logo stays (scrubbed 1:1 by scroll, no auto-snap, Lenis `wheelMultiplier: 1.0`, `lerp: 0.1`). The v1 rail and its logo docking are retired with the rail.
- **Header:** fixed. Each section declares the header colors it needs; the header switches as the section passes under it.
- **Reference motions** (the plan says where each is used):
  - **The Dots:** the switcher with a progress line, about 4 s per step, pausing on hover and focus; the media card growing to full width, scrubbed; the row hover fill with a round preview; the giant word holding while images scroll under it; stacked sticky cards; the node graph drifting.
  - **Fyrtel:** line icons drawing themselves stroke by stroke; the wipe-up hover fill on cards; the sliding sub-unit lockup; map areas filling on hover.
- Hover-only effects also play on keyboard focus. Auto-advancing motion pauses while hovered or focused, and has a visible pause control.

### Images and video

- Export JPG or PNG at **2400 px on the long edge**, under ~1 MB each. `next/image` resizes and serves AVIF/WebP automatically.
- Folders: `public/fields/`, `public/spaces/`, `public/projects/<slug>/`, `public/media/`, `public/downloads/`. Use kebab-case names, and record `width`, `height` and `alt` in the YAML.
- Video: MP4 (H.264), under ~15 MB, with a poster image. It plays muted, inline and looped in the reel, and has controls on the media page.
- Total: under 200 images, under 300 MB.
- Figma files and raw exports never go in the repo (it's public).

### Map

- The network map uses our own artwork, the designer's map. The Leaflet setup and calibration code from v1 can be reused.
- Spaces come from `src/content/`. Never keep a second copy of space data for the map.
- No map API, tile service or API key.
- A space without `mapPosition` appears in the list but not on the map.
- If the 128 spaces fall outside the artwork's coverage, the artwork needs extending. That is a design task, not a code workaround.

### Fonts

Fonts must include full Vietnamese glyphs. Load them via `next/font/google` with the `vietnamese` subset.

| Use                     | Font  | CSS variable     |
| ----------------------- | ----- | ---------------- |
| Heading, display        | Phudu | `--font-display` |
| Subheading              | Phudu | `--font-display` |
| Body text, labels, meta | Inter | `--font-body`    |

Phudu has capitals only. The reference's condensed display type maps to Phudu 800–900, and its text face to Inter.

### Language

- Vietnamese only. `src/i18n/config.ts` lists one locale, `vi`. Routes stay under `/vi/…`, and the proxy redirects `/` and unprefixed paths there.
- UI strings live in `src/i18n/dictionaries/vi.json`.
- Slugs have no diacritics.

---

## Appendix — environments & ops (not needed in AI prompts)

| Env        | Branch        | Supabase                  |
| ---------- | ------------- | ------------------------- |
| Local      | any           | `project-xm-dev` (shared) |
| Preview    | PRs and `dev` | `project-xm-dev`          |
| Production | `main`        | `project-xm-prod`         |

- **Free tiers only:** Vercel Hobby, Supabase Free, GitHub Free.
- **Env vars:**
  - `NEXT_PUBLIC_SITE_URL` (production and local)
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- **Branches:**
  - `main`: production. It only gets release PRs from `dev`.
  - `dev`: development of v2. Branch off `dev` (any name), open a PR into `dev`, and squash merge.
  - `v1`: the frozen v1 snapshot (`c7169bb`). Never commit to it.
  - `main` and `dev` are protected by rulesets: changes go through a PR, with no force-push or deletion. Squash is the only merge method on `dev`; merge commit is the only one on `main`.
  - The commit format is in `AGENTS.md`.
- **Release:** open a PR `dev` → `main` and merge it with a merge commit. Don't squash: a squashed release makes `dev` and `main` diverge.
- **CI:** Prettier check, lint, typecheck and build, plus `pnpm test` for the pure-logic tests.
- **Deploys:** Vercel deploys previews for PRs, `dev` and `v1`, and production from `main`.
- **PWA:** `manifest.ts` with 192, 512 and maskable icons. No service worker.
- **SEO:** Vietnamese metadata, `sitemap.ts` (pages listed in Part 1, Sitemap) and `robots.ts`.
- **Security headers:** `nosniff`, `strict-origin-when-cross-origin`, `X-Frame-Options: DENY`.

**Before the defense:**

- [ ] Install the PWA on Android Chrome and iOS Safari.
- [ ] Run Lighthouse on Home, Mạng lưới Không gian and Dự án & Sự kiện.
- [ ] Turn on the OS reduced-motion setting and check that nothing breaks and nothing auto-advances.
- [ ] Check every page at 1920×1080, at a 1490×714 laptop viewport, and at 390 px.
