import { getPage } from "@/content";
import { MandalaVividArt } from "@/components/brand/art/mandala-vivid";
import { NetworkTallArt } from "@/components/brand/art/network-tall";
import { NetworkWideArt } from "@/components/brand/art/network-wide";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { Odometer } from "@/components/brand/odometer";
import { Drift } from "../motion/drift";
import { SectionMotion } from "../motion/section-motion";
import { TeaserMotion } from "./teaser-motion";
import s from "./teaser.module.css";

/**
 * Home section 7, "Network". The headline, the six groups and two figures (the first, 128,
 * is in the core functions) beside the network drawing; on entrance a mandala of diamonds flies out and each diamond settles into its place in the drawing.
 * Only the drawing shown at the current width is animated: a wide one from 768px up, a
 * tall one below. This is the `#mang-luoi` anchor: the hero CTA and the header search
 * results land here. The drawing is decorative (SPEC Part 1, Network).
 */
export function Teaser({ lang }: { lang: Locale }) {
  const { network, teaser } = getPage("home");
  const { home } = getDictionary(lang);
  return (
    <section
      id="mang-luoi"
      className={s.network}
      data-header="ivory"
      aria-labelledby="home-network-title"
    >
      <div className={`columns ${s.grid}`}>
        <div className={s.text}>
          <SectionMotion as="div" className={s.head}>
            <h2 id="home-network-title" className="type-headline" data-unfold>
              {teaser.title}
            </h2>
          </SectionMotion>
          <SectionMotion as="div">
            <h3 className={`type-subheading ${s.groupsTitle}`} data-text>
              {network.title.join(" ")}
            </h3>
            <ul className={s.groups} aria-label={home.networkGroups}>
              {network.groups.map((name) => (
                <li key={name} className="type-body" data-text>
                  {name}
                </li>
              ))}
            </ul>
          </SectionMotion>
          <SectionMotion as="div">
            <dl className={s.figures}>
              {network.figures.slice(1).map((figure) => (
                <div key={figure.label}>
                  <dt className="type-body" data-text>
                    {figure.label}
                  </dt>
                  <dd className={`type-number ${s.figure}`} data-roll>
                    <Odometer value={figure.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </SectionMotion>
        </div>
        <TeaserMotion className={s.stage} pauseLabel={home.pauseMotion}>
          <Drift layers={{ roof: 0.08, base: -0.08 }}>
            <div className={s.wide} data-scene="wide">
              <NetworkWideArt className={s.art} data-drawing />
              <MandalaVividArt className={s.mandala} data-mandala />
            </div>
            <div className={s.tall} data-scene="tall">
              <NetworkTallArt className={s.art} data-drawing />
              <MandalaVividArt className={s.mandala} data-mandala />
            </div>
          </Drift>
        </TeaserMotion>
      </div>
    </section>
  );
}
