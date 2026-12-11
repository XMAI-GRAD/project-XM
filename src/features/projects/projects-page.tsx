import { Suspense } from "react";
import { WipeGroup } from "@/components/wipe-group";
import { getFields, getMedia, getPage, getProjects } from "@/content";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { FilteredProjects } from "./filtered-projects";
import { ProjectsView, type ProjectsViewProps } from "./projects-view";
import s from "./projects.module.css";

/**
 * Dự án & Sự kiện (SPEC Part 1, Screens). Two filter rows (fields, status) kept in the
 * URL, then three groups: the proposed 2027 events, the 2024–2026 archive, and the
 * media library as a "The Dots" row of cards. The filters apply to the first two; the
 * library is the Centre's media, not a project.
 */
export function ProjectsPage({ lang }: { lang: Locale }) {
  const page = getPage("projects");
  const { projects: t, home } = getDictionary(lang);
  const media = getMedia();
  const view: Omit<ProjectsViewProps, "field" | "status"> = {
    lang,
    projects: getProjects(),
    fields: getFields().map(({ slug, code, name }) => ({ slug, code, name })),
    statuses: page.statuses,
    groups: page.groups,
    t,
    proposed: home.proposed,
  };

  return (
    <article className={s.page}>
      <header className={s.intro}>
        <p className={s.introKicker}>{page.subtitle}</p>
        <h1 className={s.title}>{page.title}</h1>
      </header>

      <Suspense
        fallback={<ProjectsView {...view} field={null} status={null} />}
      >
        <FilteredProjects {...view} />
      </Suspense>

      <section
        className={`${s.group} ${s.mediaBand}`}
        data-header="dark"
        aria-labelledby="projects-media"
      >
        <h2 id="projects-media" className={s.groupTitle}>
          {page.groups.media}
        </h2>
        <WipeGroup className={s.media}>
          <li className={`${s.mediaCard} ${s.video}`} data-wipe>
            <span className={s.fill} aria-hidden="true" data-fill />
            <span className={s.kicker}>{media.video.duration}</span>
            <span className={s.mediaTitle}>{media.video.title}</span>
            {media.video.src ? (
              <video
                className={s.mediaVideo}
                src={media.video.src}
                poster={media.video.poster?.src}
                controls
                muted
                playsInline
                preload="none"
              />
            ) : (
              <span className={s.pending}>{t.videoTbd}</span>
            )}
          </li>
          {media.talks.map((talk) => (
            <li key={talk.title} className={s.mediaCard} data-wipe>
              <span className={s.fill} aria-hidden="true" data-fill />
              <span className={s.kicker}>{talk.kind}</span>
              <span className={s.mediaTitle}>{talk.title}</span>
              {talk.speakers && (
                <span className={s.mediaMeta}>{talk.speakers}</span>
              )}
              {talk.recording ? (
                <a className={s.mediaLink} href={talk.recording}>
                  {talk.title} <span aria-hidden="true">→</span>
                </a>
              ) : (
                <span className={s.pending}>{t.recordingTbd}</span>
              )}
            </li>
          ))}
        </WipeGroup>
      </section>
    </article>
  );
}
