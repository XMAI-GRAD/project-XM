import { getPage } from "@/content";
import { SectionMotion } from "../motion/section-motion";
import s from "./manifesto.module.css";

/** The fade, in px. Every other row stands half a `STEP` to the side, as in the photo. */
const STEP = 8;
const ROW = STEP / 2;
/** Also in the CSS, as `--fade`. */
const FADE = 192;
const ROWS = FADE / ROW;

/** One row of the pattern: diamonds that reach `r` px from their centers. */
const diamonds = (row: number, r: number) =>
  (row % 2 ? [ROW] : [0, STEP])
    .map((x) => `M${x} ${row * ROW - r}l${r} ${r} ${-r} ${r} ${-r} ${-r}z`)
    .join("");

/**
 * Row by row the diamonds grow from nothing until they close into solid cobalt. A 1x
 * screen can draw only about five sizes this small, so growing `r` itself shows as bands.
 * Each row is drawn in whole pixels instead: one size solid, the next one over it, as
 * opaque as the row still needs.
 */
const rows = Array.from({ length: ROWS + 1 }, (_, row) => {
  const t = row / ROWS;
  // The share of the row that is cobalt: slow at both ends, so neither shows an edge.
  const ink = t * t * (3 - 2 * t);
  const size = Math.min(ROW - 1, Math.floor(ROW * Math.sqrt(ink)));
  const rest = (ink * ROW ** 2 - size ** 2) / ((size + 1) ** 2 - size ** 2);
  return { row, size, opacity: +rest.toFixed(2) };
});

/**
 * The page's ivory turns into the band as a halftone, never as a blend (DESIGN.md 7.1).
 * The same drawing upside down (`end`) turns the band back into ivory; it uses the
 * pattern of the first one.
 */
function DiamondFade({ end = false }: { end?: boolean }) {
  return (
    <svg
      className={s.fade}
      data-end={end || undefined}
      height={FADE}
      aria-hidden="true"
      focusable="false"
    >
      {!end && (
        <pattern
          id="manifesto-fade"
          width={STEP}
          height={FADE}
          patternUnits="userSpaceOnUse"
        >
          {rows.map(({ row, size, opacity }) => (
            <g key={row} fill="var(--cobalt-500)">
              {size > 0 && <path d={diamonds(row, size)} />}
              {opacity > 0 && (
                <path d={diamonds(row, size + 1)} opacity={opacity} />
              )}
            </g>
          ))}
        </pattern>
      )}
      <rect width="100%" height={FADE} fill="url(#manifesto-fade)" />
      {/* Unseen: the site header changes color at the middle of the fade. */}
      <rect
        data-header="ivory"
        width="100%"
        height={FADE / 2}
        fill="none"
        pointerEvents="all"
      />
    </svg>
  );
}

/**
 * Home section 4 (DESIGN.md 7.1): the manifesto on a cobalt band. Below stands a
 * photo, flush with the right edge. All the copy is content, so it needs no
 * `lang`.
 */
export function Manifesto() {
  const { network } = getPage("home");
  const { headline, body } = network.manifesto;
  return (
    <section
      className={s.manifesto}
      aria-labelledby="home-manifesto-title"
      data-header="cobalt"
    >
      <DiamondFade />
      <SectionMotion as="div" className={`columns ${s.text}`}>
        <h2
          id="home-manifesto-title"
          className={`type-headline ${s.title}`}
          data-unfold
        >
          {headline}
        </h2>
        <p className={`type-subheading ${s.body}`} data-text>
          {body}
        </p>
      </SectionMotion>
      <div className="columns">
        <SectionMotion as="div" className={s.photo}>
          <div data-open>
            {/* A halftone: next/image would resize it (DESIGN.md 3.F). */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/media/halftone/process-team.webp"
              width={1835}
              height={811}
              alt=""
              loading="lazy"
            />
          </div>
        </SectionMotion>
      </div>
      <DiamondFade end />
    </section>
  );
}
