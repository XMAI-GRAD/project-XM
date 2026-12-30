import Link from "next/link";
import w from "@/components/brand/wipe.module.css";
import {
  Enter,
  Filters,
  GroupHead,
  Labels,
  matching,
  pad,
  projectHref,
  RoundArrow,
  shownDate,
  type ProjectsViewProps,
} from "./shared";
import s from "./projects-list.module.css";

/**
 * The filters and the first two groups of Dự án & Sự kiện: the proposed 2027 events as
 * four cards, the archive as numbered rows. Pure: the filters come in as props, so the
 * same markup is the static page and the filtered one.
 */
export function ProjectsView(props: ProjectsViewProps) {
  const { lang, fields, statuses, groups, t, proposed } = props;
  const { posters, glyphs, still } = props;
  const shown = matching(props.projects, props);
  const events = shown.filter((p) => p.kind === "event");
  const archive = shown.filter((p) => p.kind === "project");

  return (
    <div className={s.view} data-header="ivory">
      <div className="columns">
        <Filters {...props} />
      </div>

      <section
        className={`columns ${s.group}`}
        aria-labelledby="projects-events"
      >
        <GroupHead id="projects-events">{groups.events}</GroupHead>
        {events.length ? (
          <Enter still={still} className={s.wide}>
            <ol className={s.events}>
              {events.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={projectHref(lang, project.slug)}
                    className={`${w.wipe} ${s.event}`}
                  >
                    <div className={s.poster} data-open>
                      {posters[project.slug]}
                    </div>
                    <div className={s.eventText}>
                      <span className={w.fill} />
                      <Labels
                        project={project}
                        statuses={statuses}
                        proposed={proposed}
                      />
                      <h3 className={`type-subheading ${s.eventTitle}`}>
                        {project.title}
                      </h3>
                      {project.subtitle && (
                        <p className={`type-body ${s.eventSubtitle}`}>
                          {project.subtitle}
                        </p>
                      )}
                      <div className={s.eventFoot}>
                        <p className={`type-body ${s.eventMeta}`}>
                          <span>
                            {project.date ? shownDate(project.date) : t.dateTbd}
                          </span>{" "}
                          <span>{project.venue ?? t.venueTbd}</span>
                        </p>
                        <RoundArrow />
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ol>
          </Enter>
        ) : (
          <p className={`type-body ${s.empty}`}>{t.empty}</p>
        )}
      </section>

      <section
        className={`columns ${s.group}`}
        aria-labelledby="projects-archive"
      >
        <GroupHead id="projects-archive">{groups.archive}</GroupHead>
        {archive.length ? (
          <ol className={`${s.wide} ${s.rows}`}>
            {archive.map((project, i) => (
              <li key={project.slug}>
                <Link
                  href={projectHref(lang, project.slug)}
                  className={`${w.wipe} ${s.row}`}
                >
                  <span className={w.fill} />
                  <span className={`type-kicker ${s.code}`}>{pad(i + 1)}</span>
                  <span className={s.glyph} aria-hidden="true">
                    {glyphs[project.fields[0] ?? ""]}
                  </span>
                  <h3 className={`type-subheading ${s.rowTitle}`}>
                    {project.title}
                    {project.subtitle && (
                      <span className={s.rowSubtitle}>
                        {" "}
                        · {project.subtitle}
                      </span>
                    )}
                  </h3>
                  <span className={s.tags}>
                    <span className="type-kicker">
                      {project.fields
                        .map(
                          (slug) =>
                            fields.find((f) => f.slug === slug)?.name ?? slug,
                        )
                        .join(" · ")}
                    </span>
                    <Labels
                      project={project}
                      statuses={statuses}
                      proposed={proposed}
                    />
                  </span>
                  <RoundArrow />
                </Link>
              </li>
            ))}
          </ol>
        ) : (
          <p className={`type-body ${s.empty}`}>{t.empty}</p>
        )}
      </section>
    </div>
  );
}
