import { SiteFooter } from "@/components/site-footer/site-footer";
import { SiteHeader } from "@/components/site-header/site-header";
import { getLocale } from "@/i18n/server";
import s from "./layout.module.css";

/** The v2 frame for every page but Home: the fixed header, the page, the footer. */
export default async function SiteLayout({ children }: LayoutProps<"/[lang]">) {
  const lang = await getLocale();
  return (
    <div className={s.shell}>
      <SiteHeader lang={lang} />
      <main className={s.main}>{children}</main>
      <SiteFooter lang={lang} />
    </div>
  );
}
