import Link from "next/link";
import { CollaborateArt } from "@/components/brand/art/collaborate";
import w from "@/components/brand/wipe.module.css";
import { getPage } from "@/content";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { Drift } from "../motion/drift";
import { SectionMotion } from "../motion/section-motion";
import { CollaborateMotion } from "./collaborate-motion";
import s from "./collaborate.module.css";

/**
 * Home section 9 (DESIGN.md 7.1; print: QC p. 4): the closing call. The title and the
 * three collaboration flows sit beside the drawing. Each flow opens its form on
 * Hợp tác & Liên hệ (`?luong=1|2|3`), where the four steps of the process are.
 */
export function Collaborate({ lang }: { lang: Locale }) {
  const { collaborate: copy } = getPage("home");
  const { flows } = getPage("collaborate");
  const { home } = getDictionary(lang);
  return (
    <section className={s.collaborate} data-header="ivory">
      <div className={`columns ${s.grid}`}>
        <SectionMotion as="div" className={s.text}>
          <span className={s.rule} data-rule aria-hidden="true" />
          <p className={`type-kicker ${s.lead}`} data-text>
            {copy.lead}
          </p>
          <h2 className={`type-page-title ${s.title}`} data-unfold>
            {copy.title}
          </h2>
          <ul className={s.flows} aria-label={home.collaborateFlows}>
            {flows.map((flow) => (
              <li key={flow.slug}>
                <span className={s.rule} data-rule aria-hidden="true" />
                <Link
                  href={`/${lang}/hop-tac-lien-he?luong=${Number(flow.code)}`}
                  className={`${w.wipe} ${s.flow}`}
                >
                  <span className={w.fill} />
                  <span className={`type-kicker ${s.code}`} data-text>
                    {flow.code}
                  </span>
                  <span>
                    <span
                      className={`type-subheading ${s.flowTitle}`}
                      data-unfold
                    >
                      {flow.title}
                    </span>{" "}
                    <span className={`type-body ${s.audience}`} data-text>
                      {flow.audience}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </SectionMotion>
        <Drift
          layers={{ "matrix-1": -0.05, "matrix-2": 0.05 }}
          className={s.picture}
        >
          <CollaborateMotion>
            <CollaborateArt className={s.art} />
          </CollaborateMotion>
        </Drift>
      </div>
    </section>
  );
}
