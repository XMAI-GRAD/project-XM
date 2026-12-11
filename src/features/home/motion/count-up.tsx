"use client";

import { useRef } from "react";
import { formatFigure, parseFigure } from "../v2/figure";
import { homeEnter, gsap, MOTION, useGSAP } from "./gsap";
import { REVEAL_CAP } from "./timing";

/**
 * A figure ("128", "500+", "1.000+") that counts up from 0 the first time it scrolls
 * into view. Its box keeps the width of the final text, so nothing around it shifts
 * while it counts. Screen readers, and reduced motion, get the final text only.
 */
export function CountUp({ to }: { to: string }) {
  const digits = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const el = digits.current!;
    const figure = parseFigure(to);
    if (!figure) return;
    gsap.matchMedia().add(MOTION, () => {
      const count = { value: 0 };
      el.textContent = formatFigure(0, figure.suffix);
      gsap.to(count, {
        value: figure.target,
        duration: REVEAL_CAP,
        ease: "power2.out",
        onUpdate: () => {
          el.textContent = formatFigure(count.value, figure.suffix);
        },
        scrollTrigger: { trigger: el, start: homeEnter(el, 0.75), once: true },
      });
      return () => {
        el.textContent = to;
      };
    });
  });

  return (
    <>
      <span className="sr-only">{to}</span>
      <span
        ref={digits}
        aria-hidden="true"
        style={{
          display: "inline-block",
          minWidth: `${to.length}ch`,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {to}
      </span>
    </>
  );
}
