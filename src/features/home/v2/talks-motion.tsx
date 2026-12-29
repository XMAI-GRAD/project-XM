"use client";

import { useRef, type ReactNode } from "react";
import {
  gsap,
  homeEnter,
  MOTION,
  ScrollTrigger,
  useGSAP,
} from "../motion/gsap";

/**
 * The part of a ticket's entrance that `SectionMotion` cannot do: the matrix waves
 * diamond by diamond, the mandala scales as one shape, so no more than 120 diamonds
 * move at once (DESIGN.md 8). Roof, base and text stay with `SectionMotion`.
 */
export function TalksMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = root.current!;
    gsap.matchMedia().add(MOTION, () => {
      const enter = homeEnter(el, 0.78);
      // No `once`, and the same start as `SectionMotion` (see section-motion.tsx).
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: () => Math.min(enter(), ScrollTrigger.maxScroll(window) - 1),
        },
      });
      const grow = (targets: Element[], stagger?: gsap.StaggerVars) => {
        if (!targets.length) return;
        gsap.set(targets, { scale: 0, transformOrigin: "50% 50%" });
        timeline.to(
          targets,
          { scale: 1, duration: 0.5, ease: "sine.inOut", stagger },
          0.2,
        );
      };
      // The matrix paths are stored column by column: 5 columns of 7.
      grow([...el.querySelectorAll('[data-layer="matrix"] path')], {
        grid: [5, 7],
        from: "center",
        amount: 0.45,
      });
      grow([...el.querySelectorAll('[data-layer="mandala"]')]);
      // The drawing holds nothing focusable: the link is below it, in the same ticket.
      const ticket = el.closest("li")!;
      const play = () => timeline.play();
      ticket.addEventListener("focusin", play);
      return () => ticket.removeEventListener("focusin", play);
    });
  });

  return <div ref={root}>{children}</div>;
}
