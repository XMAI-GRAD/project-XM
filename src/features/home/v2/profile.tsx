import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { Odometer } from "@/components/brand/odometer";
import { getFields, getPage } from "@/content";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { SectionMotion } from "../motion/section-motion";
import { Diamond, SpreadHeading } from "./editorial";
import s from "./profile.module.css";

/** One numbered block: a hairline, its number in the margin, then its content. */
function Block({ n, children }: { n: number; children: ReactNode }) {
  return (
    <SectionMotion as="div" className={`columns ${s.block}`}>
      <span className={s.rule} data-rule aria-hidden="true" />
      <p className={`type-kicker ${s.n}`} aria-hidden="true" data-text>
        {String(n).padStart(2, "0")}
      </p>
      <div className={s.content}>{children}</div>
    </SectionMotion>
  );
}

/**
 * Home section 7 (DESIGN.md 7.1): who the Centre is, as five numbered blocks. The founding
 * decision, the five roofs and their fields, the operators, the six groups with the two
 * other figures, then the governance and the publications.
 */
export function Profile({ lang }: { lang: Locale }) {
  const about = getPage("about");
  const { network } = getPage("home");
  const { about: labels, home, nav } = getDictionary(lang);
  const fields = getFields();
  return (
    <section
      className={s.profile}
      aria-labelledby="home-profile-title"
      data-header="ivory"
    >
      <SectionMotion as="div" className={`columns ${s.head}`}>
        <h2
          id="home-profile-title"
          className={`type-headline ${s.title}`}
          data-unfold
        >
          {about.heading}
        </h2>
        <div className={s.intro}>
          {about.intro.map((paragraph) => (
            <p key={paragraph} className="type-body" data-text>
              {paragraph}
            </p>
          ))}
        </div>
      </SectionMotion>

      <Block n={1}>
        <h3 className={`type-headline ${s.founded}`}>
          <span data-unfold>{about.founded.decision}</span>{" "}
          <time dateTime={isoDate(about.founded.date)} data-unfold>
            {about.founded.date}
          </time>
        </h3>
        <p className={`type-body ${s.note}`} data-text>
          {about.founding}
        </p>
      </Block>

      <Block n={2}>
        <h3 className={`type-headline ${s.blockTitle}`} data-unfold>
          {about.roofs.title}
        </h3>
        <p className={`type-body ${s.note}`} data-text>
          {about.roofs.lead}
        </p>
        <ol className={s.cells}>
          {about.roofs.items.map((roof) => (
            <li key={roof.slug} data-text>
              <span className="type-subheading">{roof.name}</span>
              <span className="type-body">
                {fields.find((field) => field.roof === roof.slug)?.name}
              </span>
            </li>
          ))}
        </ol>
      </Block>

      <Block n={3}>
        <h3 className={`type-headline ${s.blockTitle}`} data-unfold>
          {about.operators.title}
        </h3>
        <ul className={s.cells}>
          {about.operators.items.map((name) => (
            <li key={name} data-text>
              <span className="type-subheading">{name}</span>
            </li>
          ))}
        </ul>
      </Block>

      <Block n={4}>
        <SpreadHeading as="h3" parts={network.title} />
        <ul className={s.names} aria-label={home.networkGroups} data-text>
          {network.groups.map((name) => (
            <Fragment key={name}>
              <li>
                {name} <Diamond className={s.dot} />
              </li>{" "}
            </Fragment>
          ))}
        </ul>
        <dl className={s.figures}>
          {network.figures.slice(1).map((figure) => (
            <div key={figure.label}>
              <dt className="type-body" data-text>
                {figure.label}
              </dt>
              <dd className={`type-number ${s.figure}`} data-roll>
                <Odometer value={figure.value} />
              </dd>
            </div>
          ))}
        </dl>
      </Block>

      <Block n={5}>
        <h3 className={`type-headline ${s.blockTitle}`} data-unfold>
          {about.governance.title}
        </h3>
        <p className={`type-body ${s.note}`} data-text>
          {about.governance.lead}
        </p>
        <ul className={s.cells}>
          {about.governance.bodies.map((name) => (
            <li key={name} data-text>
              <span className="type-subheading">{name}</span>
              <span className="type-body">{labels.membersPending}</span>
            </li>
          ))}
          {about.downloads.map((item) => (
            <li key={item.label} data-text>
              {item.file ? (
                <a className="type-subheading" href={item.file} download>
                  {item.label}
                </a>
              ) : (
                <span className="type-subheading">{item.label}</span>
              )}
              <span className="type-body">
                {item.pages} {labels.pages}
                {!item.file && ` · ${labels.comingSoon}`}
              </span>
            </li>
          ))}
        </ul>
        <Link
          href={`/${lang}/gioi-thieu`}
          className={`type-subheading ${s.more}`}
          data-text
        >
          {nav.about}
        </Link>
      </Block>
    </section>
  );
}

/** "27/9/2024" as "2024-09-27". */
function isoDate(date: string) {
  const [day, month, year] = date.split("/");
  return [year, month.padStart(2, "0"), day.padStart(2, "0")].join("-");
}
