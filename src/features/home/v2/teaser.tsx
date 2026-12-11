import Link from "next/link";
import { getPage } from "@/content";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { MapMark } from "../art";
import { LINKS, NODES } from "./teaser-graph";
import { TeaserMotion } from "./teaser-motion";
import s from "./teaser.module.css";

/**
 * Home section 6 (plan: Home 6): a lime statement with a graph of our map marks linked
 * by thin lines, drifting slowly (the "The Dots" yellow statement). A node grows into
 * a circle on hover; the photo for it isn't supplied, so the circle is a temporary
 * stand-in. The call to action leads to the network map.
 */
export function Teaser({ lang }: { lang: Locale }) {
  const { teaser } = getPage("home");
  const { home } = getDictionary(lang);
  return (
    <TeaserMotion className={s.teaser}>
      <div className={s.panel}>
        <h2 id="home-teaser-title" className={s.title}>
          {teaser.title}
        </h2>
        <Link href={`/${lang}/mang-luoi-khong-gian`} className={s.cta}>
          {home.teaserCta} <span aria-hidden="true">→</span>
        </Link>
        <div className={s.graph} aria-hidden="true" data-graph>
          <svg
            className={s.lines}
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            focusable="false"
          >
            {LINKS.map(([a, b]) => (
              <line key={`${a}-${b}`} data-link={`${a}-${b}`} />
            ))}
          </svg>
          {NODES.map(([x, y], i) => (
            <span
              key={i}
              className={s.node}
              data-node={i}
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              <span className={s.disc}>{home.temporaryPhoto}</span>
              <MapMark className={s.mark} />
            </span>
          ))}
        </div>
      </div>
    </TeaserMotion>
  );
}
