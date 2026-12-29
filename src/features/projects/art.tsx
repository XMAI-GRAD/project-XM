import type { ReactNode } from "react";
import { MandalaVividArt } from "@/components/brand/art/mandala-vivid";
import { fieldDrawings, fieldGlyphs } from "@/components/brand/fields";
import { getFields, getMedia, getPage, getProjects } from "@/content";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import type { ProjectsViewProps } from "./shared";

/** Everything the filtered part of the page needs. Drawings are made here, on the server,
    and only those the events show, so none of their paths reach the client bundle. */
export function projectsData(
  lang: Locale,
): Omit<ProjectsViewProps, "field" | "status" | "still"> {
  const page = getPage("projects");
  const { projects: t, home } = getDictionary(lang);
  const projects = getProjects();
  const posters: Record<string, ReactNode> = { none: <MandalaVividArt /> };
  for (const { kind, fields } of projects) {
    const Poster = fieldDrawings[fields[0] ?? ""];
    if (kind === "event" && Poster) posters[fields[0]] = <Poster />;
  }
  return {
    lang,
    projects,
    fields: getFields().map(({ slug, code, name }) => ({ slug, code, name })),
    statuses: page.statuses,
    groups: page.groups,
    t,
    proposed: home.proposed,
    posters,
    glyphs: Object.fromEntries(
      Object.entries(fieldGlyphs).map(([slug, Glyph]) => [
        slug,
        <Glyph key={slug} />,
      ]),
    ),
  };
}

export const libraryData = (lang: Locale) => ({
  title: getPage("projects").groups.media,
  media: getMedia(),
  t: getDictionary(lang).projects,
});
