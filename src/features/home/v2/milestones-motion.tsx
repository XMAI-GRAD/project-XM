"use client";

import { useRef, type ReactNode } from "react";
import {
  gsap,
  homeEnter,
  MOTION,
  ScrollTrigger,
  useGSAP,
} from "../motion/gsap";
import { shutterTravel } from "../motion/shutter";
import { badgeReach, type BadgeTone } from "./milestones-layout";

/** The same breakpoint as the CSS module. */
const WIDE = "(min-width: 80rem)";
/** A badge's whole move ends within this (DESIGN.md 5.A). */
const CAP = 1.2;

/**
 * One badge closes and opens (primitive 3) while its years roll (primitive 5): away as
 * it closes, back as it opens. Until it plays, the true year shows.
 */
function openBadge(badge: HTMLElement) {
  const svg = badge.querySelector("svg")!;
  const [roof, base] = svg.querySelectorAll("path");
  const top = roof.getBBox();
  const travel = shutterTravel(top.y + top.height, base.getBBox().y);
  // The years are HTML over the drawing, so they move by the same distance in pixels.
  const px = svg.clientWidth / svg.viewBox.baseVal.width;
  const halves = [
    { art: roof, text: "roof", y: travel.roof },
    { art: base, text: "base", y: travel.base },
  ].map((half) => ({
    ...half,
    text: badge.querySelector<HTMLElement>(`[data-half="${half.text}"]`),
  }));

  const timeline = gsap.timeline({ paused: true });
  for (const { art, text, y } of halves) {
    const shut = { duration: 0.18, ease: "power3.in" };
    const open = { y: 0, duration: 0.28, ease: "expo.out" };
    timeline.to(art, { y, ...shut }, 0).to(art, open, 0.18);
    if (text) timeline.to(text, { y: y * px, ...shut }, 0).to(text, open, 0.18);
  }
  const strips = badge.querySelectorAll("[data-strip]");
  timeline
    .to(
      strips,
      {
        // To the far end of the strip (9 or 0), so every digit moves, zeros too.
        yPercent: (_: number, strip: HTMLElement) => {
          const digit = Number(strip.dataset.strip);
          return (digit - (digit < 5 ? 9 : 0)) * 10;
        },
        duration: 0.18,
        ease: "power3.in",
      },
      0,
    )
    .to(
      strips,
      { yPercent: 0, duration: 0.65, ease: "expo.inOut", stagger: 0.07 },
      0.18,
    );
  if (timeline.duration() > CAP) timeline.duration(CAP);
  return timeline;
}

/**
 * The milestones' motion. The line draws 1:1 with the scroll; each badge opens once, as
 * the line reaches it. Under reduced motion nothing is tweened.
 */
export function MilestonesMotion({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const board = root.current!.querySelector<HTMLElement>("[data-board]")!;
      const badges = [...board.querySelectorAll<HTMLElement>("[data-badge]")];
      const media = gsap.matchMedia();

      media.add(`${MOTION} and ${WIDE}`, () => {
        const start = homeEnter(board, 0.8);
        // Drawn in full while the board is still whole on screen.
        const bottom = homeEnter(board, 0.95);
        const end = () => bottom() + board.offsetHeight;
        gsap.fromTo(
          board.querySelector('[data-layer="line"] path'),
          { drawSVG: "0%" },
          {
            drawSVG: "100%",
            ease: "none",
            scrollTrigger: { trigger: board, start, end, scrub: true },
          },
        );
        for (const badge of badges) {
          const timeline = openBadge(badge);
          const reach = badgeReach[badge.dataset.badge as BadgeTone];
          ScrollTrigger.create({
            trigger: board,
            start: () => start() + reach * (end() - start()),
            onEnter: () => timeline.play(),
          });
        }
      });

      media.add(`${MOTION} and (width < 80rem)`, () => {
        const spine = board.querySelector<HTMLElement>("[data-spine]")!;
        const start = homeEnter(board, 0.6);
        gsap.fromTo(
          spine,
          { scaleY: 0, transformOrigin: "50% 0%" },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: board,
              start,
              end: () => start() + spine.offsetHeight,
              scrub: true,
            },
          },
        );
        for (const badge of badges) {
          const timeline = openBadge(badge);
          ScrollTrigger.create({
            trigger: badge,
            start: homeEnter(badge, 0.6),
            onEnter: () => timeline.play(),
          });
        }
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
