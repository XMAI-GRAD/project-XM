"use client";

import { useRef, type ReactNode } from "react";
import { gsap, homeEnter, MOTION, useGSAP } from "../motion/gsap";

/**
 * The closing title's arrival: each line rises from under its clip, one after another,
 * when the section comes into view; the flow links fade up after. Under reduced motion
 * everything is in place from the start.
 */
export function CollaborateMotion({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        const el = root.current!;
        const lines = el.querySelectorAll("[data-line]");
        const flows = el.querySelectorAll("li");
        gsap.set(lines, { yPercent: 110 });
        gsap.set(flows, { y: 24, opacity: 0 });
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: { trigger: el, start: homeEnter(el, 0.6), once: true },
        });
        tl.to(lines, { yPercent: 0, duration: 1, stagger: 0.12 }).to(
          flows,
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.1 },
          "-=0.5",
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className={className} data-header="mauve">
      {children}
    </section>
  );
}
