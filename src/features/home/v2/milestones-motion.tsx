"use client";

import { useRef, useState, type CSSProperties } from "react";
import { MandalaPastelArt } from "@/components/brand/art/mandala-pastel";
import { gsap, homeEnter, MOTION, useGSAP } from "../motion/gsap";
import { Diamond } from "./editorial";
import s from "./milestones.module.css";

/**
 * The year line. The mandala moves along it 1:1 with the scroll and turns as it goes; the
 * large year is the one it is nearest to. It repeats the years of the table below, so it
 * is hidden from readers. Without script, and under reduced motion, it rests on the first.
 */
export function MilestonesLine({ years }: { years: string[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const last = years.length - 1;

  useGSAP(
    () => {
      const line = root.current!;
      gsap.matchMedia().add(MOTION, () => {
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
          // As wide as the track, so 100% is from the first year to the last.
          .fromTo("[data-marker]", { xPercent: 0 }, { xPercent: 100 }, 0)
          .fromTo("[data-turn]", { rotation: 0 }, { rotation: 180 }, 0);
        return () => setActive(0);
      });
    },
    { scope: root, dependencies: [last] },
  );

  return (
    <div ref={root} className={s.line} aria-hidden="true">
      <div className={s.track}>
        <div className={s.marker} data-marker>
          <div className={s.mandala} data-turn>
            <MandalaPastelArt />
          </div>
        </div>
        {years.map((year, i) => (
          <span
            key={year}
            className={s.tick}
            data-active={i === active || undefined}
            style={
              { "--at": `${(i / Math.max(1, last)) * 100}%` } as CSSProperties
            }
          >
            <Diamond />
            <span className={`type-kicker ${s.tickYear}`}>{year}</span>
          </span>
        ))}
        <div className={s.marker} data-marker>
          <span className={s.big}>{years[active]}</span>
        </div>
      </div>
    </div>
  );
}
