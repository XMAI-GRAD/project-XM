import { Fragment } from "react";
import { IconCentreArt } from "@/components/brand/art/icon-centre";
import { IconGalleryArt } from "@/components/brand/art/icon-gallery";
import { IconTalkArt } from "@/components/brand/art/icon-talk";
import { IconTicketArt } from "@/components/brand/art/icon-ticket";
import { getFields, getPage } from "@/content";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { Flows } from "./flows";
import { Process } from "./process";
import s from "./collaborate.module.css";

/** Receipt, consultation, coordination by the Centre, delivery to the public. */
const stepIcons = [IconTicketArt, IconTalkArt, IconCentreArt, IconGalleryArt];

/**
 * Hợp tác & Liên hệ (SPEC Part 1, Screens; plan: "The Dots" call to action, Fyrtel
 * cards). The three flow cards with their multi-step forms, then the four-step process
 * on a cobalt band. `initial` is the flow `?luong=` opens, if any.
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
        data-header="cobalt"
        aria-labelledby="collaborate-process"
      >
        <h2 id="collaborate-process" className={s.processTitle}>
          {page.process.title}
        </h2>
        <Process
          steps={page.process.steps}
          icons={stepIcons.map((Icon, i) => (
            <Fragment key={i}>
              <Icon x={22} y={22} width={56} height={56} />
              {/* The process ticket alone has a diamond, inside its wider half. */}
              {Icon === IconTicketArt && <path d="M45 50l5 5-5 5-5-5Z" />}
            </Fragment>
          ))}
          label={t.processLabel}
        />
      </section>
    </article>
  );
}
