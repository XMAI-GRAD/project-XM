"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION, useGSAP } from "@/features/home/motion/gsap";

/** The v1 line eases into a short hold at each year. Each connector ends exactly
 * at the next badge, so we don't have to sample a fixed-size drawing on resize. */
const HOLD = 0.2;
const TRAVEL = 0.65;
const START = "top 85%";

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
        const lines = page.querySelectorAll("[data-line]");
        const art = page.querySelector("[data-mandala]");
        gsap.fromTo(
          lines,
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform",
          },
        );
        gsap.fromTo(
          art,
          { scale: 0.8, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            transformOrigin: "50% 50%",
            duration: 1.4,
            ease: "power2.out",
          },
        );

        page.querySelectorAll("[data-reveal], h2").forEach((block) =>
          gsap.fromTo(
            block,
            { clipPath: "inset(100% 0 0 0)", y: 24 },
            {
              clipPath: "inset(-10% 0)",
              y: 0,
              duration: 0.9,
              ease: "power3.out",
              clearProps: "clipPath,transform",
              scrollTrigger: { trigger: block, start: START, once: true },
            },
          ),
        );
      });

      // Only measure visible paths. Changing orientation reverts the previous
      // timeline before drawing the appropriate horizontal or vertical route.
      media.add({ motion: MOTION, wide: "(min-width: 1280px)" }, (ctx) => {
        if (!ctx.conditions?.motion) return;
        const list = page.querySelector<HTMLOListElement>("[data-years]")!;
        const play = gsap.timeline({
          scrollTrigger: {
            trigger: list,
            start: START,
            once: true,
            fastScrollEnd: true,
          },
        });
        list.querySelectorAll("[data-stop]").forEach((stop, i) => {
          const at = i * (HOLD + TRAVEL);
          play.fromTo(
            stop.querySelector("[data-badge]"),
            { scaleY: 0, transformOrigin: "50% 50%" },
            { scaleY: 1, duration: 0.5, ease: "power3.out" },
            at,
          );
          play.fromTo(
            stop.querySelector("p"),
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" },
            at + 0.1,
          );
          const line = stop.querySelector(
            ctx.conditions?.wide ? "[data-bend]" : "[data-down]",
          );
          if (line)
            play.fromTo(
              line,
              { drawSVG: "0% 0%" },
              { drawSVG: "0% 100%", duration: TRAVEL, ease: "power3.inOut" },
              at + HOLD,
            );
        });
      });
    },
    { scope: root },
  );
  return (
    <article ref={root} className={className} data-brand-page="">
      {children}
    </article>
  );
}
