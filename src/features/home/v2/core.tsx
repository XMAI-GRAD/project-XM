import { MandalaPastelArt } from "@/components/brand/art/mandala-pastel";
import { Odometer } from "@/components/brand/odometer";
import { getPage } from "@/content";
import { Drift } from "../motion/drift";
import { SectionMotion } from "../motion/section-motion";
import { SpreadHeading } from "./editorial";
import s from "./core.module.css";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Home section 2 (DESIGN.md 7.1): the three core functions beside a tall photo. The first
 * figure stands very large over a pastel mandala that goes behind the photo; the two
 * others are in the profile.
 */
export function Core() {
  const { functions, network } = getPage("home");
  const [first] = network.figures;
  return (
    <section
      className={s.core}
      aria-labelledby="home-core-title"
      data-header="ivory"
    >
      <div className={`columns ${s.grid}`}>
        <SectionMotion as="div" className={s.head}>
          <SpreadHeading id="home-core-title" parts={functions.title} />
        </SectionMotion>

        <SectionMotion as="div" className={s.figure}>
          <Drift turn={70} className={s.mandala}>
            <MandalaPastelArt />
          </Drift>
          <p className={s.count}>
            <span className={s.value} data-roll>
              <Odometer value={first.value} />
            </span>{" "}
            <span className={`type-headline ${s.label}`} data-text>
              {first.label}
            </span>
          </p>
        </SectionMotion>

        <SectionMotion as="div" className={s.photo}>
          <div data-open>
            {/* A halftone: next/image would resize it (DESIGN.md 3.F). */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/media/halftone/collaborate-hands.webp"
              width={2000}
              height={3000}
              alt=""
              loading="lazy"
            />
          </div>
        </SectionMotion>

        <ol className={s.functions}>
          {functions.items.map((item, i) => (
            <li key={item.name}>
              <SectionMotion as="div">
                <p className={`type-kicker ${s.code}`} data-text>
                  {pad(i + 1)} / {pad(functions.items.length)}
                  {" · "}
                  <span lang="en">{item.subtitle}</span>
                </p>
                <h3 className={`type-headline ${s.name}`} data-unfold>
                  {item.name}
                </h3>
                <p className={`type-body ${s.body}`} data-text>
                  {item.body}
                </p>
              </SectionMotion>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
