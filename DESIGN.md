---
name: project-xm
description: Hanoi Creative City — an ivory and cobalt editorial grid built from the designer's printed brand set, with diamond halftones, two-roof frames and precise, mechanical motion.
colors:
  ivory: "#FEF0EA"
  cobalt-700: "#1D3E8B"
  cobalt-500: "#0058A5"
  cobalt-300: "#4A96D2"
  cobalt-100: "#CADCF3"
  jade-700: "#00744D"
  jade-500: "#00966D"
  jade-300: "#66BEA2"
  jade-100: "#CBE6E1"
  cyan-700: "#007B93"
  cyan-500: "#00A3BC"
  cyan-300: "#6EC6D8"
  cyan-100: "#D0EAF6"
  amber-700: "#B06916"
  amber-500: "#ED9A00"
  amber-300: "#F9B549"
  amber-100: "#FFEEA4"
  vermilion-700: "#C41718"
  vermilion-500: "#E14243"
  vermilion-300: "#ED6F75"
  vermilion-100: "#F8C7CA"
typography:
  page-title:
    fontFamily: "Phudu, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 4.5vw, 4.5rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "0.03em"
    textTransform: uppercase
  headline:
    fontFamily: "Phudu, system-ui, sans-serif"
    fontSize: "clamp(1.625rem, 2.6vw, 2.5rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "0.03em"
    textTransform: uppercase
  subheading:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 1.4vw, 1.375rem)"
    fontWeight: 600
    lineHeight: 1.33
    letterSpacing: "0.02em"
  number:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.4vw, 3.25rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.02em"
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.02em"
  kicker:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.33
    letterSpacing: "0.06em"
    textTransform: uppercase
rounded:
  none: "0"
  pill: "999px"
spacing:
  margin: "clamp(20px, 3.4vw, 64px)"
  gutter: "clamp(12px, 1.35vw, 26px)"
  section-y: "clamp(72px, 9vw, 160px)"
components:
  button-primary:
    backgroundColor: "{colors.vermilion-700}"
    textColor: "{colors.ivory}"
    rounded: "{rounded.pill}"
    height: "48px"
    padding: "0 24px"
  button-primary-hover:
    backgroundColor: "{colors.cobalt-700}"
  button-outline:
    textColor: "{colors.cobalt-700}"
    rounded: "{rounded.pill}"
    height: "48px"
  card:
    backgroundColor: "{colors.ivory}"
    rounded: "{rounded.none}"
    padding: "24px"
  footer:
    backgroundColor: "{colors.cobalt-500}"
    textColor: "{colors.ivory}"
---

# Design System: project-xm

**Where this comes from.** The designer's final brand set and the design handoff written from it (29 December 2026). The raw files are kept outside the repo, which is public. This file is the copy that travels with the code.

**Status.** The shell and Home are built with this system ([plan](docs/plans/2026-12-29-landing-page-redesign.md)). The other pages have their layouts in Sections 7.2–7.6. Until they are rebuilt, they keep the first v2 look: see Section 9.

**Which document wins**

| Question                                               | Source of truth |
| ------------------------------------------------------ | --------------- |
| Content, data shapes, routes, behavior, palette values | `SPEC.md`       |
| Color use, type, layout, graphics, components, motion  | This file       |
| Coding rules, Git workflow                             | `AGENTS.md`     |

**How to read a value.** `[print]` was measured in the brand PDFs: do not change it without the designer. Every other value was approved by the project owner, or chosen because no brand file covers it. Change one of those only if a real screen needs it, and update this file.

**Five rules that always apply**

1. **Official palette only.** Colors are the tokens in Section 2.A. No raw hex in a component.
2. **Designer material only. Invent nothing.** Every graphic, pattern, photo and printed composition comes from the brand set. If something has no source, leave it out and ask. Never redraw the logo, frames, symbols, mandalas or icons. Plain controls (buttons, inputs, focus outlines) have no print source: build them from the tokens, without decoration.
3. **The TVC gives direction only.** Never take a frame, clip, color, shape or text from it.
4. **Silent.** No audio. Rhythm comes from hairlines first, fast snaps, staggered beats and still holds.
5. **Stack.** GSAP, ScrollTrigger and Lenis through `useGSAP` and `gsap.matchMedia`. No WebGL (except the map on Home's featured card, `SPEC.md` Part 1), no other animation library, no dark mode.

---

## 1. Design North Star: "Cầu Nối Di Sản & Đương Đại — Hệ Khung Mở"

Three ideas, applied from the `1920px` desktop reference down to `360px`:

1. **Neo-Swiss editorial grid.** Asymmetric 12-column layouts, `1px` hairlines, a lot of open ivory, `Phudu` headlines and `Inter` numbers.
2. **Architecture as a frame.** The curved Khuê Văn Các roof above and the inverted Hanoi Museum base below hold the content between them (`Khung Chiếu 02 Mái`).
3. **Mechanical motion.** Gridlines snap first, roofs clamp shut and pull open, digits roll like an odometer, and `45°` diamonds spread into the network.

**The test for every screen:** put it next to its print source (Section 3.C). It should look like the same set, with less text than you first wanted.

---

## 2. Design Tokens (`src/app/globals.css`)

### A. Color

**Token names are plain color names, never roles**: `--ivory`, `--cobalt-500`. Declare them on `:root` and expose each one to Tailwind v4 as `--color-<name>: var(--<name>)` inside `@theme inline`.

Ground: `--ivory` `#FEF0EA`. It is the page, card and menu surface. Never use pure white as a ground.

| Color · Field                                     | `-700` (text, photos) | `-500` (main fill) | `-300` (diamond accents) | `-100` (pastel surface) |
| :------------------------------------------------ | :-------------------- | :----------------- | :----------------------- | :---------------------- |
| `--cobalt` · **Field 01 (`thiet-ke-ung-dung`)**   | `#1D3E8B`             | `#0058A5`          | `#4A96D2`                | `#CADCF3`               |
| `--jade` · **Field 02 (`kien-truc-do-thi`)**      | `#00744D`             | `#00966D`          | `#66BEA2`                | `#CBE6E1`               |
| `--cyan` · **Field 05 (`my-thuat-thi-giac`)**     | `#007B93`             | `#00A3BC`          | `#6EC6D8`                | `#D0EAF6`               |
| `--amber` · **Field 04 (`nghe-thuat-bieu-dien`)** | `#B06916`             | `#ED9A00`          | `#F9B549`                | `#FFEEA4`               |
| `--vermilion` · **Field 03 (`thu-cong-my-nghe`)** | `#C41718`             | `#E14243`          | `#ED6F75`                | `#F8C7CA`               |

Plus `--cobalt-line`: `rgba(0, 88, 165, 0.22)`, the `1px` grid rule on ivory. It is decorative only (1.4:1). A line that carries meaning, such as an input border, uses `--cobalt-500`.

**What each shade does**

- `-500`: roof and base of the frame, field glyphs, solid bands, logo, icon diamonds.
- `-700`: halftone photos, colored text, small-label buttons.
- `-300`: vivid mandala, diamond matrices, five-diamond divider, lower half of number caps and year badges.
- `-100`: pastel mandala, card and label surfaces.

**Overall balance:** about `50%` ivory, `30%` cobalt, `20%` accents over a whole page, headlines and photos included `[print]` (deck p. 67, the row for the whole system). The deck also has a row for digital media with more cobalt, `35 / 40 / 25`; the project owner chose `50 / 30 / 20`. This is a guide for judging a finished page. Do not add bands just to hit a number.

**Allowed text pairs (WCAG AA).** "Large" means `24px` or more. The brand weight (600) does not count as bold for the smaller WCAG threshold, so there is no exception below `24px`.

| Ground                                                          | Any size                                                                                   | `24px` and up only                                                                                                              | Never for text                                         |
| :-------------------------------------------------------------- | :----------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------ | :----------------------------------------------------- |
| `--ivory`                                                       | `--cobalt-700` (8.9) · `--cobalt-500` (6.4) · `--vermilion-700` (5.4) · `--jade-700` (5.2) | `--cyan-700` (4.4) · `--amber-700` (3.9) · `--vermilion-500` (3.7) · `--jade-500` (3.4) · `--cobalt-500` at `65%` opacity (3.2) | `--cyan-500` · `--amber-500` · every `-300` and `-100` |
| `--cobalt-500` band                                             | `--ivory` (6.4) · `--cobalt-100` (5.1)                                                     | `--amber-300` (4.0) · `--amber-500` (3.1)                                                                                       | `--cobalt-300` (2.2; rules and watermarks only)        |
| `--cobalt-700` · `--vermilion-700` · `--jade-700`               | `--ivory` (8.9 · 5.4 · 5.2)                                                                | —                                                                                                                               | —                                                      |
| `--vermilion-500` · `--jade-500` · `--amber-700` · `--cyan-700` | —                                                                                          | `--ivory` (3.7 · 3.4 · 3.9 · 4.4)                                                                                               | —                                                      |
| `--amber-500` · `--cyan-500`                                    | —                                                                                          | `--cobalt-700` (4.4 · 3.3)                                                                                                      | `--ivory`                                              |
| Any `-300`                                                      | —                                                                                          | `--cobalt-700` (3.1–5.6)                                                                                                        | `--ivory`                                              |
| Any `-100`                                                      | `--cobalt-700` (6.6 or better) · `--cobalt-500` (4.8 or better)                            | The same color's `-700` (3.7 or better)                                                                                         | `--ivory`                                              |

**Small text in a field's color, on ivory only:** Field `01` `--cobalt-700` · `02` `--jade-700` · `03` `--vermilion-700` · `04` `--cobalt-700` · `05` `--cobalt-700`. Fields `04` and `05` fall back to cobalt because `--amber-700` and `--cyan-700` only pass at `24px` and up. **On any `-100` surface, small text is always `--cobalt-700`**: jade and vermilion only reach 4.4 and 4.0 there.

**On a cobalt band, every component switches together:**

| Part                                              | On ivory                                    | On cobalt                            |
| :------------------------------------------------ | :------------------------------------------ | :----------------------------------- |
| Headline, body, kicker, big number, link          | As in Section 2.C                           | `--ivory`                            |
| Secondary or muted text                           | `--cobalt-500` at `65%`, `24px` and up only | `--cobalt-100`, any size             |
| Grid and divider rules                            | `--cobalt-line`                             | `--cobalt-300`                       |
| Borders that carry meaning (pills, round buttons) | `--cobalt-500`                              | `--ivory`                            |
| Progress rail                                     | `--cobalt-line` track, `--cobalt-500` fill  | `--cobalt-300` track, `--ivory` fill |
| Icons                                             | Cobalt with vermilion `◆`                   | All `--ivory`                        |

**Pairs that never touch:** green on red, amber text on ivory, cyan on green `[print]` (deck p. 66). A vermilion or jade button on a cobalt band also fails (under 2:1 between the two fills), so buttons on cobalt are ivory.

**Moving a legacy page to this palette.** Choose by role; this is not a find-and-replace.

| Today                                    | Replace with                                                         |
| :--------------------------------------- | :------------------------------------------------------------------- |
| `navy-500` text                          | `--cobalt-700` for body and small text, `--cobalt-500` for headlines |
| `navy-500`, `navy-400`, `navy-300` fills | `--cobalt-500`                                                       |
| `navy-200`                               | `--cobalt-300` (never for text)                                      |
| `seashell`                               | `--ivory`                                                            |
| `frosted-blue`                           | `--cyan-100` as a surface, `--cyan-300` as an accent                 |
| `brick-red`                              | `--vermilion-700` for buttons and text, `--vermilion-500` for shapes |
| `sunflower-gold`                         | `--amber-300`                                                        |
| `lime`, `mauve`, `mauve-100`             | Retired. Use the section's field color or a `-100` surface           |

Also set `::selection` to ivory on `--cobalt-500`, and `theme-color` and the PWA `background_color` to `#FEF0EA`.

### B. Logo

Six variants, all available as components (Section 3.F). The site uses `compact`, `symbol` and `wordmark` so far.

| Variant · file                       | What it is                                                                                                                                  | Shape (w:h) | Use                                                                                                                                |
| :----------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------ | :---------- | :--------------------------------------------------------------------------------------------------------------------------------- |
| `full` · `logo-full.svg`             | Mark, three-line name, "UNESCO City of Design"                                                                                              | 2.51        | Only at `170px` tall or more. Below that the UNESCO line is unreadable                                                             |
| `compact` · `logo-compact.svg`       | Mark and three-line name                                                                                                                    | 2.61        | **Header, menu, footer.** Default everywhere                                                                                       |
| `symbol` · `logo-symbol.svg`         | Mark only                                                                                                                                   | 1.06        | Favicon, PWA icons, header below `640px`                                                                                           |
| `vertical` · `logo-vertical.svg`     | Mark above the name                                                                                                                         | 0.61        | Narrow columns, `130px` tall or more                                                                                               |
| `expressive` · `logo-expressive.svg` | Vermilion roof, name, cobalt base, no middle tier. Cyan `◆` for the O of HANOI; one vermilion E and the jade V in CREATIVE; amber I in CITY | 0.74        | Festival pages. In one tone (`--cobalt-300` on `--cobalt-500`) it is the cobalt-band watermark `[print]` (brand profile pp. 3, 37) |
| `wordmark` · `logo-wordmark.svg`     | Name only                                                                                                                                   | 1.40        | Opening screen                                                                                                                     |

- Place it top left `[print]` (deck p. 60). Never recolor single tiers, stretch, rotate or outline it.
- Clear space: at least the height of the mark's roof on every side; the deck gives no number.
- Whenever `compact` or `symbol` is used, "UNESCO City of Design" appears as live text (`site.designation`) somewhere in the same view.
- On cobalt, all tiers and letters become ivory. Never put the color logo on a colored band.
- The logo is a link to `/vi` with the accessible name "Hanoi Creative City, về trang chủ" (a UI string).

### C. Typography

Designer's note: use **Semi-Bold**, and set type the way the printed materials do. Values come from the deck (p. 63: headline Phudu SemiBold 70/84pt, subheading Inter SemiBold 15/20pt, text Inter Regular 10/15pt) and from measuring the field posters (`bo-qc-final.pdf` pp. 7–11).

Both load with `next/font/google`, `subsets: ["latin", "vietnamese"]`. Use only these weights in new work (the heavier ones stay loaded for the legacy pages, Section 9):

- **`Phudu`, weight `600` only** → `--font-display`. Page titles and section headlines, plus the three exceptions below.
- **`Inter`, weights `400` and `600` only** → `--font-body`. Everything else, including subheadings, card titles, numbers, buttons and labels.

| Role                                     | Font                                  | Web size                            | Line height | Letter spacing | Color on ivory                        |
| :--------------------------------------- | :------------------------------------ | :---------------------------------- | :---------- | :------------- | :------------------------------------ |
| **Page title**                           | `Phudu` 600, capitals                 | `clamp(2.25rem, 4.5vw, 4.5rem)`     | `1.15`      | `0.03em`       | `--cobalt-500`                        |
| **Section headline**                     | `Phudu` 600, capitals                 | `clamp(1.625rem, 2.6vw, 2.5rem)`    | `1.15`      | `0.03em`       | `--cobalt-500`, or the field's `-700` |
| **Subheading** (card title, tagline)     | `Inter` 600                           | `clamp(1.0625rem, 1.4vw, 1.375rem)` | `1.33`      | `0.02em`       | `--cobalt-700`                        |
| **Big number**                           | `Inter` 600, `tabular-nums`           | `clamp(2rem, 3.4vw, 3.25rem)`       | `1`         | `0.02em`       | `--cobalt-500`                        |
| **Body**                                 | `Inter` 400                           | `1rem`                              | `1.5`       | `0.02em`       | `--cobalt-700`                        |
| **Kicker** (labels, meta, table numbers) | `Inter` 600, capitals, `tabular-nums` | `0.75rem`                           | `1.33`      | `0.06em`       | `--cobalt-700`                        |

**Balance**

- One `Phudu` size per section. Never put two `Phudu` sizes side by side. Home is the exception (below).
- **Exception 1, name lists.** The five field names and the five roof names are poster headlines, so each row uses the section headline style. The section's own title above them then drops to the kicker style (still an `<h2>`).
- **Exception 2, the footer name.** `HANOI CREATIVE CITY` runs the full width of the footer in `Phudu` 600 (Section 7.0).
- **Exception 3, the menu.** The four links in the full-screen menu use the section headline style.
- **Exception 4, Home's display sizes** (owner's layout, 2026-12-29). Home sets some lines far larger than the roles: the hero title `clamp(1.95rem, min(7vw, 15svh), 8.5rem)`, the quote `6.4vw` and `4.4vw`, the group names `5.4vw`, the decision and its date `4.2vw`, the closing running title `11vw`, and in `Inter` the figure `128` and the active year at `9vw`. Everything else on Home keeps its role. Weight, line height, spacing and color do not change.
- Outside Home the page title stays at or below `4.5×` body size. The posters use `5.4×` on a whole printed page `[print]`.
- Tagline block, as on the posters `[print]`: tagline in the subheading role, a `1px` `--cobalt-500` rule, then one short paragraph.
- Two-tone headlines: first clause `--cobalt-500`, second clause the same color at `65%` opacity. On cobalt: ivory, then `--cobalt-100`.
- An outlined line is the ground's own color inside an ivory line (`paint-order: stroke fill`, so the seams inside the letters stay hidden). Only the quote on Home uses it.
- Align text left. Center it only inside a number cap or year badge, and in the group names on Home.

