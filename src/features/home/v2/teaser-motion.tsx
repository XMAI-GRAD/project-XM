"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION, useGSAP } from "../motion/gsap";
import { LINKS, NODES } from "./teaser-graph";

/**
 * The teaser's drift: every node wanders a few percent around its resting place on its
 * own slow loop, and the thin lines follow. The drift pauses while the pointer or
 * keyboard focus is in the section, so a node can be read and the link reached. Under
 * reduced motion the graph stays at rest (the lines are still drawn from the rests).
 */
export function TeaserMotion({
  id,
  className,
  children,
}: {
  id: string;
  className: string;
  children: ReactNode;
}) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const nodes = [...el.querySelectorAll<HTMLElement>("[data-node]")];
      const lines = new Map(
        LINKS.map(([a, b]) => [
          `${a}-${b}`,
          el.querySelector<SVGLineElement>(`[data-link="${a}-${b}"]`)!,
        ]),
      );
      const at = NODES.map(([x, y]) => ({ x, y }));
      const draw = () => {
        nodes.forEach((node, i) => {
          node.style.left = `${at[i].x}%`;
          node.style.top = `${at[i].y}%`;
        });
        LINKS.forEach(([a, b]) => {
          const line = lines.get(`${a}-${b}`)!;
          line.setAttribute("x1", String(at[a].x));
          line.setAttribute("y1", String(at[a].y));
          line.setAttribute("x2", String(at[b].x));
          line.setAttribute("y2", String(at[b].y));
        });
      };
      draw();

      gsap.matchMedia().add(MOTION, () => {
        const tweens = at.map((p, i) => {
          const [rx, ry] = NODES[i];
          return gsap.to(p, {
            x: rx + gsap.utils.random(-4, 4),
            y: ry + gsap.utils.random(-5, 5),
            duration: gsap.utils.random(3.5, 6),
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            onUpdate: draw,
          });
        });
        const pause = () => tweens.forEach((t) => t.pause());
        const play = () => tweens.forEach((t) => t.play());
        const blur = (e: FocusEvent) => {
          if (!el.contains(e.relatedTarget as Node | null)) play();
        };
        el.addEventListener("pointerenter", pause);
        el.addEventListener("pointerleave", play);
        el.addEventListener("focusin", pause);
        el.addEventListener("focusout", blur);
        return () => {
          el.removeEventListener("pointerenter", pause);
          el.removeEventListener("pointerleave", play);
          el.removeEventListener("focusin", pause);
          el.removeEventListener("focusout", blur);
          at.forEach((p, i) =>
            Object.assign(p, { x: NODES[i][0], y: NODES[i][1] }),
          );
          draw();
        };
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id={id}
      className={className}
      aria-labelledby="home-teaser-title"
      data-header="light"
    >
      {children}
    </section>
  );
}
