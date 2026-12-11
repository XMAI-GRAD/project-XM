import { getMedia, getPage } from "@/content";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import s from "./talks.module.css";

/**
 * Home section 7 (plan: Home 7): the video and the talks as a horizontal row of cards
 * (the "The Dots" podcast row) on navy-500; the cards are navy-400, mauve and frosted
 * blue. On hover or keyboard focus a lime layer wipes up over the card (the Fyrtel
 * hover), in CSS so it works the same for pointer and keyboard and is instant under
 * reduced motion. A card without a photo or recording shows what is missing.
 */
export function Talks({ lang }: { lang: Locale }) {
  const { media } = getPage("home");
  const { video, talks } = getMedia();
  const { home } = getDictionary(lang);
  const cards = [
    {
      key: "video",
      tone: "navy",
      kind: home.talkVideo,
      title: video.title,
      meta: video.duration,
      href: video.src,
    },
    ...talks.map((talk, i) => ({
      key: talk.title,
      tone: i % 2 === 0 ? "mauve" : "frosted",
      kind: talk.kind,
      title: talk.title,
      meta: talk.speakers,
      href: talk.recording,
    })),
  ];
  return (
    <section
      className={s.talks}
      aria-labelledby="home-talks-title"
      data-header="dark"
    >
      <h2 id="home-talks-title" className={s.title}>
        {media.title}
      </h2>
      <ul className={s.row} aria-label={home.talksRow}>
        {cards.map((card) => {
          const inner = (
            <>
              <span className={s.photo} aria-hidden="true">
                {home.temporaryPhoto}
              </span>
              <span className={s.kind}>{card.kind}</span>
              <span className={s.name}>{card.title}</span>
              {card.meta && <span className={s.meta}>{card.meta}</span>}
              <span className={s.wipe} aria-hidden="true">
                {card.href ? home.watchRecording : home.comingSoon}{" "}
                {card.href && "→"}
              </span>
            </>
          );
          return (
            <li key={card.key} className={s.item}>
              {card.href ? (
                <a
                  href={card.href}
                  className={`${s.card} ${s[card.tone]}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {inner}
                </a>
              ) : (
                // Not a link until the recording exists, but focusable so the wipe
                // plays for keyboard users too.
                <div className={`${s.card} ${s[card.tone]}`} tabIndex={0}>
                  {inner}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
