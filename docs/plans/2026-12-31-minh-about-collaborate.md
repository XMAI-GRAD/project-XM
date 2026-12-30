# Giới thiệu and the four process icons

[Issue #189](https://github.com/XMAI-GRAD/project-XM/issues/189) covers Minh's six changes from 30 December. Follow [SPEC.md](../../SPEC.md) Parts 1–3 and [DESIGN.md](../../DESIGN.md) Sections 2, 3.E, 7.2 and 7.5.

## Implementation

1. **M1** Keep the full introduction and founding paragraph beside the vivid mandala. Set the two title phrases in `data/about.yaml`, use the shared type roles and keep Vietnamese compounds in `src/content/no-break.ts`.
2. **M2** Render the six milestones in one ordered list. Connect adjacent roof badges horizontally on wide screens and vertically on smaller screens. Draw the line with GSAP and pause at each year. Show the whole list and line with reduced motion or JavaScript disabled.
3. **M3** Give each publication a short summary and PDF label. Omit page counts. Open the site's Brand Profile PDF directly in a new tab. Show “Sắp có” for Brand Guideline until it is available.
4. **M4** Retain the rotating operator names. Pair each operator with its monochrome building image and record the source, credit and applicable license in the page data.
5. **M5–M6** Use six small red diamonds for the ticket perforation. Keep the diamonds on all four process icons solid and unoutlined. Keep the shared SVGs and form behavior unchanged.

## Verification

Check title wrapping, timeline alignment, download states and credit links on desktop and mobile. Check the four icons with a form open. Exercise invalid content in the validation tests and run the repository checks before pushing.
