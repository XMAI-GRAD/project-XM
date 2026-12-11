import Link from "next/link";
import { getPage } from "@/content";
import { FooterLogo } from "@/features/home/art";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { FooterMotion } from "./footer-motion";
import s from "./site-footer.module.css";

/**
 * The navy footer (docs/svg/01.HOME/03-Footer.svg), a full screen: the logo and the
 * Centre's name, then three columns — the site nav, where to visit, how to get in
 * touch — and the credits at the foot. Its rows rise in with the scroll (FooterMotion).
 * Shared by every page. Interim: the v2 four-column footer replaces it in issue #101.
 */
export function SiteFooter({ lang }: { lang: Locale }) {
  const { nav, footer } = getDictionary(lang);
  const site = getPage("site");
  const { headquarters } = site;
  const links = [{ href: `/${lang}`, label: nav.home }];

  return (
    <FooterMotion className={s.footer}>
      <div className={s.grid}>
        <Link
          href={`/${lang}`}
          className={s.logo}
          data-footer-row="1"
          aria-label={site.brand}
        >
          <FooterLogo />
        </Link>
        <h2 className={s.title} data-footer-row="1">
          {footer.titles.home}
        </h2>
        <h2 className={s.title} data-footer-row="1">
          {footer.titles.visit}
        </h2>
        <h2 className={s.title} data-footer-row="1">
          {footer.titles.contact}
        </h2>

        <p className={s.tagline} data-footer-row="2">
          {site.fullName}
        </p>

        <nav className={s.nav} aria-label={footer.label} data-footer-row="2">
          <ul>
            {links.map((n) => (
              <li key={n.href}>
                <Link href={n.href}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <address className={s.visit} data-footer-row="2">
          {headquarters.address.map((line) => (
            <p key={line}>{line}</p>
          ))}
          {/* "Thứ Ba – Chủ Nhật, 9h00 – 17h00": days, then times, as in the comp. */}
          <p>
            {headquarters.hours
              .flatMap((line) => line.split(", "))
              .map((line, i) => (
                <span key={line}>
                  {i > 0 && <br />}
                  {line}
                </span>
              ))}
          </p>
        </address>

        <address className={s.contact} data-footer-row="2">
          <p>
            <a href={`tel:${headquarters.hotline.replace(/\s/g, "")}`}>
              {headquarters.hotline}
            </a>
            <br />
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </address>

        <p className={s.credits} data-footer-row="3">
          {site.credits}
        </p>
        <p className={s.madeBy} data-footer-row="3">
          {site.madeBy}
        </p>
      </div>
    </FooterMotion>
  );
}
