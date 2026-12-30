import Image from "next/image";
import { getMap, getPage } from "@/content";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { Odometer } from "@/components/brand/odometer";
import { SectionMotion } from "../motion/section-motion";
import { NetworkMap } from "./network-map";
import s from "./teaser.module.css";

/**
 * Home section 7, "Network". The headline and the six groups beside the map of the
 * spaces, and the three figures in one row. This is the `#mang-luoi` anchor, where the
 * header search results land; the hero's main button lands on the map (`#ban-do`).
 */
export function Teaser({ lang }: { lang: Locale }) {
  const { network, teaser } = getPage("home");
  const { items: points, source, picture } = getMap();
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
        </div>
        <SectionMotion as="div" className={s.numbers}>
          <dl className={s.figures}>
            {network.figures.map((figure) => (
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
        <div id="ban-do" className={s.stage}>
          <NetworkMap points={points} source={source} t={home.map}>
            <Image
              src={picture.src}
              width={picture.width}
              height={picture.height}
              alt={picture.alt}
              sizes="(min-width: 1024px) 66vw, 100vw"
              className={s.picture}
            />
          </NetworkMap>
        </div>
      </div>
    </section>
  );
}
