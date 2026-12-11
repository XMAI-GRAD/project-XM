"use client";

import { useRef, type ReactNode } from "react";
import {
  gsap,
  MOTION,
  restingTop,
  ScrollTrigger,
  useGSAP,
} from "../motion/gsap";

/**
 * Keeps the strip's outline copy of the title exactly over the pinned title, so where
 * the strip passes over it the title reads in outline. The outline lives inside the
 * strip (clipped by it); each scroll moves it by the distance between the two. Under
 * reduced motion the outline stays hidden (projects.module.css) and the strip simply
 * covers the title.
 */
export function ProjectsMotion({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        const intro = root.current!;
        const giant = intro.querySelector<HTMLElement>("[data-giant]")!;
        const strip = intro.querySelector<HTMLElement>("[data-strip]")!;
        const outline = intro.querySelector<SVGElement>("[data-outline]")!;
        const setY = gsap.quickSetter(outline, "y", "px");
        const align = () =>
          setY(
            giant.getBoundingClientRect().top -
              strip.getBoundingClientRect().top,
          );
        align();
        ScrollTrigger.create({
          trigger: intro,
          start: () => restingTop(intro) - window.innerHeight,
          end: () => restingTop(intro) + intro.offsetHeight,
          onUpdate: align,
          onRefresh: align,
        });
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
