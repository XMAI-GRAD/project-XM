import { getPage } from "@/content";
import { LogoCompactArt } from "@/components/brand/art/logo-compact";
import { LogoSymbolArt } from "@/components/brand/art/logo-symbol";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { BrandLink } from "./brand-link";
import { HeaderNav } from "./header-nav";
import { HeaderShell } from "./header-shell";
import { navItems } from "./nav";
import { searchIndex } from "./search-index";
import { SearchPill } from "./search-pill";
import { SiteMenu } from "./site-menu";
import s from "./site-header.module.css";

/**
 * The fixed v2 header (DESIGN 7.0): the logo first, then the email beside it, the search,
 * the four numbered links, and the Menu. The logo is the compact mark, or the symbol
 * below 640px. The email folds away below 1280px, the links below 1100px, and below 768px
 * the search is a button. The Home opening measures the logo (opening-motion.tsx).
 */
export function SiteHeader({ lang, id }: { lang: Locale; id?: string }) {
  const { nav, search } = getDictionary(lang);
  const site = getPage("site");
  const items = navItems(lang, nav);

  return (
    <HeaderShell id={id} className={s.header}>
      <BrandLink
        href={`/${lang}#home-entry-${lang}`}
        className={s.logo}
        aria-label={nav.logo}
        data-header-logo
      >
        <LogoCompactArt className={s.logoCompact} />
        <LogoSymbolArt className={s.logoSymbol} />
      </BrandLink>
      <a
        href={`mailto:${site.email}`}
        className={s.email}
        aria-label={`${nav.contactEmail}: ${site.email}`}
      >
        {site.email}
      </a>
      <SearchPill
        labels={{
          label: search.label,
          placeholder: search.placeholder,
          results: search.results,
          none: search.none,
          count: search.count,
          sample: search.sample,
          open: search.open,
          close: search.close,
          seeAll: search.seeAll,
          groups: {
            space: search.space,
            field: search.field,
            project: search.project,
          },
        }}
        entries={searchIndex(lang)}
        className={s.search}
      />
      <HeaderNav items={items} label={nav.label} />
      <div className={s.menuSlot}>
        <SiteMenu
          items={items}
          labels={{
            menu: nav.menu,
            open: nav.openMenu,
            close: nav.closeMenu,
            title: nav.menuLabel,
            logo: nav.logo,
          }}
          homeHref={`/${lang}#home-entry-${lang}`}
          email={site.email}
          designation={site.designation}
          contacts={site.contacts.items}
          channels={site.channels.items}
        />
      </div>
    </HeaderShell>
  );
}
