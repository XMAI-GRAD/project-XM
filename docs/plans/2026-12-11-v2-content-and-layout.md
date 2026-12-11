# v2: new content, new layout and motion, same design

**Date:** 2026-12-11 · **Spec:** [SPEC.md](../../SPEC.md) (v2) · **v1 snapshot:** branch `v1` at `c7169bb`

## Goal

Rebuild the site around the brief "NỘI DUNG WEB HANOI CREATIVE CITY · bản 10/12/2026". The site becomes the public front door of the Trung tâm Điều phối các Hoạt động Sáng tạo Hà Nội. It keeps our design system and takes its layouts from the "The Dots" video and its motion from the "Fyrtel Główna" case study.

## Decisions

**Confirmed by the owner, 2026-12-11:**

1. All content is new. None of v1's content stays, except where the brief repeats it: then the v1 text is reused (SPEC Part 2).
2. Vietnamese only.
3. **UI first.** This is a temporary phase, not a product decision. While the new UI is built and reviewed:
   - the forms and event registration don't submit;
   - the login and account pages are off.

   How they work for real is decided after the review (SPEC Part 1, Open; issue 15).

4. The footer signature line stays.
5. Our design stays (palette, ratio, Phudu + Inter, the designer's glyphs, marks, logo and cursor). Only layout and animation come from the references.
6. v2 is built on `dev` with the normal workflow. `v1` keeps v1.
7. The Supabase tables and data stay untouched.

**Defaults chosen in this plan.** These are open to change; say so before the issue that uses them starts:

| #   | Default                                                                                    | Why                                                                               |
| --- | ------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| D1  | Vietnamese route slugs (`/vi/gioi-thieu`, `/vi/linh-vuc-dich-vu`, …)                       | The site is Vietnamese-only, and its URLs match the menu labels                   |
| D2  | Keep the `/vi` prefix, with one locale in `src/i18n/config.ts`                             | One-line switch, no route moves, reversible                                       |
| D3  | Keep the opening wordmark morph into the header logo; retire the rail and its logo docking | The morph is our brand moment and fits a fixed header; the new layout has no rail |
| D4  | No 3D. The hero's centrepiece is our own drawn mark, animated with GSAP                    | AGENTS.md allows only GSAP + ScrollTrigger + Lenis, and we have no 3D asset       |
| D5  | The color mapping below                                                                    | Keeps the 20 / 40 / 40 ratio; the designer can override it                        |
| D6  | The network map runs on clearly marked sample spaces until the roster arrives              | UI first, as with the forms                                                       |
| D7  | v1 art components stay in `src/features/*/art` until the final cleanup issue               | Nothing the designer drew is lost while v2 is being built                         |
| D8  | In the UI phase, every form ends at its confirmation without sending anything              | UI first (decision 3); submission is specified later                              |

## References

- **The Dots** (`D:\XMAI GRAD\research\the-dots-video\README.md`, frames in `frames/`): the page skeleton and the section order. The brief was written against it: its header, hero 01/03–03/03, manifesto, six groups and four-column footer match.
- **Fyrtel Główna** (`D:\XMAI GRAD\research\fyrtel-glowna-reference\README.md`): the component patterns and motion.

We take layout and motion only, never their images, 3D renders, wordmarks or text.

## Page by page

For each section: where its layout comes from, its colors under D5, and its motion.

### Shell (every page)

| Part   | Layout source                                                                             | Our design                                                                              | Motion                                                                                                                                                      |
| ------ | ----------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Header | The Dots fixed header: logo · email · centre search pill · links · round icon + Menu pill | Our logo, Phudu links "01 Giới thiệu…", `search-frame` art, Menu pill in mauve          | Colors switch per section (`data-header="light\|dark"`); the opening morph lands in the logo (D3)                                                           |
| Menu   | (not shown in either reference)                                                           | Full-screen seashell panel, numbered links in Phudu display, contacts                   | Links rise in a stagger, the line of each link draws in                                                                                                     |
| Footer | The Dots four-column footer with a giant wordmark                                         | Navy-500 band, seashell text, footer logo art, giant "HANOI CREATIVE CITY" in Phudu 900 | Fyrtel lockup slide for column 2 ("HANOI CREATIVE CITY / Ban Điều phối Mạng lưới" cycling through the three units); the wordmark rises from a clip on entry |

### Home

| #   | Section                                                    | Layout source                                                                                      | Colors                                                                                                                                                                                                          | Motion                                                                                                                                                                                                                                   |
| --- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Hero: label, headline, lead, two CTAs, the three functions | The Dots hero: headline left, centrepiece, switcher right, progress line 01—03                     | Seashell, navy type; CTA primary brick red, secondary outline                                                                                                                                                   | Switcher about 4 s per step with a filling progress line and a masked text slide; pauses on hover and focus, has a pause control. Centrepiece: our mark (D4). The opening morph precedes it. `glyph-hero-a` can draw the "À" of "HÀ NỘI" |
| 2   | Media reel                                                 | The Dots showreel card that grows to full width                                                    | Navy-500 band                                                                                                                                                                                                   | Card scale is scrubbed to full width, then the next panel slides over                                                                                                                                                                    |
| 3   | Five fields                                                | The Dots "Find Ideas" big-row list                                                                 | Mauve panel, rows in Phudu 800                                                                                                                                                                                  | Hover/focus fills the row (sunflower gold / lime alternating), shows an arrow button and a round preview; the field icon draws in (Fyrtel line draw)                                                                                     |
| 4   | Featured projects                                          | The Dots giant word over an image strip, then stacked sticky cards 01/03–03/03                     | Giant word on navy-500; cards brick red (seashell text), sunflower gold, frosted blue (navy text)                                                                                                               | The word holds while the strip scrolls under it; cards stack with their tabs visible                                                                                                                                                     |
| 5   | Network: manifesto, six groups, figures                    | The Dots blue manifesto band + "Our Network" card grid                                             | Navy-400 band, seashell text; translucent seashell cards over a navy-tinted photo                                                                                                                               | Cards: a circle reveals the group's text on hover/focus; figures count up once                                                                                                                                                           |
| 6   | Milestones: the six years 2019–2025                        | The Dots editorial rows, with a Fyrtel year-card wipe-up; the v1 winding line and roof badges kept | Seashell ground, navy type; mauve line; the designer's year badges (`about-year-*`, brick red / lime / navy-400), a plain accent arch for 2021 and 2024; card wipe in mauve, sunflower gold, lime, frosted blue | The line draws as the list scrolls (scrubbed); each year's badge pops in, the year rises from a clip, the text fades up; hover/focus fills the card with an accent. Narrow screens: straight spine                                       |
| 7   | Network teaser                                             | The Dots yellow statement with a node graph                                                        | Lime panel, navy text                                                                                                                                                                                           | Nodes (our `map-mark`) drift along thin lines; a node grows into a photo circle on hover; CTA to the map                                                                                                                                 |
| 8   | Talks & media                                              | The Dots podcast card row                                                                          | Navy-500 band; cards navy-400, mauve, frosted blue                                                                                                                                                              | Horizontal scroller; cards use the Fyrtel wipe-up hover                                                                                                                                                                                  |
| 9   | Collaborate CTA                                            | The Dots "LET'S WORK TOGETHER"                                                                     | Mauve panel, Phudu 900                                                                                                                                                                                          | Line rises from a clip; three flow links instead of the email field                                                                                                                                                                      |

### Giới thiệu

| Section                  | Layout source                                                                    | Motion                                                                                  |
| ------------------------ | -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Heading and introduction | The Dots detail typography: big two-line heading, a bulleted lead, then the body | Heading rises; the existing `about-petal` art stays beside it                           |
| Timeline 2019–2025       | Fyrtel year cards (open box, big light year, text)                               | Wipe-up hover; reuse `about-year-*` and `about-timeline-line` art where the years match |
| 5 Nếp Mái                | Fyrtel numbered icon strip                                                       | Each roof draws itself in sequence (needs the designer's five roof drawings)            |
| Governance + downloads   | The Dots two-column text rows                                                    | —                                                                                       |
| Operators                | Fyrtel logo lockup                                                               | The unit name slides after the slash                                                    |

### Lĩnh vực & Dịch vụ

The Dots creator page: a sticky left column (index 01–05, the active field's roof module and image) and long content on the right. The index highlights the field in view and scrolls to a field on click. The roof module redraws (Fyrtel line draw) when the active field changes. Part B shows the three service cards with the wipe-up hover and the CTA to `?luong=2`.

### Mạng lưới Không gian (on Home)

No page or nav tab of its own (owner decision, 2026-12-12): the map lives in the Home network section (`#mang-luoi`), tracked in #107. A map and a list side by side. The map reuses our map artwork and the v1 Leaflet and calibration code. If the artwork gets district outlines, districts fill on hover (Fyrtel district map). The list filters by field. Selecting a space in the list or on the map highlights it in both and opens its card. Sample spaces carry a "Dữ liệu mẫu" badge (D6).

### Dự án & Sự kiện and detail

- **Index:** two filter rows (pills), then the three groups.
  - **Events:** Fyrtel announcement cards: title, subtitle, field mark, date and venue, photo.
  - **Archive:** year cards.
  - **Media:** The Dots card row.
  - Every card uses the wipe-up hover.
- **Detail:** the Fyrtel announcement layout as the header, then schedule, body and gallery. The registration form opens in place (D8 during the UI phase).

### Hợp tác & Liên hệ

- **Flow cards:** a big CTA heading, then the three flow cards (wipe-up hover). A card opens its multi-step form in place, with a step indicator and Back/Next. A step's fields reveal in a stagger.
- **Process:** four numbered line icons for the steps, each drawing itself as it enters the viewport.

## Keep, reuse, remove

- **Keep:**
  - design tokens (`globals.css`), fonts and the cursor;
  - the opening wordmark morph and its art;
  - logo, footer-logo, `search-frame`, `map-mark`, the `field-*` icons, the `about-*` art and the glyphs;
  - GSAP/Lenis setup and the motion utilities;
  - the map artwork and the Leaflet/calibration code (for the network map);
  - the Supabase migrations (untouched).
- **Reuse as data** (the brief repeats it): the founding paragraph, the timeline 2019–2025, the four operators, and the headquarters address, hours and hotline.
- **Remove:**
  - routes: `/explore/*`, `/maps`, `/events`, `/join`, `/about`;
  - the v1 YAML (points, explore, maps, events, join, old home and about copy) and the point, route and map-context data;
  - the favorites and comments code: it is built on point slugs, and `v1` has it if accounts come back;
  - `en.json` and every `en` field.
- **Turn off for the UI phase:** the `/login` and `/account` pages and the header login link. The Google sign-in plumbing stays in place, unrouted, so login can return once it's specified: the Supabase client, the sign-in/out actions and `/auth/callback`.
- The v1 art components stay until the cleanup issue (D7).

## Issues

Each issue below is open on GitHub (#98–#112) and on the board. Its body follows the template: Goal / Done when / Depends on / Spec. Every one also runs `pnpm format:check && pnpm lint && pnpm typecheck && pnpm test && pnpm build` and respects reduced motion.

**1. docs: v2 spec and plan** · #98

- **Goal:** SPEC.md describes v2, and this plan exists.
- **Done when:**
  - [ ] SPEC v2 and this plan are merged;
  - [ ] AGENTS.md and DESIGN.md mention the v2 rules.
- **Depends on:** —
- **Spec:** all.

**2. chore: v2 teardown and Vietnamese-only** · #99

- **Goal:** a clean base for v2.
- **Done when:**
  - [ ] `locales = ["vi"]`;
  - [ ] the v1 routes and content, the favorites/comments code and `en.json` are removed;
  - [ ] `/login` and `/account` are turned off, with the sign-in plumbing kept;
  - [ ] Home is a minimal placeholder that still plays the opening morph;
  - [ ] the 404 is in Vietnamese;
  - [ ] the sitemap and robots are updated;
  - [ ] the art is kept (D7);
  - [ ] the build is green.
- **Depends on:** 1.
- **Spec:** Part 1 Sitemap, Part 2 Database, Part 3 Language.

**3. feat(content): v2 content model** · #100

- **Goal:** the brief's text in YAML, loaded and validated.
- **Done when:**
  - [ ] the 10 YAML files from SPEC Part 2 exist with the brief's text;
  - [ ] the loaders and slug sets exist;
  - [ ] the build checks exist, with unit tests for them;
  - [ ] the sample spaces are flagged.
- **Depends on:** 2.
- **Spec:** Part 2.

**4. feat(shell): header, menu, footer** · #101

- **Goal:** the frame of every page.
- **Done when:**
  - [ ] the header has the email, search pill (UI only), links 01–04 and the Menu pill;
  - [ ] the header colors switch per section;
  - [ ] the menu overlay works with focus trap and Escape;
  - [ ] the footer has four columns, the lockup slide, the giant wordmark, the credits and the signature;
  - [ ] the opening morph lands in the new header logo.
- **Depends on:** 3.
- **Spec:** Part 1 Sitemap and Footer, Part 3 Motion.

**5. feat(home): hero and functions switcher** · #102

- **Done when:**
  - [ ] Home section 1 is built per this plan;
  - [ ] the switcher auto-advances, pauses on hover and focus, has a pause control, and is static under reduced motion;
  - [ ] both CTAs route correctly.
- **Depends on:** 4.

**6. feat(home): reel, fields, featured projects** · #103

- **Done when:** Home sections 2–4 are built, with placeholders where assets are missing.
- **Depends on:** 5.

**7. feat(home): network, teaser, talks, collaborate CTA** · #104

- **Done when:** Home sections 5–8 are built.
- **Depends on:** 5.

**8. feat(about): Giới thiệu** · #105

- **Done when:**
  - [ ] all five sections are built;
  - [ ] the downloads are disabled ("Sắp có") until the PDFs exist;
  - [ ] the roof sequence uses placeholders until the drawings exist.
- **Depends on:** 4.

**9. feat(sectors): Lĩnh vực & Dịch vụ** · #106

- **Done when:**
  - [ ] the sticky index and anchors work;
  - [ ] the index follows the scroll;
  - [ ] Part B and its CTA to `?luong=2` work;
  - [ ] Home field rows link to the anchors.
- **Depends on:** 4.

**10. feat(network): Mạng lưới Không gian, on Home** · #107

- **Done when:**
  - [ ] the map and list are in sync;
  - [ ] the field filter and the search work;
  - [ ] the sample badge and note show;
  - [ ] the map section works at 1920, 1490×714 and 390 px.
- **Depends on:** 3, 4.

**11. feat(projects): Dự án & Sự kiện and detail** · #108

- **Done when:**
  - [ ] the filters are in the URL;
  - [ ] the three groups are built;
  - [ ] the detail pages are statically generated;
  - [ ] the registration form works up to its confirmation (UI phase, D8);
  - [ ] Home's featured cards link here.
- **Depends on:** 3, 4.

**12. feat(collaborate): Hợp tác & Liên hệ** · #109

- **Done when:**
  - [ ] the three multi-step forms work up to their confirmation (UI phase, D8), with native validation and answers kept across steps;
  - [ ] `?luong=` opens a flow;
  - [ ] the four-step process is built.
- **Depends on:** 4.

**13. feat(search): header search** · #110

- **Done when:**
  - [ ] results are grouped by spaces, fields and projects/events;
  - [ ] matching ignores case and diacritics;
  - [ ] the search is keyboard accessible;
  - [ ] results link to the right place.
- **Depends on:** 9, 10, 11.

**14. chore: v2 cleanup and QA** · #111

- **Done when:**
  - [ ] unused v1 art and code are removed;
  - [ ] DESIGN.md is rewritten for v2;
  - [ ] SPEC's "Before the defense" checklist is run.
- **Depends on:** all.

**15. docs: specify accounts and submissions for v2 (after the UI review)** · #112

- **Goal:** settle SPEC Part 1's open items once the new UI has been reviewed.
- **Done when:**
  - [ ] SPEC states whether v2 has accounts and login, and what people can save or comment on;
  - [ ] SPEC states where the forms and event registration submit, with the database and Server Action changes;
  - [ ] follow-up feature issues are opened.
- **Depends on:** the UI review after issues 2–13.

## Content and assets still needed

| Item                                                                                                                 | Needed by | Owner           |
| -------------------------------------------------------------------------------------------------------------------- | --------- | --------------- |
| Roster of the 128 spaces (name, field, address, district, position on the map) and whether the artwork covers them   | 10, 13    | Centre / team   |
| Five roof drawings (Chùa Một Cột, Đình Mông Phụ, Khuê Văn Các, Bảo tàng Lịch sử, Bảo tàng Hà Nội), in our line style | 8, 9      | Designer        |
| Images for the five fields, the six groups and the three featured projects                                           | 6, 7, 9   | Designer / team |
| The 20 s motion-identity video and poster; the talk recordings and thumbnails; press photos                          | 6, 7, 11  | Centre / team   |
| Final About introduction (hanoicreativecity.com/gioi-thieu-2), Board and Council members                             | 8         | Centre          |
| Brand Catalogue (36 pp) and Brand Profile (28 pp) PDFs                                                               | 8         | Centre          |
| Schedules, venues, partners and registration details of the four 2027 events                                         | 11        | Centre          |
| Archive project stories and photos 2024–2026                                                                         | 11        | Centre / team   |
| Social channel URLs                                                                                                  | 4         | Centre          |

Until an item arrives, its UI shows a placeholder: a "temporary" photo or a "Sắp có" state. Nothing is invented.

## Risks

- **Shared database:** `v1` previews and production still use Supabase; v2 must not change it (SPEC Part 2).
- **Releasing v2 to `main` before issue 15** would take login off production; the users' data stays in the DB.
- **Sample data:** sample spaces must never read as real. That's why there's a badge, a page note and a build log.
- **Reference copying:** layout and motion only (Part 3, References).
- **Scope:** 15 issues and the deadline isn't set; issues 6/7, 8/9 and 10/11/12 can run in parallel once 4 lands.
