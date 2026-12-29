import { Suspense } from "react";
import { TicketCobaltArt } from "@/components/brand/art/ticket-cobalt";
import { TicketJadeArt } from "@/components/brand/art/ticket-jade";
import { TicketVermilionArt } from "@/components/brand/art/ticket-vermilion";
import type { Locale } from "@/i18n/config";
import { libraryData, projectsData } from "./art";
import { FilteredProjects } from "./filtered-projects";
import { Opener } from "./opener";
import { ProjectsView } from "./projects-view";
import { GroupHead } from "./shared";
import { Ticket } from "./ticket";
import s from "./projects-list.module.css";

/**
 * Dự án & Sự kiện (SPEC Part 1, Screens; DESIGN.md 7.4). Two filter rows kept in the URL, then three groups: the
 * proposed 2027 events, the 2024–2026 archive, and the media library as a row of printed
 * tickets. The filters apply to the first two.
 */
export function ProjectsPage({ lang }: { lang: Locale }) {
  const view = projectsData(lang);
  const { title, media, t } = libraryData(lang);

  return (
    <article className={s.page} data-brand-page="">
      <Opener lang={lang} className={s.opener} />

      <Suspense
        fallback={<ProjectsView {...view} field={null} status={null} />}
      >
        <FilteredProjects {...view} />
      </Suspense>

      <section
        className={s.library}
        data-header="cobalt"
        aria-labelledby="projects-media"
      >
        <div className={`columns ${s.group}`}>
          <GroupHead id="projects-media" className={s.libraryHead}>
            {title}
          </GroupHead>
          <ul className={`${s.wide} ${s.media}`}>
            <Ticket
              Art={TicketJadeArt}
              kicker={media.video.duration}
              title={media.video.title}
            >
              {media.video.src ? (
                <video
                  src={media.video.src}
                  poster={media.video.poster?.src}
                  controls
                  muted
                  playsInline
                  preload="none"
                />
              ) : (
                t.videoTbd
              )}
            </Ticket>
            {media.talks.map((talk, i) => (
              <Ticket
                key={talk.title}
                Art={i % 2 === 0 ? TicketCobaltArt : TicketVermilionArt}
                kicker={talk.kind}
                title={talk.title}
                meta={talk.speakers}
              >
                {talk.recording ? (
                  <a href={talk.recording}>{talk.title}</a>
                ) : (
                  t.recordingTbd
                )}
              </Ticket>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
