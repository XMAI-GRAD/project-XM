import Link from "next/link";
import type { CSSProperties } from "react";
import { getFeaturedProjects, getField, getFields, getPage } from "@/content";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { fieldArt } from "./field-art";
import { ProjectsMotion } from "./projects-motion";
import s from "./projects.module.css";

/** Each featured card's ground, in order (plan D5). */
const cardTones = ["red", "gold", "frosted"] as const;

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Home section 4 (plan: Home 4). The section title, set across the page, holds while a
 * strip of the five fields' marks scrolls up over it; where the strip covers it, it
 * shows in outline (the "The Dots" PLAYGROUND). Then the three featured projects stack
 * as sticky cards, each keeping its tab in view.
 */
export function FeaturedProjects({ lang }: { lang: Locale }) {
  const { projects: copy } = getPage("home");
  const { statuses } = getPage("projects");
  const { home } = getDictionary(lang);
  const featured = getFeaturedProjects();
  // The viewBox reaches 46 units above the caps and 22 below the baseline, so stacked
  // Vietnamese marks (Ỗ, Ố) and the dot below (Ạ, Ụ) sit inside the box.
  const viewBox = "0 -46 1000 184";
  const title = (
    <text x="0" y="116" textLength="1000" lengthAdjust="spacingAndGlyphs">
      {copy.title}
    </text>
  );

  return (
    <section
      className={s.projects}
      aria-labelledby="home-projects-title"
      data-header="dark"
    >
      <h2 id="home-projects-title" className="sr-only">
        {copy.title}
      </h2>
      <ProjectsMotion className={s.intro}>
        <div className={s.giant} data-giant>
          <svg viewBox={viewBox} aria-hidden="true" focusable="false">
            {title}
          </svg>
        </div>
        <div className={s.strip} data-header="light" data-strip>
          {getFields().map((field) => {
            const art = fieldArt[field.slug];
            if (!art) return null;
            const { Art, tone } = art;
            return (
              <div key={field.slug} className={`${s.panel} ${s[tone]}`}>
                <Art className={s.panelArt} />
              </div>
            );
          })}
          <svg
            className={s.outline}
            viewBox={viewBox}
            aria-hidden="true"
            focusable="false"
            data-outline
          >
            {title}
          </svg>
        </div>
      </ProjectsMotion>

      <ol className={s.stack}>
        {featured.map((project, i) => (
          <li
            key={project.slug}
            className={`${s.card} ${s[cardTones[i % cardTones.length]]}`}
            style={{ "--i": i } as CSSProperties}
            data-header={i === 0 ? "dark" : "light"}
          >
            <div className={s.tab}>
              <span>{copy.featuredLabel}</span>
              <span>
                {pad(i + 1)} / {pad(featured.length)}
              </span>
            </div>
            <div className={s.cardBody}>
              <h3 className={s.cardTitle}>{project.title}</h3>
              <div className={s.cardInfo}>
                <p className={s.status}>
                  {statuses[project.status]}
                  {project.proposed && <> · {home.proposed}</>}
                </p>
                {project.subtitle && (
                  <p className={s.subtitle}>{project.subtitle}</p>
                )}
                {project.fields.length > 0 && (
                  <ul className={s.cardFields}>
                    {project.fields.map((slug) => (
                      <li key={slug}>{getField(slug)?.longName}</li>
                    ))}
                  </ul>
                )}
                <Link
                  href={`/${lang}/du-an-su-kien/${project.slug}`}
                  className={s.cta}
                >
                  {home.viewProject} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
