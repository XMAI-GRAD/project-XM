import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { getFeaturedProjects, getField, getPage, getProjects } from "@/content";
import type { Project } from "@/content";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { fieldDrawings } from "@/components/brand/fields";
import { MandalaVividArt } from "@/components/brand/art/mandala-vivid";
import w from "@/components/brand/wipe.module.css";
import { SectionMotion } from "../motion/section-motion";
import { featuredPicture } from "./featured-picture";
import { fieldTone } from "./field-tone";
import s from "./projects.module.css";

function Picture({ project }: { project: Project }) {
  const pick = featuredPicture(project);
  if (pick.kind === "photo") {
    const { photo } = pick;
    return (
      <Image
        src={photo.src}
        width={photo.width}
        height={photo.height}
        alt={photo.alt}
        sizes="(min-width: 768px) 30vw, 100vw"
        className={s.art}
      />
    );
  }
  const Drawing = pick.kind === "field" ? fieldDrawings[pick.slug] : undefined;
  if (Drawing) return <Drawing className={s.drawing} />;
  return <MandalaVividArt className={s.drawing} />;
}

/** An event as one ruled line that links to its page. The heading says it is proposed. */
function Row({ project, lang }: { project: Project; lang: Locale }) {
  return (
    <li>
      <Link
        href={`/${lang}/du-an-su-kien/${project.slug}`}
        className={`${w.wipe} ${s.row}`}
      >
        <span className={w.fill} />
        <span>
          {project.title}
          {project.subtitle && (
            <span className={s.sub}>{project.subtitle}</span>
          )}
        </span>
      </Link>
    </li>
  );
}

/**
 * Home section 6 (DESIGN.md 7.1): the three featured projects as equal framed
 * cards in one row, then the key events of the coming year and a link to Dự án & Sự kiện,
 * which has the archive.
 */
export function FeaturedProjects({ lang }: { lang: Locale }) {
  const { projects: copy } = getPage("home");
  const { statuses, groups } = getPage("projects");
  const { home } = getDictionary(lang);
  const featured = getFeaturedProjects();
  const events = getProjects().filter(
    (project) => project.kind === "event" && !project.featured,
  );

  return (
    <section
      className={s.projects}
      aria-labelledby="home-projects-title"
      data-header="ivory"
    >
      <div className={`columns ${s.grid}`}>
        <SectionMotion as="div" className={s.head}>
          <p className={`type-kicker ${s.kicker}`} data-text>
            {copy.featuredLabel}
          </p>
          <h2
            id="home-projects-title"
            className={`type-headline ${s.title}`}
            data-unfold
          >
            {copy.title.join(" ")}
          </h2>
        </SectionMotion>

        <ol className={s.list}>
          {featured.map((project, i) => {
            const titleId = `featured-${project.slug}`;
            const metaId = `featured-${project.slug}-meta`;
            return (
              <li key={project.slug}>
                <SectionMotion as="div" className={s.frame}>
                  <Link
                    href={`/${lang}/du-an-su-kien/${project.slug}`}
                    className={`${w.wipe} ${s.card} ${s[fieldTone(project.fields[0] ?? "")]}`}
                    aria-labelledby={titleId}
                    aria-describedby={metaId}
                  >
                    {/* SectionMotion staggers `data-open` by 0.08s within one section; these
                        empty targets give card 2 and 3 their place in that sequence
                        (DESIGN.md 7.1: pictures open 0.08s apart). */}
                    {Array.from({ length: i }, (_, k) => (
                      <span key={k} data-open hidden aria-hidden="true" />
                    ))}
                    <div className={s.picture} data-open>
                      <Picture project={project} />
                    </div>
                    <div className={s.text} data-text>
                      <span className={w.fill} />
                      <h3 id={titleId} className={`type-subheading ${s.name}`}>
                        {(project.titleLines ?? [project.title]).map(
                          (line, k) => (
                            <Fragment key={line}>
                              {k > 0 && " "}
                              <span className={s.line}>{line}</span>
                            </Fragment>
                          ),
                        )}
                      </h3>
                      <p id={metaId} className={s.meta}>
                        {project.fields.length > 0 && (
                          <span className={`type-kicker ${s.field}`}>
                            {project.fields
                              .map((slug) => getField(slug)?.name)
                              .join(" · ")}
                          </span>
                        )}
                        <span
                          className={`type-kicker ${s.label}`}
                          data-status={project.status}
                        >
                          {statuses[project.status]}
                        </span>
                        {project.proposed && (
                          <span
                            className={`type-kicker ${s.label} ${s.proposed}`}
                          >
                            {home.proposed}
                          </span>
                        )}
                      </p>
                    </div>
                  </Link>
                </SectionMotion>
              </li>
            );
          })}
        </ol>

        <SectionMotion as="div" className={s.events}>
          <h3 className={`type-subheading ${s.groupTitle}`} data-text>
            {groups.events}
          </h3>
          <ul className={s.rows} data-text>
            {events.map((project) => (
              <Row key={project.slug} project={project} lang={lang} />
            ))}
          </ul>
          <Link
            href={`/${lang}/du-an-su-kien`}
            className={`type-body ${s.seeAll}`}
            data-text
          >
            {home.seeAllProjects}
          </Link>
        </SectionMotion>
      </div>
    </section>
  );
}
