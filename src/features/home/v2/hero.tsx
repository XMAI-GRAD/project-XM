import Link from "next/link";
import { Fragment } from "react";
import { NetworkWideArt } from "@/components/brand/art/network-wide";
import { getPage } from "@/content";
import type { Locale } from "@/i18n/config";
import { RichText } from "../rich-text";
import { Drift } from "../motion/drift";
import { SectionMotion } from "../motion/section-motion";
import { HeroScene } from "./hero-scene";
import s from "./hero.module.css";

/**
 * Home section 1: the hero (DESIGN.md 7.1, section 1). One block of text (labels, title,
 * lead, buttons) beside the printed network drawing, both centered on the height. The
 * headline unfolds by line, so its markup is static.
 */
export function Hero({ lang }: { lang: Locale }) {
  const { hero } = getPage("home");
  return (
    <section className={s.hero} data-header="ivory">
      {/* Darkens the people of the drawing (hero.module.css). An SVG filter, because Safari
          may skip CSS filter functions on an element inside an SVG. */}
      <svg className={s.filters} aria-hidden="true" focusable="false">
        <filter id="hero-people" colorInterpolationFilters="sRGB">
          <feColorMatrix values="0.65 0 0 0 0  0 0.65 0 0 0  0 0 0.65 0 0  0 0 0 1 0" />
        </filter>
      </svg>
      <div className={`columns ${s.grid}`}>
        <Drift exit by={0.1} className={s.text}>
          <SectionMotion as="div">
            <div className={s.labels} data-text>
              <p className="type-kicker">{hero.label}</p>
              <p className={`type-kicker ${s.designation}`}>
                {hero.designation}
              </p>
            </div>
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
        </Drift>
        <Drift exit by={-0.14} className={s.picture}>
          <SectionMotion as="div">
            <HeroScene className={s.scene}>
              <NetworkWideArt className={s.art} data-shutter eager />
            </HeroScene>
          </SectionMotion>
        </Drift>
      </div>
    </section>
  );
}
