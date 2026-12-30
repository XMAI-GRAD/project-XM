import Image from "next/image";
import { LogoCompactArt } from "@/components/brand/art/logo-compact";
import { MandalaVividArt } from "@/components/brand/art/mandala-vivid";
import { YearBadgeAmberArt } from "@/components/brand/art/year-badge-amber";
import { YearBadgeBlueArt } from "@/components/brand/art/year-badge-blue";
import { YearBadgeGreenArt } from "@/components/brand/art/year-badge-green";
import { YearBadgeRedArt } from "@/components/brand/art/year-badge-red";
import { UnitLockup } from "@/components/site-footer/unit-lockup";
import { getPage, type Content } from "@/content";
import type { Locale } from "@/i18n/config";
import { getDictionary, type Dictionary } from "@/i18n/dictionaries";
import { AboutMotion } from "./about-motion";
import s from "./about.module.css";

type About = Content["about"];
type Labels = Dictionary["about"];

// Keep the four print colors and use cobalt for the two previously unmarked years.
function yearBadge(year: string) {
  switch (year) {
    case "2019":
      return YearBadgeRedArt;
    case "2023":
      return YearBadgeGreenArt;
    case "2025":
      return YearBadgeAmberArt;
    default:
      return YearBadgeBlueArt;
  }
}

function Timeline({ timeline }: { timeline: About["timeline"] }) {
  return (
    <section
      className={`columns ${s.timeline}`}
      aria-labelledby="about-timeline"
    >
      <h2 id="about-timeline" className={`type-headline ${s.full}`}>
        {timeline.title}
      </h2>
      <ol className={s.years} data-years>
        {timeline.items.map(({ year, body }, i) => {
          const Badge = yearBadge(year);
          return (
            <li key={year} className={s.stop} data-stop>
              {i < timeline.items.length - 1 && (
                <svg
                  className={s.connector}
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    className={s.bend}
                    data-bend
                    d="M0 0H27Q50 0 50 24V76Q50 100 73 100H100"
                  />
                  <path className={s.down} data-down d="M50 0V100" />
                </svg>
              )}
              <div className={s.badge} data-badge={year}>
                <Badge />
                <time className="type-number" dateTime={year}>
                  {year}
                </time>
              </div>
              <p className={`type-body ${s.yearBody}`}>{body}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function Publication({
  item,
  t,
}: {
  item: About["downloads"][number];
  t: Labels;
}) {
  const href = item.driveUrl ?? item.file;
  const details = (
    <>
      <span className="type-subheading">{item.label}</span>
      <span className="type-body">{item.description}</span>
      <span className={`type-kicker ${s.meta}`}>
        {t.pdf}
        {!href && ` · ${t.comingSoon}`}
      </span>
    </>
  );
  return href ? (
    <a
      className={s.download}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {details}
      <span className="sr-only">{t.newTab}</span>
    </a>
  ) : (
    <span className={s.download} aria-disabled="true">
      {details}
    </span>
  );
}

function Operators({
  operators,
  t,
}: {
  operators: About["operators"];
  t: Labels;
}) {
  return (
    <section className="columns" aria-labelledby="about-operators">
      <div className={s.operators} data-header="cobalt">
        <h2 id="about-operators" className="type-headline">
          {operators.title}
        </h2>
        <div className={s.lockup}>
          <LogoCompactArt className={s.lockupLogo} />
          <span className={s.slash} aria-hidden="true">
            /
          </span>
          <UnitLockup
            units={operators.items.map((o) => o.name)}
            className={s.lockupUnits}
          />
        </div>
        <ul className={s.operatorList}>
          {operators.items.map(({ name, image }) => (
            <li key={name}>
              <div className={s.building}>
                <Image {...image} alt={image.alt} unoptimized />
              </div>
              <p className="type-body">{name}</p>
            </li>
          ))}
        </ul>
        <details className={`type-body ${s.credits}`}>
          <summary className="type-kicker">{t.credits}</summary>
          <ul>
            {operators.items.map(({ name, credit, source, license, image }) => (
              <li key={name}>
                {name} · {source !== image.src && t.adapted}{" "}
                <a href={source}>{credit}</a>
                {license && (
                  <>
                    {" "}
                    · <a href={license}>{t.license}</a>
                  </>
                )}
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}

export function AboutPage({ lang }: { lang: Locale }) {
  const page = getPage("about");
  const { about: t } = getDictionary(lang);
  return (
    <AboutMotion className={s.page}>
      <section
        className={`columns ${s.opening}`}
        aria-labelledby="about-heading"
      >
        <div className={s.copy}>
          <h1 id="about-heading" className={`type-page-title ${s.heading}`}>
            {page.heading.map((line) => (
              <span className={s.line} key={line}>
                <span data-line>{line}</span>{" "}
              </span>
            ))}
          </h1>
          <p className={`type-subheading ${s.lead}`} data-reveal>
            {page.founding}
          </p>
          <div className={`type-body ${s.intro}`} data-reveal>
            {page.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <MandalaVividArt className={s.mandala} data-mandala />
      </section>

      <Timeline timeline={page.timeline} />

      <section
        className={`columns ${s.governance}`}
        aria-labelledby="about-governance"
      >
        <div className={s.govIntro}>
          <h2 id="about-governance" className="type-headline">
            {page.governance.title.map((line) => (
              <span key={line}>{line} </span>
            ))}
          </h2>
          <p className="type-body">{page.governance.lead}</p>
        </div>
        <div className={s.govRows}>
          {page.governance.bodies.map((body) => (
            <div key={body} className={s.govRow}>
              <h3 className="type-subheading">{body}</h3>
              <p className="type-body">{t.membersPending}</p>
            </div>
          ))}
          <div className={s.govRow}>
            <h3 className="type-subheading">{t.downloads}</h3>
            <ul className={s.downloads}>
              {page.downloads.map((download) => (
                <li key={download.label}>
                  <Publication item={download} t={t} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Operators operators={page.operators} t={t} />
    </AboutMotion>
  );
}
