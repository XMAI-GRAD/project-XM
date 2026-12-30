import Link from "next/link";
import { Fragment } from "react";
import { NetworkWideArt } from "@/components/brand/art/network-wide";
import { getPage } from "@/content";
import type { Locale } from "@/i18n/config";
import { RichText } from "../rich-text";
import { Drift } from "../motion/drift";
import { SectionMotion } from "../motion/section-motion";
import s from "./hero.module.css";

/**
 * Home section 1: the hero (DESIGN.md 7.1, section 1). A small title on two lines at the
 * left and the printed network drawing at the right. The lead and the two buttons stand
 * low at the left and enter with the title, so the first full view has an action. The headline unfolds by line, so its markup is static.
 */
export function Hero({ lang }: { lang: Locale }) {
  const { hero } = getPage("home");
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
        <Drift exit by={0.1} className={s.heading}>
          <SectionMotion as="div">
            <h1 className={`type-page-title ${s.title}`} data-unfold>
              {hero.title.map((line, i) => (
                <Fragment key={i}>
                  {i > 0 && " "}
                  <span className={s.line}>
                    <RichText text={line} />
                  </span>
                </Fragment>
              ))}
            </h1>
          </SectionMotion>
        </Drift>
        <Drift exit by={-0.14} className={s.picture}>
          <SectionMotion as="div">
            <NetworkWideArt className={s.art} data-shutter eager />
          </SectionMotion>
        </Drift>
        <SectionMotion as="div" className={s.foot} withSection>
          <p className={`type-body ${s.lead}`} data-text>
            {hero.lead}
          </p>
          <div className={s.actions}>
            <Link href={`/${lang}#ban-do`} className={s.primary} data-text>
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
            <Link
              href={`/${lang}/hop-tac-lien-he`}
              className={s.outline}
              data-text
            >
              {hero.ctas.collaborate}
            </Link>
          </div>
        </SectionMotion>
      </div>
    </section>
  );
}
