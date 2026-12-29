import type { CSSProperties } from "react";
import { getDictionary } from "@/i18n/dictionaries";
import { getPage } from "@/content";
import type { Locale } from "@/i18n/config";
import { GroupsArt } from "@/components/brand/art/groups";
import { FiguresArt } from "@/components/brand/art/figures";
import { Odometer } from "@/components/brand/odometer";
import { Drift } from "../motion/drift";
import { SectionMotion } from "../motion/section-motion";
import s from "./groups.module.css";

/**
 * Each diamond's square in the drawing's units, and where the PRINT (brand profile p.10)
 * puts each name relative to it, in % of the diamond: `dx` from its left corner, `dy`
 * from its middle. The designers' offsets are kept.
 */
const GROUPS = [
  { x: 317.59, y: 52.72, dx: 0, dy: -12 },
  { x: 600.3, y: 52.72, dx: -26, dy: -4 },
  { x: 262.58, y: 193.35, dx: -14, dy: -10 },
  { x: 544.16, y: 193.35, dx: -13, dy: -10 },
  { x: 318.14, y: 333.78, dx: 0, dy: -8 },
  { x: 601.15, y: 334.46, dx: -26, dy: -2 },
];
/** The side of one diamond's square, in the drawing's units. */
const SIZE = 85.6;
/** The groups drawing's viewBox: x, y, width, height (the same as `GroupsArt`'s own). */
const VB = { x: 262.57, y: 52.71, w: 424.18, h: 367.35 };
/**
 * The links in two halves, `[top, height]` in the drawing's units. The plot can be taller
 * than the screen, so each half draws when it is reached. They meet behind diamonds 3
 * and 4, where the upper links end and the lower ones begin.
 */
const LINKS = [
  [VB.y, 183.34],
  [236.05, 184.01],
];

/** Where each figure's number and label sit, in % down `figures.svg`. */
const FIGURES = [
  { num: 22.4, label: 35 },
  { num: 52.5, label: 65 },
  { num: 82.5, label: 95.1 },
];

/**
 * Home section 5: the six participant groups as diamonds with their names over them
 * (linked as in print from 768px, a 2-column grid on phones), then the three figures on
 * their caps.
 */
export function Groups({ lang }: { lang: Locale }) {
  const { network } = getPage("home");
  const { home } = getDictionary(lang);
  return (
    <section
      className={s.groups}
      aria-labelledby="home-groups-title"
      data-header="ivory"
    >
      <div className={`columns ${s.grid}`}>
        <SectionMotion as="div" className={s.head}>
          <h2 id="home-groups-title" className="type-headline" data-unfold>
            {network.title}
          </h2>
        </SectionMotion>

        <div className={s.plot}>
          {LINKS.map(([top, height]) => (
            <SectionMotion key={top} as="div" className={s.links}>
              <GroupsArt
                data-rule
                viewBox={`${VB.x} ${top} ${VB.w} ${height}`}
              />
            </SectionMotion>
          ))}
          <ol className={s.list} aria-label={home.networkGroups}>
            {network.groups.map((name, i) => {
              const { x, y, dx, dy } = GROUPS[i];
              const style = {
                "--x": `${((x - VB.x) / VB.w) * 100}%`,
                "--y": `${((y - VB.y) / VB.h) * 100}%`,
                "--dx": `${dx}%`,
                "--dy": `${dy}%`,
              } as CSSProperties;
              return (
                <li key={name} className={s.group} style={style}>
                  <SectionMotion as="div" className={s.cell}>
                    <GroupsArt
                      data-diamond
                      data-wave
                      viewBox={`${x} ${y} ${SIZE} ${SIZE}`}
                      className={s.diamond}
                    />
                    <span
                      data-name
                      data-text
                      className={`type-subheading ${s.name}`}
                    >
                      {name}
                    </span>
                  </SectionMotion>
                </li>
              );
            })}
          </ol>
        </div>

        <Drift
          by={0.14}
          layers={{
            "mandala-1": 0.04,
            "mandala-2": 0.04,
            "mandala-pastel": 0.04,
          }}
          className={s.figures}
        >
          <FiguresArt className={s.drawing} />
          <dl className={s.values} aria-label={home.networkFigures}>
            {network.figures.map((figure, i) => {
              const pos = FIGURES[i];
              const style = {
                "--num": `${pos.num}%`,
                "--label": `${pos.label}%`,
              } as CSSProperties;
              return (
                <SectionMotion
                  key={figure.label}
                  as="div"
                  className={s.figure}
                  style={style}
                >
                  <dt data-text className={s.label}>
                    {figure.label}
                  </dt>
                  <dd data-roll className={`type-number ${s.value}`}>
                    <Odometer value={figure.value} />
                  </dd>
                </SectionMotion>
              );
            })}
          </dl>
        </Drift>
      </div>
    </section>
  );
}
