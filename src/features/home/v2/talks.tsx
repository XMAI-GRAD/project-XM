import { getMedia, getPage } from "@/content";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { TicketCobaltArt } from "@/components/brand/art/ticket-cobalt";
import { TicketVermilionArt } from "@/components/brand/art/ticket-vermilion";
import { Drift } from "../motion/drift";
import { SectionMotion } from "../motion/section-motion";
import { TalksMotion } from "./talks-motion";
import s from "./talks.module.css";

/**
 * The talks (DESIGN.md 7.1), shown once one has a recording: printed tickets on a
 * cobalt band, cobalt and vermilion in turn. The drawing is the ticket's upper half; the lower half is HTML.
 */
export function Talks({ lang }: { lang: Locale }) {
  const { media } = getPage("home");
  const talks = getMedia().talks.filter((talk) => talk.recording);
  const { home } = getDictionary(lang);
  if (!talks.length) return null;

  return (
    <section
      className={s.talks}
      aria-labelledby="home-talks-title"
      data-header="cobalt"
    >
      <div className={`columns ${s.grid}`}>
        <SectionMotion as="div" className={s.head}>
          <h2
            id="home-talks-title"
            className={`type-headline ${s.title}`}
            data-unfold
          >
            {media.title}
          </h2>
        </SectionMotion>

        <ul className={s.list} aria-labelledby="home-talks-title">
          {talks.map((talk, i) => {
            const Art = i % 2 === 0 ? TicketCobaltArt : TicketVermilionArt;
            const titleId = `home-talk-${i}`;
            return (
              <Drift
                as="li"
                key={talk.title}
                by={i % 2 === 0 ? 0.04 : 0.13}
                className={s.ticket}
              >
                <TalksMotion>
                  <SectionMotion as="div">
                    <Art className={s.art} data-shutter />
                  </SectionMotion>
                </TalksMotion>
                <SectionMotion as="div" className={s.stub}>
                  <p className={`type-kicker ${s.kind}`} data-text>
                    {talk.kind}
                  </p>
                  <h3
                    id={titleId}
                    className={`type-subheading ${s.name}`}
                    data-text
                  >
                    {talk.title}
                  </h3>
                  <span className={s.rule} data-rule aria-hidden="true" />
                  <a
                    href={talk.recording}
                    className={`type-body ${s.link}`}
                    aria-describedby={titleId}
                    target="_blank"
                    rel="noreferrer"
                    data-text
                  >
                    {home.watchRecording}
                  </a>
                </SectionMotion>
              </Drift>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
