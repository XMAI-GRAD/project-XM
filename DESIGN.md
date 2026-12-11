---
name: project-xm
description: Hanoi Creative City (v2): a seashell and navy editorial site with full-width bands, big uppercase Phudu type and motion from two references.
colors:
  navy-500: "#0d1855"
  navy-400: "#273991"
  navy-300: "#394fa0"
  navy-200: "#5c76ba"
  navy-100: "#cce0f4"
  seashell: "#fff6f1"
  frosted-blue: "#9ceaff"
  frosted-blue-600: "#69dfff"
  dark-cyan: "#008b86"
  brick-red: "#b7262a"
  sunflower-gold: "#fec35a"
  sunflower-gold-600: "#ffb126"
  lime: "#cbdb2b"
  lime-600: "#c1d300"
  mauve: "#dbb8ff"
  mauve-100: "#e6cdff"
  mauve-600: "#c68fff"
typography:
  display:
    fontFamily: "Phudu, system-ui, sans-serif"
    fontSize: "clamp(40px, 8vw, 170px)"
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: "-0.02em"
    textTransform: uppercase
  headline:
    fontFamily: "Phudu, system-ui, sans-serif"
    fontSize: "clamp(22px, 2.2vw, 44px)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.01em"
    textTransform: uppercase
  subheading:
    fontFamily: "Phudu, system-ui, sans-serif"
    fontSize: "clamp(18px, 1.5vw, 30px)"
    fontWeight: 800
    lineHeight: 1.2
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(15px, 1.05vw, 20px)"
    fontWeight: 400
    lineHeight: 1.4
  meta:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.08em"
    textTransform: uppercase
rounded:
  pill: "999px"
  circle: "50%"
spacing:
  gutter: "clamp(16px, 2.2vw, 42px)"
  header-h: "clamp(64px, 4.6vw, 88px)"
components:
  button-primary:
    backgroundColor: "{colors.brick-red}"
    textColor: "{colors.seashell}"
    typography: "{typography.subheading}"
    rounded: "{rounded.pill}"
  button-primary-hover:
    backgroundColor: "{colors.navy-500}"
  button-secondary-hover:
    backgroundColor: "{colors.navy-500}"
    textColor: "{colors.seashell}"
  menu-pill:
    backgroundColor: "{colors.mauve}"
    textColor: "{colors.navy-500}"
    typography: "{typography.subheading}"
    rounded: "{rounded.pill}"
  footer:
    backgroundColor: "{colors.navy-500}"
    textColor: "{colors.seashell}"
---

# Design System: project-xm (v2)

> Describes the shipped v2 code in `src/`. Where SPEC.md Part 3 and this file disagree,
> SPEC wins. The v1 side rail, Explore, map, places and favorites are gone and are not
> described here.

## Overview

**Creative North Star: "The Coordinated City"** (the name kept from v1).

v2 is a full-width editorial site on a seashell ground. Each section is a band. Titles are
big, uppercase Phudu 800 or 900, set against small Inter meta. Navy carries the ink, the
footer and the dark bands. Accents mark the fields, cards and hover states. The one drawn
graphic is our own mark, the hero centrepiece (plan D4). There is no 3D.

The layout follows "The Dots" and the motion follows "Fyrtel Główna". We take layout and
motion only, never their images, wordmarks or text (plan, References). We keep the palette,
ratio, fonts, the designer's glyphs and marks, the logo, the cursor and the opening morph
(plan decision 5, D3).

There is one theme. `color-scheme: light` is fixed in `src/app/globals.css`. There is no
dark mode, and the OS setting is ignored (SPEC Part 3, Theme).

**Key characteristics:**

- Seashell ground, navy ink, full-width bands in navy-500, navy-400, mauve, lime or frosted blue.
- A fixed header whose ink switches with the section beneath it.
- Hairline navy rules. Framed edges are 1px inset rings, not drop shadows.
- Motion is GSAP, ScrollTrigger and Lenis. Every tween has a reduced-motion state.

