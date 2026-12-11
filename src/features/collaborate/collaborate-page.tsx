import { getFields, getPage } from "@/content";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { Flows } from "./flows";
import { Process } from "./process";
import s from "./collaborate.module.css";

/**
 * Hợp tác & Liên hệ (SPEC Part 1, Screens; plan: "The Dots" call to action, Fyrtel
 * cards). The three flow cards with their multi-step forms, then the four-step process
 * on a navy band. `initial` is the flow `?luong=` opens, if any.
 */
export function CollaboratePage({
  lang,
  initial,
}: {
  lang: Locale;
  initial: number | null;
}) {
  const page = getPage("collaborate");
  const { collaborate: t } = getDictionary(lang);
  return (
    <article className={s.page}>
      <header className={s.intro}>
        <p className={s.kicker}>{page.subtitle}</p>
        <h1 className={s.title}>{page.title}</h1>
        <p className={s.lead}>{page.lead}</p>
      </header>

      <section aria-label={t.flows}>
        <Flows
          key={initial}
          flows={page.flows}
          fieldNames={getFields().map((f) => f.name)}
          process={page.process.steps}
          initial={initial}
          t={t}
        />
      </section>

      <section
        className={s.processBand}
        data-header="dark"
        aria-labelledby="collaborate-process"
      >
        <h2 id="collaborate-process" className={s.processTitle}>
          {page.process.title}
        </h2>
        <Process steps={page.process.steps} label={t.processLabel} />
      </section>
    </article>
  );
}