**`Phudu` limits**

- **Capitals only.** Set `text-transform: uppercase` so the fallback font matches. Keep normal case in `data/*.yaml`.
- **Line height `1.15` is the minimum** for more than one line. Tighter lines make stacked accents (`Ẩ`, `Ậ`) touch the line above.
- **Accents overhang the text box** by up to `0.17em` on the right (`Ế`) and slightly above. `overflow: hidden`, `overflow: clip` or `inset(0%)` cuts them, so `KẾ` reads as `KÊ`. Use the safe insets in Section 5, primitive 2.
- **No `→`, `↗` or `◆` characters.** Draw arrows and diamonds as SVG or set them in `Inter`.
- **Digits are not equal width.** Any number that changes or lines up is set in `Inter`.

---

### D. Text limits

Designer's note: there is too much text and it is too big. The posters are the model: one headline, one tagline, one sentence, and the graphic does the rest.

| Element   | Limit                                                        |
| :-------- | :----------------------------------------------------------- |
| Headline  | `12` words; `3` lines from `1024px`, `4` lines below         |
| Tagline   | `10` words                                                   |
| Paragraph | One per section, `40` words                                  |
| Card      | Title plus one line of `16` words, or title only             |
| Kicker    | `6` words; official names such as `hero.label` may be longer |

