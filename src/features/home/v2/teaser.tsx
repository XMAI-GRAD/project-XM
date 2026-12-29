import { getPage } from "@/content";
import { MandalaVividArt } from "@/components/brand/art/mandala-vivid";
import { NetworkTallArt } from "@/components/brand/art/network-tall";
import { NetworkWideArt } from "@/components/brand/art/network-wide";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { Drift } from "../motion/drift";
import { SectionMotion } from "../motion/section-motion";
import { TeaserMotion } from "./teaser-motion";
import s from "./teaser.module.css";

/**
 * Home section 7, "Network". The network drawing beside its headline; on entrance a
 * mandala of diamonds flies out and each diamond settles into its place in the drawing.
 * Only the drawing shown at the current width is animated: a wide one from 768px up, a
 * tall one below. This is the `#mang-luoi` anchor: the hero CTA and the header search
 * results land here. The drawing is decorative (SPEC Part 1, Network).
 */
export function Teaser({ lang }: { lang: Locale }) {
  const { teaser } = getPage("home");
  const { home } = getDictionary(lang);
  return (
    <section
      id="mang-luoi"
      className={s.network}
      data-header="ivory"
      aria-labelledby="home-network-title"
    >
      <div className={`columns ${s.grid}`}>
        <SectionMotion as="div" className={s.head}>
          <h2 id="home-network-title" className="type-headline" data-unfold>
            {teaser.title}
          </h2>
        </SectionMotion>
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