## Colors

Tokens are CSS custom properties in `src/app/globals.css` (`var(--navy-500)`) and Tailwind
theme colors (`bg-navy-500`). Components use tokens, not raw hex.

**Ratio: 20% navy ramp · 40% seashell · 40% accents** (SPEC Part 3, Color).

| Token                   | Hex                   | Role in v2                                                                                                           |
| ----------------------- | --------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `navy-500`              | `#0d1855`             | Ink, footer, dark bands, focus ring, `::selection`, button hover                                                     |
| `navy-400`              | `#273991`             | Network and Teaser bands, Talks card, Hero dot                                                                       |
| `navy-300` / `navy-200` | `#394fa0` / `#5c76ba` | Quiet lines and inactive states (SPEC). Navy-200 reaches only about 4.1:1 on seashell, so use it for large type only |
| `navy-100`              | `#cce0f4`             | Pale tab and card fill in Lĩnh vực and Dự án                                                                         |
| `seashell`              | `#fff6f1`             | Page ground (`body`), text on navy and brick red, Hero card                                                          |
| `frosted-blue`          | `#9ceaff`             | Accent bands and cards, Teaser node disc                                                                             |
| `dark-cyan`             | `#008b86`             | Accent only; large or bold text only                                                                                 |
| `brick-red`             | `#b7262a`             | Primary button, a featured card, a Hero dot                                                                          |
| `sunflower-gold`        | `#fec35a`             | Featured card, field row fill, Hero dot                                                                              |
| `lime`                  | `#cbdb2b`             | Teaser panel, Network circle, Talks wipe, field row fill                                                             |
| `mauve`                 | `#dbb8ff`             | Fields and Collaborate panels, Menu pill                                                                             |
| `mauve-100`             | `#e6cdff`             | Light mauve surfaces on inner pages                                                                                  |

The `-600` tints (`frosted-blue-600`, `sunflower-gold-600`, `lime-600`, `mauve-600`) are for
words and numbers on seashell, large or bold only (per the `globals.css` comment).

**Text on color** (SPEC Part 3): seashell on navy and brick red; navy-500 on seashell and
every other accent. Dark cyan with any text, and seashell on navy-200, reach only about 4:1,
so use them for large or bold text only.

## Typography

- **Phudu** (`--font-display`): display, headlines, subheadings, nav and the Menu pill.
- **Inter** (`--font-body`, Tailwind `font-sans`): body, labels and meta.
- Both load in `src/app/[lang]/layout.tsx` via `next/font/google` with the `vietnamese`
  subset. Phudu has no width axis, so do not use `font-stretch`.

Shipped sizes are clamp values, so each section's title differs slightly by viewport:

| Role          | Font  | Weight | Shipped size                                                                                                                                              |
| ------------- | ----- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Display       | Phudu | 900    | `clamp(40px, 8vw, 170px)` (Milestones); `clamp(36px, 6vw, 128px)` (Talks); `clamp(56px, 8vw, 168px)` (inner page titles); hero `clamp(40px, 4.3vw, 92px)` |
| Card title    | Phudu | 900    | `clamp(32px, 4.6vw, 96px)` (field rows); `clamp(36px, 4.6vw, 96px)` (project cards)                                                                       |
| Headline      | Phudu | 800    | `clamp(28px, 3.6vw, 76px)` (Network manifesto); `clamp(22px, 2.2vw, 44px)` (Talks names)                                                                  |
| Subheading    | Phudu | 800    | `clamp(18px, 1.5vw, 30px)` (hero switcher); Menu pill `clamp(13px, 0.86vw, 17px)`                                                                         |
| Lead and body | Inter | 400    | `clamp(16px, 1.1vw, 21px)` (hero lead); `clamp(15px, 1.05vw, 20px)` (card info)                                                                           |
| Meta          | Inter | 600    | `.meta` = 0.72rem, uppercase, 0.08em, tabular numbers; kickers `clamp(11px, 0.72vw, 14px)`                                                                |

