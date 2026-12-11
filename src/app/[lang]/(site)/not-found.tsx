import Link from "next/link";
import { getDictionary } from "@/i18n/dictionaries";
import { getLocale } from "@/i18n/server";

// Styled with utilities (globals.css) rather than a CSS module: a not-found boundary's
// own stylesheet is preloaded on every page, which the browser flags as unused.
export default async function NotFound() {
  const lang = await getLocale();
  const { notFound } = getDictionary(lang);
  return (
    <div className="grid min-h-[50vh] content-center justify-items-start gap-[clamp(16px,2vw,32px)]">
      <h1 className="m-0 font-[family-name:var(--font-display)] text-[clamp(40px,7vw,132px)] leading-[0.95] font-black tracking-[-0.02em] uppercase">
        {notFound.title}
      </h1>
      <p className="m-0 text-[clamp(16px,1.2vw,22px)]">{notFound.body}</p>
      {/* The primary button: a brick-red pill (DESIGN.md). */}
      <Link
        href={`/${lang}`}
        className="rounded-full bg-brick-red px-[1.6em] py-[0.9em] font-[family-name:var(--font-display)] font-bold text-seashell! uppercase no-underline hover:bg-navy-500"
      >
        {notFound.backHome}
      </Link>
    </div>
  );
}
