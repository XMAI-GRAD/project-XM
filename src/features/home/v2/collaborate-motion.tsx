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
 * The drawing's people (`data-layer="people"`) open with the same timing as the shutter.
 * The roof and base start shut (`SectionMotion`'s `data-shutter`) with the people between
 * them, so the people stay hidden until the halves part. The hidden state is set here, in
 * script, so they show without JS and under reduced motion.
 */
export function CollaborateMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      const el = root.current!;
      const people = el.querySelector('[data-layer="people"]');
      const enter = homeEnter(el, 0.78);
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          // A short last section may never reach 78%; start at the page's end instead.
          // No `once`: see SectionMotion.
          start: () => Math.min(enter(), ScrollTrigger.maxScroll(window) - 1),
        },
      });
      // Four values on both ends: GSAP would read the browser's two-value shorthand and
      // open the bottom half at once.
      timeline.fromTo(
        people,
        { clipPath: "inset(50% 0% 50% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.28,
          ease: "expo.out",
          clearProps: "clipPath",
        },
        0.2,
      );
      // As in SectionMotion, though nothing in the drawing takes focus today.
      const play = () => timeline.play();
      el.addEventListener("focusin", play);
      return () => el.removeEventListener("focusin", play);
    });
  });

  return <div ref={root}>{children}</div>;
}
