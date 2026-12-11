import Link from "next/link";
import { getFields, getPage } from "@/content";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { fieldArt } from "./field-art";
import { FieldsListMotion } from "./fields-list-motion";
import s from "./fields.module.css";

/**
 * Home section 3 (plan: Home 3): the five fields as big rows (the "The Dots" list).
 * Each opens its section on Lĩnh vực & Dịch vụ. On hover or focus a row fills with its
 * accent, shows its arrow, and a round preview of its mark follows the pointer.
 */
export function FieldsList({ lang }: { lang: Locale }) {
  const { fields } = getPage("home");
  const { home } = getDictionary(lang);
  const items = getFields();
  return (
    <section className={s.fields} data-header="dark">
      <div className={s.panel} data-header="mauve">
        <div className={s.head}>
          <p className={s.kicker}>
            <span aria-hidden="true">(↓)</span> {fields.title}
          </p>
          <Link href={`/${lang}/linh-vuc-dich-vu`} className={s.seeAll}>
            {home.seeAllFields} <span aria-hidden="true">→</span>
          </Link>
        </div>
        <FieldsListMotion className={s.list}>
          <ol className={s.rows}>
            {items.map((field) => {
              const tone = fieldArt[field.slug]?.tone ?? "gold";
              return (
                <li key={field.slug} className={s.rowItem}>
                  <Link
                    href={`/${lang}/linh-vuc-dich-vu#${field.slug}`}
                    className={`${s.row} ${s[tone]}`}
                    data-field-row={field.slug}
                  >
                    <span className={s.code}>{field.code}</span>
                    <span className={s.name}>{field.name}</span>
                    <span className={s.arrow} aria-hidden="true">
                      →
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
          <div className={s.preview} aria-hidden="true" data-field-preview>
            {items.map((field) => {
              const art = fieldArt[field.slug];
              if (!art) return null;
              const { Art, tone } = art;
              return (
                <div
                  key={field.slug}
                  className={`${s.previewItem} ${s[tone]}`}
                  data-preview={field.slug}
                >
                  <Art className={s.previewArt} />
                </div>
              );
            })}
          </div>
        </FieldsListMotion>
      </div>
    </section>
  );
}
