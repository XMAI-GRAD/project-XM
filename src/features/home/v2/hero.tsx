import Link from "next/link";
import { Fragment } from "react";
import { getPage } from "@/content";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { RichText } from "../rich-text";
import { Drift } from "../motion/drift";
import { SectionMotion } from "../motion/section-motion";
import { FunctionSwitcher } from "./function-switcher";
import s from "./hero.module.css";

/**
 * Home section 1: the hero (DESIGN.md 7.1, section 1; print: brand profile pp. 2 and 8).
 * Intro and actions at the left, the three core functions at the right. Static markup:
 * the motion is `SectionMotion`'s, and the headline unfolds by line.
 */
export function Hero({ lang }: { lang: Locale }) {
  const { hero, functions } = getPage("home");
  const { home } = getDictionary(lang);
  return (
    <section className={s.hero} data-header="ivory">
      <div className={`columns ${s.grid}`}>
        <SectionMotion as="div" className={s.head}>
          <span className={s.rule} data-rule aria-hidden="true" />
          <p className={`type-kicker ${s.label}`} data-text>
            {hero.label}
          </p>
          <p className={`type-kicker ${s.label}`} data-text>
            {hero.designation}
          </p>
        </SectionMotion>
        <Drift exit by={0.12} className={s.intro}>
          <SectionMotion as="div">
            <h1 className={`type-page-title ${s.title}`} data-unfold>
              {hero.title.map((line, i) => (
                <Fragment key={i}>
                  {i > 0 && " "}
                  {/* data-line, not :nth-of-type: the unfold wraps each line in its own div. */}
                  <span className={s.line} data-line={i}>
                    <RichText text={line} />
                  </span>
                </Fragment>
              ))}
            </h1>
            <p className={`type-body ${s.lead}`} data-text>
              {hero.lead}
            </p>
            <div className={s.actions} data-text>
              <Link href={`/${lang}#mang-luoi`} className={s.primary}>
                {hero.ctas.network}
                <svg
                  className={s.arrow}
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M2 8h11M9 4l4 4-4 4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
              <Link href={`/${lang}/hop-tac-lien-he`} className={s.outline}>
                {hero.ctas.collaborate}
              </Link>
            </div>
          </SectionMotion>
        </Drift>
        {/* Slower than the page: the fields slide over it. */}
        <Drift exit by={-0.2} className={s.functions}>
          <SectionMotion as="div">
            <FunctionSwitcher
              title={functions.title}
              items={functions.items}
              pauseLabel={home.pauseFunctions}
            />
          </SectionMotion>
        </Drift>
      </div>
    </section>
  );
}
