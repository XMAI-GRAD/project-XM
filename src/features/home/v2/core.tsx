import { getPage } from "@/content";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { SectionMotion } from "../motion/section-motion";
import { CoreVideo } from "./core-video";
import { SplitTitle } from "./split-title";
import s from "./core.module.css";

/**
 * Home section 2 (DESIGN.md 7.1): the three core functions beside the TVC, which grows
 * to the width of the screen below them.
 */
export function Core({ lang }: { lang: Locale }) {
  const { functions } = getPage("home");
  const { home } = getDictionary(lang);
  return (
    <section
      className={s.core}
      aria-labelledby="home-core-title"
      data-header="ivory"
    >
      <div className="columns">
        <SectionMotion as="div" className={s.head}>
          <SplitTitle id="home-core-title" text={functions.title.join(" ")} />
        </SectionMotion>
      </div>

      <CoreVideo {...functions.video} labels={home.video}>
        <ol className={s.functions}>
          {functions.items.map((item) => (
            <li key={item.name}>
              <SectionMotion as="div">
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
      </CoreVideo>
    </section>
  );
}