Line height: 0.95 to 1.05 for Phudu, 1.4 for body (`globals.css`). Negative tracking is
for display sizes only.

## Layout

**Frame.** No side rail. The header is `position: fixed` at `--header-h`,
`clamp(64px, 4.6vw, 88px)` (`globals.css`). Pages clear it with padding. Gutters are
`--gutter`, `clamp(16px, 2.2vw, 42px)`.

**Header** (`src/components/site-header/`). Logo left, then the email, the search pill, the
numbered page links and the Menu pill. Below 1599px, 1279px and 767px the email, the links,
then search fold into the Menu panel (`site-header.module.css`).

**Header ink.** `HeaderShell` (`header-shell.tsx`) reads the `data-header` of the section under
the header's middle at window centre, on scroll and resize, and sets `data-theme`:

| `data-header`   | Header ink | Menu pill                |
| --------------- | ---------- | ------------------------ |
| `dark`          | seashell   | seashell (navy on hover) |
| `mauve`         | navy-500   | navy with seashell text  |
| `light` or none | navy-500   | mauve                    |

**Home** (`src/app/[lang]/page.tsx`): the opening, then nine sections in a
`data-home-design="web-02"` board, then the footer.

| #   | Component (`src/features/home/v2/`) | Layout                                    | Band / panel                       | `data-header`          |
| --- | ----------------------------------- | ----------------------------------------- | ---------------------------------- | ---------------------- |
| Op. | `opening.tsx`                       | Full screen, wordmark morph               | Seashell                           | `dark`                 |
| 1   | `hero.tsx`                          | Headline left, petal and switcher right   | Seashell                           | `light`                |
| 2   | `media-reel.tsx`                    | Framed card that grows to full screen     | Navy-500                           | `dark` (card `light`)  |
| 3   | `fields-list.tsx`                   | Big rows with round preview               | Navy-500, mauve panel              | `dark` (panel `mauve`) |
| 4   | `featured-projects.tsx`             | Giant title over strip, stacked cards     | Navy-500; cards red, gold, frosted | `dark` (strip `light`) |
| 5   | `network.tsx`                       | Manifesto, six group cards, three figures | Navy-400                           | `dark`                 |
| 6   | `milestones.tsx`                    | Winding spine, six year rows              | Seashell                           | `light`                |
| 7   | `teaser.tsx`                        | Node graph                                | Navy-400, lime panel               | `light`                |
| 8   | `talks.tsx`                         | Horizontal card row                       | Navy-500                           | `dark`                 |
| 9   | `collaborate.tsx`                   | Closing title, three flow links           | Navy-500, mauve panel              | `mauve`                |

**Inner pages** (`src/features/*`): Giới thiệu has `mauve` and `dark` sections. Lĩnh vực &
Dịch vụ is a sticky index with content on the right. Dự án & Sự kiện has filter pills and
cards, and a detail page of header, schedule, body and gallery. Hợp tác & Liên hệ has
flow cards and a four-step process. The footer (`src/components/site-footer/`) is a
navy-500 band with four columns, the unit lockup and a full-width wordmark.

## Components

- **Primary button** (`hero.module.css` `.primary`): brick-red pill, seashell text; hover navy-500.
- **Secondary button** (`.secondary`): seashell with an inset 1.5px navy ring; hover navy-500 fill.
- **Menu pill** (`.menuButton`): mauve, Phudu 800 uppercase; hover navy with seashell text.
- **Nav link**: navy fill with seashell text on hover and for the current page.
- **Hero switcher** (`function-switcher.tsx`): three numbered tabs, a `01 — 03` progress
  line, a masked text slide (0.7s, `power3.out`) and a 32px round pause control.
- **Field row**: fills with its accent on hover or focus, shows an arrow and a round
  preview of its mark.
