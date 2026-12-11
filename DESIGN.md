---
name: project-xm
description: Hanoi Creative City — a navy-and-seashell editorial frame with a side rail, big condensed type and small accent marks.
colors:
  navy-500: "#0d1855"
  navy-400: "#273991"
  navy-300: "#394fa0"
  navy-200: "#5c76ba"
  seashell: "#fff6f1"
  frosted-blue: "#9ceaff"
  dark-cyan: "#008b86"
  brick-red: "#b7262a"
  sunflower-gold: "#fec35a"
  lime: "#cbdb2b"
  mauve: "#dbb8ff"
  mauve-100: "#e6cdff"
typography:
  display:
    fontFamily: "Phudu, system-ui, sans-serif"
    fontSize: "clamp(3rem, 10vw, 10rem)"
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: "-0.03em"
    textTransform: uppercase
  headline:
    fontFamily: "Phudu, system-ui, sans-serif"
    fontSize: "clamp(2rem, 5.4vw, 5.75rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.02em"
    textTransform: uppercase
  subheading:
    fontFamily: "Phudu, system-ui, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.4
  meta:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "0.08em"
    textTransform: uppercase
rounded:
  pill: "999px"
spacing:
  rail: "64px"
  pad: "clamp(16px, 2.4vw, 32px)"
components:
  button-primary:
    backgroundColor: "{colors.brick-red}"
    textColor: "{colors.seashell}"
    typography: "{typography.subheading}"
    rounded: "{rounded.pill}"
    padding: "16px 24px"
  nav-link:
    textColor: "{colors.navy-500}"
    hoverBackground: "{colors.navy-500}"
    hoverText: "{colors.seashell}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
  rail:
    backgroundColor: "{colors.navy-500}"
    textColor: "{colors.seashell}"
    width: "{spacing.rail}"
---

# Design System: project-xm

> **v2, 11 December 2026:**
>
> - **What stays:** the colors, ratio, fonts, glyphs, marks, logo, cursor and the opening morph. Tokens and type below remain current.
> - **What's retired:** the side rail and the v1 page layouts.
> - **Where v2 comes from:** its layouts and motion follow [SPEC.md](SPEC.md) Part 3 (References) and [the v2 plan](docs/plans/2026-12-11-v2-content-and-layout.md).
> - **Out of date until rewritten:** the Layout, Components and Motion sections below describe v1. They get rewritten as v2 components land (plan issue 14).
>
> **Homepage update, 17 November 2026:** `/vi` and `/en` now use the team's extracted inline SVG components and homepage composition from `dev`, with our opening scroll/morph carried over. The canonical pipeline is `docs/lttem/svg/` → `scripts/home-art/` → `src/features/home/art/`. Read [the current implementation notes](research/design/2026-11-17-svg-homepage-migration.md) before changing artwork or animation. The earlier [source study](research/design/2026-11-16-homepage-source-study.md) remains useful design history; its image-based implementation and asset manifest are historical. Other routes retain their existing frame. SPEC reconciliation remains deferred under the owner's instruction; SPEC itself is unchanged.

Colors, ratio and fonts are set in [SPEC.md](SPEC.md) Part 3. This file describes how they are used. When the two disagree, SPEC wins.

## Overview

**North Star: "The Coordinated City"**

The site is an editorial frame. A navy rail runs down the left edge, a thin top bar carries the nav, and the page below is a stack of full-width bands. Type is big, condensed and uppercase. Accent colors mark pins, hover states and swatches, and frosted blue or dark cyan can fill a whole band, but never a whole page.

The frame comes from the former prototype A, which is now the main wireframe. All new UI builds on it.

There is one theme on a seashell background. `color-scheme` is fixed to `light`, with no dark mode.

**Key characteristics:**

- Seashell ground, navy type, navy bands.
- A 64px navy side rail holding the vertical logo and the explore CTA.
- Hairline navy borders between rows and around frames.
- Corner-cross marks on framed figures.
- Pills for nav links and the primary action.

## Colors

The tokens are CSS custom properties in `globals.css` (`var(--navy-500)`) and Tailwind colors (`bg-navy-500`, `text-seashell`).

**Ratio: 20% navy ramp · 40% seashell · 40% accents.**

- **Navy ramp (20%).** `navy-500` is the primary color and the default text color. It covers the rail, the footer and dark bands. `navy-400` is for a second dark band. `navy-300` and `navy-200` are for quieter lines and inactive states.
- **Seashell (40%).** The page background and the background of cards and panels.
- **Accents (40% together).**
  - Frosted blue and dark cyan carry the most (about 10% each). They can fill whole bands.
  - Brick red, sunflower gold, lime and mauve carry about 5% each.
  - Brick red is the primary button.

