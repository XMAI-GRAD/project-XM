import Link from "next/link";
import { CollaborateArt } from "@/components/brand/art/collaborate";
import w from "@/components/brand/wipe.module.css";
import { getPage } from "@/content";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { Drift } from "../motion/drift";
import { SectionMotion } from "../motion/section-motion";
import { CollaborateMotion } from "./collaborate-motion";
import { Running } from "./editorial";
import s from "./collaborate.module.css";

/**
 * Home section 11 (DESIGN.md 7.1; print: QC p. 4): the closing call. The title runs across
 * the screen very large; under it the title and the three collaboration flows sit beside
 * the drawing, then the four steps of the process. Each flow opens its form on
 * Hợp tác & Liên hệ (`?luong=1|2|3`).
 */
export function Collaborate({ lang }: { lang: Locale }) {
  const { collaborate: copy } = getPage("home");
  const { flows, process } = getPage("collaborate");
  const { home } = getDictionary(lang);
  return (
    <section className={s.collaborate} data-header="ivory">
      <Running items={[copy.title, copy.lead]} className={s.running} />
      <div className={`columns ${s.grid}`}>
        <SectionMotion as="div" className={s.text}>
          <span className={s.rule} data-rule aria-hidden="true" />
          <p className={`type-kicker ${s.lead}`} data-text>
            {copy.lead}
          </p>
          <h2 className={`type-headline ${s.title}`} data-unfold>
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
        <SectionMotion as="div" className={s.process}>
          <h3 className="type-subheading" data-text>
            {process.title}
          </h3>
          <ol className={s.steps}>
            {process.steps.map((step, i) => (
              <li key={step}>
                <span className={s.rule} data-rule aria-hidden="true" />
                <span
                  className={`type-number ${s.stepNumber}`}
                  aria-hidden="true"
                  data-text
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="type-body" data-text>
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </SectionMotion>
      </div>
    </section>
  );
}
