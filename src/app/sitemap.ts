import type { MetadataRoute } from "next";
import { getProjects } from "@/content";
import { locales } from "@/i18n/config";
import { alternates, siteUrl } from "@/i18n/server";

/** Every public page (SPEC Part 1, Sitemap). v2 pages are added as they land. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/gioi-thieu",
    "/linh-vuc-dich-vu",
    "/du-an-su-kien",
    ...getProjects().map((p) => `/du-an-su-kien/${p.slug}`),
  ];
  const abs = (p: string) => `${siteUrl}${p}`;
  return paths.flatMap((path) =>
    locales.map((lang) => ({
      url: abs(`/${lang}${path}`),
      alternates: {
        languages: Object.fromEntries(
          Object.entries(alternates(path)).map(([l, p]) => [l, abs(p)]),
        ),
      },
    })),
  );
}
