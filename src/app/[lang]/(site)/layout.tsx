import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { getPage } from "@/content";
import { getDictionary } from "@/i18n/dictionaries";
import { getLocale } from "@/i18n/server";
import s from "./layout.module.css";

/**
 * Interim frame (issue #99) for pages outside Home, such as the 404: a top bar back to
 * Home, then the page and the footer. The v2 shell (issue #101) replaces it.
 */
export default async function SiteLayout({ children }: LayoutProps<"/[lang]">) {
  const lang = await getLocale();
  const { nav } = getDictionary(lang);
  const site = getPage("site");

  return (
    <div className={s.shell}>
      <header className={s.topbar}>
        <nav aria-label={nav.label}>
          <Link href={`/${lang}`} className={s.brand}>
            {site.brand[lang]}
          </Link>
        </nav>
      </header>
      <main className={s.main}>{children}</main>
      <SiteFooter lang={lang} />
    </div>
  );
}
