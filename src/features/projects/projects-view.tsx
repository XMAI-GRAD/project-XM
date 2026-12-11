import Link from "next/link";
import type { Project, Status } from "@/content/types";
import { FieldStar, type ArtComponent } from "@/features/home/art";
import { fieldArt } from "@/features/home/v2/field-art";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import s from "./projects.module.css";

export interface FieldInfo {
  slug: string;
  code: string;
  name: string;
}

export interface ProjectsViewProps {
  lang: Locale;
  projects: Project[];
  fields: FieldInfo[];
  statuses: Record<Status, string>;
  groups: { events: string; archive: string };
  t: Dictionary["projects"];
  proposed: string;
  /** The filters in force, already checked against the known values. */
  field: string | null;
  status: Status | null;
}

/** A project's mark and accent: its first field's, or the star for one with none. */
export function projectArt(project: Pick<Project, "fields">): {
  Art: ArtComponent;
  tone: string;
} {
  const art = fieldArt[project.fields[0] ?? ""];
  return art ?? { Art: FieldStar, tone: "frosted" };
}

/**
 * The filters and the first two groups of Dự án & Sự kiện: the proposed 2027 events as
 * Fyrtel announcement cards, and the archive as "The Dots" big rows (the archive has
 * no dates or photos yet, which year cards would need). Pure: the filters come in as
 * props, so the same markup is the static page and the filtered one.
 */
export function ProjectsView(props: ProjectsViewProps) {
  const { lang, projects, fields, statuses, groups, t, proposed } = props;
  const { field, status } = props;
  const shown = projects.filter(
    (p) =>
      (!field || p.fields.includes(field)) && (!status || p.status === status),
  );
  const events = shown.filter((p) => p.kind === "event");
  const archive = shown.filter((p) => p.kind === "project");
  const fieldName = (slug: string) =>
    fields.find((f) => f.slug === slug)?.name ?? slug;

  // A filter link keeps the other filter.
  const href = (next: { field?: string | null; status?: string | null }) => {
    const query = new URLSearchParams();
    const f = next.field === undefined ? field : next.field;
    const st = next.status === undefined ? status : next.status;
    if (f) query.set("linh-vuc", f);
    if (st) query.set("trang-thai", st);
    const q = query.toString();
    return `/${lang}/du-an-su-kien${q ? `?${q}` : ""}`;
  };
  const pill = (label: string, to: string, current: boolean) => (
    <li key={to}>
      <Link
        href={to}
        scroll={false}
        className={s.pill}
        aria-current={current ? "true" : undefined}
      >
        {label}
      </Link>
    </li>
  );

  return (
    <div className={s.view}>
      <nav className={s.filters} aria-label={t.filters}>
        <div className={s.filterRow}>
          <p className={s.filterLabel}>{t.byField}</p>
          <ul className={s.pills}>
            {pill(t.all, href({ field: null }), !field)}
            {fields.map((f) =>
              pill(f.name, href({ field: f.slug }), field === f.slug),
            )}
          </ul>
        </div>
        <div className={s.filterRow}>
          <p className={s.filterLabel}>{t.byStatus}</p>
          <ul className={s.pills}>
            {pill(t.all, href({ status: null }), !status)}
            {(Object.keys(statuses) as Status[]).map((key) =>
              pill(statuses[key], href({ status: key }), status === key),
            )}
          </ul>
        </div>
      </nav>

      <section className={s.group} aria-labelledby="projects-events">
        <h2 id="projects-events" className={s.groupTitle}>
          {groups.events}
        </h2>
        {events.length ? (
          <ol className={s.events}>
            {events.map((project) => {
              const { Art, tone } = projectArt(project);
              return (
                <li key={project.slug}>
                  <Link
                    href={`/${lang}/du-an-su-kien/${project.slug}`}
                    className={`${s.event} ${s[tone]}`}
                    data-wipe
                  >
                    <span className={s.fill} aria-hidden="true" data-fill />
                    <span className={s.eventMark} aria-hidden="true">
                      <Art />
                    </span>
                    <span className={s.kicker}>
                      {project.proposed ? `${proposed} · ` : ""}
                      {statuses[project.status]}
                    </span>
                    <span className={s.eventTitle}>{project.title}</span>
                    {project.subtitle && (
                      <span className={s.eventSubtitle}>
                        {project.subtitle}
                      </span>
                    )}
                    <span className={s.eventMeta}>
                      <span>{project.date ?? t.dateTbd}</span>
                      <span>{project.venue ?? t.venueTbd}</span>
                    </span>
                    <span className={s.arrow} aria-hidden="true">
                      →
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        ) : (
          <p className={s.empty}>{t.empty}</p>
        )}
      </section>

      <section className={s.group} aria-labelledby="projects-archive">
        <h2 id="projects-archive" className={s.groupTitle}>
          {groups.archive}
        </h2>
        {archive.length ? (
          <ol className={s.rows}>
            {archive.map((project, i) => {
              const { tone } = projectArt(project);
              return (
                <li key={project.slug}>
                  <Link
                    href={`/${lang}/du-an-su-kien/${project.slug}`}
                    className={`${s.row} ${s[tone]}`}
                    data-wipe
                  >
                    <span className={s.fill} aria-hidden="true" data-fill />
                    <span className={s.rowCode}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={s.rowTitle}>
                      {project.title}
                      {project.subtitle && (
                        <span className={s.rowSubtitle}>
                          {" "}
                          · {project.subtitle}
                        </span>
                      )}
                    </span>
                    <span className={s.rowTags}>
                      {project.fields.map((slug) => (
                        <span key={slug} className={s.tag}>
                          {fieldName(slug)}
                        </span>
                      ))}
                      <span className={s.tag}>{statuses[project.status]}</span>
                    </span>
                    <span className={s.arrow} aria-hidden="true">
                      →
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        ) : (
          <p className={s.empty}>{t.empty}</p>
        )}
      </section>
    </div>
  );
}
