import { getPage } from "@/content";
import { SectionMotion } from "../motion/section-motion";
import { DotsPhoto } from "./dots-photo";
import { SplitTitle } from "./split-title";
import s from "./core.module.css";

/**
 * Home section 2 (DESIGN.md 7.1): the three core functions beside a tall photo.
 */
export function Core() {
  const { functions } = getPage("home");
  return (
    <section
      className={s.core}
      aria-labelledby="home-core-title"
      data-header="ivory"
    >
      <div className={`columns ${s.grid}`}>
        <SectionMotion as="div" className={s.head}>
          <SplitTitle id="home-core-title" text={functions.title.join(" ")} />
        </SectionMotion>

        <SectionMotion as="div" className={s.photo}>
          <DotsPhoto name="hands" />
        </SectionMotion>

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
      </div>
    </section>
  );
}
