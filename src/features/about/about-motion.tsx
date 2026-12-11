"use client";

import { useRef, type ReactNode } from "react";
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
/** The roof strip, one icon after another: its frame draws, then its mark wipes up. */
const FRAME_DRAW = 0.7;
const MARK_WIPE = 0.6;
const ROOF_STEP = 0.25;
/** A year card's fill rising on hover (the Fyrtel wipe-up), and sinking after. */
const FILL_UP = 0.45;
const FILL_DOWN = 0.35;

/**
 * Giới thiệu's motion. On arrival the heading's words rise out of their lines and the
 * petal grows in. As the page scrolls, the lead and the introduction, the year cards
 * (one after another) and the other sections open upwards from their foot; the roof
 * strip draws itself, icon by icon. Hovering a year card raises a fill from its foot.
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

        // The roof strip draws itself, icon by icon.
        const strip = page.querySelector<HTMLElement>("[data-roofs]");
        if (strip) {
          const tl = gsap.timeline({
            scrollTrigger: { trigger: strip, start: REVEAL_AT, once: true },
          });
          strip
            .querySelectorAll<HTMLElement>("[data-roof]")
            .forEach((roof, i) => {
              const frame = roof.querySelector("[data-frame]");
              const mark = roof.querySelector("[data-mark]");
              const at = i * ROOF_STEP;
              if (frame)
                tl.fromTo(
                  frame,
                  { drawSVG: "0% 0%" },
                  {
                    drawSVG: "0% 100%",
                    duration: FRAME_DRAW,
                    ease: "power2.inOut",
                  },
                  at,
                );
              if (mark)
                tl.fromTo(
                  mark,
                  { clipPath: SHUT },
                  {
                    clipPath: OPEN,
                    duration: MARK_WIPE,
                    ease: "power3.out",
                    clearProps: "clipPath",
                  },
                  at + FRAME_DRAW * 0.6,
                );
            });
        }
        ScrollTrigger.refresh();
      });

      // A year card's fill rises from its foot on hover.
      media.add(HOVER, () => {
        const off = [...page.querySelectorAll<HTMLElement>("[data-card]")].map(
          (card) => {
            const fill = card.querySelector<HTMLElement>("[data-fill]")!;
            // The CSS rest state reads back as pixels: keep it all in yPercent.
            gsap.set(fill, { y: 0, yPercent: 101 });
            const rise = () =>
              gsap.to(fill, {
                yPercent: 0,
                duration: FILL_UP,
                ease: "power3.out",
                overwrite: true,
              });
            const sink = () =>
              gsap.to(fill, {
                yPercent: 101,
                duration: FILL_DOWN,
                ease: "power2.in",
                overwrite: true,
              });
            card.addEventListener("pointerenter", rise);
            card.addEventListener("pointerleave", sink);
            return () => {
              card.removeEventListener("pointerenter", rise);
              card.removeEventListener("pointerleave", sink);
            };
          },
        );
        return () => off.forEach((o) => o());
      });
    },
    { scope: root },
  );

  return (
    <article ref={root} className={className}>
      {children}
    </article>
  );
}
