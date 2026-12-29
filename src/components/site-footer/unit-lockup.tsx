"use client";

import { useRef } from "react";
import { gsap, MOTION, useGSAP } from "@/features/home/motion/gsap";
import s from "./site-footer.module.css";

/** How long each unit's name stays, in seconds. */
const HOLD = 2.4;

/**
 * The footer lockup (motion from the Fyrtel reference): after the slash, the Centre's
 * units take turns, each sliding up out of a mask. Decorative: the same units are listed,
 * with their emails, in the column below. Under reduced motion the first one stays.
 * `className` sets the names' type where the lockup is used elsewhere (Giới thiệu's
 * operators).
 */
export function UnitLockup({
  units,
  className,
}: {
  units: string[];
  className?: string;
}) {
  const root = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        const names = gsap.utils.toArray<HTMLElement>(
          "[data-unit]",
          root.current,
        );
        if (names.length < 2) return;
        // Clear any pixel offset from a previous mount and show the first name immediately.
        gsap.set(names, { y: 0, yPercent: (i) => (i === 0 ? 0 : 110) });
        const tl = gsap.timeline({ repeat: -1 });
        names.forEach((name, i) => {
          const next = names[(i + 1) % names.length];
          tl.to(
            name,
            { yPercent: -110, duration: 0.6, ease: "power3.inOut" },
            `+=${HOLD}`,
          ).fromTo(
            next,
            { yPercent: 110 },
            {
              yPercent: 0,
              duration: 0.6,
              ease: "power3.inOut",
              immediateRender: false,
            },
            "<",
          );
        });
      });
    },
    { scope: root },
  );

  return (
    <span
      ref={root}
      className={`${s.lockupUnits} ${className ?? ""}`}
      aria-hidden="true"
    >
      {units.map((unit) => (
        <span key={unit} className={s.lockupUnit} data-unit>
          {unit}
        </span>
      ))}
    </span>
  );
}
