import Link from "next/link";
import { getPage } from "@/content";
import { Logo } from "@/features/home/art";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { BrandLink } from "./brand-link";
import { HeaderShell } from "./header-shell";
import { navItems, type NavKey } from "./nav";
import { searchIndex } from "./search-index";
import { SearchPill, type SearchLabels } from "./search-pill";
import { SiteMenu } from "./site-menu";
import s from "./site-header.module.css";

/**
 * The fixed v2 header (SPEC Part 1, Sitemap): logo and quick-contact email, the search
 * pill, the five numbered links and the Menu pill. The logo sits absolutely in the bar
 * so the Home opening can measure where its wordmark lands (opening-motion.tsx).
 * Narrow screens fold the email, then the links, then search into the menu.
 */
export function SiteHeader({
  lang,
  id,
  current,
}: {
  lang: Locale;
  /** Home gives it `home-entry-<lang>`, the target of the logo's "back to the page". */
  id?: string;
  current?: NavKey;
}) {
  const { nav, search, home } = getDictionary(lang);
  const site = getPage("site");
  const items = navItems(lang, nav);
  const entries = searchIndex(lang);
  const searchLabels: SearchLabels = {
    label: search.label,
    placeholder: search.placeholder,
    results: search.results,
    none: search.none,
    count: search.count,
    sample: search.sample,
    groups: {
      space: search.space,
      field: search.field,
      project: search.project,
    },
  };

  return (
    <HeaderShell id={id} className={s.header}>
      <BrandLink
        href={`/${lang}#home-entry-${lang}`}
        className={s.logo}
        aria-label={`${site.brand} — ${home.backToHeader}`}
        data-header-logo
      >
        <Logo />
      </BrandLink>
      <div className={s.bar}>
        <a
          href={`mailto:${site.email}`}
          className={s.email}
          aria-label={`${nav.contactEmail}: ${site.email}`}
        >
          {site.email}
        </a>
        <SearchPill
          labels={searchLabels}
          entries={entries}
          className={s.headerSearch}
        />
        <nav aria-label={nav.label} className={s.nav}>
          <ol>
            {items.map((item) => (
              <li key={item.key}>
                <Link
                  href={item.href}
                  className={s.navLink}
                  aria-current={item.key === current ? "page" : undefined}
                >
                  <span className={s.navNumber}>{item.number}</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ol>
        </nav>
        <SiteMenu
          items={items}
          labels={{
            menu: nav.menu,
            open: nav.openMenu,
            close: nav.closeMenu,
            title: nav.menuLabel,
          }}
          aside={
            <>
              <SearchPill
                labels={searchLabels}
                entries={entries}
                className={s.menuSearch}
              />
              <address className={s.menuContacts}>
                <a href={`mailto:${site.email}`}>{site.email}</a>
                {site.contacts.items.map((unit) => (
                  <p key={unit.email}>
                    <span>{unit.name}</span>
                    <a href={`mailto:${unit.email}`}>{unit.email}</a>
                  </p>
                ))}
              </address>
              <ul className={s.menuChannels}>
                {site.channels.items.map((channel) => (
                  <li key={channel.name}>
                    {channel.url ? (
                      <a href={channel.url}>{channel.name}</a>
                    ) : (
                      channel.name
                    )}
                  </li>
                ))}
              </ul>
            </>
          }
        />
      </div>
    </HeaderShell>
  );
}
