import Image from "next/image";
import Link from "next/link";
import { getFeaturedProjects, getField, getPage } from "@/content";
import type { Project } from "@/content";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { fieldDrawings } from "@/components/brand/fields";
import { MandalaVividArt } from "@/components/brand/art/mandala-vivid";
import w from "@/components/brand/wipe.module.css";
import { Drift } from "../motion/drift";
import { SectionMotion } from "../motion/section-motion";
import { featuredPicture } from "./featured-picture";
import s from "./projects.module.css";

/** The cards stand at three depths, the middle one nearest. */
const DEPTHS = [0.05, 0.16, 0.1];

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

/**
 * Home section 3: the three featured projects as cards in a row. Each card is one link;
 * its picture opens from the bottom and its text fills on hover or focus (wipe).
 */
export function FeaturedProjects({ lang }: { lang: Locale }) {
  const { projects: copy } = getPage("home");
  const { statuses } = getPage("projects");
  const { home } = getDictionary(lang);
  const featured = getFeaturedProjects();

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
          <h2
            id="home-projects-title"
            className={`type-headline ${s.title}`}
            data-text
          >
            {copy.title}
          </h2>
        </SectionMotion>

        <ol className={s.list}>
          {featured.map((project, i) => {
            const titleId = `featured-${project.slug}`;
            const metaId = `featured-${project.slug}-meta`;
            return (
              <li key={project.slug}>
                <Drift by={DEPTHS[i % DEPTHS.length]}>
                  <SectionMotion as="div">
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
                      <div className={s.picture} data-open>
                        <Picture project={project} />
                      </div>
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
      </div>
    </section>
  );
}