- **Network card**: a translucent card with its number. On hover or focus a lime circle
  opens from its corner and shows the group name. The card is focusable.
- **Milestones and Talks cards**: a fill (mauve, gold, lime or frosted blue) wipes up from
  the foot on hover or focus. Talks cards with no recording are not links.
- **Wipe-up card** (`src/components/wipe-up.ts`, `wipe-group.tsx`): the fill sits at
  `translateY(101%)` and rises on hover or focus, set in a `HOVER` `gsap.matchMedia()` branch.
- **Flow card** (`collaborate/flows.tsx`): a multi-step form opened in place. Its last step
  ends at a confirmation and sends nothing (plan D8).
- **Footer lockup** (`unit-lockup.tsx`): after the slash the unit names take turns, sliding up from a mask.
- **Focus**: `:focus-visible` is a 3px navy-500 outline with 3px offset (`globals.css`).

## Motion

**Stack.** GSAP, ScrollTrigger and `DrawSVGPlugin`, through `useGSAP`, with Lenis for smooth
scroll. Registration is in `src/features/home/motion/gsap.ts`. No other animation library
(SPEC Part 3; AGENTS.md, Project rules).

**Shared constants** (`src/features/home/motion/`): `MOTION` is `(prefers-reduced-motion:
no-preference)` and gates every tween. `HOVER` adds `(hover: hover)`. `OVERSHOOT_EASE` is
`back.out(1.2)`. `SCRUB_SMOOTH` is 0.5. `REVEAL_CAP` is 1.4 s, the cap on secondary reveals.

**Smooth scroll** (`src/components/smooth-scroll.tsx`): one Lenis instance, `lerp: 0.1`,
`wheelMultiplier: 1.0`, driven by `gsap.ticker`. It is not created under `prefers-reduced-motion: reduce`.

**Opening** (`opening-motion.tsx`, `opening-snap.ts`, `opening-morph.ts`). The wordmark
morphs into the header logo, scrubbed 1:1 by scroll with no auto-snap. The morph is gated
by `MOTION`. `OPENING_REVEAL_TIMING` sets the stages: wordmark to 0.72, board fade 0.62 to
0.86, header enters 0.72 to 0.94 and slides `-18px`. The opening ends at 0.7 × viewport
height, or 1.0 × under reduced motion. The v1 rail and logo docking are removed (D3).

**Per section** (`src/features/home/v2/`):

| Section       | Motion                                                                                                                                                                                                           |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1 Hero        | Dots pop, words rise, lead and actions follow, petal grows and turns; the petal keeps turning (60s, linear, repeat). Switcher advances every 4 s (`STEP = 4`), pausing on hover, focus, off screen or its button |
| 2 Reel        | Card scales to full screen, scrubbed 1:1; section stays pinned one more screen                                                                                                                                   |
| 3 Fields      | Rows slide up from their rule (0.8s, stagger 0.08s, `power3.out`); preview grows with `OVERSHOOT_EASE`                                                                                                           |
| 4 Projects    | Title holds while the strip scrolls under it (outline copy kept over it); cards stack                                                                                                                            |
| 5 Network     | Figures count up once (`count-up.tsx`); hover circle is CSS `clip-path` (0.6s)                                                                                                                                   |
| 6 Milestones  | Spine draws, scrubbed; each badge pops, year rises from a clip, text fades up                                                                                                                                    |
| 7 Teaser      | Nodes drift on loops of 3.5 to 6 s (`sine.inOut`); lines follow; drift pauses in focus or hover                                                                                                                  |
| 8 Talks       | Card row; CSS wipe (0.55s)                                                                                                                                                                                       |
| 9 Collaborate | Title lines rise from their clip (1s, stagger 0.12s), then links fade up                                                                                                                                         |
| Footer        | Rows rise and fade in with scroll, reversed on scroll up; opacity only, so links stay reachable                                                                                                                  |

