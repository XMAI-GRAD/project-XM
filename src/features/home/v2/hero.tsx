import Link from "next/link";
import { getPage } from "@/content";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { AboutPetal, FieldRoof } from "../art";
import { RichText } from "../rich-text";
import { FunctionSwitcher } from "./function-switcher";
import { HeroMotion } from "./hero-motion";
import s from "./hero.module.css";

/** The palette's accents, overlapping like the reference's colour dots. */
const dots = ["mauve", "lime", "navy", "gold", "red"] as const;

/**
 * Home section 1 (SPEC Part 1, Screens → Home; plan: Home 1). Layout from the "The
 * Dots" hero: the headline at the left, a turning centrepiece, the three core functions
 * at the right. The centrepiece is ours (plan D4): the frosted petal with the roof mark.
 */
export function Hero({ lang }: { lang: Locale }) {
  const { hero, functions } = getPage("home");
  const { home } = getDictionary(lang);
  return (
    <HeroMotion className={s.hero}>
      <div className={s.intro}>
        <span className={s.dots} aria-hidden="true">
          {dots.map((tone) => (
            <span key={tone} className={s[tone]} data-hero-dot />
          ))}
        </span>
        <p className={s.label} data-hero-reveal>
          <span>{hero.label}</span>
          <span>{hero.designation}</span>
        </p>
        <h1 className={s.title} data-hero-title>
          <RichText text={hero.title} split />
        </h1>
        <p className={s.lead} data-hero-reveal>
          {hero.lead}
        </p>
        <div className={s.actions} data-hero-reveal>
          <Link href={`/${lang}/mang-luoi-khong-gian`} className={s.primary}>
            {hero.ctas.network}
            <span aria-hidden="true">→</span>
          </Link>
          <Link href={`/${lang}/hop-tac-lien-he`} className={s.secondary}>
            {hero.ctas.collaborate}
          </Link>
        </div>
      </div>

      <div className={s.centre} aria-hidden="true" data-hero-centre>
        <AboutPetal className={s.petal} data-hero-petal />
        <FieldRoof className={s.roof} />
      </div>

      <FunctionSwitcher
        title={functions.title}
        items={functions.items}
        labels={{ pause: home.pauseFunctions, play: home.playFunctions }}
      />
    </HeroMotion>
  );
}
