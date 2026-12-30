import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import type { Project, Status } from "@/content/types";
import { SectionMotion } from "@/features/home/motion/section-motion";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import s from "./shared.module.css";

/** The small parts of Dự án & Sự kiện. No drawing is imported here: this file is also in
    the client bundle, so drawings come in as nodes (see art.tsx). */

export interface FieldInfo {
  slug: string;
  code: string;
  name: string;
}

export interface Filter {
  field: string | null;
  status: Status | null;
}

export interface ProjectsViewProps extends Filter {
  lang: Locale;
  projects: Project[];
  fields: FieldInfo[];
  statuses: Record<Status, string>;
  groups: { events: string; archive: string };
  t: Dictionary["projects"];
  proposed: string;
  /** Drawings by field slug; `none` for a project with no field. */
  posters: Record<string, ReactNode>;
  glyphs: Record<string, ReactNode>;
  /** The visitor has changed a filter: show the list at once, with no entrance. */
  still?: boolean;
}

/** 2026-05-12 as a Vietnamese reader writes it: 12/05/2026. */
export const shownDate = (date: string) => date.split("-").reverse().join("/");

export const pad = (n: number) => String(n).padStart(2, "0");

export const projectHref = (lang: Locale, slug: string) =>
  `/${lang}/du-an-su-kien/${slug}`;

export const matching = (projects: Project[], { field, status }: Filter) =>
  projects.filter(
    (p) =>
      (!field || p.fields.includes(field)) && (!status || p.status === status),
  );

/** A block with an entrance, or a plain one once the visitor filters. */
export function Enter({
  still,
  ...props
}: { still?: boolean } & ComponentProps<"div">) {
  return still ? <div {...props} /> : <SectionMotion as="div" {...props} />;
}

export function GroupHead({
  id,
  className = "",
  children,
}: {
  id: string;
  className?: string;
  children: string;
}) {
  return (
    <SectionMotion as="div" className={`${s.head} ${className}`}>
      <span className={s.rule} data-rule aria-hidden="true" />
      <h2 id={id} className={`type-headline ${s.headTitle}`} data-unfold>
        {children}
      </h2>
    </SectionMotion>
  );
}

/** The two rows of filter pills. A link keeps the other filter. */
export function Filters({
  lang,
  field,
  status,
  fields,
  statuses,
  t,
}: Pick<
  ProjectsViewProps,
  "lang" | "field" | "status" | "fields" | "statuses" | "t"
>) {
  const href = (next: Partial<Record<"field" | "status", string | null>>) => {
    const query = new URLSearchParams();
    const f = next.field === undefined ? field : next.field;
    const st = next.status === undefined ? status : next.status;
    if (f) query.set("linh-vuc", f);
    if (st) query.set("trang-thai", st);
    const q = query.toString();
    return `/${lang}/du-an-su-kien${q ? `?${q}` : ""}`;
  };
  const pill = (label: string, to: string, current: boolean) => (
    <li key={label}>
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
    <nav className={s.filters} aria-label={t.filters}>
      <div className={s.filterRow}>
        <p className={`type-kicker ${s.filterLabel}`}>{t.byField}</p>
        <ul className={s.pills}>
          {pill(t.all, href({ field: null }), !field)}
          {fields.map((f) =>
            pill(f.name, href({ field: f.slug }), field === f.slug),
          )}
        </ul>
      </div>
      <div className={s.filterRow}>
        <p className={`type-kicker ${s.filterLabel}`}>{t.byStatus}</p>
        <ul className={s.pills}>
          {pill(t.all, href({ status: null }), !status)}
          {(Object.keys(statuses) as Status[]).map((key) =>
            pill(statuses[key], href({ status: key }), status === key),
          )}
        </ul>
      </div>
    </nav>
  );
}

/** "Dự kiến" and the status, as label pills. */
export function Labels({
  project,
  statuses,
  proposed,
}: {
  project: Project;
  statuses: Record<Status, string>;
  proposed: string;
}) {
  return (
    <span className={s.labels}>
      {project.proposed && (
        <span className={`type-kicker ${s.label} ${s.proposed}`}>
          {proposed}
        </span>
      )}{" "}
      <span className={`type-kicker ${s.label}`} data-status={project.status}>
        {statuses[project.status]}
      </span>
    </span>
  );
}

/** The round arrow button (DESIGN.md 6). Decorative: the card around it is the link. */
export function RoundArrow() {
  return (
    <span className={s.arrow} aria-hidden="true">
      <svg viewBox="0 0 16 16" width="16" height="16" focusable="false">
        <path
          d="M3 13 13 3M4.5 3H13v8.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    </span>
  );
}
