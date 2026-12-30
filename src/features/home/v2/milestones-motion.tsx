"use client";

import { useRef, useState, type CSSProperties } from "react";
import { MandalaPastelArt } from "@/components/brand/art/mandala-pastel";
import { gsap, homeEnter, MOTION, useGSAP } from "../motion/gsap";
import { SectionMotion } from "../motion/section-motion";
import s from "./milestones.module.css";

interface Props {
  items: { year: string; body: string }[];
  /** The list's name for readers. */
  label: string;
}

/**
 * The year line. From 1024px the years stand side by side under a line, and the mandala
 * moves along it 1:1 with the scroll, turning as it goes; the year it is nearest to is
 * large and has the red diamond. Without script, and under reduced motion, it rests on the first.
 * Below that the line runs down beside the years, with no mandala.
 */
export function MilestonesLine({ items, label }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const last = items.length - 1;

  useGSAP(
    () => {
      const line = root.current!;
      gsap.matchMedia().add(`${MOTION} and (min-width: 1024px)`, () => {
        const start = homeEnter(line, 0.6);
        gsap
          .timeline({
            defaults: { ease: "none", duration: 1 },
            scrollTrigger: {
              trigger: line,
              start,
              // Over before the line goes under the header.
              end: () => start() + window.innerHeight * 0.5,
              scrub: true,
              invalidateOnRefresh: true,
              onUpdate: (self) => setActive(Math.round(self.progress * last)),
            },
          })
          // As wide as the way from the first year to the last, so 100% is all of it.
          .fromTo("[data-marker]", { xPercent: 0 }, { xPercent: 100 }, 0)
          .fromTo("[data-turn]", { rotation: 0 }, { rotation: 180 }, 0);
        return () => setActive(0);
      });
    },
    { scope: root, dependencies: [last] },
  );

  return (
    <div
      ref={root}
      className={s.line}
      style={{ "--count": items.length } as CSSProperties}
    >
      <div className={s.marker} data-marker aria-hidden="true">
        <div className={s.mandala} data-turn>
          <MandalaPastelArt />
        </div>
      </div>
      <ol className={s.list} aria-label={label}>
        {items.map((item, i) => (
          <li
            key={item.year}
            className={s.item}
            data-active={i === active || undefined}
          >
            <svg
              viewBox="0 0 10 10"
              className={s.tick}
              aria-hidden="true"
              focusable="false"
            >
              <path d="M5 0 L10 5 L5 10 L0 5 Z" fill="currentColor" />
            </svg>
            <SectionMotion as="div">
              <time
                dateTime={item.year}
                className={`type-number ${s.year}`}
                data-text
              >
                {item.year}
              </time>
              <p className={`type-body ${s.text}`} data-text>
                {item.body}
              </p>
            </SectionMotion>
          </li>
        ))}
      </ol>
    </div>
  );
}
