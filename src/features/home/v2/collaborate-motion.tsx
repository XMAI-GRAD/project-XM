"use client";

import { useRef, type ReactNode } from "react";
import {
  gsap,
  homeEnter,
  MOTION,
  restingTop,
  ScrollTrigger,
  useGSAP,
} from "../motion/gsap";
import { shutterTravel } from "../motion/shutter";

/**
 * The gate opens with the scroll: the roof and base start shut in the middle and part 1:1
 * until the drawing is centered, where it stands as printed. The people open with the
 * halves. The two matrices open once the halves are out of their way, so they never lie on
 * them. The shut state is set here, in script, so everything shows without JS and under
 * reduced motion.
 */
export function CollaborateMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      const el = root.current!;
      const layer = (name: string) =>
        el.querySelector<SVGGraphicsElement>(`[data-layer="${name}"]`)!;
      const roof = layer("roof");
      const base = layer("base");
      const matrices = el.querySelectorAll('[data-layer^="matrix-"]');
      const top = roof.getBBox();
      const travel = shutterTravel(top.y + top.height, base.getBBox().y);
      const enter = homeEnter(el, 0.85);
      const timeline = gsap.timeline({
        defaults: { duration: 1, ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: enter,
          // Centered, or the page's end if that comes first.
          end: () =>
            Math.max(
              enter() + 1,
              Math.min(
                restingTop(el) + (el.offsetHeight - window.innerHeight) / 2,
                ScrollTrigger.maxScroll(window),
              ),
            ),
          scrub: true,
        },
      });
      // Four values on both ends: GSAP would read the browser's two-value shorthand and
      // open the bottom half at once.
      const shut = { clipPath: "inset(50% 0% 50% 0%)" };
      const open = { clipPath: "inset(0% 0% 0% 0%)" };
      timeline
        .fromTo(roof, { y: travel.roof }, { y: 0 }, 0)
        .fromTo(base, { y: travel.base }, { y: 0 }, 0)
        .fromTo(layer("people"), shut, { ...open }, 0)
        .fromTo(matrices, shut, { ...open, duration: 0.25 }, 0.75);
    });
  });

  return <div ref={root}>{children}</div>;
}
