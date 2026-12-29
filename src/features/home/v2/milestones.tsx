import type { CSSProperties } from "react";
import { MilestonesArt } from "@/components/brand/art/milestones";
import { YearBadgeAmberArt } from "@/components/brand/art/year-badge-amber";
import { YearBadgeBlueArt } from "@/components/brand/art/year-badge-blue";
import { YearBadgeGreenArt } from "@/components/brand/art/year-badge-green";
import { YearBadgeRedArt } from "@/components/brand/art/year-badge-red";
import { Odometer } from "@/components/brand/odometer";
import { getPage } from "@/content";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { SectionMotion } from "../motion/section-motion";
import { milestoneBadges, type MilestoneBadge } from "./milestones-layout";
import { MilestonesMotion } from "./milestones-motion";
import s from "./milestones.module.css";

const ART = {
  red: YearBadgeRedArt,
  blue: YearBadgeBlueArt,
  green: YearBadgeGreenArt,
  amber: YearBadgeAmberArt,
};

/** The printed year badge: first year on the roof, the last one (print: "- 2023") on the base. */
function Badge({ tone, first, last }: MilestoneBadge) {
  const Art = ART[tone];
  return (
    <span className={s.badge} data-badge={tone} aria-hidden="true">
      <Art className={s.art} />
      <span className={s.roof} data-half="roof">
        <Odometer value={first} />
      </span>
      {last && (
        <span className={s.base} data-half="base">
          <Odometer value={`– ${last}`} />
        </span>
      )}
    </span>
  );
}

/**
 * Home section 6: the milestones on the printed line (DESIGN.md 7.1, section 6; print:
 * brand profile p. 9). From 1280px the scene as printed, four year badges and their
 * texts; below that one vertical line with the badges stacked. One list holds every
 * entry in order; the badges only repeat the years, so they are hidden from readers.
 */
export function Milestones({ lang }: { lang: Locale }) {
  const { timeline } = getPage("about");
  const { home } = getDictionary(lang);
  const badges = milestoneBadges(timeline.items);
  const rows = Math.max(1, ...badges.map((badge) => badge.items.length));
  return (
    <section
      className={s.milestones}
      aria-labelledby="home-milestones-title"
      data-header="ivory"
    >
      <div className={s.inner}>
        <SectionMotion as="div" className={s.head}>
          <span className={s.rule} data-rule aria-hidden="true" />
          <h2
            id="home-milestones-title"
            className={`type-headline ${s.title}`}
            data-text
          >
            {timeline.title}
          </h2>
        </SectionMotion>
        <MilestonesMotion className={s.scene}>
          <div className={s.board} data-board>
            <MilestonesArt className={s.art_line} />
            <span className={s.spine} data-spine aria-hidden="true" />
            <ol
              className={s.list}
              aria-label={home.milestonesList}
              style={{ "--rows": rows } as CSSProperties}
            >
              {badges.flatMap((badge) =>
                badge.items.map((item, i) => (
                  <li
                    key={item.year}
                    className={s.entry}
                    data-tone={badge.tone}
                    data-shared={
                      badge.items.length > 1
                        ? i === 0
                          ? "first"
                          : "next"
                        : undefined
                    }
                    style={
                      {
                        "--row": i + 1,
                        "--end": i === badge.items.length - 1 ? -1 : i + 2,
                      } as CSSProperties
                    }
                  >
                    {i === 0 && <Badge {...badge} />}
                    <p className={`type-body ${s.text}`}>
                      <time
                        dateTime={item.year}
                        className={badge.items.length > 1 ? s.year : "sr-only"}
                      >
                        {item.year}
                      </time>{" "}
                      {item.body}
                    </p>
                  </li>
                )),
              )}
            </ol>
          </div>
        </MilestonesMotion>
      </div>
    </section>
  );
}
