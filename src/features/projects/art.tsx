import type { ReactNode } from "react";
import { MandalaVividArt } from "@/components/brand/art/mandala-vivid";
import { fieldDrawings, fieldGlyphs } from "@/components/brand/fields";
import { getFields, getMedia, getPage, getProjects } from "@/content";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import type { ProjectsViewProps } from "./shared";
import s from "./shared.module.css";

/** Everything the filtered part of the page needs. Drawings are made here, on the server,
    and only those the events show, so none of their paths reach the client bundle. */
export function projectsData(
  lang: Locale,
): Omit<ProjectsViewProps, "field" | "status" | "still"> {
  const page = getPage("projects");
  const { projects: t, home } = getDictionary(lang);
  const projects = getProjects();
  const posters: Record<string, ReactNode> = {};
  for (const { slug, kind, fields, images } of projects) {
    if (kind !== "event") continue;
    const [photo] = images;
    const Poster = fieldDrawings[fields[0] ?? ""];
    // A plain <img>: next/image would resize the halftone and gray its dots.
    posters[slug] = photo ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={photo.src}
        width={photo.width}
        height={photo.height}
        alt=""
        loading="lazy"
      />
    ) : Poster ? (
      <Poster />
    ) : (
      <MandalaVividArt className={s.noField} />
    );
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
