"use client";

import {
  useRef,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";
import { DEPTH, gsap, restingTop, useGSAP } from "./gsap";

interface Props {
  as?: "div" | "li";
  className?: string;
  style?: CSSProperties;
  /**
   * How far it stands from its place as the section arrives, as a share of the screen's
   * height. It passes its place when the section is centered and leaves by as much on the
   * other side, so a larger number looks nearer. A negative one runs the other way.
   */
  by?: number;
  /** The same, for layers of the drawing inside: `data-layer` to share. */
  layers?: Record<string, number>;
  /** For the first section: stands in its place at first and moves only as it leaves. */
  exit?: boolean;
  children: ReactNode;
}

/**
 * Depth (DESIGN.md 5.E): moves its content with the scroll, at another rate than the page.
 * Everything is in its printed place while the section is centered.
 *
 * It writes `y` on its own element and on the named layers, so none of them may have
 * another tween on it.
 */
export function Drift({
  as = "div",
  by = 0,
  layers,
  exit = false,
  children,
  ...props
}: Props) {
  const root = useRef<HTMLElement>(null);
  const Tag = as as "div";

  useGSAP(() => {
    const el = root.current!;
    const section = el.closest("section")!;
    gsap.matchMedia().add(DEPTH, () => {
      const timeline = gsap.timeline({
        defaults: { duration: 1, immediateRender: false },
        scrollTrigger: {
          trigger: section,
          start: () => restingTop(section) - (exit ? 0 : window.innerHeight),
          end: () => restingTop(section) + section.offsetHeight,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
      // It slows down toward its place, so the print holds for a moment.
      const pass = (
        target: Element,
        arriving: gsap.TweenVars,
        place: gsap.TweenVars,
        leaving: gsap.TweenVars,
      ) => {
        if (exit) {
          timeline.fromTo(target, place, { ...leaving, ease: "none" }, 0);
          return;
        }
        timeline
          .fromTo(
            target,
            arriving,
            { ...place, ease: "power1.out", immediateRender: true },
            0,
          )
          .fromTo(target, place, { ...leaving, ease: "power1.in" }, 1);
      };

      if (by) {
        const far = () => by * window.innerHeight;
        pass(el, { y: far }, { y: 0 }, { y: () => -far() });
      }
      for (const [name, share] of Object.entries(layers ?? {}))
        for (const layer of el.querySelectorAll<SVGGElement>(
          `[data-layer="${name}"]`,
        )) {
          const svg = layer.ownerSVGElement!;
          // Layers move in the drawing's own units. A hidden drawing has no width.
          const far = () =>
            (share * window.innerHeight * svg.viewBox.baseVal.width) /
            (svg.clientWidth || Infinity);
          pass(layer, { y: far }, { y: 0 }, { y: () => -far() });
        }
    });
  });

  return (
    <Tag ref={root as RefObject<HTMLDivElement>} data-drift {...props}>
      {children}
    </Tag>
  );
}
