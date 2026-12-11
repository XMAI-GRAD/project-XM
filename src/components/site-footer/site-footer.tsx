import Link from "next/link";
import { FooterMotion } from "@/components/footer-motion";
import { getPage } from "@/content";
import { FooterLogo } from "@/features/home/art";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { UnitLockup } from "./unit-lockup";
import s from "./site-footer.module.css";

/**
 * The v2 footer (SPEC Part 1, Footer; layout from the "The Dots" reference): the logo
 * lockup, four columns — headquarters, specialist contacts, official channels, legal —
 * the credits and the team's signature, and the full-width HANOI CREATIVE CITY
 * wordmark. Its rows rise in with the scroll (FooterMotion). A dark section for the
 * header (data-header="dark").
 */
export function SiteFooter({ lang }: { lang: Locale }) {
  const { footer } = getDictionary(lang);
  const site = getPage("site");
  const { headquarters, contacts, channels, legal } = site;

  return (
    <FooterMotion className={s.footer}>
      <div className={s.inner} data-header="dark">
        <div className={s.lockup} data-footer-row="1">
          <Link href={`/${lang}`} className={s.logo} aria-label={site.brand}>
            <FooterLogo />
          </Link>
          <span className={s.slash} aria-hidden="true">
            /
          </span>
          <UnitLockup units={contacts.items.map((unit) => unit.name)} />
        </div>

        <div className={s.columns}>
          <section data-footer-row="2" aria-labelledby="footer-hq">
            <h2 id="footer-hq" className={s.title}>
              {headquarters.title}
            </h2>
            <address className={s.lines}>
              {headquarters.address.map((line) => (
                <span key={line}>{line}</span>
              ))}
              {headquarters.hours.map((line) => (
                <span key={line}>{line}</span>
              ))}
              <span>
                {footer.hotline}:{" "}
                <a href={`tel:${headquarters.hotline.replace(/\s/g, "")}`}>
                  {headquarters.hotline}
                </a>
              </span>
            </address>
          </section>

          <section data-footer-row="2" aria-labelledby="footer-units">
            <h2 id="footer-units" className={s.title}>
              {contacts.title}
            </h2>
            <address className={s.lines} aria-label={footer.units}>
              {contacts.items.map((unit) => (
                <span key={unit.email} className={s.unit}>
                  <span>{unit.name}</span>
                  <a href={`mailto:${unit.email}`}>{unit.email}</a>
                </span>
              ))}
            </address>
          </section>

          <section data-footer-row="2" aria-labelledby="footer-channels">
            <h2 id="footer-channels" className={s.title}>
              {channels.title}
            </h2>
            <ul className={`${s.lines} ${s.channels}`}>
              {channels.items.map((channel) => (
                <li key={channel.name}>
                  {channel.url ? (
                    <a href={channel.url}>{channel.name}</a>
                  ) : (
                    channel.name
                  )}
                </li>
              ))}
            </ul>
          </section>

          <section data-footer-row="2" aria-labelledby="footer-legal">
            <h2 id="footer-legal" className={s.title}>
              {legal.title}
            </h2>
            <p className={s.lines}>
              {legal.items.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </p>
          </section>
        </div>

        <div className={s.credits} data-footer-row="3">
          <p>{site.credits}</p>
          <p>{site.madeBy}</p>
        </div>

        {/* The wordmark spans the page at any width: SVG text stretched to the viewBox. */}
        <svg
          className={s.wordmark}
          viewBox="0 0 1000 118"
          aria-hidden="true"
          focusable="false"
          data-footer-row="3"
        >
          <text x="0" y="116" textLength="1000" lengthAdjust="spacingAndGlyphs">
            {site.wordmark}
          </text>
        </svg>
      </div>
    </FooterMotion>
  );
}
