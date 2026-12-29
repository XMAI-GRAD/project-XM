import Link from "next/link";
import { fieldDrawings } from "@/components/brand/fields";
import { getFields, getPage, getServices } from "@/content";
import { fieldTone } from "@/features/home/v2/field-tone";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { SectorsMotion, ServicesMotion } from "./sectors-motion";
import s from "./sectors.module.css";

/**
 * Lĩnh vực & Dịch vụ (SPEC Part 1, Screens; plan: the "The Dots" creator page).
 *
 * Part A: a sticky left column with the index 01–05 and the active field's roof
 * module, beside the five fields, each an anchor (`#<field slug>`) that Home's field
 * rows open. Each module shows the field's poster with the name of its paired roof.
 *
 * Part B: the three service groups at Hanoi Museum, on a cobalt band, and the CTA into
 * flow 02 of Hợp tác & Liên hệ.
 */
export function SectorsPage({ lang }: { lang: Locale }) {
  const page = getPage("sectors");
  const roofs = getPage("about").roofs.items;
  const fields = getFields();
  const services = getServices();
  const { sectors: t } = getDictionary(lang);
  const roofName = (slug: string) =>
    roofs.find((roof) => roof.slug === slug)?.name ?? slug;

  return (
    <article className={s.page}>
      <header className={s.intro}>
        <p className={s.kicker}>{page.subtitle}</p>
        <h1 className={s.title}>{page.title}</h1>
      </header>

      <section className={s.partA} aria-labelledby="sectors-part-a">
        <h2 id="sectors-part-a" className={s.partTitle}>
          {page.partA}
        </h2>
        <SectorsMotion className={s.columns}>
          <aside className={s.aside}>
            <nav aria-label={t.index}>
              <ol className={s.index}>
                {fields.map((field, i) => (
                  <li key={field.slug}>
                    <a
                      href={`#${field.slug}`}
                      className={`${s.indexLink} ${s[fieldTone(field.slug)]}`}
                      data-index={field.slug}
                      aria-current={i === 0 ? "true" : undefined}
                    >
                      <span className={s.indexCode}>{field.code}</span>
                      <span className={s.indexName}>{field.name}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className={s.roofs} aria-hidden="true">
              {fields.map((field, i) => {
                const Poster = fieldDrawings[field.slug];
                return (
                  <div
                    key={field.slug}
                    className={`${s.roof} ${s[fieldTone(field.slug)]}`}
                    data-roof={field.slug}
                    data-active={i === 0 ? "" : undefined}
                  >
                    {Poster && <Poster className={s.poster} />}
                    <p className={s.roofCaption}>
                      {t.roof} {roofName(field.roof)}
                    </p>
                  </div>
                );
              })}
            </div>
          </aside>

          <div className={s.fields}>
            {fields.map((field) => (
              <section
                key={field.slug}
                id={field.slug}
                tabIndex={-1}
                className={`${s.field} ${s[fieldTone(field.slug)]}`}
                data-field={field.slug}
                aria-labelledby={`${field.slug}-name`}
              >
                <p className={s.fieldCode}>{field.code}</p>
                <h3 id={`${field.slug}-name`} className={s.fieldName}>
                  {field.longName}
                </h3>
                <div className={s.fieldBody}>
                  {field.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <h4 className={s.examplesTitle}>{t.examples}</h4>
                <ul className={s.examples}>
                  {field.examples.map((example) => (
                    <li key={example}>{example}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </SectorsMotion>
      </section>

      <section
        className={s.partB}
        data-header="cobalt"
        aria-labelledby="sectors-part-b"
      >
        <div className={s.partBHead}>
          <h2 id="sectors-part-b" className={s.partBTitle}>
            {page.services.title}
          </h2>
          <p className={s.location}>{page.services.location}</p>
        </div>
        <ServicesMotion className={s.services} label={t.services}>
          {services.map((service) => (
            <li key={service.code} className={s.service} data-wipe>
              <span className={s.serviceFill} aria-hidden="true" data-fill />
              <p className={s.serviceCode}>{service.code}</p>
              <h3 className={s.serviceName}>{service.name}</h3>
              {service.subtitle && (
                <p className={s.serviceSubtitle}>{service.subtitle}</p>
              )}
              <p className={s.serviceBody}>{service.body}</p>
            </li>
          ))}
        </ServicesMotion>
        <Link
          href={`/${lang}/hop-tac-lien-he?luong=2`}
          className={s.cta}
          prefetch={false}
        >
          {page.services.cta} <span aria-hidden="true">→</span>
        </Link>
      </section>
    </article>
  );
}