**Text on color.** Use seashell text on navy and on brick red. Use navy text on seashell and on every other accent. Dark cyan with any text, and seashell on `navy-200`, reach only about 4:1: large or bold text only.

**Layers.** Set `data-layer="place|taste|craft"` on an element and read `--layer-bg` and `--layer-pin`.

| Layer | `--layer-bg`   | `--layer-pin`  |
| ----- | -------------- | -------------- |
| PLACE | sunflower gold | navy-500       |
| TASTE | brick red      | sunflower gold |
| CRAFT | dark cyan      | brick red      |

## Typography

- **Phudu** (`--font-display`) is for headings, display type and subheadings.
- **Inter** (`--font-body`, Tailwind `font-sans`) is for body text, labels and meta.
- Both load through `next/font/google` with the `vietnamese` subset.

| Role       | Font  | Weight | Notes                                                                 |
| ---------- | ----- | ------ | --------------------------------------------------------------------- |
| Display    | Phudu | 900    | Uppercase, `clamp(3rem, 10vw, 10rem)`, 0.95 leading, -0.03em          |
| Headline   | Phudu | 800    | Uppercase list names, section statements, -0.02em                     |
| Subheading | Phudu | 600    | Taglines, 1.2 leading                                                 |
| Body       | Inter | 400    | 1rem, 1.4 leading                                                     |
| Meta       | Inter | 400    | The global `.meta` class: 0.72rem, uppercase, 0.08em, tabular numbers |

Phudu has no width axis, so don't use `font-stretch`.

## Layout

- **Shell** (`layout.module.css`): a grid of `64px` rail plus content. The rail is sticky at full height.
- **Top bar:** brand and designation as meta on the left, and pill nav links, the account link and the VI/EN switch on the right. A 1px navy bottom border.
- **Bands:** full width, with `--pad` gutters (`clamp(16px, 2.4vw, 32px)`). Dark bands use generous vertical padding (`clamp(64px, 12vw, 160px)`).
- **Lists:** rows split by 1px navy hairlines, each row a code, a big name and a meta line.
- **Footer:** a navy band with a 4px mauve top border, holding the nav, the contact block and the credits.
- **Desktop first.** Below 48rem the rail becomes a top strip. A dedicated mobile design comes after 2026-11-23.

## Components

- **Primary button:** a brick-red pill with seashell text and a trailing arrow. Hover turns it navy.
- **Nav link:** an uppercase Phudu pill. Hover inverts it to navy with seashell text. The language switch is always inverted.
- **Framed figure:** a 1px navy border, a corner cross at each corner, and a layer-colored fill behind the photo or placeholder label.
- **Hover panel (home list):** on hover-capable desktops, a framed figure appears at the right of the row. Without hover, it shows inline.
- **Opening row (explore):** a list row without a code or hover panel. A plus turns into a minus when it opens to a short description and the primary button. A hovered row inverts to navy. An open row's header and its button are sunflower gold with navy text, the button with a navy hairline: an explore-only change from the brick-red primary. The page uses navy, seashell and frosted blue, with gold only on the open row. The meta line sits under the name; it and the description grow with the viewport (up to 1.25rem and 1.5rem), so both read on a projector.
- **Folder tabs (explore):** under a frosted blue title band. The active tab is navy; inactive tabs are seashell.
- **Point detail:** a full-width photo hero with a navy scrim, the name and the gold directions pill at the bottom, and seashell pills for back and favorite at the top. Below it a hairline info bar whose first cell leads in display type, then the story, under a name line that appears once the hero has scrolled away and stays pinned, with the comment thread in a sticky side column. Frosted blue marks only the little-known fact.
- **Account:** a slim identity strip (avatar circle, the display name as a headline-size h1 edited in place, an outline pill to edit, sign out at the right), then the saved points as a wall of framed figures: the home hover panel kept open, with code and layer caps, a 16/10 layer-filled figure, the name, and the address beside an outline remove pill. Cards invert to navy on hover and focus. A removed card stays until reload with its figure faded and a brick-red "save again" pill. With nothing saved, a frosted blue frame teaches the heart and links to explore.
- **Login:** two columns, the sign-in panel first in the DOM. Left, about 60%: a carousel of the 12 points. A wheel of Phudu pills (code and name, about seven visible, the active one filled navy, the others fading with distance) sits beside a stack of framed figures: the active one in the center: a frame in the layer color (navy cap text on gold, seashell on brick red and dark cyan) with code · layer and an "01 / 12" count, around a 4/5 seashell photo slot (the cover, or the named placeholder chip), the previous and next ones peeking at the sides, smaller, tilted ±3°, faded and grey. Under the stack, behind a hairline, the current name and hook. Pills fill navy when current and turn frosted blue on hover; the farthest pills are inert. The pills are buttons that jump to a point; the stack is decorative. Right, the sign-in panel: a headline-size h1, the lead, the brick-red primary pill with the Google mark in a seashell circle, the privacy note and an outline back-home pill. A failed sign-in shows a square line above the button: seashell, with a brick-red border and brick-red text. Below 48rem the panel comes first, then the stack, and the wheel is hidden.
- **Focus:** a 3px navy outline with a 3px offset. Inside navy areas it is seashell. Explore tabs and rows sit inside a frame that clips, so their outline is inset by 6px, and a focused row fills navy with a frosted blue outline.

