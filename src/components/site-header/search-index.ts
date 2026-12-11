import { getFields, getPage, getProjects, getSpaces } from "@/content";
import type { Locale } from "@/i18n/config";
import { fold, type SearchEntry } from "../search";

/**
 * What the header search looks through (SPEC Part 1, Flows → Search), built from the
 * content when the page renders:
 * - spaces by name and address, opening the space on the network map;
 * - fields by short and long name, opening their section on Lĩnh vực & Dịch vụ;
 * - projects and events by title (and subtitle), opening their page.
 *
 * A space opens `/mang-luoi-khong-gian?khong-gian=<slug>`: the map (#107) selects the
 * space named there.
 */
export function searchIndex(lang: Locale): SearchEntry[] {
  const fields = getFields();
  const statuses = getPage("projects").statuses;
  const fieldNames = (slugs: string[]) =>
    slugs
      .map((slug) => fields.find((f) => f.slug === slug)?.name)
      .filter(Boolean)
      .join(", ");

  return [
    ...getSpaces().map((space): SearchEntry => ({
      kind: "space",
      title: space.name,
      detail: space.address,
      href: `/${lang}/mang-luoi-khong-gian?khong-gian=${space.slug}`,
      terms: fold(`${space.name} ${space.address} ${space.district ?? ""}`),
      sample: space.sample,
    })),
    ...fields.map((field): SearchEntry => ({
      kind: "field",
      title: field.name,
      detail: field.longName,
      href: `/${lang}/linh-vuc-dich-vu#${field.slug}`,
      terms: fold(`${field.name} ${field.longName}`),
    })),
    ...getProjects().map((project): SearchEntry => ({
      kind: "project",
      title: project.title,
      detail: [statuses[project.status], fieldNames(project.fields)]
        .filter(Boolean)
        .join(" · "),
      href: `/${lang}/du-an-su-kien/${project.slug}`,
      terms: fold(`${project.title} ${project.subtitle ?? ""}`),
    })),
  ];
}
