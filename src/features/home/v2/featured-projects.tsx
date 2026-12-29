import Image from "next/image";
import Link from "next/link";
import {
  getFeaturedProjects,
  getField,
  getFields,
  getMap,
  getPage,
  getProjects,
} from "@/content";
import type { Project } from "@/content";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { fieldDrawings } from "@/components/brand/fields";
import { MandalaVividArt } from "@/components/brand/art/mandala-vivid";
import w from "@/components/brand/wipe.module.css";
import { Drift } from "../motion/drift";
import { SectionMotion } from "../motion/section-motion";
import { SpreadHeading } from "./editorial";
import { featuredPicture } from "./featured-picture";
import { NetworkMap } from "./network-map";
import s from "./projects.module.css";

/** The cards stand at three depths, the middle one nearest. */
const DEPTHS = [0.05, 0.16, 0.1];

/** Proof of concept: this project's picture is a live map of the spaces. */
const MAP_PROJECT = "ban-do-128-khong-gian-sang-tao";

const pad = (n: number) => String(n).padStart(2, "0");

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
        sizes="(min-width: 768px) 33vw, 100vw"
        className={s.art}
      />
    );
  }
  const Drawing = pick.kind === "field" ? fieldDrawings[pick.slug] : undefined;
  if (Drawing) return <Drawing className={s.art} />;
  return <MandalaVividArt className={s.art} />;
}

/** A project as one ruled line that links to its page. */
function Row({ project, lang }: { project: Project; lang: Locale }) {
  const { home } = getDictionary(lang);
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
        {project.proposed && (
          <span className={`type-kicker ${s.label} ${s.proposed}`}>
            {home.proposed}
          </span>
        )}
      </Link>
    </li>
  );
}

/**
 * Home section 6 (DESIGN.md 7.1): the three featured projects at three sizes, staggered
 * down the page, with the key events of the coming year beside the last one. Under them the
 * archive, one column per field, each a step lower than the one before.
 */
export function FeaturedProjects({ lang }: { lang: Locale }) {
  const { projects: copy } = getPage("home");
  const { statuses, groups } = getPage("projects");
  const { home } = getDictionary(lang);
  const featured = getFeaturedProjects();
  const others = getProjects().filter((project) => !project.featured);
  const events = others.filter((project) => project.kind === "event");
  const archive = getFields().flatMap((field) => {
    const items = others.filter(
      (project) =>
        project.kind === "project" && project.fields[0] === field.slug,
    );
    return items.length ? [{ field, items }] : [];
  });

  return (
    <section
      className={s.projects}
      aria-labelledby="home-projects-title"
      data-header="ivory"
    >
      <div className={`columns ${s.grid}`}>
        <SectionMotion as="div" className={s.head}>
          <span className={s.rule} data-rule aria-hidden="true" />
          <p className={`type-kicker ${s.kicker}`} data-text>
            {copy.featuredLabel}
          </p>
          <SpreadHeading
            id="home-projects-title"
            parts={copy.title}
            className={s.title}
          />
        </SectionMotion>

        <ol className={s.list}>
          {featured.map((project, i) => {
            const titleId = `featured-${project.slug}`;
            const metaId = `featured-${project.slug}-meta`;
            const isMap = project.slug === MAP_PROJECT;
            const { items: points, source } = getMap();
            return (
              <li key={project.slug}>
                <Drift by={DEPTHS[i % DEPTHS.length]}>
                  <SectionMotion as="div">
                    {/* The map takes the pointer, so it stands outside the link. */}
                    {isMap && (
                      <div className={s.picture} data-open>
                        <NetworkMap
                          points={points}
                          source={source}
                          t={home.map}
                        >
                          <Picture project={project} />
                        </NetworkMap>
                      </div>
                    )}
                    <Link
                      href={`/${lang}/du-an-su-kien/${project.slug}`}
                      className={`${w.wipe} ${s.card}`}
                      aria-labelledby={titleId}
                      aria-describedby={metaId}
                    >
                      {/* SectionMotion staggers `data-open` by 0.08s within one section; these
                        empty targets give card 2 and 3 their place in that sequence
                        (DESIGN.md 7.1: pictures open 0.08s apart). */}
                      {Array.from({ length: i }, (_, k) => (
                        <span key={k} data-open hidden aria-hidden="true" />
                      ))}
                      {!isMap && (
                        <div className={s.picture} data-open>
                          <Picture project={project} />
                        </div>
                      )}
                      <div className={s.text} data-text>
                        <span className={w.fill} />
                        <p
                          className={`type-number ${s.number}`}
                          aria-hidden="true"
                        >
                          {pad(i + 1)}
                        </p>
                        <h3
                          id={titleId}
                          className={`type-subheading ${s.name}`}
                        >
                          {project.title}
                        </h3>
                        <p id={metaId} className={s.meta}>
                          {project.fields.length > 0 && (
                            <span className="type-kicker">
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
                </Drift>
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
        </SectionMotion>

        <div className={s.archive}>
          <SectionMotion as="div">
            <h3 className={`type-subheading ${s.groupTitle}`} data-text>
              {groups.archive}
            </h3>
          </SectionMotion>
          <ul className={s.steps}>
            {archive.map(({ field, items }) => (
              <li key={field.slug}>
                <SectionMotion as="div">
                  <h4 className={`type-kicker ${s.field}`} data-text>
                    {field.code} · {field.name}
                  </h4>
                  <ul className={s.rows} data-text>
                    {items.map((project) => (
                      <Row key={project.slug} project={project} lang={lang} />
                    ))}
                  </ul>
                </SectionMotion>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