## Motion

The new homepage opening uses a reversible SVG letter morph into the measured
header logo, scrubbed 1:1 by the user's scroll (`scrub: true`) with no auto-snap
so Lenis smooth scroll (`wheelMultiplier: 1.0`, `lerp: 0.1`) is the only
smoothing and the page stops wherever the user stops. See [current implementation and extraction notes](research/design/2026-11-17-svg-homepage-migration.md)
for path pairing, coordinate spaces, native scroll behavior, endpoint handoff,
reduced motion and lifecycle cleanup. Keep the original SVGs at both endpoints.
The [current opening transition](docs/plans/2026-11-17-opening-header-reveal.md)
keeps the header and content hidden until the lettering settles in the brand logo.
The page then reveals, with header controls entering from above; the final extracted
layout stays intact.

After that opening, the brand logo [collapses and travels into the floating rail mark](research/design/2026-11-17-floating-rail-brand.md)
scrubbed directly by scroll (`power2.inOut` across ~0.48 vh total from opening
end to header exit) using transform-only scaling: the header holds briefly and
then exits during the second half of the dock while the logo stays steady at its
header Y and finishes landing on the rail as the header clears. Secondary Home
reveals stay capped at ~1.4–1.6 s with a single shared `back.out(1.2)` overshoot
and `0.5 s` edge/footer smoothing so the brand dock remains the most deliberate
move. Keep the symbol colored over the paper background; reveal its pale version
where the original lime rail passes behind it, without adding a separate lime
panel. The mark stays at its original header height while browsing; clicking it
returns to the header without replaying the opening. Reduced motion switches
states and returns instantly. Morph a temporary SVG copy and keep original
extracted paths pristine for the opening.

The [dev motion integration](docs/plans/2026-11-17-dev-motion-merge.md) retains the
incoming section choreography. `homeEnter` measures entrance thresholds without
the current board/main transforms and accounts for the full logo hold. The hero
starts at opening completion; later drawings and text play when visible. Explicit
cross-page header links finish their entry after motion initialization, while
Back/Forward preserves its saved scroll position.

Use GSAP + ScrollTrigger + Lenis through `useGSAP`, with `gsap.matchMedia` for reduced motion. GSAP drives explore, the point page and the login slideshow. On a point page the photo settles and the name slides in, the info bar unrolls after it, and the content below reveals once on scroll with ScrollTrigger. Rows slide out from under their top hairline with a matching `clip-path`, staggered, on arrival and on a tab change; the old rows leave faster, and the panel height moves in the same timeline. Opening a row tweens its height, collapses the open row and keeps the clicked header in place. On login every 2.5s the name wheel turns one step and the figure stack shifts, the next figure moving to the center as the old one tilts away (0.9s, `power2.inOut`), then the name and hook slide out from under their hairline with a `clip-path`; a click on a name jumps there; hovering the carousel or focusing a pill pauses it; under reduced motion nothing plays or tweens, and a click still changes the point. Everything else is short CSS color and opacity transitions, wrapped in `prefers-reduced-motion: no-preference`.

## Do's and Don'ts

### Do

- **Do** keep the 20 / 40 / 40 ratio when no design is given.
- **Do** use the color tokens, never raw hex, in components.
- **Do** use hairline navy borders for structure.
- **Do** use frosted blue or dark cyan for bands that would otherwise be navy.
- **Do** turn off every transition under `prefers-reduced-motion`.

### Don't

- **Don't** fill a whole page with an accent color.
- **Don't** add a dark theme or respond to `prefers-color-scheme`.
- **Don't** use drop shadows for elevation.
- **Don't** add animation libraries other than GSAP + ScrollTrigger + Lenis.
- **Don't** hardcode content text. It comes from `data/*.yaml` or the dictionaries.
