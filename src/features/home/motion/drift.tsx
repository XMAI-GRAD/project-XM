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
  /** The same sideways, as a share of the screen's width. */
  across?: number;
  /** Turns by this many degrees on the way in, and again on the way out. */
  turn?: number;
  /** The same, for layers of the drawing inside: `data-layer` to share. */
  layers?: Record<string, number>;
  /** Its size as the section arrives and as it leaves; 1 when centered. */
  scale?: [arriving: number, leaving: number];
  /** What `scale` grows from. */
  origin?: string;
  /** For the first section: stands in its place at first and moves only as it leaves. */
  exit?: boolean;
  children: ReactNode;
}

/**
 * Depth (DESIGN.md 5.E): moves its content with the scroll, at another rate than the page.
 * Everything is in its printed place while the section is centered.
 *
 * It writes `x`, `y`, `rotation` and `scale` on its own element and `y` on the named layers, so none of
 * them may have another tween on the same property.
 */
export function Drift({
  as = "div",
  by = 0,
  across = 0,
  turn = 0,
  layers,
  scale,
  origin = "50% 50%",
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
      if (across) {
        const far = () => across * window.innerWidth;
        pass(el, { x: far }, { x: 0 }, { x: () => -far() });
      }
      if (turn)
        pass(el, { rotation: -turn }, { rotation: 0 }, { rotation: turn });
      if (scale)
        pass(
          el,
          { scale: scale[0], transformOrigin: origin },
          { scale: 1, transformOrigin: origin },
          { scale: scale[1], transformOrigin: origin },
        );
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
