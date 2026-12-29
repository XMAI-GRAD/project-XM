import { Fragment } from "react";
import { ChevronBarArt } from "@/components/brand/art/chevron-bar";
import { Divider5DiamondsArt } from "@/components/brand/art/divider-5-diamonds";
import { HalfLogoArt } from "@/components/brand/art/half-logo";
import { MandalaPastelArt } from "@/components/brand/art/mandala-pastel";
import { fieldDrawings, fieldGlyphs } from "@/components/brand/fields";
import { LazyPhotos } from "@/components/brand/lazy-photos";
import { Odometer } from "@/components/brand/odometer";
import w from "@/components/brand/wipe.module.css";
import { navItems } from "@/components/site-header/nav";
import { getFields, getPage } from "@/content";
import { Drift } from "@/features/home/motion/drift";
import { SectionMotion } from "@/features/home/motion/section-motion";
import { RichText } from "@/features/home/rich-text";
import { fieldTone } from "@/features/home/v2/field-tone";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { MoreIntro, RoofList } from "./about-motion";
import s from "./about.module.css";

function Rule() {
  return <span className={s.rule} data-rule aria-hidden="true" />;
}

function Roofs() {
  const { roofs } = getPage("about");
  const fields = getFields();
  // Content validation guarantees one field for each roof, in a different order.
  const rows = roofs.items.map((roof) => {
    const field = fields.find((f) => f.roof === roof.slug)!;
    const Glyph = fieldGlyphs[field.slug];
    return {
      slug: field.slug,
      tone: fieldTone(field.slug),
      label: (
        <>
          <span className={`type-headline ${s.roofName}`}>{roof.name}</span>
          <span className={`type-body ${s.field}`}>
            <Glyph className={s.glyph} />
            {field.name}
          </span>
        </>
      ),
    };
  });
  const First = fieldDrawings[rows[0].slug];
  return (
    <section
      className={`columns ${s.roofs}`}
      data-header="ivory"
      aria-labelledby="about-roofs"
    >
      <SectionMotion as="div" className={s.runningHead}>
        <Rule />
        <h2 className="type-kicker" id="about-roofs" data-text>
          {roofs.title}
        </h2>
        <Divider5DiamondsArt className={s.divider} />
      </SectionMotion>
      <RoofList rows={rows} first={<First />} />
    </section>
  );
}

/** Giới thiệu, DESIGN.md §7.2. The first field poster is part of the server markup. */
export function AboutPage({ lang }: { lang: Locale }) {
  const page = getPage("about");
  const { about: t, nav } = getDictionary(lang);
  const chapter = navItems(lang, nav).find((item) => item.key === "about")!;
  const [intro, ...more] = page.intro;

  return (
    <article className={s.page} data-brand-page="">
      <LazyPhotos />
      <SectionMotion
        className={s.opening}
        data-header="ivory"
        aria-labelledby="about-heading"
      >
        <div className={`columns ${s.opener}`}>
          <div className={s.runningHead}>
            <Rule />
            <span className="type-kicker" data-text>
              {chapter.label}
            </span>
            <span className="type-kicker" data-text>
              {getPage("site").designation}
            </span>
          </div>
          <h1
            id="about-heading"
            className={`type-page-title ${s.title}`}
            data-unfold
          >
            {page.heading.split("\n").map((line, index) => (
              <Fragment key={line}>
                {index > 0 && " "}
                <span data-line={index}>{line}</span>
              </Fragment>
            ))}
          </h1>
          <Drift className={s.seal} exit by={-0.1}>
            <MandalaPastelArt data-wave />
          </Drift>
          <div className={`type-body ${s.intro}`} data-text>
            <p>{intro}</p>
            {more.length > 0 && (
              <MoreIntro readMore={t.readMore} readLess={t.readLess}>
                {more.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </MoreIntro>
            )}
          </div>
          <span
            className={`type-kicker ${s.chapter}`}
            aria-hidden="true"
            data-text
          >
            <ChevronBarArt />
            {chapter.number}
          </span>
        </div>
      </SectionMotion>

      <SectionMotion
        className={s.founding}
        data-header="cobalt"
        aria-labelledby="about-founding"
      >
        <div className={`columns ${s.foundingGrid}`}>
          <div className={s.museum} data-open aria-hidden="true" />
          <div className={s.statement}>
            <Rule />
            <h2 id="about-founding" className="type-kicker" data-text>
              {t.founding}
            </h2>
            <p className="type-body" data-text>
              <RichText text={page.founding} />
            </p>
          </div>
        </div>
      </SectionMotion>

      <section
        className={`columns ${s.timeline}`}
        data-header="ivory"
        aria-labelledby="about-timeline"
      >
        <SectionMotion as="div" className={s.timelineHead}>
          <h2 id="about-timeline" className="type-headline" data-unfold>
            {page.timeline.title}
          </h2>
        </SectionMotion>
        <MandalaPastelArt className={s.timelineSeal} />
        <ol className={s.years}>
          {page.timeline.items.map(({ year, body }) => (
            <li key={year}>
              <SectionMotion as="div" className={s.yearRow}>
                <Rule />
                <span className="type-number" data-roll>
                  <Odometer value={year} />
                </span>
                <p className="type-body" data-text>
                  {body}
                </p>
              </SectionMotion>
            </li>
          ))}
        </ol>
      </section>

      <Roofs />

      <section
        className={`columns ${s.structure}`}
        data-header="ivory"
        aria-labelledby="about-governance"
      >
        <SectionMotion as="div" className={s.structureIntro}>
          <Rule />
          <h2 id="about-governance" className="type-headline" data-unfold>
            {page.governance.title}
          </h2>
        </SectionMotion>
        <ul className={s.bodies}>
          {page.governance.bodies.map((body) => (
            <li key={body}>
              <SectionMotion as="div" className={s.bodyRow}>
                <Rule />
                <p className="type-subheading" data-text>
                  {body}
                </p>
              </SectionMotion>
            </li>
          ))}
        </ul>
        <SectionMotion as="div" className={s.publications}>
          <h3 className="type-kicker" data-text>
            {t.downloads}
          </h3>
          <ul className={s.cards}>
            {page.downloads.map(({ label, pages, file }) => {
              const content = (
                <>
                  <HalfLogoArt className={s.half} />
                  {!file && (
                    <span className={`type-kicker ${s.status}`}>
                      {t.comingSoon}
                    </span>
                  )}
                  <span className="type-subheading">{label}</span>
                  <span className="type-body">
                    {pages} {t.pages}
                  </span>
                </>
              );
              return (
                <li key={label} data-open>
                  {file ? (
                    <a className={`${s.card} ${w.wipe}`} href={file} download>
                      <span className={w.fill} />
                      {content}
                    </a>
                  ) : (
                    <button type="button" className={s.card} disabled>
                      {content}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </SectionMotion>
      </section>

      <SectionMotion
        className={s.operators}
        data-header="cobalt"
        aria-labelledby="about-operators"
      >
        <div className="columns">
          <h2
            id="about-operators"
            className={`type-kicker ${s.operatorTitle}`}
            data-text
          >
            {page.operators.title}
          </h2>
          <ul className={s.units}>
            {page.operators.items.map((name) => (
              <li key={name}>
                <Rule />
                <span className="type-subheading" data-text>
                  {name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </SectionMotion>
    </article>
  );
}
