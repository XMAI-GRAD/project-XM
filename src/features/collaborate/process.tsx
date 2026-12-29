"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION, useGSAP } from "@/features/home/motion/gsap";
import s from "./collaborate.module.css";

const LINES = "circle, path[stroke]:not([stroke-dasharray])";
/** A filled diamond, or a dotted line (drawing one would leave it solid): it grows once
    the lines are in. */
const REST = "path:not([stroke]), path[stroke-dasharray]";
const DRAW = 0.9;
const STEP = 0.35;

/**
 * The four-step process: a numbered brand icon in a ring per step, each drawn as the
 * list enters the viewport (SPEC Part 3, Motion). Under reduced motion the icons are
 * simply drawn. They come in as nodes, so their paths stay out of the client bundle.
 */
export function Process({
  steps,
  icons,
  label,
}: {
  steps: string[];
  icons: ReactNode[];
  label: string;
}) {
  const root = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        const items = root.current!.querySelectorAll("[data-step]");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top 80%",
            once: true,
          },
        });
        items.forEach((item, i) => {
          const at = i * STEP;
          tl.fromTo(
            item.querySelectorAll(LINES),
            { drawSVG: "0% 0%" },
            {
              drawSVG: "0% 100%",
              duration: DRAW,
              ease: "power2.inOut",
              stagger: 0.12,
            },
            at,
          ).fromTo(
            item.querySelectorAll("[data-label]"),
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
            at + 0.2,
          );
          const rest = item.querySelectorAll(REST);
          if (rest.length)
            tl.fromTo(
              rest,
              { scale: 0, transformOrigin: "50% 50%" },
              { scale: 1, duration: 0.4, ease: "power3.out" },
              at + DRAW,
            );
        });
      });
    },
    { scope: root },
  );

  return (
    <ol ref={root} className={s.process} aria-label={label}>
      {steps.map((text, i) => (
        <li key={text} className={s.processStep} data-step>
          <svg
            className={s.processIcon}
            viewBox="0 0 100 100"
            aria-hidden="true"
          >
            <circle cx="50" cy="50" r="46" />
            {icons[i % icons.length]}
          </svg>
          <p className={s.processNumber} data-label>
            {String(i + 1).padStart(2, "0")}
          </p>
          <p className={s.processText} data-label>
            {text}
          </p>
        </li>
      ))}
    </ol>
  );
}
