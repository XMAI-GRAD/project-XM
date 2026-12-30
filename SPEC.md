# project-xm — Spec (v2)

Short context, written to paste into AI prompts. It has three parts:

1. Scope & flows
2. Data & API contract
3. Assets, color & motion

If a change alters behavior described here, update this file in the same PR. Coding rules for AI live in [`AGENTS.md`](AGENTS.md). The visual system is in [`DESIGN.md`](DESIGN.md). Build plans: [v2 content and layout](docs/plans/2026-12-11-v2-content-and-layout.md) (built) and [landing page redesign](docs/plans/2026-12-29-landing-page-redesign.md) (current).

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
- **Design:** the designer's final brand set (brand profile, office set, posters, official palette) replaces every older drawing, color and type size. [`DESIGN.md`](DESIGN.md) turns it into tokens, layouts, components and motion. There are no web comps. Use only the designer's material: if something has no source, leave it out and ask.
- **Rollout:** the shell (header, search, menu, footer) and Home are rebuilt first. The four numbered pages use the new artwork, colors and type in their original layout. The client had the five roofs section removed from Giới thiệu and Home. The project detail pages keep their first v2 look inside the new shell until their turn (Part 3, Legacy tokens).
- **Desktop first** at a 1920 px reference, responsive down to 360 px. There are no separate mobile comps.

- **Design rules** (owner, 2026-12-30): the seven rules in Part 3 apply to every page. The small type roles and the shared list of compound words are in place; the pages follow the rest one by one. This spec already describes the result.

### Sitemap

```
/vi                         Trang chủ (Home)
├── gioi-thieu              01 Giới thiệu
├── linh-vuc-dich-vu        02 Lĩnh vực & Dịch vụ (five fields, three services)
├── du-an-su-kien           03 Dự án & Sự kiện
│   └── [slug]              Project or event detail
└── hop-tac-lien-he         04 Hợp tác & Liên hệ (three forms)
```

- **Header (desktop):** logo · the four numbered links 01–04 · a compact search field at the right ("Tìm không gian, lĩnh vực..."). It is fixed, filled with the ground of the section under it (ivory or cobalt), and switches as that section changes. Below 1100 px the links fold into a **Menu** pill, which shows only there. On a phone: logo, search button, Menu. With JavaScript off the four links show at every width and search and Menu hide; below 768 px the links wrap under the logo and the header scrolls with the page.
- **Menu:** the Menu pill opens a full-screen menu with the four numbered links, the contact emails, the social channels and the UNESCO designation. It has no search; the header has it. Escape and the close button close it; focus returns to the pill.
- **Footer:** four columns, the credits, and **HANOI CREATIVE CITY** across the full width (Part 1, Screens).
- **`sitemap.xml`:** every public page, including each project/event detail page.
- **Removed from v1:** `/[lang]/explore/*`, `/maps`, `/events`, `/join` and `/about`, with no redirects. `/en/*` no longer exists. Accounts and login are not yet specified for v2 (Open below).

### Screens

Each screen lists its sections in order. Home's layout is in `DESIGN.md`, Section 7.1. The layouts for the other screens are in Sections 7.2–7.6, not built yet; those screens follow the v2 plan until they are rebuilt.

**Home (`/vi`)**

1. **Hero:**
   - the label "TRUNG TÂM ĐIỀU PHỐI CÁC HOẠT ĐỘNG SÁNG TẠO HÀ NỘI" and "UNESCO City of Design";
   - the headline in two placed lines, "ĐIỀU PHỐI NGUỒN LỰC / KẾT NỐI SÁNG TẠO HÀ NỘI", the lead, and two CTAs: **[Khám phá 128 Không gian →]** goes to the map in the network section on Home (`/vi#ban-do`), **[Đề xuất Hợp tác]** to `/vi/hop-tac-lien-he`;
   - the title is small and stands clear of the printed drawing at its right.
   - the labels, headline, lead and CTAs are one block, beside the drawing and centered on the height with it; below 1024 px the drawing goes under the block. The drawing enters with motion and then reacts to the pointer: the nearest diamond grows and shows its links. It is decorative.
