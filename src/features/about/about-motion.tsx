"use client";

import { useRef, type ReactNode } from "react";
import { wipeUp } from "@/components/wipe-up";
import {
  gsap,
  HOVER,
  MOTION,
  ScrollTrigger,
  useGSAP,
} from "@/features/home/motion/gsap";

/** The heading's words rising out of their line, one after another. */
const RISE = 0.9;
const RISE_STAGGER = 0.06;
/** The petal beside it fades in as it grows to its size, as on v1's About. */
const PETAL_FROM = 0.8;
const PETAL_GROW = 1.4;
/** Blocks of text and cards show by a mask opening upwards from their foot. */
const SHUT = "inset(100% 0% 0% 0%)";
const OPEN = "inset(0% 0% 0% 0%)";
const REVEAL = 0.9;
/** Where a block starts to show: its top this far up the window. */
const REVEAL_AT = "top 85%";

/**
 * Giới thiệu's motion. On arrival the heading's words rise out of their lines and the
 * petal grows in. As the page scrolls, the lead and the introduction, the year cards
 * (one after another) and the other sections open upwards from their foot. Hovering a
 * year card raises a fill from its foot.
 * Nothing fades but the petal. Under reduced motion everything is in place and the
 * cards fill at once (their CSS hover state).
 */
export function AboutMotion({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const page = root.current!;
      const media = gsap.matchMedia();

      media.add(MOTION, () => {
        const words = page.querySelectorAll<HTMLElement>("[data-word]");
        const petal = page.querySelector<SVGElement>("[data-petal]");
        // y: 0 too: a transform already on a word (a run cut short, as React's
        // dev double mount does) reads back as pixels, which yPercent wouldn't undo.
        gsap.set(words, { y: 0, yPercent: 110 });
        if (petal)
          gsap.set(petal, {
            scale: PETAL_FROM,
            opacity: 0,
            transformOrigin: "50% 50%",
          });
        gsap.set([...words, petal], { visibility: "visible" });
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .to(words, { yPercent: 0, duration: RISE, stagger: RISE_STAGGER }, 0)
          .to(
            petal,
            { scale: 1, opacity: 1, duration: PETAL_GROW, ease: "power2.out" },
            0.2,
          );

        // Text blocks and section heads open from their foot as they come up.
        page
          .querySelectorAll<HTMLElement>("[data-reveal], h2")
          .forEach((block) =>
            gsap.fromTo(
              block,
              { clipPath: SHUT, y: 24 },
              {
                clipPath: OPEN,
                y: 0,
                duration: REVEAL,
                ease: "power3.out",
                clearProps: "clipPath,transform",
                scrollTrigger: { trigger: block, start: REVEAL_AT, once: true },
              },
            ),
          );

        // The year cards, one after another.
        const cards = page.querySelectorAll<HTMLElement>("[data-card]");
        gsap.fromTo(
          cards,
          { clipPath: SHUT, y: 32 },
          {
            clipPath: OPEN,
            y: 0,
            duration: REVEAL,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "clipPath,transform",
            scrollTrigger: {
              trigger: cards[0]?.parentElement,
              start: REVEAL_AT,
              once: true,
            },
          },
        );
        ScrollTrigger.refresh();
      });

      // A year card's fill rises from its foot on hover or focus.
      media.add(HOVER, () => wipeUp(page));
    },
    { scope: root },
  );

  return (
    <article ref={root} className={className}>
      {children}
    </article>
  );
}
