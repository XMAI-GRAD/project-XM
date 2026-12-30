"use client";

import { useRef, type ComponentPropsWithoutRef } from "react";
import { gsap, homeEnter, MOTION, ScrollTrigger, useGSAP } from "./gsap";
import { shutterTravel } from "./shutter";
import { unfold } from "./unfold";

/** The whole entrance ends within this (DESIGN.md 5.A). */
const CAP = 1.2;
/** `data-text` and the odometer's marks fade for this long, last. */
const FADE = 0.3;
/** Order inside a section: hairline at 0, headline 0.10s later, then the graphic. */
const HEADLINE = 0.1;
const GRAPHIC = 0.2;

type Props = ComponentPropsWithoutRef<"section"> & {
  as?: "section" | "footer" | "div";
  /** Enter with the whole `<section>` around it, not when its own top arrives. */
  withSection?: boolean;
};

function entrance(section: HTMLElement, timeline: gsap.core.Timeline) {
  const all = <T extends Element = HTMLElement>(
    selector: string,
    root: Element = section,
  ) => [...root.querySelectorAll<T>(selector)];

  // Hidden start states are set here, never in CSS. An empty list is skipped: GSAP warns.
  const reveal = (
    targets: Element[],
    from: gsap.TweenVars,
    to: gsap.TweenVars,
    at: number,
  ) => {
    if (!targets.length) return;
    gsap.set(targets, from);
    timeline.to(targets, to, at);
  };

  // 1. Hairlines.
  const line = { duration: 0.3, ease: "expo.out", stagger: 0.04 };
  reveal(
    all('[data-rule]:not([data-rule="y"])'),
    { scaleX: 0, transformOrigin: "0% 50%" },
    { scaleX: 1, ...line },
    0,
  );
  reveal(
    all('[data-rule="y"]'),
    { scaleY: 0, transformOrigin: "50% 0%" },
    { scaleY: 1, ...line },
    0,
  );

  // 2. Headlines.
  for (const heading of all("[data-unfold]"))
    timeline.add(unfold(heading), HEADLINE);

  // 3. Graphics. The shutter: roof and base start shut and open once. getBBox and `y` on
  // an SVG element are both in the drawing's own units.
  for (const drawing of all<Element>("[data-shutter]")) {
    const roof = drawing.querySelector<SVGGraphicsElement>(
      '[data-layer="roof"]',
    );
    const base = drawing.querySelector<SVGGraphicsElement>(
      '[data-layer="base"]',
    );
    if (!roof || !base) continue;
    const top = roof.getBBox();
    const travel = shutterTravel(top.y + top.height, base.getBBox().y);
    const open = { y: 0, duration: 0.28, ease: "expo.out" };
    reveal([roof], { y: travel.roof }, open, GRAPHIC);
    reveal([base], { y: travel.base }, open, GRAPHIC);
  }

  reveal(
    all("[data-open]"),
    { clipPath: "inset(100% 0% 0% 0%)" },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      duration: 0.42,
      ease: "expo.out",
      stagger: 0.08,
      clearProps: "clipPath",
    },
    GRAPHIC,
  );

  for (const wave of all<Element>("[data-wave]"))
    reveal(
      all<Element>("path", wave),
      { scale: 0, transformOrigin: "50% 50%" },
      {
        scale: 1,
        duration: 0.5,
        ease: "sine.inOut",
        stagger: { grid: [5, 5], from: "center", amount: 0.45 },
      },
      GRAPHIC,
    );

  for (const figure of all("[data-roll] [data-odometer]")) {
    reveal(
      all("[data-strip]", figure),
      {
        // Start at the far end of the strip (9 or 0), so every digit moves, zeros too.
        yPercent: (_: number, strip: HTMLElement) => {
          const digit = Number(strip.dataset.strip);
          return (digit - (digit < 5 ? 9 : 0)) * 10;
        },
      },
      { yPercent: 0, duration: 0.65, ease: "expo.inOut", stagger: 0.07 },
      GRAPHIC,
    );
    reveal(
      all("[data-mark]", figure),
      { opacity: 0 },
      { opacity: 1, duration: FADE, ease: "expo.out" },
      CAP - FADE,
    );
  }

  // 4. Text, last.
  reveal(
    all("[data-text]"),
    { opacity: 0 },
    { opacity: 1, duration: FADE, ease: "expo.out" },
    Math.min(timeline.duration(), CAP - FADE),
  );

  if (timeline.duration() > CAP) timeline.duration(CAP);
}

/**
 * A section that plays its entrance once, when its top reaches 78% of the screen. A
 * section only marks its parts:
 *
 * - `data-rule` (`="y"` for a vertical one): the line draws in
 * - `data-unfold`: the headline unfolds by line (static markup only, see `unfold`)
 * - `data-shutter`: the drawing's `roof` and `base` layers start shut and open once
 * - `data-open`: the picture opens from the bottom
 * - `data-wave`: its `path`s scale in from the center
 * - `data-roll`: the `Odometer`s inside it roll
 * - `data-text`: fades in last
 *
 * Without script, and under reduced motion, everything is simply there.
 */
export function SectionMotion({
  as = "section",
  withSection = false,
  ...props
}: Props) {
  const root = useRef<HTMLElement>(null);
  const Tag = as as "section";

  useGSAP(() => {
    const section = root.current!;
    gsap.matchMedia().add(MOTION, () => {
      const trigger = withSection ? section.closest("section")! : section;
      const enter = homeEnter(trigger, 0.78);
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger,
          // A short last section may never reach 78%; start at the page's end instead.
          start: () => Math.min(enter(), ScrollTrigger.maxScroll(window) - 1),
          // No `once` here: it removes the trigger as soon as it is passed. When a page
          // opens far down, several go during one refresh and GSAP reads past the end of
          // its list, which crashes the page. The entrance only ever plays forward anyway.
        },
      });
      entrance(section, timeline);
      // A keyboard user can reach a link that is still waiting to fade in.
      const play = () => timeline.play();
      section.addEventListener("focusin", play);
      return () => section.removeEventListener("focusin", play);
    });
  });

  return <Tag ref={root} {...props} />;
}
