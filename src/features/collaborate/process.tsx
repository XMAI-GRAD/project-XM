"use client";

import { useRef } from "react";
import { gsap, MOTION, useGSAP } from "@/features/home/motion/gsap";
import s from "./collaborate.module.css";

/** One line icon per step (viewBox 100): a ring, then what the step does. */
const ICONS: string[][] = [
  // 01 receipt: an arrow into a tray
  ["M50 22V56", "M36 44L50 58L64 44", "M28 62V74H72V62"],
  // 02 consultation: two speech bubbles
  ["M24 28H56V50H38L28 60V50H24Z", "M44 56V66H62L72 74V66H76V44H62"],
  // 03 coordination: three linked nodes
  [
    "M50 36L34 62",
    "M50 36L66 62",
    "M40 68H60",
    "M50 36m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0",
    "M30 68m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0",
    "M70 68m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0",
  ],
  // 04 delivery: a flag
  ["M34 78V24", "M34 26H70L60 40L70 54H34"],
];
const DRAW = 0.9;
const STEP = 0.35;

/**
 * The four-step process: numbered line icons, each drawn as the list enters the
 * viewport (SPEC Part 3, Motion). Under reduced motion the icons are simply drawn.
 */
export function Process({ steps, label }: { steps: string[]; label: string }) {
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
            item.querySelectorAll("[data-draw]"),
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
            <circle cx="50" cy="50" r="46" data-draw />
            {ICONS[i % ICONS.length].map((d) => (
              <path key={d} d={d} data-draw />
            ))}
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
