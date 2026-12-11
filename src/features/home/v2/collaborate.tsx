import Link from "next/link";
import { getPage } from "@/content";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { CollaborateMotion } from "./collaborate-motion";
import s from "./collaborate.module.css";

/**
 * Home section 9 (plan: Home 9): the closing call (the "The Dots" LET'S WORK TOGETHER)
 * on a mauve panel, the title in Phudu 900 with each line rising from a clip, and the
 * three collaboration flows as links in place of the email field. Each link opens its
 * flow on Hợp tác & Liên hệ (`?luong=1|2|3`).
 */
export function Collaborate({ lang }: { lang: Locale }) {
  const { collaborate: copy } = getPage("home");
  const { flows } = getPage("collaborate");
  const { home } = getDictionary(lang);
  return (
    <CollaborateMotion className={s.collaborate}>
      <div className={s.panel}>
        <p className={s.lead}>{copy.lead}</p>
        <h2 className={s.title}>
          {copy.title.split(" ").map((word, i) => (
            <span key={i} className={s.clip}>
              <span className={s.line} data-line>
                {word}
              </span>
            </span>
          ))}
        </h2>
        <ul className={s.flows} aria-label={home.collaborateFlows}>
          {flows.map((flow) => (
            <li key={flow.slug}>
              <Link
                href={`/${lang}/hop-tac-lien-he?luong=${Number(flow.code)}`}
                className={s.flow}
              >
                <span className={s.code}>{flow.code}</span>
                <span className={s.flowTitle}>{flow.title}</span>
                <span className={s.arrow} aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </CollaborateMotion>
  );
}