**Inner pages.** Giới thiệu: heading words rise, petal grows, text blocks reveal from a mask.
Lĩnh vực & Dịch vụ: roof module wipes up as its field activates (`sectors-motion.tsx`).
Process icons draw with `power2.inOut` (`collaborate/process.tsx`).

**Header and menu.** Header colors transition 0.3s; nav and menu buttons 0.15s, all under
`MOTION`. The Menu panel opens in 0.55s (`power3.inOut`) and its links rise with a 0.05s stagger.

**Reference mapping (layout and motion only).** From "The Dots": header, hero switcher, reel,
big-row list, giant word over a strip, stacked cards, manifesto band, node graph, card row,
CTA, four-column footer. From "Fyrtel Główna": line drawing, wipe-up hover, sliding lockup,
year cards, event layout.

## Reduced motion

`globals.css` has no global reduced-motion rule. Each animation is gated by `MOTION`, `HOVER`,
or a `prefers-reduced-motion` CSS block. Under `reduce`, the state is set instantly:

| Area                    | Under `prefers-reduced-motion: reduce`            | File                                              |
| ----------------------- | ------------------------------------------------- | ------------------------------------------------- |
| Scroll                  | Lenis not created; native scroll                  | `smooth-scroll.tsx`                               |
| Opening                 | No morph; opening ends at 1.0 × vh                | `opening-motion.tsx`, `opening-snap.ts`           |
| Hero                    | Nothing moves; switcher never advances on its own | `hero-motion.tsx`, `function-switcher.tsx`        |
| Reel                    | Card is full size                                 | `reel-motion.tsx`                                 |
| Fields                  | Preview appears at the row's centre               | `fields-list-motion.tsx`                          |
| Network                 | Circle reveal is instant                          | `network.module.css`                              |
| Milestones, Collaborate | Everything in place, nothing tweened              | `milestones-motion.tsx`, `collaborate-motion.tsx` |
| Teaser                  | Graph at rest                                     | `teaser-motion.tsx`                               |
| Footer                  | Lockup shows only its first unit                  | `site-footer.module.css`, `unit-lockup.tsx`       |
| Header                  | Colors switch with no transition                  | `site-header.module.css`                          |

## Images, cursor, language

- Export JPG or PNG at 2400 px on the long edge, under about 1 MB. `next/image` serves AVIF and WebP (SPEC Part 3).
- Folders: `public/fields/`, `public/spaces/`, `public/projects/<slug>/`, `public/media/`, `public/downloads/`.
- Video: MP4 (H.264), under about 15 MB, with a poster. The reel shows its poster captioned "Sắp có" until the video exists.
- The cursor is `public/cursor.svg`, hotspot `7 2`, set on `html` (`globals.css`). Text inputs keep the text cursor.
- Vietnamese only (`src/i18n/config.ts`, locale `vi`, routes under `/vi/…`). Every UI string lives in `src/i18n/dictionaries/vi.json` (AGENTS.md, Project rules).

## Do's and Don'ts

### Do

- **Do** use tokens (`var(--navy-500)`, `text-seashell`), never raw hex, in components.
- **Do** keep the 20 / 40 / 40 ratio when a page has no design (SPEC Part 3).
- **Do** set `data-header` on every section so the header ink follows it.
- **Do** gate every tween with `MOTION` or `HOVER`, and give the reduced state.
- **Do** make hover effects work on keyboard focus too.
- **Do** keep looping or scrubbed motion pausable.

### Don't

- **Don't** fill a whole page with one accent. Give accents one band or panel at a time.
- **Don't** add a dark theme or read `prefers-color-scheme`.
- **Don't** use drop shadows for elevation. The one soft shadow is the open header search panel.
- **Don't** add an animation library beyond GSAP, ScrollTrigger and Lenis, and no 3D or WebGL (plan D4).
- **Don't** hardcode UI or content text. It comes from `vi.json` or `data/*.yaml`.
- **Don't** bring back the side rail, the map, Explore or logo docking.
