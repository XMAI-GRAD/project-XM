import { Fragment } from "react";
import { UnitLockup } from "@/components/site-footer/unit-lockup";
import { getFields, getPage } from "@/content";
import {
  AboutPetal,
  AboutYear2019,
  AboutYear2022,
  AboutYear2023,
  AboutYear2025,
  FooterLogo,
  type ArtComponent,
} from "@/features/home/art";
import { fieldArt } from "@/features/home/v2/field-art";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { AboutMotion } from "./about-motion";
import s from "./about.module.css";

/** The designer's year shapes, for the years they drew (About comp, v1). */
const yearArt: Record<string, ArtComponent> = {
  "2019": AboutYear2019,
  "2022": AboutYear2022,
  "2023": AboutYear2023,
  "2025": AboutYear2025,
};

/**
 * Giới thiệu (SPEC Part 1, Screens). Each section takes its layout from the reference
 * that suits it (plan: Giới thiệu):
 * - the opening, after "The Dots" detail typography: a big heading beside the petal,
 *   the founding paragraph as the lead, then the introduction;
 * - the timeline as Fyrtel year cards: an open box, a big light year, its text, and the
 *   wipe-up on hover;
 * - "5 Nếp Mái" as a Fyrtel numbered icon strip that draws itself in turn. The roof
 *   drawings are still to come: each shows the mark of the field it pairs with;
 * - the operating structure and the downloads as "The Dots" two-column rows. A download
 *   without its file shows "Sắp có", disabled;
 * - the operators as the Fyrtel lockup: the logo, then the units sliding after the slash.
 */
export function AboutPage({ lang }: { lang: Locale }) {
  const page = getPage("about");
  const fields = getFields();
  const { about: t } = getDictionary(lang);
  const pairedField = (roof: string) => fields.find((f) => f.roof === roof);

  return (
    <AboutMotion className={s.page}>
      <section className={s.opening} aria-labelledby="about-heading">
        <h1 id="about-heading" className={s.heading}>
          {page.heading.split(" ").map((word, i) => (
            // The space stays outside the word's clip, where the line can break.
            <Fragment key={i}>
              <span className={s.word}>
                <span data-word>{word}</span>
              </span>{" "}
            </Fragment>
          ))}
        </h1>
        <AboutPetal className={s.petal} data-petal />
        <p className={s.lead} data-reveal>
          {page.founding}
        </p>
        <div className={s.intro} data-reveal>
          {page.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className={s.timeline} aria-labelledby="about-timeline">
        <h2 id="about-timeline" className={s.sectionTitle}>
          {page.timeline.title}
        </h2>
        <ol className={s.years}>
          {page.timeline.items.map((item) => {
            const Shape = yearArt[item.year];
            return (
              <li key={item.year} className={s.yearCard} data-card data-wipe>
                <span className={s.cardFill} aria-hidden="true" data-fill />
                <p className={s.year}>{item.year}</p>
                {Shape && <Shape className={s.yearShape} />}
                <p className={s.yearBody}>{item.body}</p>
              </li>
            );
          })}
        </ol>
      </section>

      <section
        className={s.roofsPanel}
        data-header="mauve"
        aria-labelledby="about-roofs"
      >
        <div className={s.roofsHead}>
          <h2 id="about-roofs" className={s.sectionTitle}>
            {page.roofs.title}
          </h2>
          <p className={s.roofsLead}>{page.roofs.lead}</p>
        </div>
        <ol className={s.roofs} data-roofs>
          {page.roofs.items.map((roof, i) => {
            const field = pairedField(roof.slug);
            const art = field && fieldArt[field.slug];
            return (
              <li key={roof.slug} className={s.roof} data-roof>
                <span className={s.roofNumber}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className={s.roofIcon} aria-hidden="true">
                  <svg className={s.roofFrame} viewBox="0 0 100 100">
                    <rect
                      x="1"
                      y="1"
                      width="98"
                      height="98"
                      rx="6"
                      data-frame
                    />
                  </svg>
                  {art && <art.Art className={s.roofMark} data-mark />}
                  <span className={s.roofPending}>{t.roofPending}</span>
                </div>
                <h3 className={s.roofName}>{roof.name}</h3>
                {field && (
                  <p className={s.roofField}>
                    {t.pairedField} {field.code} · {field.name}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
      </section>

      <section className={s.governance} aria-labelledby="about-governance">
        <div className={s.govIntro}>
          <h2 id="about-governance" className={s.sectionTitle}>
            {page.governance.title}
          </h2>
          <p className={s.govLead}>{page.governance.lead}</p>
        </div>
        <div className={s.govRows}>
          {page.governance.bodies.map((body) => (
            <div key={body} className={s.govRow}>
              <h3 className={s.govName}>{body}</h3>
              <p className={s.govPending}>{t.membersPending}</p>
            </div>
          ))}
          <div className={s.govRow}>
            <h3 className={s.govName}>{t.downloads}</h3>
            <ul className={s.downloads}>
              {page.downloads.map((download) => (
                <li key={download.label}>
                  {download.file ? (
                    <a href={download.file} className={s.download} download>
                      <span>{download.label}</span>
                      <span className={s.downloadMeta}>
                        {download.pages} {t.pages}
                      </span>
                    </a>
                  ) : (
                    <span className={s.download} aria-disabled="true">
                      <span>{download.label}</span>
                      <span className={s.downloadMeta}>
                        {download.pages} {t.pages} · {t.comingSoon}
                      </span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        className={s.operators}
        data-header="dark"
        aria-labelledby="about-operators"
      >
        <h2 id="about-operators" className={s.sectionTitle}>
          {page.operators.title}
        </h2>
        <div className={s.lockup}>
          <FooterLogo className={s.lockupLogo} />
          <span className={s.slash} aria-hidden="true">
            /
          </span>
          <UnitLockup units={page.operators.items} className={s.lockupUnits} />
        </div>
        <ul className={s.operatorList}>
          {page.operators.items.map((operator) => (
            <li key={operator}>{operator}</li>
          ))}
        </ul>
      </section>
    </AboutMotion>
  );
}
