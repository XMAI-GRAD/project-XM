import { getMedia } from "@/content";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { HeroSkyline, HeroWave } from "../art";
import { ReelMotion } from "./reel-motion";
import s from "./reel.module.css";

/**
 * Home section 2 (plan: Home 2): the 20-second motion-identity video in a card that
 * grows to the full screen as you scroll, then the next section slides over it (the
 * "The Dots" showreel). Until the video exists, the card shows the designer's Hanoi
 * skyline from the v1 hero as its poster, captioned "Sắp có".
 */
export function MediaReel({ lang }: { lang: Locale }) {
  const { video } = getMedia();
  const { home } = getDictionary(lang);
  return (
    <ReelMotion className={s.reel}>
      <div className={s.sticky}>
        <figure className={s.card} data-reel-card data-header="light">
          {video.src ? (
            <video
              className={s.video}
              src={video.src}
              poster={video.poster?.src}
              muted
              loop
              playsInline
              autoPlay
              preload="metadata"
            />
          ) : (
            <div className={s.poster} aria-hidden="true">
              <HeroSkyline className={s.skyline} />
              <HeroWave className={s.wave} />
            </div>
          )}
          <figcaption className={s.caption}>
            <span>{video.title}</span>
            <span>{video.duration}</span>
            {!video.src && <span className={s.soon}>{home.comingSoon}</span>}
          </figcaption>
        </figure>
      </div>
    </ReelMotion>
  );
}
