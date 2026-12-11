"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION, restingTop, useGSAP } from "../motion/gsap";

/**
 * The reel grows with the scroll: across the first screen of its section the card
 * scales from its framed size (reel.module.css) to the full screen and loses its
 * corners, scrubbed 1:1. Its section stays pinned one more screen while the next
 * section slides over it. Under reduced motion the card is simply full size.
 */
export function ReelMotion({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        const reel = root.current!;
        const card = reel.querySelector("[data-reel-card]")!;
        gsap.fromTo(
          card,
          { scale: 0.56, borderRadius: 32 },
          {
            scale: 1,
            borderRadius: 0,
            ease: "none",
            scrollTrigger: {
              trigger: reel,
              start: () => restingTop(reel),
              end: () => restingTop(reel) + window.innerHeight,
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className={className} data-header="dark">
      {children}
    </section>
  );
}
