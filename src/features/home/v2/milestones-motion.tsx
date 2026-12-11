"use client";

import { useRef, type ReactNode } from "react";
import { gsap, homeEnter, MOTION, useGSAP } from "../motion/gsap";
import { REVEAL_CAP, SCRUB_SMOOTH } from "../motion/timing";

/**
 * The milestones' motion. The winding line (a straight spine on narrow screens) draws
 * itself as the list scrolls through the viewport, scrubbed. Each year then arrives
 * once: its badge pops in, the year rises from a clip and the text fades up. Under
 * reduced motion nothing is tweened; the line and every card are in place.
 */
export function MilestonesMotion({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const track = el.querySelector<HTMLElement>("ol")!;
      const line = el.querySelector<SVGSVGElement>("[data-line]")!;
      const spine = el.querySelector<HTMLElement>("[data-spine]")!;

      gsap.matchMedia().add(MOTION, () => {
        const scrub = {
          trigger: track,
          start: homeEnter(track, 0.6),
          end: "bottom 55%",
          scrub: SCRUB_SMOOTH,
        };
        // The line only ever runs downward, so a clip that opens from the top draws it
        // (a dash-based draw would break under the line's non-scaling stroke).
        gsap.fromTo(
          line,
          { clipPath: "inset(0 0 100% 0)" },
          { clipPath: "inset(0 0 0% 0)", ease: "none", scrollTrigger: scrub },
        );
        gsap.fromTo(
          spine,
          { scaleY: 0 },
          { scaleY: 1, ease: "none", scrollTrigger: scrub },
        );

        el.querySelectorAll<HTMLElement>("[data-item]").forEach((item) => {
          const tl = gsap.timeline({
            defaults: { duration: REVEAL_CAP * 0.6, ease: "power3.out" },
            scrollTrigger: {
              trigger: item,
              start: homeEnter(item, 0.8),
              once: true,
            },
          });
          tl.from(
            item.querySelector("[data-badge]"),
            { scale: 0.4, opacity: 0 },
            0,
          )
            .from(item.querySelector("[data-year]"), { yPercent: 105 }, 0.1)
            .from(
              item.querySelector("[data-body]"),
              { y: 24, opacity: 0 },
              0.2,
            );
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className={className}
      aria-labelledby="home-milestones-title"
      data-header="light"
    >
      {children}
    </section>
  );
}