2. **Core functions ("03 Tính chất Cốt lõi"):** Điều phối, Kết nối and Cung cấp Dịch vụ with their texts, beside the first 18 seconds of the TVC, which loops with its own sound at 30% of the original level (owner, 2026-12-31, issue #212). No English labels.
   - On a desktop the video starts in a tall frame beside the texts, soon opens to the whole picture, and grows with the scroll once the texts have gone by. At its full size all of it shows below the header, and it rests there for a moment. It never covers the texts and never holds the scroll. On a smaller screen it stands below the texts and grows in its place.
   - The sound is loudest while the video is in the middle of the screen, and fades to nothing as it leaves. A browser allows sound only after a click, a tap or a key, so until then the video plays muted. An iPhone doesn't let a page set the volume: there the sound doesn't fade.
   - Two buttons: sound and pause, on the video on a desktop and under it on a smaller screen. While the sound is off, its button says "Bật âm thanh". The video stops off screen and in a hidden tab. Under reduced motion it stands still at its full size until the visitor plays it.
3. **Milestones ("Mốc thời gian"):** the six milestones 2019 · 2021 · 2022 · 2023 · 2024 · 2025, read from the same `timeline` in `data/about.yaml` as the Giới thiệu page (which keeps its own timeline). One line across the screen carries every year with its text, once each, in one ordered list; on a desktop the scroll moves a mandala along it, and the year it reaches is larger than the others.
4. **Manifesto:** "Không chỉ là một danh hiệu" and "Chúng tôi kết nối con người, không gian và sáng kiến trong một mạng lưới mở", two lines of solid text on a cobalt band. The page turns from ivory into the band, and back below it, through rows of diamonds, a halftone fade.
5. **Five fields:** a list of the five fields beside the active field's poster composition. Pointing at or focusing a row changes the composition. The section scrolls like any other: the scroll never holds the page or changes the field. Each row links to its section on `/vi/linh-vuc-dich-vu`, and there is a "Xem tất cả" link. On a phone each row shows the field's symbol, with no composition.
6. **Projects and events:**
   - the **three featured projects**, as equal framed cards in one row, each linking to its detail page: Sáng kiến Công nghệ Số & Giao lưu Văn hóa Quốc tế; Lễ hội Thiết kế Sáng tạo Hà Nội; Chuỗi triển lãm Mỹ thuật & Thủ công tại Bảo tàng Hà Nội. A project without a photo shows its first field's composition;
   - the four key events planned for 2027; the list's heading says "Dự kiến", so the rows don't;
   - a link to `/vi/du-an-su-kien`, which has the archive of projects.
7. **Network (`#mang-luoi`):** the statement "Mạng lưới 128 Không gian Văn hóa Sáng tạo", the **six participant groups** and the figures **128 Không gian Thành viên · 500+ Đơn vị Đồng hành · 1.000+ Nhà Sáng tạo** in one row, beside an **interactive map**. The header search results for spaces land on this anchor. The section has no CTA and no list of spaces.
   - The map shows 81 points copied from the public map of Cửa Ô Sáng Tạo, credited with a link below it. It zooms (buttons, Ctrl/⌘ + wheel, two fingers) and pans; a plain wheel still scrolls the page. Hovering or tapping a dot shows its name. Closer in, names show by themselves, and a dot whose name is written has no hover. The picture stays until the map is ready, and if it fails to load. The hero's main button leads to it.
8. **Services:** the three service groups at Hanoi Museum, one line each (`summary` in `data/services.yaml`; the full texts are on `/vi/linh-vuc-dich-vu`), with a photo as wide as the screen between them and the heading. **[Đăng ký Sử dụng Dịch vụ]** goes to `/vi/hop-tac-lien-he?luong=2`.
9. **Collaborate CTA:** a call to propose a collaboration, with links to the three flows on `/vi/hop-tac-lien-he` and who each one is for. The four steps of the process are on that page.

**Talks** ("Giúp nhau làm nghề", "Di sản tự sinh") are hidden on Home until one has a `recording` in `data/media.yaml`. Then the talks that have one stand between the services and the call to collaborate, as printed tickets that link to it.

Home has no copy of the Giới thiệu page (introduction, founding decision, operators, governance, publications): owner decision, 2026-12-30, issue #176.

There is no separate media reel. The TVC plays in the core functions.

**Giới thiệu (`/vi/gioi-thieu`)**

- **Opening:** the two lines "Hà Nội gia nhập hệ thống / Thành phố Sáng tạo của UNESCO", the founding paragraph (Decision 5067/QĐ-UBND) and the full introduction sit on the left, with the vivid mandala on the right. Keep the current text from hanoicreativecity.com/gioi-thieu-2 until the final copy arrives.
- **Timeline:** each of the six years from 2019 to 2025 sits in a roof badge. A line draws between them in sequence as in v1. The 2022 entry includes "Nghị quyết 09-NQ/TU". Reduced motion and static pages show the complete line.
- **Operating structure:** the Coordination Board and the Advisory Council, then Brand Profile and Brand Guideline. Each publication shows a short summary under its title and a PDF label, without a page count. Show "Sắp có" until a download link is available.
- **Operators:** UBND Thành phố Hà Nội · Sở Văn hóa và Thể thao · Bảo tàng Hà Nội · Tạp chí Kiến trúc. Pair each name with a diamond halftone of its headquarters. Use the same diamond spacing and baseline for all four façades, with similar roof heights. Keep the image sources in `data/about.yaml`.

**Lĩnh vực & Dịch vụ (`/vi/linh-vuc-dich-vu`)**

- An editorial two-column page.
  - **Left column (sticky):** an index 01–05 and the active field's poster. The poster is hidden at 900px and below.
  - **Right column:** the long content.
- **Part A, the five fields** (each an anchor, e.g. `#thiet-ke-ung-dung`): the long name, its roof, the body text and examples. Clicking the index scrolls to a field; scrolling updates the index.
- **Part B, the three service groups at Hanoi Museum:** spatial infrastructure; coordination, co-organisation and advisory; communications. The CTA **[Đăng ký Sử dụng Dịch vụ →]** goes to `/vi/hop-tac-lien-he?luong=2`.

**Mạng lưới Không gian** has no page or nav tab of its own (owner decision, 2026-12-12). The network has section 7 on Home (`#mang-luoi`). There is no list of the member spaces. The map there shows another site's points, not this network's roster, and is not linked to search. A space found by the header search links to that section (`/vi#mang-luoi`, with no space selected); a result for a space marked `sample` (a placeholder until the real roster arrives) still carries the "Dữ liệu mẫu" label.

**Dự án & Sự kiện (`/vi/du-an-su-kien`)**

- **Two filter rows:** the five fields, and the status (**Đang diễn ra · Sắp tới 2027 · Đã thực hiện 2024–2026**). Filters live in the URL query (`?linh-vuc=<field slug>&trang-thai=<status>`).
- **Group 1, the four proposed key events of 2027:** Lễ hội Thiết kế Sáng tạo 2027 – Nhịp Đô Thị Mới · Nhạc hội Âm Vang Kinh Kỳ · Tết Sáng Tạo Hà Nội · Tuần lễ Sân Khấu Mở Hà Nội.
- **Group 2, the project archive 2024–2026:** projects across the five fields.
- **Group 3, the media & dialogue library:** the motion-identity video and the recordings of the talks, as three printed tickets. One without a file says so ("Video sắp có", "Bản ghi sắp có"). Press photos join when there are any.
- Each event's card shows its own picture (`images[0]`): a photo turned into a diamond halftone in its field's color, cobalt without a field. Three of the four photos are on theme, not of the event, so the detail page calls them "Ảnh minh họa".
- An event without a date or a venue shows "Thời gian sắp có" and "Địa điểm sắp có". A group with no match for the filters keeps its heading and says "Chưa có mục nào khớp bộ lọc này."

**Project or event detail (`/vi/du-an-su-kien/[slug]`)**

- A header frame in the pale color of the item's first field (`fieldTone()`, cobalt without one), with the main picture (`images[0]`), title, subtitle, dates, venue and partners. An item without a picture shows its field's drawing instead. An event without a date or venue says "sắp có"; a project leaves the row out.
- For events: the schedule and a **[Đăng ký tham gia]** button that opens the registration form. Decided 2026-12-29, not yet built: the button opens a panel with the contact address instead ("Đăng ký qua email:").
- The body, then its titled sections (Bối cảnh & Mục tiêu, Vai trò điều phối của Trung tâm, Tác động & Kết quả in the brand profile). A picture with a `source` shows a line under it: what the photo shows; for a photo from the web also its author, its license and "(đã chỉnh sửa)", as the license asks. A photo from the web needs its license in the YAML; the build fails without it.
- Each archive project has its text and a main picture. A picture is a diamond halftone in the color of the project's first field, except the four main pictures from the brand profile (the festival, the exhibition series, the digital initiatives and the map, which is jade here).

**Hợp tác & Liên hệ (`/vi/hop-tac-lien-he`)**

- **Three flow cards**, one per row, each opening a **multi-step form** in place, one at a time. `?luong=1|2|3` opens one directly.
  - **Luồng 01, join the 128-space network** (creative hubs, galleries, craft workshops, university spaces): unit name · field · address · activity profile.
  - **Luồng 02, book space and co-organise at Hanoi Museum** (artists, curators, cultural organisations): indoor or outdoor zone · expected dates · proposal summary.
  - **Luồng 03, business, international and press partnerships** (sponsors, UCCN partners, cultural institutes, media): organisation · contact · partnership type · message.
- **The four-step process:** (01) online receipt → (02) expert consultation through the Advisory Council → (03) coordination of space, procedures and partners → (04) delivery and communications.

**Footer (every page)**

- **Column 1, headquarters:** the Hanoi Museum grounds, Phạm Hùng, Hà Nội · 09:00–17:00 (Tuesday–Sunday) · hotline 0984 997 579 · the contact email `lienhe@hanoicreativecity.com`.
- **Column 2, specialist contacts:** Ban Điều phối Mạng lưới (`mangluoi@`), Ban Dịch vụ Không gian (`khonggian@`), Hợp tác Quốc tế (`hoptac@`), all at `hanoicreativecity.com`.
- **Column 3, official channels:** Facebook · Instagram · YouTube · LinkedIn. A channel without a URL yet shows as plain text.
- **Column 4, legal:** the supervisory body, Sở Văn hóa và Thể thao TP. Hà Nội · Member of the UNESCO Creative Cities Network, Design (since 2019).
- **Credits:** "© 2026 Hanoi Creative City." The team's signature line, kept from v1, is in the HTML but hidden (`display: none`).
- **HANOI CREATIVE CITY** across the full width (decorative, hidden from assistive technology).

Supporting routes: a Vietnamese 404 for unknown paths and slugs.

### Flows

- **Browse:** every page is readable without logging in.
- **Search (header):** matches spaces (name, address), fields (short and long names) and projects/events (title), ignoring case and diacritics. Results are grouped by type and link to the network section on Home, the field's anchor, or the detail page.
  - Each group shows its total and at most five rows. "Xem tất cả" shows the rest of that group in place, since there is no list page for spaces.
  - Before typing, and when nothing matches, the panel offers the five fields as shortcuts.
- **Forms:**
  - native validation (`required`, `type="email"`, `maxlength`);
  - moving between steps keeps the answers;
  - after submitting, a confirmation explains the four steps.
  - Decided 2026-12-29, not yet built: nothing is sent. The last step shows the matching address ("Gửi đề xuất tới:") instead of a confirmation. It is a change of its own: the page's move to the final brand (issue #166) kept its behavior and texts.
- **Publications:** Brand Profile opens the site's own `/downloads/brand-profile.pdf` in a new tab. Use the browser's PDF viewer without forcing a download. Serve publication copies from `public/downloads/` without a language prefix. Other publications can use a public HTTPS Google Drive file link.

### Open (not yet specified)

- Accounts and login for v2, and what (if anything) people can save or comment on. The existing sign-in code and tables stay; no page shows an account button.
- A real video for the website (Home's media reel, the media library).

### Out of scope

- English or any other language; runtime machine translation
- A map page or a map of the member roster, map services that need an API key, routing or directions. The one map is in Home's network section
- 3D/WebGL rendering, except that map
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
| `data/site.yaml`        | Brand, full name, designation, contact email, footer columns, social channels, credits, signature                 |
| `data/home.yaml`        | Home: hero, the three functions, section titles, manifesto, figures, the six groups, CTAs                         |
| `data/about.yaml`       | Giới thiệu: heading, introduction, founding paragraph, timeline, governance, downloads, operators; the five roofs |
| `data/fields.yaml`      | The five fields (shared by Home, Lĩnh vực & Dịch vụ, filters and search)                                          |
| `data/services.yaml`    | The three service groups and the service CTA                                                                      |
| `data/spaces.yaml`      | The member spaces of the network (sample entries until the roster arrives)                                        |
| `data/map.yaml`         | The points of the map in Home's network section, its stand-in picture and the credited source                     |
| `data/projects.yaml`    | Projects and events (detail pages, filters, Home's featured three)                                                |
| `data/media.yaml`       | The motion-identity video, the talks and press photos                                                             |
| `data/collaborate.yaml` | Hợp tác & Liên hệ: intro, the three flows (labels, audiences, fields), the four steps                             |

- **List files** (`fields`, `services`, `projects`, `spaces`) keep their items under `items:`, next to that page's own copy (title, subtitle, status labels…).
- **Content vs UI strings:** copy from the brief goes in YAML. Interface text goes in `src/i18n/dictionaries/vi.json`: nav labels, buttons, form labels, filter labels, empty states, aria labels.
- When the designer changes text or images, they edit YAML and push assets. Logic code doesn't change.

**Getting data:** read content only through `src/content/`, which imports the YAML as text through the bundler (so `next dev` reloads an edit) and parses it with the `yaml` package.

```ts
getPage(name)                          // typed per page: site, home, about, sectors, projects, collaborate
getFields(): Field[]                   // in file order (01–05)
getField(slug: string): Field | undefined
getServices(): Service[]
getSpaces(): Space[]
getMap(): { source; picture: Photo; items: MapPoint[] } // the points on Home's map; `at` is [latitude, longitude]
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
  source?: {
    title: string;
    author?: string;
    url?: string;
    license?: { name: string; url: string }; // required with a url
  };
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
  summary: string;
  body: string;
} // subtitle: the brief's own label, e.g. "Spatial Infrastructure"; summary: one line for Home

interface Space {
  slug: string;
  name: string;
  fields: string[]; // field slugs
  address: string;
  district?: string;
  sample?: boolean; // true for placeholder entries
  image?: Photo;
}

type Status = "dang-dien-ra" | "sap-toi" | "da-thuc-hien";
interface Project {
  slug: string;
  kind: "event" | "project";
  title: string;
  titleLines?: string[]; // the title with its line breaks, for Home's cards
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
  sections?: { title: string; body: string }[]; // titled paragraphs, after the body
  featured?: number; // 1–3: position among Home's featured projects
  proposed?: boolean; // shown with "Dự kiến"
  images: Photo[];
}
```

Text marks (`RichText`): `{b:…}` renders `<strong>`. The drawn letters (`{glyph-…:x}`) and colored words (`{gold:…}`) are retired.

Home copy that is tied to a drawing:

```ts
hero.title: string[]; // exactly two lines, placed by hand
functions.title, projects.title, network.title: string[]; // read as one line
functions.video: { src: string; poster: Photo }; // the poster's alt names the video
functions.items: … // exactly three
network.manifesto: { headline: string; body: string };
network.groups: string[]; // exactly six
network.figures: … // exactly three
```

**Build check.** `src/content/` validates all YAML when it loads, so **a bad edit fails the build on the Vercel preview, not on prod.** The build fails when any of these happens:

- a slug is duplicated within its file, or a field `code` isn't unique;
- a `fields` entry isn't a field slug;
- `featured` positions aren't exactly 1, 2 and 3;
- a project's `titleLines` don't join into its `title`;
- a `date` or `endDate` isn't a real `YYYY-MM-DD` day, or `endDate` is before `date`;
- a map point isn't in or around Hà Nội (this also catches a swapped latitude and longitude), or the map's source has no `https://` link;
- any text is empty (an optional field is left out, not left blank);
- Home doesn't have exactly two title lines, three functions, six groups and three figures, because each has its own place in the layout;
- Giới thiệu lacks two lines for each of its opening and governance titles, six milestones or four operators with credited images;
- a `kind`, `status`, `roof` or form-field `type` isn't one of its allowed values, or a select has no options;
- a referenced local image, video or download file is missing, or a publication link is outside Google Drive. A publication with neither `file` nor `driveUrl` shows "Sắp có".

The build logs how many spaces are `sample`.

### Database

The Supabase projects and every applied migration stay as they are: `profiles`, `favorites`, `comments`, `contact_submissions` and `get_stats()` still serve the `v1` branch and production until v2 is released. **Don't drop or alter them.** v2's use of the database is open (Part 1, Open). A schema change follows `AGENTS.md`.

### API contract

Content comes from `src/content/` at build time. Server Actions and queries for v2 are specified with the open items in Part 1. They follow the rules in `AGENTS.md`: check the user, validate input, and return `{ ok: true, data } | { ok: false, error }`.

---

## Part 3 — Assets, color & motion

### Sources

1. **The designer's brand set** is the source for every color, shape, picture and printed composition: the brand profile, the office set, the poster set, the palette sheet and the vision deck. The raw files stay outside the repo (it's public). The drawings the site uses are in `src/components/brand/art/`, and the photos are in `public/`.
2. **The moodboard** sets layout proportion and pacing. It never sets color.
3. **The TVC** sets the direction of movement. Its first 18 seconds also play in the core functions on Home (owner, 2026-12-31). No other frame, clip, color or shape comes from it.

"The Dots" and "Fyrtel Główna", the references of the first v2 build, still explain the pages that are not rebuilt yet (v2 plan, References).

### Design rules

Decided by the project owner on 2026-12-30, for every page and component. The details are in `DESIGN.md`, Section 2. The code has rule 4 and the type roles of rule 1; the pages follow the rest one by one.

1. **Small, light type**, as on the inside pages of the brand profile, not its chapter openers.
2. **Headlines have no full stop at the end and break only between complete phrases** (critical). "Kết nối sáng tạo Hà Nội" is one line.
3. **Solid text only.** No outlined text.
4. **A compound word (từ ghép) never splits over two lines**, in any text: `điểm hẹn`, `đồng hành`, `Hà Nội`. A shared word list in `src/content/` joins the syllables with a no-break space when the content loads; the YAML files keep normal spaces, and search ignores the difference.
5. **The figures of one group stand in one row** at every width, never stacked.
6. **Every component stands on the layout grid:** its left and right edges are on a column line, the page margin or the edge of the screen.
7. **Color matches meaning.** Everything about a field uses that field's color (table below), and nothing else does. What is not about a field is cobalt and ivory. `DESIGN.md`, Section 2.A, lists the few exceptions.

### Color (source of truth)

This section is the source of truth for color. `DESIGN.md`, `globals.css` and every component follow it. Token names are plain (`cobalt-500`, `ivory`); don't name them by meaning.

| Color · field                     | `-700`    | `-500`    | `-300`    | `-100`    |
| --------------------------------- | --------- | --------- | --------- | --------- |
| `cobalt` · 01 Thiết kế ứng dụng   | `#1D3E8B` | `#0058A5` | `#4A96D2` | `#CADCF3` |
| `jade` · 02 Kiến trúc & Đô thị    | `#00744D` | `#00966D` | `#66BEA2` | `#CBE6E1` |
| `vermilion` · 03 Thủ công mỹ nghệ | `#C41718` | `#E14243` | `#ED6F75` | `#F8C7CA` |
| `amber` · 04 Nghệ thuật biểu diễn | `#B06916` | `#ED9A00` | `#F9B549` | `#FFEEA4` |
| `cyan` · 05 Mỹ thuật thị giác     | `#007B93` | `#00A3BC` | `#6EC6D8` | `#D0EAF6` |

Plus `ivory` `#FEF0EA`, the ground of every page, card and menu (never pure white), and `cobalt-line`, `rgba(0, 88, 165, 0.22)`, for decorative rules on ivory. `gray-100` `#E9E9E6`, `gray-200` `#DEDFDD` and `gray-400` `#ADB0AE` exist only for the printed museum floor plan.

**Balance: about 50% ivory · 30% cobalt · 20% accents** over a whole page (owner, 2026-12-29). It's a guide for judging a finished page, not a quota.

**Text on color:** `DESIGN.md`, Section 2.A, lists every allowed pair. In short:

- on ivory, body text is `cobalt-700`; headlines are `cobalt-500`;
- on a cobalt band, text is ivory or `cobalt-100`;
- `-300` and `-100` shades are never text on ivory.

#### Legacy tokens

The project detail pages still use the first v2 palette. Never use these tokens in new work. Delete each one when no page uses it.

`navy-500` `#0d1855` · `navy-400` `#273991` · `navy-300` `#394fa0` · `navy-200` `#5c76ba` · `navy-100` `#cce0f4` · `seashell` `#fff6f1` · `brick-red` `#b7262a` · `lime` `#cbdb2b` · `mauve-100` `#e6cdff`.

### Theme

- One designed theme on an ivory background. No dark/light mode.
- Ignore the OS dark setting: set a fixed `color-scheme: light`.

### Motion

- **One stack for everyone: GSAP + ScrollTrigger + Lenis** (smooth scroll), through `@gsap/react` (`useGSAP`). Don't mix in Framer Motion or other animation libraries, and no 3D/WebGL.
- **Exception, the map on Home:** MapLibre GL draws it with WebGL, over OpenFreeMap tiles (OpenStreetMap data, no API key) recolored with the brand tokens. The library and the tiles load only when the map is near the screen. The OpenFreeMap, OpenMapTiles and OpenStreetMap attribution must stay visible.
- **Reduced motion:** every animation respects `prefers-reduced-motion` (`gsap.matchMedia`). Content appears with no tween, auto-advancing switchers stop, and there's no smooth scroll.
- **Opening (Home):** scrolling moves the logo's wordmark into the header logo, letter by letter, and the three tiers of the mark arrive last. On a phone the header has only the mark, so the letters fade out instead. It is scrubbed 1:1 with no auto-snap (Lenis `wheelMultiplier: 1.0`, `lerp: 0.1`). It is skipped under reduced motion and when the URL has an anchor.
- **Depth (Home):** the parts of a section move at different rates with the scroll and stand exactly as printed when the section is centered. No section holds the scroll. This is for desktop only (`DESIGN.md`, Section 5.E); phones, reduced motion and no JavaScript keep the plain layout. One exception: the frame in the call to collaborate opens with the scroll on phones too.
- **Header:** fixed. Each section declares the header it needs with `data-header="ivory"` or `"cobalt"`; the header switches as the section passes under it.
- **Primitives:** hairline, headline unfold, roof shutter, icon draw, odometer, diamond wave and card wipe, with their timings in `DESIGN.md`, Section 5. No bounce, no path morphing.
- Hover-only effects also play on keyboard focus. Auto-advancing motion pauses while hovered or focused, stops off screen, and has a visible pause control.
- Content is readable with JavaScript off: hidden start states are set by script, never in CSS.

### Images and video

- Photos: JPG or PNG at **2400 px on the long edge**, under ~1 MB each. `next/image` resizes and serves AVIF/WebP automatically.
- The designer's halftone and brand-profile pictures ship as the supplied lossless WebP. Don't resize a halftone: it comes out larger and gains gray dot edges.
- Folders: `public/fields/`, `public/spaces/`, `public/projects/<slug>/`, `public/media/` (halftones in `public/media/halftone/`), `public/downloads/`. Use kebab-case names, and record `width`, `height` and `alt` in the YAML.
- Video: MP4 (H.264), under ~15 MB, with a poster image. It plays muted, inline and looped in the reel, and has controls on the media page.
- Total: under 200 images, under 300 MB.
- Figma files and raw exports never go in the repo (it's public).

### Fonts

Fonts must include full Vietnamese glyphs. Load them via `next/font/google` with the `vietnamese` subset.

| Use                                                                 | Font  | Weight  | CSS variable     |
| ------------------------------------------------------------------- | ----- | ------- | ---------------- |
| Page titles and section headlines                                   | Phudu | 600     | `--font-display` |
| Everything else: subheadings, card titles, numbers, buttons, labels | Inter | 400–600 | `--font-body`    |

Phudu has capitals only, and its accents overhang the text box: never clip it tightly (`DESIGN.md`, Section 2.C). Pages that are not rebuilt yet still use Phudu 800–900, so keep those weights loaded until then.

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
- **PWA:** `manifest.ts` with 192, 512 and maskable icons, ivory theme and background colors. No service worker. The favicon, the Apple touch icon and the 1200 × 630 share image are Next metadata files (`DESIGN.md`, Section 3.F).
- **SEO:** Vietnamese metadata, `sitemap.ts` (pages listed in Part 1, Sitemap) and `robots.ts`.
- **Security headers:** `nosniff`, `strict-origin-when-cross-origin`, `X-Frame-Options: DENY`.

**Before the defense:**

- [ ] Install the PWA on Android Chrome and iOS Safari.
- [ ] Run Lighthouse on Home, Dự án & Sự kiện and Hợp tác & Liên hệ (all four categories 100, mobile and desktop). Measured 2026-12-29, issue #139: accessibility, best practices and SEO are 100 on all three pages, mobile and desktop. Performance is 99, 100 and 100 on desktop and 77, 87 and 87 on mobile.
- [x] Turn on the OS reduced-motion setting and check that nothing breaks and nothing auto-advances (CDP emulation on every page; 2026-12-29, issue #139).
- [x] Check every page at 1920×1080, at a 1490×714 laptop viewport, and at 390 px (2026-12-29, issue #139).
