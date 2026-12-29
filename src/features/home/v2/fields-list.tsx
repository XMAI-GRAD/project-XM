import Link from "next/link";
import { Divider5DiamondsArt } from "@/components/brand/art/divider-5-diamonds";
import { fieldDrawings, fieldGlyphs } from "@/components/brand/fields";
import { getFields, getPage } from "@/content";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { SectionMotion } from "../motion/section-motion";
import { fieldTone } from "./field-tone";
import { FieldsListMotion } from "./fields-list-motion";
import s from "./fields.module.css";

/**
 * Home section 2: the five fields (DESIGN.md 7.1, section 2; print: QC pp. 7–11). A
 * poster stage beside a list of rows; each row opens its section on Lĩnh vực & Dịch vụ. The first field shows until a row is pointed at or
 * focused (see `FieldsListMotion`). The stage is hidden on phones.
 */
export function FieldsList({ lang }: { lang: Locale }) {
  const { fields } = getPage("home");
  const { home } = getDictionary(lang);
  const items = getFields();
  const First = fieldDrawings[items[0].slug];
  return (
    <section className={s.fields} data-header="ivory">
      <div className={s.pin} data-pin>
        <div className={`columns ${s.grid}`}>
          <SectionMotion as="div" className={s.head}>
            <span className={s.rule} data-rule aria-hidden="true" />
            <h2 className={`type-kicker ${s.title}`} data-text>
              {fields.title}
              <Divider5DiamondsArt className={s.divider} />
            </h2>
          </SectionMotion>
          <FieldsListMotion
            initial={items[0].slug}
            drawing={<First className={s.art} />}
          >
            <ol className={s.rows}>
              {items.map((field, i) => {
                const Glyph = fieldGlyphs[field.slug];
                return (
                  <li key={field.slug}>
                    <SectionMotion as="div" className={s.item}>
                      {i > 0 && (
                        <span className={s.rule} data-rule aria-hidden="true" />
                      )}
                      <Link
                        href={`/${lang}/linh-vuc-dich-vu#${field.slug}`}
                        className={`${s.row} ${s[fieldTone(field.slug)]}`}
                        data-field-row={field.slug}
                        data-active={i === 0 ? "" : undefined}
                      >
                        {Glyph && (
                          <span className={s.glyph} data-text>
                            <Glyph />
                          </span>
                        )}
                        <span className={`type-kicker ${s.code}`} data-text>
                          {field.code}
                        </span>
                        <span className={`type-headline ${s.name}`} data-unfold>
                          {field.name}
                        </span>
                      </Link>
                    </SectionMotion>
                  </li>
                );
              })}
            </ol>
            <SectionMotion as="div">
              <Link
                href={`/${lang}/linh-vuc-dich-vu`}
                className={`type-body ${s.seeAll}`}
                data-text
              >
                {home.seeAllFields}
              </Link>
            </SectionMotion>
          </FieldsListMotion>
        </div>
      </div>
    </section>
  );
}
