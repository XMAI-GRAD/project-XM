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
 * What the drawing's roof and base hold between them stays hidden until the halves part
 * (`SectionMotion`'s `data-shutter`). The people open with the halves. The two matrices
 * open once the halves are out of their way, so they never lie on them. The hidden state is
 * set here, in script, so everything shows without JS and under reduced motion.
 */
export function CollaborateMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      const el = root.current!;
      const people = el.querySelector('[data-layer="people"]');
      const matrices = el.querySelectorAll('[data-layer^="matrix-"]');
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
      const shut = { clipPath: "inset(50% 0% 50% 0%)" };
      const open = {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 0.28,
        ease: "expo.out",
        clearProps: "clipPath",
      };
      timeline
        .fromTo(people, shut, { ...open }, 0.2)
        .fromTo(matrices, shut, { ...open }, 0.34);
      // As in SectionMotion, though nothing in the drawing takes focus today.
      const play = () => timeline.play();
      el.addEventListener("focusin", play);
      return () => el.removeEventListener("focusin", play);
    });
  });

  return <div ref={root}>{children}</div>;
}