- The graphic takes **about half the width** of every feature section (columns 1–6 or 7–12). A tall banner scene may take 4 or 5 columns. Text sits in one narrow column (`28–38ch`) beside it.
- **Home shows more** (owner's request, 2026-12-29): the introduction, the founding paragraph and the three service bodies stand in full, always as small body text in narrow columns. The limits above hold for headlines and cards there too.
- Longer text goes behind `Xem thêm` (a native `<details>`), on a detail page or in a PDF.
- Shorten by adding a short version to `data/*.yaml` next to the full text. Never delete the client's text. New short copy needs the client's approval.

**Headlines, checked at 360, 390, 768, 1024, 1490 and 1920 px** in the real font at the sizes above:

| Headline                                                                           | Words | Lines                                                  |
| :--------------------------------------------------------------------------------- | :---- | :----------------------------------------------------- |
| Home hero: "Điều phối nguồn lực. / Kết nối sáng tạo / Hà Nội."                     | 10    | 3 placed lines from `768px`; 3 natural lines on phones |
| Giới thiệu: "Hà Nội gia nhập hệ thống Thành phố Sáng tạo của UNESCO"               | 12    | 2–3; 4 on phones                                       |
| Longest project title: "Triển lãm Sáng tạo trẻ trên chất liệu làng nghề Phú Xuyên" | 12    | 3; 4 on phones                                         |
| Network: "Mạng lưới 128 Không gian Văn hóa Sáng tạo"                               | 9     | 1–2                                                    |
| Manifesto: "Không chỉ là một danh hiệu."                                           | 6     | 1; 2 at `360px`                                        |

The manifesto is 22 words. Split the client's own sentence pair without rewriting it: the first sentence is the headline, the second is the paragraph.

The five field bodies, the three service bodies and the introduction are over these limits. They are shortened when their pages are rebuilt. The founding paragraph (44 words) is a legal statement and stays as it is.

**The five fields already have short copy, printed on the posters** `[print]` (`bo-qc-final.pdf` pp. 7–11). Use it word for word. It goes in `data/fields.yaml` (Section 7.7), never in a component:

| Field                         | Tagline                                       | Paragraph                                                                                                                                                                         |
| :---------------------------- | :-------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `01` · `thiet-ke-ung-dung`    | Thiết kế dẫn dắt. Đổi mới Đô thị              | Trung tâm Điều phối các Hoạt động Sáng tạo Hà Nội thúc đẩy thiết kế như công cụ giải quyết bài toán công cộng, nâng tầm thương hiệu văn hóa và kết nối nguồn lực sáng tạo Thủ đô. |
| `02` · `kien-truc-do-thi`     | Kết nối Không gian. Kiến thiết Đô thị         | Quy tụ và vận hành Mạng lưới Không gian Văn hóa Sáng tạo Hà Nội, phối hợp chuyển đổi công năng các công trình kiến trúc thành điểm hẹn cộng đồng giàu sức sống.                   |
| `03` · `thu-cong-my-nghe`     | Kết nối Làng nghề với tư duy Thiết kế mới     | Đồng hành cùng nghệ nhân Thủ đô đổi mới mẫu mã, ứng dụng khoa học vật liệu và mở rộng thị trường xuất khẩu cho sản phẩm thủ công mỹ nghệ đương đại.                               |
| `04` · `nghe-thuat-bieu-dien` | Đưa Nghệ thuật Biểu diễn vào nhịp sống Đô thị | Kết nối nghệ sĩ biểu diễn độc lập và đoàn nghệ thuật quốc tế với hệ thống sân khấu công cộng, mang âm nhạc, múa và kịch nghệ đương đại tới rộng rãi khán giả.                     |
| `05` · `my-thuat-thi-giac`    | Không gian mở cho Nghệ thuật Thị giác         | Cung cấp hạ tầng trưng bày tiêu chuẩn, đồng tổ chức triển lãm đa chất liệu và mở rộng cầu nối giám tuyển đưa tác phẩm đương đại đến gần công chúng Thủ đô.                        |

---

### E. Grid, spacing and shape

The brand profile is built on 12 columns and 9 rows, with a side margin of `3.4%` and a gutter of `1.35%` of the page width `[print]` (guides on pp. 8, 9, 10 and 34).

| Token           | Value                                                                        | Source                          |
| :-------------- | :--------------------------------------------------------------------------- | :------------------------------ |
| `--grid-margin` | `clamp(20px, 3.4vw, 64px)`                                                   | `[print]` ratio                 |
| `--grid-gutter` | `clamp(12px, 1.35vw, 26px)`                                                  | `[print]` ratio                 |
| Columns         | `4` below `768px` · `8` from `768px` · `12` from `1024px`                    |                                 |
| Content width   | `100%` up to `1920px`, then centered. Color bands stay full width            |                                 |
| `--section-y`   | `clamp(72px, 9vw, 160px)` top and bottom                                     |                                 |
| Gaps            | `4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96px`                                 |                                 |
| Rules           | `1px`, never thicker                                                         | `[print]`                       |
| Corners         | `0` for images, cards, inputs and bands; `999px` for pills and round buttons | `[print]` square corners; pills |
| Shadows         | None                                                                         |                                 |

Breakpoints are Tailwind's own (`640`, `768`, `1024`, `1280`, `1536`); do not add custom ones. "Desktop" below means `1024px` and up, "phone" means below `768px`. Between them, use the desktop order on 8 columns with graphic and text stacked.

**Running head.** Every spread of the brand profile opens with a small line: section name on the left, topic beside it, page number on the right `[print]`. On the web, each section opens the same way: a `1px` `--cobalt-line` rule, then the kicker in column 1 and an index or link in the last column.

---

## 3. Graphics

Never invent shapes. Every graphic comes from the designer's set (Section F below says where each one is in the repo).

### A. The two-roof frame (`Khung Chiếu 02 Mái`)

The main container: the Khuê Văn Các roof on top, the Hanoi Museum base below, both cut by thin ivory ribs, with open space between them. The gap may grow or shrink; the roof and base never stretch.

| Version               | Files                                                      | Use                             |
| :-------------------- | :--------------------------------------------------------- | :------------------------------ |
| Standard, five colors | `vector/frame-{blue,red,green,amber,cyan}-{roof,base}.svg` | Field visuals, project heroes   |
| Wide (8.8:1), cobalt  | `vector/frame-wide-{roof,base}.svg`                        | The network `[print]` (QC p. 3) |

Pick the wide version for anything wider than it is tall. Never stretch the standard one.

**Keep the designer's staggered layout in the five field visuals.** On the posters (`bo-qc-final.pdf` pp. 7–11) the roof, photo and base are offset on purpose. Never center or align them. Use `fields/<slug>.svg`, which holds the exact poster positions.

| Field                         | Photo shift | Base shift | Photo width |
| :---------------------------- | :---------- | :--------- | :---------- |
| `01` · `thiet-ke-ung-dung`    | `−7.8`      | `−14.6`    | `108`       |
| `02` · `kien-truc-do-thi`     | `+8.8`      | `+17.9`    | `130`       |
| `03` · `thu-cong-my-nghe`     | `+10.6`     | `+21.1`    | `102`       |
| `04` · `nghe-thuat-bieu-dien` | `−15.6`     | `−30.8`    | `120`       |
| `05` · `my-thuat-thi-giac`    | `0`         | `0`        | `132`       |

Values are % of roof width from the roof's center line (`−` left, `+` right). The photo always sits halfway between roof and base. Field `05` is the only centered one; its broken ring is wider than the roof by design. The wide frame is also centered in print, so the network stays centered.

- All five files share one canvas (`viewBox="60 115 722 948"`), so swapping fields never makes the picture jump. Scale the whole canvas at every breakpoint; never reflow its layers.
- Layers are groups: `data-layer="roof | photo | base | accent-n | backing"`. Keep the file's drawing order: the roof covers the photo and accents in `03` and `05`, and the photo covers the accents in every field.
- **Inline the SVG.** An SVG loaded through `<img>` cannot load the photo inside it. Point its `<image>` at the served photo path (Section 3.F).

### B. Supporting shapes

| Shape                                      | File in `vector/`                                                   | Use                                                                                                                                                                           |
| :----------------------------------------- | :------------------------------------------------------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Vivid mandala (110 diamonds: 5 rings × 22) | `mandala-vivid.svg`                                                 | One focal seal per page; start state of the network                                                                                                                           |
| Corner mandala                             | `mandala-cobalt.svg`                                                | Already cut for the lower left corner of a cobalt band, in `--cobalt-300` `[print]` (office set p. 17). Place it flush with both edges, about `31%` of the band's width       |
| Pastel mandala                             | `mandala-pastel.svg`                                                | Behind photos and in band corners, bleeding off by half                                                                                                                       |
| Gabled matrix (5 × 5)                      | `matrix-gable.svg`                                                  | Corners of a frame, as on the posters                                                                                                                                         |
| Other matrices                             | `matrix-rect.svg`, `matrix-diagonal-a.svg`, `matrix-diagonal-b.svg` | Across a section rule or a card corner                                                                                                                                        |
| Five-diamond divider                       | `divider-5-diamonds.svg`                                            | Beside the `05 Lĩnh vực` kicker                                                                                                                                               |
| Diamond arrow                              | `arrow-diamonds.svg`                                                | Between process steps                                                                                                                                                         |
| Chevron bar                                | `chevron-bar.svg`                                                   | Page number `01`–`04` on the opener of each inner page, mirrored to point right as in the brand profile. Number in `--cobalt-700` beside the bar, not on the fade             |
| Number caps                                | `number-cap-{red,blue,green}.svg`                                   | Key figures                                                                                                                                                                   |
| Year badges                                | `year-badge-{red,blue,green,amber}.svg`                             | Milestones                                                                                                                                                                    |
| Half logo                                  | `half-logo.svg`                                                     | The left half of the mark, so its cut side sits flush with the **right** edge, as on the folder and envelope `[print]` (office set pp. 28 and 30). Footer; later the 404 page |
| Gabled card                                | `gable-card.svg`                                                    | Event registration panel                                                                                                                                                      |
| Museum floor plan                          | `museum-floor-plan.svg`                                             | Services: the museum's five floors                                                                                                                                            |

At most **two** supporting shapes in one screen height, not counting the shapes inside a file from `scenes/` or `fields/`. Print uses more on a poster, but a page is read as a sequence.

**Field symbols.** `vector/glyph-<slug>.svg`, one per field:

| Code · slug                   | Name                                      | Symbol                          | Color             |
| :---------------------------- | :---------------------------------------- | :------------------------------ | :---------------- |
| `01` · `thiet-ke-ung-dung`    | Thiết kế Ứng dụng & Truyền thông Sáng tạo | Drafting sheet with cut corners | `--cobalt-500`    |
| `02` · `kien-truc-do-thi`     | Kiến trúc & Không gian Đô thị             | Stepped plan                    | `--jade-500`      |
| `03` · `thu-cong-my-nghe`     | Thủ công Mỹ nghệ Đương đại                | Ceramic vessel                  | `--vermilion-500` |
| `04` · `nghe-thuat-bieu-dien` | Nghệ thuật Biểu diễn                      | Tilted stage wave               | `--amber-500`     |
| `05` · `my-thuat-thi-giac`    | Mỹ thuật & Nghệ thuật Thị giác            | Ring or lens                    | `--cyan-500`      |

> **The order follows the client's brief** (decided by the project owner): `03` Thủ công, `05` Mỹ thuật. `data/fields.yaml` has it. The posters carry no numbers, so they do not contradict it.

### C. Print-to-web match

Designer's note: interactive graphics must match the printed set. **At rest, each one looks like its print source.** Motion may move, reveal or recolor printed shapes, but never adds new ones.

| Web graphic                | Print source                    | At rest                                                                                                              |
| :------------------------- | :------------------------------ | :------------------------------------------------------------------------------------------------------------------- |
| Three functions            | Brand profile p. 8              | `scenes/functions.svg`: three large diamonds, `-300` with a `-500` number inside                                     |
| Five fields                | QC pp. 7–11                     | `fields/<slug>.svg`                                                                                                  |
| Fields page opener         | Brand profile p. 13             | `scenes/fields-row.svg`: five roofs in a row, five bases below, linked diamonds between                              |
| Six participant groups     | Brand profile p. 10             | `scenes/groups.svg`: six `-100` diamonds in two zigzag columns, thin diagonal links, titles overlapping the diamonds |
| Key figures                | QC p. 2                         | `scenes/figures.svg`: three caps stacked, two vivid mandalas and one pastel                                          |
| Milestones                 | Brand profile p. 9              | `scenes/milestones.svg` for the line; `vector/year-badge-*.svg` for each badge                                       |
| Network                    | QC p. 3; phones QC p. 1         | `scenes/network-wide.svg`; phones `scenes/network-tall.svg`                                                          |
| Four-step process          | Brand profile p. 34             | Numbers `01–04`, three `arrow-diamonds.svg` between them, `process-team` photo and two pastel mandalas below         |
| Services at the museum     | Brand profile p. 36             | `museum-floor-plan.svg` with five numbered floors                                                                    |
| Collaborate call to action | QC p. 4                         | `scenes/collaborate.svg`                                                                                             |
| Talks                      | Office set pp. 12 and 14        | `scenes/ticket-cobalt.svg`, `scenes/ticket-vermilion.svg`                                                            |
| Featured projects          | Brand profile pp. 25–26         | `photos/festival-pavilion.webp`, `photos/map-128.webp`                                                               |
| Cobalt bands               | Office set pp. 17, 28 and 30    | `vector/mandala-cobalt.svg` in the lower left corner, or `vector/half-logo.svg` at the right edge                    |
| Hợp tác page opener        | QC p. 5                         | `collaborate-hands` photo with a pastel mandala behind it                                                            |
| Founding story             | Brand profile p. 7              | `hanoi-museum` photo                                                                                                 |
| Chapter openers            | Brand profile pp. 6, 11, 24, 33 | The style for inner page openers: big headline on open ivory, `chevron-bar.svg` at the lower right                   |

- **How to use a scene file:** inline it, keep its `viewBox`, and place live text over it in HTML. The files hold no text. Parts are groups: `data-layer="diamond-1…3"` (functions), `links` and `group-1…6` (groups), `line`, `label-gaps`, `ends` and `badge-<year>` (milestones), `roofs`, `bases`, `links` and `nodes` (fields row), `cap-1…3` and `mandala-*` (figures), `card`, `panel`, `roof`, `base` and `matrix` or `mandala` (tickets), `roof`, `base`, `people` and `matrix-1…2` (collaborate).
- **Two scenes keep the printed shapes but use the site's order of colors.** `scenes/functions.svg` is vermilion, jade, cobalt (print: vermilion, cobalt, jade). `scenes/fields-row.svg` runs `01`–`05`: cobalt, jade, vermilion, amber, cyan (print: jade, cyan, cobalt, amber, vermilion). The difference from print is intended.
- Each field view uses one color family for headline, lines and graphic, as on its poster.
- **Caps and badges:** print sets white text on both halves. White fails contrast on the light half, so: on the roof half, the number at `24px` or more in ivory (on amber `--cobalt-700`); on the light base half, the label or second year in `Inter` 600 at `24px` in `--cobalt-700`. This needs a year badge at least `150px` wide and a figure cap at least `270px` wide.
- **The network scene is an illustration.** It shows 12 diamonds and 11 links, not 128 real spaces.

### D. Photos

The brand deck allows three treatments `[print]` (deck pp. 69–70):

| Treatment                                                          | Use                                                                                                                                          |
| :----------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------- |
| **Diamond halftone**, one flat `-700` color on transparency        | Brand scenes: fields, network, process, openers. Ready in `halftone/`                                                                        |
| **Cobalt monotone**: grayscale with strong contrast, tinted cobalt | Event, community and exhibition photos, so mixed sources look related. In CSS: grayscale image, `mix-blend-mode: screen` over `--cobalt-500` |
| **Natural color**: natural light, medium contrast                  | Work and discussion scenes on detail pages and in galleries                                                                                  |

Use one treatment per section. New project photos default to cobalt monotone in lists and natural color on the detail page.

**Only two projects have a picture:** the festival (`photos/festival-pavilion.webp`) and the 128-space map (`photos/map-128.webp`), both from the brand profile with their blue set to `--cobalt-500`. The owner confirmed on 2026-12-29 that both may be published. All others have none, and events have no date, venue or schedule. For those, **the design without photos is the main design**, not a fallback:

| Situation                                   | Show                                                                                                                             |
| :------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------- |
| Project with one or more fields, no photo   | `fields/<slug>.svg` of its first field, whole and uncropped                                                                      |
| Project with no field (Tết Sáng Tạo Hà Nội) | `mandala-vivid.svg` on ivory                                                                                                     |
| Detail page, no photo                       | `fields/<slug>.svg` of its first field in place of the hero photo (the vivid mandala if it has no field), and no gallery section |
| No date                                     | Leave the date row out. Only items with `proposed: true` show `Dự kiến`                                                          |
| No venue, partners or schedule              | Leave that row or section out. Never show an empty heading                                                                       |
| Talk without a recording                    | A printed ticket, Section 7.1                                                                                                    |

When a photo arrives, it replaces the graphic in the same box, so the layout does not move.

### E. Icons

`icons/*.svg`, 16 icons with real strokes (`2.465` on a `72` canvas, square ends), so the draw-in effect works. Eight have the vermilion `◆`: `centre`, `map-pin`, `gallery`, `talk`, `wifi`, `accessible`, `restroom`, `parking`. The other eight do not: `ticket`, `direction`, `entrance`, `exit`, `stairs`, `elevator`, `info`, `no-smoking`. Do not add one.

| Need                             | Icon                                                                                                |
| :------------------------------- | :-------------------------------------------------------------------------------------------------- |
| Venue or address                 | `map-pin`                                                                                           |
| Registration                     | `ticket`                                                                                            |
| Talk                             | `talk`                                                                                              |
| Exhibition, photo library        | `gallery`                                                                                           |
| The Centre itself                | `centre`                                                                                            |
| Directions to the museum         | `direction`                                                                                         |
| Visitor facilities at the museum | `accessible`, `restroom`, `elevator`, `stairs`, `parking`, `wifi`, `entrance`, `exit`, `no-smoking` |

- Sizes: `24px` inline, `48px` in lists, `72px` in feature blocks. Keep strokes at least `1.5px` on screen: use `vector-effect: non-scaling-stroke` at `24px`.
- On cobalt: strokes ivory, diamond `--vermilion-300`.
- **There is no calendar, search, menu, close, play, plus or arrow icon in the set.** Dates are text. For the controls, draw plain `1.5px` lines with square ends in the same style. These are interface marks, not brand icons.

---

### F. Where the assets are and how to use them

**Everything a page needs is already in the repo.** Look here first; go back to the designer's files only for a shape that is in none of these places.

| What                                  | In the repo                                    | Names                                                                                                                                                                                                                                                                                                   |
| :------------------------------------ | :--------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Logos (6)                             | `src/components/brand/art/logo-*.tsx`          | `full`, `compact`, `symbol`, `vertical`, `expressive`, `wordmark`                                                                                                                                                                                                                                       |
| Field compositions (5) and glyphs (5) | `art/field-<slug>.tsx`, `art/glyph-<slug>.tsx` | By slug through `fieldDrawings` and `fieldGlyphs` in `src/components/brand/fields.ts`                                                                                                                                                                                                                   |
| Scenes (11)                           | `art/<name>.tsx`                               | `functions`, `groups`, `figures`, `milestones`, `network-wide`, `network-tall`, `fields-row`, `collaborate`, `ticket-cobalt`, `ticket-vermilion`, `ticket-jade`                                                                                                                                         |
| Two-roof frames (12)                  | `art/frame-<color>-<part>.tsx`                 | `blue`, `red`, `green`, `amber`, `cyan`, `wide`; each `roof` and `base`                                                                                                                                                                                                                                 |
| Supporting shapes (20)                | `art/<name>.tsx`                               | `mandala-vivid`, `mandala-cobalt`, `mandala-pastel`, `matrix-gable`, `matrix-rect`, `matrix-diagonal-a`, `matrix-diagonal-b`, `divider-5-diamonds`, `arrow-diamonds`, `chevron-bar`, `number-cap-{red,blue,green}`, `year-badge-{red,blue,green,amber}`, `half-logo`, `gable-card`, `museum-floor-plan` |
| Icons (16)                            | `art/icon-<name>.tsx`                          | Names in Section 3.E                                                                                                                                                                                                                                                                                    |
| Field halftones (5)                   | `public/fields/<slug>.webp`                    | Already inside the field compositions                                                                                                                                                                                                                                                                   |
| Other halftones (8)                   | `public/media/halftone/<name>.webp`            | Table below                                                                                                                                                                                                                                                                                             |
| Project photos (2)                    | `public/projects/<slug>/`                      | `festival-pavilion`, `map-128`; size and `alt` in `data/projects.yaml`                                                                                                                                                                                                                                  |

**File names in this document** (`scenes/…`, `fields/…`, `vector/…`, `logo/…`, `icons/…`) are the names in the designer's set. The component has the same name in PascalCase plus `Art`: `scenes/network-wide.svg` is `NetworkWideArt` in `art/network-wide.tsx`. Fields and icons get a prefix: `fields/<slug>.svg` is in `art/field-<slug>.tsx`, and `icons/map-pin.svg` is `IconMapPinArt` in `art/icon-map-pin.tsx`.

**Placing a drawing.** It is an inline SVG that is already `aria-hidden`. Give it a width in CSS; the height follows from its `viewBox`. Text goes over it in HTML.

```tsx
import { FieldsRowArt } from "@/components/brand/art/fields-row";
import { IconMapPinArt } from "@/components/brand/art/icon-map-pin";
import { fieldDrawings } from "@/components/brand/fields";

const FieldArt = fieldDrawings[field.slug]; // server components only

<FieldsRowArt className={s.row} />
<IconMapPinArt width={24} height={24} />
<FieldArt className={s.composition} />
```

- Import drawings in server components, so their paths stay out of the client bundle. Animate their `data-layer` groups from a small client component around them.
- `field-*`, `network-*` and `collaborate` contain a halftone. It loads only when the drawing comes near the screen, and only on a page that renders `LazyPhotos` (`src/components/brand/lazy-photos.tsx`). Pass `eager` to load it at once.
- `chevron-bar` is the only drawing with an `id` (its fade is a gradient). Show it once per page.
- `museum-floor-plan` uses `--gray-100`, `--gray-200` and `--gray-400` as printed. They exist only for this drawing.
- To put a color drawing on a cobalt band, override its fills in CSS, as the footer does for the logo.

**Halftones in `public/media/halftone/`.** Use a plain `<img>` with `alt=""`, `width` and `height`; `next/image` would resize them.

| File                | Pixels        | Shows                                                                                 | For                              |
| :------------------ | :------------ | :------------------------------------------------------------------------------------ | :------------------------------- |
| `collaborate-hands` | `2000 × 3000` | Hands reaching for each other                                                         | Hợp tác opener (7.5)             |
| `collaborate-table` | `2001 × 2840` | Three people at a table                                                               | Inside `collaborate`             |
| `gallery-room`      | `3059 × 1339` | A museum room with framed pictures and two busts on plinths (brand profile pp. 39–40) | Exhibitions; no page uses it yet |
| `hanoi-museum`      | `3702 × 1616` | Bảo tàng Hà Nội from the front                                                        | Founding story (7.2)             |
| `network-people`    | `3058 × 1901` | People seen from above                                                                | Inside `network-wide`            |
| `network-walkers`   | `1426 × 2142` | Five people walking                                                                   | Inside `network-tall`            |
| `people-scenes`     | `2958 × 1140` | Small groups at work                                                                  | Fields page opener (7.3)         |
| `process-team`      | `1835 × 811`  | A team in discussion                                                                  | Four-step process (7.5)          |

**Adding or updating a drawing**

1. The designer's set is in `Final assets/picked/`, next to the project folder and outside the repo, because the repo is public. Ask the project owner for it if you don't have it.
2. Add the file to `entries` in `scripts/brand-art/manifest.mjs`. Add a new halftone to `photos` in the same file.
3. Run this from the project root. It rewrites every drawing and copies every halftone:

   ```bash
   node scripts/brand-art/build.mjs "../Final assets/picked"
   ```

4. Update the count in `src/components/brand/art.test.ts` and the tables above.

Never edit a file in `art/` by hand. The script swaps hex values for tokens, keeps the `data-layer` groups and path order, and stops on a color it doesn't know.

**Not in the repo on purpose**

- **The photos on brand profile pp. 28–32** (framed openings, drawings on a blue wall, a light installation) are stand-ins, not confirmed pictures of real events. Don't use them for a project or event.
- **The photo of two children** (brand profile p. 25) needs a parent's consent.
- **Staff portraits, partner logos and product mockups**, and anything from the TVC.

**Other files**

- **App icons and share image** are renders of `logo/logo-symbol.svg`, `logo/logo-full.svg` and `scenes/network-wide.svg` on `--ivory`, made once and committed as PNG and ICO:
  - `src/app/favicon.ico` (16, 32 and 48px), `src/app/apple-icon.png` (180px) and `public/icons/icon-192.png`, `icon-512.png`: the mark at `66%` of the square, which leaves the roof's height free on every side;
  - `public/icons/icon-maskable-512.png`: the mark at `56%`, so that it stays inside the central `80%` circle;
  - `src/app/[lang]/opengraph-image.png` (1200 × 630, alt text beside it): the full logo on the left, part of the network drawing on the right.
- There is no custom cursor: the system cursor is used on every page.
- The halftone WebP files are lossless. Do not resize them: smaller versions come out larger, because resizing adds gray dot edges.

### G. Color conversion for raw files

Only when a shape is missing from the designer's `picked/` folder and has to come from the raw exports (`svg/`, `vectors/`), which use print-converted colors. The hex values that `picked/` uses are mapped in `scripts/brand-art/manifest.mjs`.

| Raw hex                                    | Token             | Raw hex                      | Token                                 |
| :----------------------------------------- | :---------------- | :--------------------------- | :------------------------------------ |
| `#295cb3`, `#295db3`, `#2c5eb4`, `#2d5eb4` | `--cobalt-500`    | `#5495d6`                    | `--cobalt-300`                        |
| `#31a071`                                  | `--jade-500`      | `#63c99d`                    | `--jade-300`                          |
| `#36adbe`                                  | `--cyan-500`      | `#6ecfd6`                    | `--cyan-300`                          |
| `#ec9013`, `#f68428`                       | `--amber-500`     | `#f9a93a`                    | `--amber-300`                         |
| `#e63646`                                  | `--vermilion-500` | `#f25770`                    | `--vermilion-300`                     |
| `#c1d7f1`                                  | `--cobalt-100`    | `#26479a` (small print text) | `--cobalt-700`                        |
| `#bfe9d8`                                  | `--jade-100`      | `#227752` (small print text) | `--jade-700`                          |
| `#c6ecf3`                                  | `--cyan-100`      | `#267e97` (small print text) | `--cyan-700`                          |
| `#feed8a`                                  | `--amber-100`     | `#a65f1c` (small print text) | `--amber-700`                         |
| `#f9b2bf`                                  | `--vermilion-100` | `#c61e25` (small print text) | `--vermilion-700`                     |
| `#feefe9`, `#fdeae2`, `#fef4f1`            | `--ivory`         | `#231f20`, `#050606`         | Labels on the source sheet; leave out |

---

## 4. Layout Grammar (`moodboard/01`–`10`)

> [!CAUTION]
> **Take proportion and pacing from the moodboard, never its colors.** Black and dark gray become `--cobalt-500`. White and gray grounds become `--ivory`. Stock photos become the treatments in Section 3.D.

| #       | Layout              | Moodboard  | Structure at 12 columns                                                                                                |
| :------ | :------------------ | :--------- | :--------------------------------------------------------------------------------------------------------------------- |
| **L1**  | Hairline band       | 01, 02, 08 | Rule across the top. Kicker in 1–3, headline and one narrow text column in 5–12. At least half stays empty             |
| **L2**  | Stepped opener      | 02         | Headline in 1–6 with lines stepping right; graphic in 7–12; lead and buttons under the headline                        |
| **L3**  | Card skyline        | 03, 04     | Cards of equal width and different heights, aligned at the **top**, so the lower edge steps. `1px` progress rail above |
| **L4**  | Number stack        | 09, 10     | Short headline in 1–5, numbers in 7–12, each cut by its baseline while rolling                                         |
| **L5**  | List with preview   | 01         | Graphic in 1–6, name rows in 7–12 separated by rules. One row is active; the rest are muted                            |
| **L6**  | Seal and year table | 06         | Ruled rows with the year in 1–3 and text in 5–12; a mandala half off the edge                                          |
| **L7**  | Module card         | 10         | Pill kicker top left, number top right, title bottom left, round arrow button bottom right                             |
| **L8**  | Edge labels         | 05         | Small meta text at the four edges of a full-height screen. Opening screen only                                         |
| **L9**  | Overlapping title   | Owner      | Title over three lines at display size, lying over a drawing in 5–8; lead low in 10–12, buttons low in 1–4             |
| **L10** | Year line           | Owner      | A hairline across the screen with a mark per year; the active one large over a mandala. Ruled rows in 4–12 below       |
| **L11** | Staggered pictures  | Owner      | Pictures at three sizes in 1–5, 7–12 and 2–5, each lower than the last; ruled rows fill the free side                  |
| **L12** | Numbered blocks     | Owner      | Number in 1–3, content in 4–12, a rule above each block                                                                |
| **L13** | Band                | Owner      | Running words and a photo as wide as the screen, then columns that step down                                           |

- L9–L13 come from the page the owner chose as Home's reference (2026-12-29, issue #156). Only its proportions are used, as with the moodboard.
- A heading whose parts stand apart on one line (`SpreadHeading`) is one heading for readers. Its parts are a list in `data/`.
- Two neighboring sections never use the same layout.
- `moodboard/07` is the source for the footer cells.
- Text and graphic swap sides from one section to the next where the page allows it.

---

## 5. Motion

The TVC sets the direction: hairlines first, fast snaps, staggered beats, still holds. The values below are for the web, and they move only designer shapes.

### A. Primitives

| #     | Primitive       | Duration                   | Ease                         | How                                                                                                                                   | Default trigger |
| :---- | :-------------- | :------------------------- | :--------------------------- | :------------------------------------------------------------------------------------------------------------------------------------ | :-------------- |
| **1** | Hairline draw   | `0.28–0.35s`               | `expo.out`                   | `scaleX` or `scaleY` `0 → 1`, `0.04s` stagger, starts `0.10s` before its text                                                         | Enter           |
| **2** | Headline unfold | `0.38–0.45s`               | `expo.out`                   | Per line: `clipPath: "inset(110% -0.2em -10% -0.05em)" → "inset(-10% -0.2em -10% -0.05em)"` with `yPercent: 100 → 0`, `0.08s` stagger | Enter           |
| **3** | Roof shutter    | `0.18s` shut, `0.28s` open | `power3.in`, then `expo.out` | Roof and base meet in the middle; swap photo and colors while shut; pull apart to the **new field's own staggered positions**         | Field change    |
| **4** | Icon draw       | `0.38s` + `0.16s`          | `expo.out`                   | `pathLength="1"`, `strokeDashoffset: 1 → 0`; then the `◆`, if the icon has one, scales `0 → 1`                                        | Enter           |
| **5** | Odometer        | `0.65–0.90s`               | `expo.inOut`                 | One vertical `0–9` strip per digit, `yPercent`, `0.07s` stagger, cut at the baseline. `+` and `.` fade in last                        | Enter           |
| **6** | Diamond wave    | `0.50s`                    | `sine.inOut`                 | `scale`, `stagger: { grid: [5, 5], from: "center", amount: 0.45 }`                                                                    | Enter           |
| **8** | Card wipe       | `0.30s`                    | `expo.out`                   | Fill rises from the bottom edge by `clipPath`; text color switches at once                                                            | Hover and focus |

Two small moves have no number. A picture opens from the bottom by `clip-path` (`0.42s`, `expo.out`, `0.08s` stagger). Body text fades in last (`0.3s`, `expo.out`).

**Triggers**

- **Enter:** when the section's top reaches `78%` of the screen, once. Nothing replays when scrolling back. On Home use `homeEnter(target, 0.78)`, which allows for the opening.
- **Scrub:** `scrub: true`, 1:1 with Lenis (`lerp: 0.1`).
- **Running words** (`Running`) move sideways with the scroll, never by themselves, so they need no pause button. They repeat text that the section says elsewhere and are `aria-hidden`.
- One pinned stage on a page, besides the opening. Depth drift (Section 5.E) may run in every section.
- Order inside a section: hairline → headline → graphic → text. The whole entrance ends within `1.2s`.

### B. Rules

- **No bounce.** No `back.out`, no elastic. Movement stops dead.
- **Animate only `transform`, `opacity` and `clip-path`.** Never `width`, `height`, `top` or `left`. The one exception is `strokeDashoffset` in primitive 4. Colors may change on hover, focus and active states, in `0.2s`. **No path morphing.**
- **Opening and closing content** (accordion, form, registration panel): change the layout at once, reveal the content with primitive 2's clip, then call `ScrollTrigger.refresh()`.
- **Split headlines by line, never by letter**, so accents stay attached. If you use GSAP `SplitText`, do not use its `mask` option: it clips accents. Split after fonts load and again on resize.
- **Roof shutter in detail:** each half travels half of the gap between the roof's lower edge and the base's upper edge (about 295 of the canvas's 948 units, slightly different per field; read it with `getBBox()`). Load the next photo before shutting. A second click during the move goes to the latest target without queuing.
- **Content is visible without JavaScript.** Set hidden start states in `useGSAP`, not in CSS.
- **Hover effects also play on keyboard focus**. On touch, the first tap follows the link; previews never need two taps.

### C. Anything that moves by itself

The drifting network runs without input. Anything like it:

- has a visible pause button (`44 × 44px`, `aria-pressed`), and pauses on hover and focus;
- stops while off screen and while the tab is hidden.

### D. Reduced motion

Under `(prefers-reduced-motion: reduce)`:

| Primitive     | Result                           |
| :------------ | :------------------------------- |
| 1, 2, 4, 5, 6 | Final state from the first paint |
| 3             | Instant swap                     |
| 8             | Color change only                |
| Network       | Does not start                   |
| Lenis         | Off                              |
| Depth, stage  | Off: the printed layout, no pin  |

### E. Depth

Every section is a gate: the roof and base are the near plane, photos and people the middle one, mandalas and matrices the far one. The scroll moves the planes at different rates. Depth comes only from rate, scale and overlap of printed shapes: no shadow, no blur, no new shape.

**Drift** (`motion/drift.tsx`, from `1280px`). A part stands off its place by a share of the screen's height as its section arrives, passes its place when the section is centered, and leaves by as much on the other side. It slows down near its place, so the print holds for a moment. The heading of a section never drifts away from its text, and no part drifts over a heading that is still on screen.

| Section        | What moves                                                                                             |
| :------------- | :----------------------------------------------------------------------------------------------------- |
| Hero           | Only as it leaves: the title `10%` faster, the drawing `14%` slower; the ring of the seal turns `120°` |
| Core functions | The mandala turns `70°` each way                                                                       |
| Manifesto      | The mandala grows out of its corner, `0.5 → 1 → 1.2`                                                   |
| Projects       | The three cards, `5%`, `16%` and `10%`                                                                 |
| Network        | Roof and base part by `8%` each                                                                        |
| Services       | The running words, `14%` of the width                                                                  |
| Talks          | The two tickets, `4%` and `13%`                                                                        |
| Collaborate    | The running title, `14%` of the width; the two matrices, `5%`, away from the roof and base             |

**Pinned stage** (five fields, from `1024px` wide and `640px` tall). The section is `325svh` tall and its content sticks to the screen. Each field takes a fifth of the way. Around the middle of its step the poster stands as printed; toward the ends its photo stands off by up to `24` units and its accents by `55` and `90`, of the canvas's `948`. The roof and base belong to the shutter and do not drift. The height is set in CSS, so links to later sections land in the right place.

---

## 6. Components and States

All sizes unless tagged. Minimum target size is `44 × 44px`. New interface text quoted in this file (`Xem thêm`, `Sắp có`, `Xóa bộ lọc`, error and empty messages) goes in `src/i18n/dictionaries/vi.json`.

**Focus.** `3px` solid outline, `3px` offset: The ring sits outside the element, so its color follows **the ground around the element**, not the element's own fill: `--cobalt-700` on ivory and `-100` surfaces, `--ivory` on cobalt bands and photos. A vermilion button on ivory therefore gets a cobalt ring. Never removed.

### Buttons and links

| Component              | Rest                                             | Hover and focus                 | Disabled                                                                 |
| :--------------------- | :----------------------------------------------- | :------------------------------ | :----------------------------------------------------------------------- |
| **Primary, on ivory**  | `--vermilion-700` fill, ivory text               | `--cobalt-700` fill             | `--cobalt-100` fill, `--cobalt-700` text, reason in the label (`Sắp có`) |
| **Outline, on ivory**  | `1px` `--cobalt-500` border, `--cobalt-700` text | `--cobalt-500` fill, ivory text | Dashed border                                                            |
| **Primary, on cobalt** | Ivory fill, `--cobalt-700` text                  | `--cobalt-100` fill             | No fill, dashed ivory border, ivory text, reason in the label            |
| **Outline, on cobalt** | `1px` ivory border, ivory text                   | Ivory fill, `--cobalt-700` text | Dashed border                                                            |
| **Text link**          | `1px` underline, `0.2em` offset                  | Underline `2px`                 | —                                                                        |

Buttons: pill, `48px` tall, `24px` side padding, `Inter` 600 at `1rem`, normal case. **One primary button per screen height.** An arrow is an SVG after the label that moves `4px` right on hover.

### Other components

| Component                    | Specification                                                                                                                                                                                                                                                                                                                                                                                                                  |
| :--------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Round arrow button**       | `48px` circle, `1px` border, `45°` arrow. Decorative inside a card that is already a link (`aria-hidden`)                                                                                                                                                                                                                                                                                                                      |
| **Label pill**               | `28px` tall, `10px` side padding, kicker text, `1px` border                                                                                                                                                                                                                                                                                                                                                                    |
| **Status labels**            | `Đang diễn ra` `--jade-700` text and border · `Sắp tới 2027` `--vermilion-700` · `Đã thực hiện` `--cobalt-700` · `Dự kiến` on `--amber-100` with `--cobalt-700` · `Dữ liệu mẫu` on `--cobalt-100` with `--cobalt-700`. The words carry the meaning, not the color. On a cobalt band, or while its card is filled with cobalt on hover, an outlined label turns ivory (text and border); the filled `-100` labels do not change |
| **Filter pill**              | A link that updates the URL query. `44px` tall. Selected: `--cobalt-500` fill, ivory text, `aria-current="true"`. The first pill in each row is `Tất cả`                                                                                                                                                                                                                                                                       |
| **Module card**              | `1px` `--cobalt-line` border, ivory ground, `24px` padding. The whole card is one link named by its title. Hover: primitive 8 with `--cobalt-500` fill and ivory text. Muted (another card is chosen): `--cobalt-line` border, no arrow, text still `--cobalt-700`                                                                                                                                                             |
| **Progress rail**            | `1px` `--cobalt-line` track, `--cobalt-500` fill by `scaleX`, one diamond marker, `01 / 03` in the kicker role                                                                                                                                                                                                                                                                                                                 |
| **Accordion row**            | `<details>`-style: rule above, title in the subheading role, plus that turns into a minus, `aria-expanded`                                                                                                                                                                                                                                                                                                                     |
| **Text field, select, date** | Label above in `Inter` 600 `1rem`; `48px` tall; `1px` `--cobalt-500` border; ivory ground; `--cobalt-700` text. Help text below the label. No placeholder used as a label                                                                                                                                                                                                                                                      |
| **Field with an error**      | `2px` `--vermilion-700` border, message below in `--vermilion-700` starting with "Lỗi:", linked by `aria-describedby`. Focus moves to the first error                                                                                                                                                                                                                                                                          |
| **Text area**                | Same, `5` rows, grows by drag only                                                                                                                                                                                                                                                                                                                                                                                             |

---

## 7. Page Blueprints

Each block lists **Content** (where the text comes from), **Desktop**, **Phone**, **Graphic**, **Motion** (primitive numbers from Section 5) and, where they matter, **States**. "Cols" are the 12-column desktop grid. The ground also sets the header theme.

### 7.0 Shell

**Header** — from the letterhead, office set p. 26: logo first, then contact text beside it

- **Content:** `site.brand`, `site.email`; labels from `vi.json`.
- **Desktop:** `compact` logo in cols 1–2 · email as a text link in 3–4 · search pill from column 5, at most `448px` wide · links `01`–`04` and the `Menu` pill at the right. Filled with the current section's ground, so page text never shows through, with a `1px` rule below. Below `1536px` the pill follows the email instead of the grid, so its placeholder is never cut. Link text is `15px`, or `13px` below `1600px`. Hide the email below `1280px` and fold the four links into `Menu` below `1100px`.
- **Phone:** logo (`symbol` below `640px`), search button, `Menu` pill.
- **Without JavaScript:** the four links show at every width; search and `Menu` hide. Below `768px` the links wrap under the logo and the header scrolls away with the page.
- **States:** each section sets `data-header="ivory"` or `"cobalt"`; fill, text, logo and rule switch in `0.2s` when the section passes under. The current page's link has a `◆` before its number and `aria-current="page"`.
- Every anchor target sets `scroll-margin-top` to the header height.

**Search panel** (opens from the pill)

- **Desktop:** panel under the header in cols 5–12, ivory, `1px` `--cobalt-500` border. **Phone:** full screen.
- Results come from the existing search behavior: grouped as `Không gian`, `Lĩnh vực`, `Dự án & Sự kiện`, each group with a kicker and its total, five rows at most, then `Xem tất cả`, which shows the rest of that group in place. Sample spaces carry `Dữ liệu mẫu`.
- **States:** before typing, show the five fields as shortcuts. No result: "Không tìm thấy kết quả" and the same five shortcuts. Arrow keys move, `Enter` opens, `Escape` closes and returns focus to the pill. Announce the count with `aria-live="polite"`.

**Menu** — from the contents page, brand profile p. 5: numbers and names on ivory

- **Content:** logo, four links, `site.email`, `site.contacts`, `site.channels`, `site.designation`. No search of its own; the header has it.
- Full-screen ivory `<dialog>`. Links in the section headline style, each starting one column further right than the last. On a phone each step is `6vw`, so long names stay on one line. Contacts, channels and designation in the last row.
- **Motion:** 1 on the grid lines, then 2 on the links. Closing takes `0.2s`.
- Focus stays inside, `Escape` closes, focus returns to the pill. Channels without a URL are plain text.

**Footer** — cobalt

- **Content:** `site.headquarters`, `contacts`, `channels`, `legal`, `credits`, `madeBy`, `wordmark`.
- **Desktop:** logo and `site.designation`, then four cells of 3 columns divided by `1px` `--cobalt-300` rules (`moodboard/07`). Email addresses may break after the `@`. Credits row. Then `HANOI CREATIVE CITY` on **one line** across the full content width in `Phudu` 600 ivory (`letter-spacing: 0.03em`; `font-size: min(10.3vw, 11.1cqw, 198px)`, since the line is `9em` wide and `11.1cqw` keeps it clear of a visible scrollbar), `aria-hidden`. This follows the profile cover, which also sets the name in `Phudu` `[print]`. The three-line logo wordmark would be over `1200px` tall at this width.
- **Tablet, `768`–`1023px`:** two cells in a row.
- **Phone:** cells stack; the name runs on three lines at `22.5vw`.
- **Graphic:** `half-logo.svg` in `--cobalt-300` at the right edge behind the cells, as on the envelope and folder `[print]` (office set pp. 28 and 30). Shown at `40%` opacity because ivory text crosses it: `4.6:1`, against `2.9:1` when solid.
- **Motion:** 1 on the cell rules, 2 on the large name. The name has its own trigger, so it unfolds when it comes into view.

### 7.1 Trang chủ (`/vi`)

The layout follows the page the owner chose as reference (2026-12-29, issue #156). **Every graphic still comes from a designer's page.** Open that page next to your work: the graphic, its colors and the way its parts sit together must match. Do not add a shape, pattern or picture that is not in the source.

| #   | Section                | Ground | Layout                             | Graphic and source                                                                     |
| :-- | :--------------------- | :----- | :--------------------------------- | :------------------------------------------------------------------------------------- |
| —   | Header                 | —      | —                                  | `logo/logo-compact.svg`, `logo/logo-symbol.svg` (letterhead, office set p. 26)         |
| —   | Opening                | Ivory  | —                                  | `logo/logo-wordmark.svg` (logo sheet)                                                  |
| 1   | Hero                   | Ivory  | L9                                 | `fields/nghe-thuat-bieu-dien.svg` (QC p. 10), `vector/mandala-vivid.svg`               |
| 2   | Core functions         | Ivory  | L6, turned                         | `halftone/collaborate-hands`, `vector/mandala-pastel.svg`                              |
| 3   | Milestones             | Ivory  | L10                                | `vector/mandala-pastel.svg`                                                            |
| 4   | Manifesto              | Cobalt | L1                                 | `vector/mandala-cobalt.svg` (business card, office set p. 17), `halftone/process-team` |
| 5   | Five fields            | Ivory  | L5                                 | `fields/<slug>.svg`, `vector/glyph-<slug>.svg` (QC pp. 7–11)                           |
| 6   | Projects and events    | Ivory  | L11                                | `photos/festival-pavilion.webp`, `photos/map-128.webp`, `fields/thu-cong-my-nghe.svg`  |
| 7   | Profile                | Ivory  | L12                                | None: type and rules only                                                              |
| 8   | Network (`#mang-luoi`) | Ivory  | Text left, scene right, as printed | `scenes/network-wide.svg`, `scenes/network-tall.svg` (QC p. 3, phones p. 1)            |
| 9   | Services               | Ivory  | L13                                | `halftone/gallery-room`                                                                |
| 10  | Talks                  | Cobalt | Two tickets                        | `scenes/ticket-cobalt.svg`, `scenes/ticket-vermilion.svg` (office set pp. 12 and 14)   |
| 11  | Collaborate            | Ivory  | L5                                 | `scenes/collaborate.svg` (QC p. 4)                                                     |
| —   | Footer                 | Cobalt | —                                  | `logo/logo-compact.svg`, `vector/half-logo.svg` (office set pp. 28 and 30)             |

The printed scenes for the functions, groups, figures and milestones are not on Home any more. Their drawings stay in the repo.

**The media reel is left out.** Its only video is the TVC, which may not be used, and no other video exists. When the designer supplies a real video, the section returns between the hero and the core functions.

**1. Hero**

- **Content:** `home.hero`. Store the title as three lines so the breaks are placed, not automatic.
- **Desktop:** at least one screen tall, minus the header. `hero.label` top left and `hero.designation` top right in the kicker role. The title from col 1 at its display size. The drawing in cols 5–8 starts behind the second line and fills the rest of the screen; the title lies over it. Lead in cols 10–12 and buttons in cols 1–4, both at the bottom.
- **Seal:** the vivid mandala with `hero.designation` set in a ring around it, on the drawing's right edge. `aria-hidden`; the same words are in the head.
- **Buttons:** `Khám phá 128 Không gian` is primary and goes to `/vi#mang-luoi`. `Đề xuất Hợp tác` is outline and goes to `/vi/hop-tac-lien-he`.
- **Phone:** label, title, the drawing under its last line, lead, buttons.
- **Motion:** opening first (below), then 1 → 2 → the drawing's roof and base open once with 3. The entrance starts once the page has fully faded in, at `0.86` of the opening.
- **Opening:** keep the scroll-driven logo opening with new artwork. Start: `logo-wordmark.svg`, `min(68vw, 56svh)` wide, on ivory. End: `logo-compact.svg` in the header. Both have the same 17 letters in the same order. Each letter of the wordmark moves and scales (`x`, `y`, `scale`) to the place of its partner; the "UNESCO City of Design" line fades out on the way. The outlines differ slightly, so do not morph them: over the last stretch of the scroll, cross-fade from the moved letters to the real `logo-compact.svg`. The three tiers of the mark arrive last: roof from above, base from below, middle tier by scale. Below `640px` the header has only the mark: the letters fade out with the UNESCO line and the three tiers land on `logo-symbol.svg`, starting as soon as the letters are gone. The opening is `70svh` of scroll; its timings are in `opening-snap.ts`. The rule under the header stays hidden until the header's controls appear. With reduced motion or an anchor in the URL, skip it.

**2. Core functions**

- **Content:** `home.functions`, the first of `home.network.figures`.
- **Desktop:** the heading spread over the page. The figure at display size in cols 1–3 over the pastel mandala, which goes behind the photo in cols 4–7. The three functions stacked in cols 9–12, from the photo's top to its bottom: `01 / 03` and the English subtitle as a kicker, the name as a section headline, the text.
- **Phone:** heading, figure, photo, functions.
- **Motion:** 5 on the figure, the photo opens from the bottom, 2 on the names.

**3. Milestones**

- **Content:** `about.timeline`.
- **Line:** a hairline across the whole screen with a diamond per year and its label below. The pastel mandala stands on the active year with the year at display size over it.
- **Table:** all entries as ruled rows in cols 4–12: the year in the big number role, then its text.
- **Motion:** while the line goes from `60%` to `10%` of the screen, the mandala moves from the first year to the last, 1:1 with the scroll, and turns `180°`. The large year is the nearest one. Works at every width.
- **A11y:** the table is an ordered list with every entry; the line is `aria-hidden`. Under reduced motion and without JavaScript the line rests on the first year.

**4. Manifesto** (cobalt)

- **Content:** `home.network.manifesto`.
- **Desktop:** the first sentence in solid ivory from col 1, the second outlined from col 3, both at display size. Below: `vector/mandala-cobalt.svg` flush in the lower left corner, `31%` of the width as printed, and the photo on ivory in the lower right corner.
- **Phone:** the same, one below the other.
- **Motion:** 2 on the first sentence, the second fades in, 6 on the mandala, the photo opens from the bottom.

**5. Five fields**

- **Content:** `home.fields.title`, `fields.items` (`code`, `name`), in the order of the client's brief (Section 3.B).
- **Desktop:** the active field's composition in cols 1–6. Five rows in cols 7–12, `96px` or taller, in the section headline style with the code in the kicker role. The active name takes the field's `-700`; the others are `--cobalt-500` at `65%`. The code stays `--cobalt-700` in every row, because small text cannot be muted. A rule between rows. `Xem tất cả lĩnh vực` at the end. The composition is never taller than the screen below the header; from `768px` to `1023px`, where it stands above the rows, at most `48svh`.
- **Phone:** each row has its glyph (`56px`) on the left, and every name is `--cobalt-500`. No composition and no preview.
- **Motion:** 1 on the rules, 2 on the names, 3 on every change. Change on hover after `80ms`, so a fast pass does not flicker; focus changes it at once. The photo leaves as the halves start to close and returns as they finish opening, because it is drawn over them. The composition opens from the bottom once, on entrance. No auto-advance.
- **Pinned stage:** Section 5.E. The scroll shows the fields in order, `01` to `05`. A field shown by pointing or focus stays until the scroll reaches the next step.
- **States:** every row is a link to `/vi/linh-vuc-dich-vu#<slug>`. The composition is `aria-hidden`; the row text says everything.

**6. Projects and events**

- **Content:** `getFeaturedProjects()`, `home.projects`; the other items of `data/projects.yaml` with `projects.groups`.
- **Desktop:** the featured cards in cols 1–5, 7–12 (lower) and 2–5 (next row). **Each picture keeps its printed proportions.** Under each: `01`–`03` in the big number role, title in the subheading role, field name and status label. The key events as ruled rows in cols 7–12 beside the third card. The archive below in one column per field, each `48px` lower than the one before.
- Pictures: `photos/festival-pavilion.webp`, `photos/map-128.webp`, and `fields/thu-cong-my-nghe.svg` for the third, since no photo exists.
- The festival page also prints a photo of two children. Do not use it on the site without a parent's consent.
- **Phone:** one column.
- **Motion:** 1 on the top rule, 2 on the heading, pictures open by `clip-path` from the bottom. Hover: 8 on the text area and on every row.

**7. Profile**

- **Content:** `about.heading`, `intro`, `founded`, `founding`, `operators`, `governance`, `downloads`; `home.network.title`, `groups` and the last two `figures`.
- **Desktop:** the heading in cols 1–9; the introduction in three columns that step down. Then four blocks, each with a rule, its number in cols 1–3 and its content in cols 4–12:
  1. the decision at the left and its date at the right edge, at display size, then the founding paragraph;
  2. the operators, as ruled cells in two columns;
  3. the heading spread, the six group names as one centered text at display size with a vermilion diamond between them, then the two figures;
  4. the governance bodies and the publications as ruled cells, and the link to Giới thiệu.
- **Phone:** the number above its block; cells in one column.
- **Motion:** 1 on the rules, 2 on the headings, 5 on the figures.
- **States:** a publication without a file is not a link and says `Sắp có`. The groups are not links.

**8. Network (`#mang-luoi`)**

- **Content:** `home.teaser.title`. No button, no list.
- **Desktop:** as on the QC p. 3 banner: headline in the upper left in cols 1–4, `scenes/network-wide.svg` in cols 5–12. On a short screen the drawing narrows to fit under the header, never below `360px`. From `768px` to `1023px` the headline sits above the drawing.
- **Phone:** headline, then `scenes/network-tall.svg` at full width. It has 5 diamonds and 4 links, and both matrices. The lower matrix sits behind the base `[print]`; the set's file has it in front, so `scripts/brand-art/manifest.mjs` moves it back.
- **Motion:** the TVC shows the mandala opening into the network, and this keeps that movement with the printed shapes only. Start with `vector/mandala-vivid.svg` in the middle of the frame. When that middle reaches 78% of the screen, 12 of its 110 diamonds fly to the node positions (5 on phones), 50 form the two corner matrices, and the rest shrink to nothing. Match colors: the desktop nodes are 3 cobalt, 3 cyan, 2 jade, 2 amber, 2 vermilion; each matrix has 5 of every color. A mandala diamond takes the shape of its printed diamond as its flight starts. Then the links draw (1) and the people fade in. `1.2s` in total, once. It ends exactly on the printed picture.
- **After that:** nodes and links drift together, up to `6px` on `6–9s` sine loops, with a pause button. The drift also stops on hover, on keyboard focus, off screen and in a hidden tab.
- **Hover:** a node grows to `1.25×`. It does not turn into a circle.
- **A11y:** the scene is `aria-hidden`; the headline carries the meaning.
- Search results for spaces land here with nothing selected.

**9. Services**

- **Content:** `data/services.yaml`.
- **Desktop:** the English subtitles as running words between two rules, then the photo as wide as the screen. The title and the place as a spread heading. The three services with their full texts in three columns that step down by `64px`, then the outline button to `?luong=2`.
- **Phone:** one column.
- **Motion:** the words run with the scroll; the photo opens from the bottom.

**10. Talks** (cobalt)

- **Content:** `home.media.title`, `media.talks`. Leave `media.video` out.
- **Desktop:** title in cols 1–4. Two tickets in cols 5–8 and 9–12: `scenes/ticket-cobalt.svg` for "Giúp nhau làm nghề", `scenes/ticket-vermilion.svg` for "Di sản tự sinh". The files hold the upper half of the printed ticket. The lower half is HTML on ivory: `kind` in the kicker role, title in the subheading role, a `1px` rule that runs to the ticket's right edge `[print]`, then `Sắp có`, or the link `Xem bản ghi` when the talk has a recording. Text is `--cobalt-700`. More talks wrap to a new row, cobalt and vermilion in turn.
- The printed tickets also have a number, date, gate, price and barcode. The site has none of these for talks, so leave them out.
- **Phone:** the two tickets one below the other, each `440px` wide at most.
- **Motion:** 3 opens each ticket's roof and base once; 6 on the 35 diamonds of the matrix; the mandala scales in as one shape, to stay under the limit in Section 8.
- **States:** a talk without a recording is not a link and shows `Sắp có`.

**11. Collaborate**

- **Content:** `home.collaborate`, `collaborate.flows` (titles and audiences), `collaborate.process`.
- **Desktop:** the title and the lead as running words at display size across the screen. Below, `scenes/collaborate.svg` in cols 1–5, `90svh` tall at most. Headline, then three rows linking to `?luong=1`, `2`, `3`, in cols 7–12. The row titles use the subheading role, without an arrow, with the audience under each. Then the four steps of the process in four columns that step down by `32px`.
- **From `768px` to `1023px`:** the scene, then headline and rows.
- **Phone:** headline, rows, scene, process.
- **Photo:** print masks the second chair leg at the lower right `[print]`. The web photo still shows it, so the section's CSS clips that corner.
- **Motion:** the frame opens with the scroll, 1:1: shut when the drawing's top is at `85%` of the screen, open as printed when the drawing is centered. The people open with the halves. Both matrices open in the last quarter, so they never lie on the roof or base. 1 and 2 on the rows; 8 on hover.

**Sections 7.2–7.6 are not built yet.** They are the layouts for the remaining pages. Until a page is rebuilt, Section 9 applies to it. Check each one against the "designer material only" rule before building it.

Their drawings, icons and halftones are already in the repo (Section 3.F).

### 7.2 Giới thiệu (`/vi/gioi-thieu`)

**Current page.** Four sections in the original layout: full introduction, year cards, governance rows and rotating operator names. Use the vivid mandala, four year badges and compact logo in the original artwork positions. The client had the five roofs section removed (issue #163). The layout below remains a proposal.

| #   | Section                 | Ground | Layout     |
| :-- | :---------------------- | :----- | :--------- |
| 1   | Opening                 | Ivory  | L2         |
| 2   | Founding                | Cobalt | L1         |
| 3   | Timeline                | Ivory  | L6         |
| 4   | Structure and downloads | Ivory  | L1         |
| 5   | Operators               | Cobalt | Four cells |

- **1. Opening.** `about.heading`, `about.intro`. Headline in cols 1–8. First paragraph visible in cols 1–4; the other two behind `Xem thêm`. Pastel mandala in cols 9–12, half off the edge. The introduction text is still pending from the client.
- **2. Founding.** `about.founding` in cols 7–11, `hanoi-museum` photo recolored `--cobalt-100` in cols 1–6. This is a legal statement, so it keeps its full text. Decision number and date in `Inter` 600.
- **3. Timeline.** Same six entries as Home, drawn differently: ruled rows, year in cols 1–3 as a big number, text in cols 5–12. Primitive 5 on the years, 1 on the rules. An ordered list.
- **4. Structure and downloads.** `about.governance`, `about.downloads`. Two rows: Ban Điều phối, Hội đồng Tư vấn chuyên môn. Then two download cards (L7) with the page count and `half-logo` at the right edge. **Both stay disabled with `Sắp có`:** the Brand Catalogue does not exist yet, and the Brand Profile PDF is not final.
- **5. Operators.** `about.operators`. Four cells with names in the subheading role. No partner logos: none were supplied.

### 7.3 Lĩnh vực & Dịch vụ (`/vi/linh-vuc-dich-vu`)

The page now has the brand artwork, colors and type weights in its original layout and motion (issue #161). The layout below is an alternative that is not built.

**Opener** — ivory. Title from `fields.yaml`. Below it, `scenes/fields-row.svg` in field order `01`–`05`. Each roof is a link to its field. The `people-scenes` photo closes the opener. Phone: five rows with roof and name.

**Part A, five fields** — ivory, L5

- **Content:** `fields.items`: `code`, `longName`, poster tagline and paragraph (Section 2.D), `examples`, `roof`; the full `body` behind `Xem thêm`.
- **Desktop:** cols 1–6 sticky, one screen tall: the composition, the `01 — 05` index under it. Cols 7–12 scroll: for each field, code in the kicker role, name as headline in the field's `-700`, tagline, rule, paragraph, examples as a plain list, paired roof name. At least one screen tall per field.
- **Phone:** no sticky column. Each field shows its own composition at full width, then the text.
- **Motion:** 3 when a new field crosses the middle of the screen; 2 on its headline.
- **States:** each field is an anchor (`#<slug>`). Clicking the index scrolls there; scrolling updates the index with `aria-current="true"`. Opening the page on an anchor shows that field at once, with no shutter.

**Part B, services at the museum** — cobalt, L1 with accordion rows

- **Content:** `services.title`, `location`, `items`, `cta`.
- **Desktop:** accordion rows in cols 1–6: code, name, `subtitle`; each opens to a short text, then `Xem thêm`. `museum-floor-plan.svg` in cols 7–12 on an ivory panel, with its five floor names as text `[print]` (5 Khu trưng bày chuyên đề trong nhà · 4 Hệ thống phòng tọa đàm & hội thảo chuyên môn · 3 Khu vực làm việc chung và tiếp đón đối tác · 2 Quảng trường · 1 Khu vườn Âm thanh Đa phương tiện ngoài trời).
- A row of visitor icons under the plan, each with a text label.
- **Button:** `Đăng ký Sử dụng Dịch vụ`, ivory, to `/vi/hop-tac-lien-he?luong=2`.
- **Phone:** plan, then rows.
- **Motion:** 1 on the rows, 4 on the icons.

### 7.4 Dự án & Sự kiện (`/vi/du-an-su-kien`)

**List page** — ivory

Built in the page's original layout, with the brand artwork, colors and type (owner's choice, 2026-12-29, issue #160).

- **Content:** `projects.yaml`: `title`, `subtitle`, `statuses`, `groups`, `items`; `media.yaml` for group 3. Missing dates, venues, video and recordings show their `sắp có` text; this page is the exception to the empty rows in Section 3.D.
- **Opener:** the layout and type of 7.3 and 7.5, not the roles of Section 2.C: `subtitle` in capitals at `clamp(12px, 0.8vw, 15px)`, the title at `clamp(56px, 8vw, 168px)`, and a rule. No `chevron-bar`. Only the title moves. The whole page has the side margins of the other inner pages (`--inset-x`) and no maximum width.
- **Filters:** two rows of filter pills (fields; statuses), in the page's flow. Filters live in `?linh-vuc=&trang-thai=`.
- **Group 1, four events of 2027:** four equal cards in a row, two from `640px`, one on phones. The drawing on top (first field's composition, or `mandala-vivid`), then labels, title, subtitle, date and venue, round arrow. Every drawing box is `722 / 948`, the compositions' own proportions, so the texts of all four start on one line.
- **Group 2, archive 2024–2026:** ruled rows: number, field glyph, title, field name, status, round arrow. The whole row is a link and wipes to cobalt.
- **Group 3, library:** cobalt band, three printed tickets: the video on `ticket-jade`, the talks on `ticket-cobalt` and `ticket-vermilion`. They scroll sideways below `1024px`.
- **Phone:** filter rows scroll sideways; one card per row.
- **States:** filters apply to groups 1 and 2. A group with no match keeps its heading and says so. Selected filters survive the back button.
- **Motion:** 1 on group rules, 2 on group headlines, pictures open from the bottom, the tickets as on Home. Filtering changes the list at once, without animation.

**Detail page (`[slug]`)** — ivory. Not built yet; it keeps the first v2 look (Section 9).

- **Opener:** title in cols 1–6 (up to 3 lines), subtitle, status, `Dự kiến` when `proposed`. Photo, or the field composition, in cols 7–12.
- **Facts row:** date, venue (`map-pin`), partners, field. Only those that exist.
- **Body:** `summary` as the tagline, `body` in cols 5–10. Nothing to show today beyond the title and field, so the page ends with the field's poster paragraph and a link to that field.
- **Events:** schedule table (time in cols 1–3, title in 5–12) and `Đăng ký tham gia` with the `ticket` icon. It opens a panel in place below the facts row, on the gabled card shape, with "Đăng ký qua email:" and the address in `site.email` as an email link. The panel has no fields, because nothing is sent.
- **Gallery:** only with two photos or more. Natural color, alternating ratios.
- **End:** previous and next project as two half-width links.

### 7.5 Hợp tác & Liên hệ (`/vi/hop-tac-lien-he`)

Built in the page's original layout and motion, with the brand colors, type weights and icons (owner's choice, 2026-12-30, issue #166). Sizes and spacing are the page's own, not the type roles of Section 2.C.

- **Opener:** `subtitle`, the title across the page, and the `lead` in a pill on `--amber-100`. A rule closes it.
- **Three flows** — ivory. One row per flow: number, title, audience, and a pill that opens the form. The row wipes to its own `-100` surface (cobalt, amber, vermilion) and keeps a light tint of it while open. The form opens inside the row, one at a time. `?luong=1`, `2` or `3` opens one directly.
- **Form:** the steps as pills, "Bước 1/3", fields in two columns, `Quay lại` and `Tiếp theo`. Native validation with the browser's own message.
- **Four steps** — a cobalt panel inside the page's margins, with ivory between it and the footer. Four across: an icon (`ticket`, `talk`, `centre`, `gallery`) in a ring, the number in `--amber-300`, the text. The ring and lines draw in `0.9s`, one step `0.35s` after the other.
- **Phone:** the pill goes under the audience; fields and steps in one column.

The layout below is an alternative that is not built. Its rule that nothing is sent, with the contact address in place of the confirmation, is decided and still to do.

- **Opener** — ivory, L2. `collaborate.title`, `lead`. The `collaborate-hands` photo with a pastel mandala behind it in cols 7–12.
- **Three flows** — ivory, L7. `collaborate.flows`: three cards of 4 columns with number, title, audience and round arrow. Choosing one opens its form **below the card row at full width**; the other two cards stay visible and turn muted. `?luong=1`, `2` or `3` opens one directly, scrolls to it and focuses its title.
- **Form:** step rail on top (`01 / 03`), one step at a time in cols 4–9, fields from the YAML. `Quay lại` and `Tiếp tục`; the last step shows the contact address where a submit button would be. Answers survive moving between steps and closing the form. Native validation, with errors as in Section 6.
- **Nothing is sent** (decided by the project owner). There is no submit button and no confirmation. The matching address is an email link: `mangluoi@` for flow 1, `khonggian@` for flow 2, `hoptac@` for flow 3. Show it above the first step too, with the label "Gửi đề xuất tới:", so nobody fills in the form expecting it to be sent. No text may say that anything was sent or received.
- **Four steps** — ivory. `collaborate.process`. Numbers `01`–`04` in the big number role, `3` columns each, with a diamond arrow between them; text below. The `process-team` photo and two pastel mandalas underneath. No icons: print has none here. Motion: 5 on the numbers, 6 on the arrows, left to right. Phone: a vertical list with arrows turned down.
- **Contacts** — cobalt. The three addresses, the headquarters, hours and hotline from `site.yaml`, with `direction` and `map-pin` icons.

### 7.6 404

Ivory. `half-logo.svg` flush with the right edge, a short headline, search and the four main links.

### 7.7 Data these pages need

Copy never goes in a component, so these keys must exist before the page that uses them. Update the shapes in `SPEC.md` Part 2 and the validation in `src/content/` in the same PR.

| File · key                                         | Change                                                  | Text comes from                                                                                |
| :------------------------------------------------- | :------------------------------------------------------ | :--------------------------------------------------------------------------------------------- |
| `fields.yaml` · `items[].tagline`, `items[].short` | New text                                                | Poster copy, Section 2.D                                                                       |
| `services.yaml` · `items[].short`                  | New text, optional                                      | The client. Until it exists, a row opens to its `subtitle` and the full text behind `Xem thêm` |
| `services.yaml` · `floors`                         | New list of `number` and `name`                         | The five museum floors in Section 7.3                                                          |
| `collaborate.yaml` · `flows[].email`               | New: the address for each flow                          | The matching entry in `site.yaml` · `contacts`                                                 |
| `about.yaml` · `founded`                           | Added for Home: the decision and the date by themselves | Same words as `founding`                                                                       |
| `about.yaml` · `founding`                          | Mark the decision number and date with `{b:…}`          | Same words                                                                                     |
| `src/i18n/dictionaries/vi.json`                    | New interface text                                      | Every quoted interface text in Sections 7.2–7.6                                                |

---

## 8. Accessibility and Performance

**Accessibility (WCAG 2.2 AA)**

- One `<h1>` per page and no skipped levels. A section title in the kicker style is still an `<h2>`.
- Decoration is `aria-hidden`: field compositions, mandalas, matrices, the network, rules.
- Odometers: the real value is plain text for screen readers; the rolling strips are `aria-hidden`.
- Photos that carry content have Vietnamese `alt` text from the YAML. Halftone scenes have `alt=""`.
- Everything works by keyboard and at `200%` zoom. Nothing scrolls sideways at `320px`, except the filter rows.
- Color never carries meaning alone (status, active row, errors).

**Performance**, on a mid-range phone

| Item                                  | Limit                                                                                         |
| :------------------------------------ | :-------------------------------------------------------------------------------------------- |
| Largest Contentful Paint              | `2.5s`; it should be the headline, not a picture                                              |
| Layout shift                          | `0.1`; every picture has fixed proportions                                                    |
| Served photos before the first scroll | One                                                                                           |
| Fields section                        | Put only the first composition in the page's HTML. Load the other four after the page is idle |
| Decoded photos                        | Keep the current and next field photo mounted. A 3000 px picture takes about 35 MB of memory  |
| Animated diamonds at once             | `120`                                                                                         |

---

## 9. Legacy pages

The project detail pages (`/vi/du-an-su-kien/[slug]`) still use the first v2 look inside the new header and footer:

- the navy, seashell, frosted blue, gold, lime and mauve tokens (SPEC Part 3, Legacy tokens);
- Phudu at 800 and 900, down to subheadings;
- the old field marks (`src/features/home/v2/field-art.ts` and the drawings it imports);
- the shared motion helpers in `src/features/home/motion/`, including `OVERSHOOT_EASE`.

Rules until each page is rebuilt:

- Don't restyle them piecemeal, and don't use their tokens or marks in new work.
- The header reads their `data-header="dark"` as cobalt and everything else as ivory.
- Delete an old drawing, token or helper when nothing imports it.
