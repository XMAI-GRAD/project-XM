import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { getField, getPage, type PhotoSource, type Project } from "@/content";
import { FieldStar, type ArtComponent } from "@/features/home/art";
import { fieldArt } from "@/features/home/v2/field-art";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { Registration } from "./registration";
import { shownDate } from "./shared";
import s from "./projects.module.css";

/** A project's mark and accent: its first field's, or the star for one with none. */
function projectArt(project: Pick<Project, "fields">): {
  Art: ArtComponent;
  tone: string;
} {
  const art = fieldArt[project.fields[0] ?? ""];
  return art ?? { Art: FieldStar, tone: "frosted" };
}

/** Who made the photo behind a halftone. A licensed one, from the web, is on theme only,
    and its license asks us to say that we changed it. */
function Credit({
  source: { title, author, url, license },
  t,
}: {
  source: PhotoSource;
  t: { photoCredit: string; photoOnTheme: string; photoChanged: string };
}) {
  return (
    <p className={s.credit}>
      {license ? t.photoOnTheme : t.photoCredit}{" "}
      {url ? <a href={url}>{title}</a> : title}
      {author && `, ${author}`}
      {license && (
        <>
          , <a href={license.url}>{license.name}</a> {t.photoChanged}
        </>
      )}
    </p>
  );
}

/**
 * A project or event (SPEC Part 1, Screens → detail). Its header is the Fyrtel
 * announcement layout: the field's mark on its accent, the kind and status, the
 * title and subtitle, then the facts (dates, venue, fields, partners). Events add
 * their schedule and the registration. Then the body and the gallery. What the brief
 * doesn't give yet shows as "sắp có" on an event and is left out on a project, never
 * invented.
 */
export function ProjectDetail({
  lang,
  project,
}: {
  lang: Locale;
  project: Project;
}) {
  const page = getPage("projects");
  const { projects: t, home } = getDictionary(lang);
  const { Art, tone } = projectArt(project);
  const fields = project.fields.map((slug) => getField(slug)?.name ?? slug);
  // Only an event still waits for its date and venue; a project leaves the row out.
  const isEvent = project.kind === "event";
  const dates =
    project.date && project.endDate
      ? `${shownDate(project.date)} – ${shownDate(project.endDate)}`
      : project.date
        ? shownDate(project.date)
        : isEvent && t.dateTbd;
  const venue = project.venue ?? (isEvent && t.venueTbd);
  const body = [
    ...(project.summary ? [project.summary] : []),
    ...(project.body ?? []),
  ];

  return (
    <article className={s.detail}>
      <Link href={`/${lang}/du-an-su-kien`} className={s.back}>
        <span aria-hidden="true">←</span> {t.back}
      </Link>

      <header className={`${s.announce} ${s[tone]}`}>
        <div className={s.announceMark} aria-hidden="true">
          <Art />
        </div>
        <div className={s.announceText}>
          <p className={s.kicker}>
            {isEvent ? t.event : t.project} ·{" "}
            {project.proposed ? `${home.proposed} · ` : ""}
            {page.statuses[project.status]}
          </p>
          <h1 className={s.announceTitle}>{project.title}</h1>
          {project.subtitle && (
            <p className={s.announceSubtitle}>{project.subtitle}</p>
          )}
        </div>
        <dl className={s.facts}>
          {dates && (
            <div>
              <dt>{t.date}</dt>
              <dd>{dates}</dd>
            </div>
          )}
          {venue && (
            <div>
              <dt>{t.venue}</dt>
              <dd>{venue}</dd>
            </div>
          )}
          {fields.length > 0 && (
            <div>
              <dt>{t.fields}</dt>
              <dd>{fields.join(" · ")}</dd>
            </div>
          )}
          {project.partners?.length ? (
            <div>
              <dt>{t.partners}</dt>
              <dd>{project.partners.join(" · ")}</dd>
            </div>
          ) : null}
        </dl>
      </header>

      {isEvent && (
        <section className={s.detailBlock} aria-labelledby="detail-schedule">
          <h2 id="detail-schedule" className={s.blockTitle}>
            {t.schedule}
          </h2>
          {project.schedule?.length ? (
            <ol className={s.schedule}>
              {project.schedule.map((slot) => (
                <li key={`${slot.time}${slot.title}`}>
                  <span className={s.slotTime}>{slot.time}</span>
                  <span>{slot.title}</span>
                </li>
              ))}
            </ol>
          ) : (
            <p className={s.pending}>{t.scheduleTbd}</p>
          )}
          <Registration t={t} />
        </section>
      )}

      <section className={s.detailBlock} aria-labelledby="detail-about">
        <h2 id="detail-about" className={s.blockTitle}>
          {t.about}
        </h2>
        {body.length || project.sections?.length ? (
          <div className={s.body}>
            {body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {project.sections?.map(({ title, body: text }) => (
              <Fragment key={title}>
                <h3 className={s.sectionTitle}>{title}</h3>
                <p>{text}</p>
              </Fragment>
            ))}
          </div>
        ) : (
          <p className={s.pending}>{t.bodyTbd}</p>
        )}
      </section>

      <section className={s.detailBlock} aria-labelledby="detail-gallery">
        <h2 id="detail-gallery" className={s.blockTitle}>
          {t.gallery}
        </h2>
        {project.images.length ? (
          <ul className={s.gallery}>
            {project.images.map((photo) => (
              <li key={photo.src}>
                <Image
                  src={photo.src}
                  width={photo.width}
                  height={photo.height}
                  alt={photo.alt}
                  sizes="(max-width: 900px) 100vw, 33vw"
                  unoptimized // halftones: never resized
                />
                {photo.source && <Credit source={photo.source} t={t} />}
              </li>
            ))}
          </ul>
        ) : (
          <p className={s.pending}>{t.galleryTbd}</p>
        )}
      </section>
    </article>
  );
}
