"use client";

import { useRef, type ReactNode } from "react";
import { gsap, homeEnter, HOVER, MOTION, useGSAP } from "../motion/gsap";
import { OVERSHOOT_EASE } from "../motion/timing";

/**
 * The fields list's motion. On arrival the rows slide up from under their top rule,
 * one after another. On hover or keyboard focus, the round preview shows the row's
 * mark: it grows in at the row and follows the pointer along it, and shrinks away when
 * the list is left. Under reduced motion the preview simply appears at the row's centre.
 */
export function FieldsListMotion({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const list = root.current!;
      const preview = list.querySelector<HTMLElement>("[data-field-preview]")!;
      const rows = [...list.querySelectorAll<HTMLElement>("[data-field-row]")];
      const items = new Map(
        [...preview.querySelectorAll<HTMLElement>("[data-preview]")].map(
          (el) => [el.dataset.preview!, el],
        ),
      );
      const media = gsap.matchMedia();

      media.add(MOTION, () => {
        // Explicit start state (see hero-motion.tsx: staggered from() pre-renders one).
        gsap.set(rows, { yPercent: 100, opacity: 0 });
        gsap.to(rows, {
          yPercent: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: list,
            start: homeEnter(list, 0.8),
            once: true,
          },
        });
      });

      // Which mark shows, and where the preview sits (relative to the list).
      let current = "";
      const show = contextSafe!(
        (slug: string, row: HTMLElement, x?: number) => {
          const box = list.getBoundingClientRect();
          const r = row.getBoundingClientRect();
          const top = r.top - box.top + r.height / 2;
          const left = x ?? box.width * 0.55;
          const animate = window.matchMedia(MOTION).matches;
          if (slug !== current) {
            items.forEach((el, key) =>
              gsap.set(el, { autoAlpha: key === slug ? 1 : 0 }),
            );
            current = slug;
          }
          if (animate) {
            gsap.to(preview, {
              top,
              left,
              scale: 1,
              autoAlpha: 1,
              duration: 0.45,
              ease: OVERSHOOT_EASE,
              overwrite: "auto",
            });
          } else gsap.set(preview, { top, left, scale: 1, autoAlpha: 1 });
        },
      );
      const hide = contextSafe!(() => {
        current = "";
        const animate = window.matchMedia(MOTION).matches;
        if (animate)
          gsap.to(preview, {
            scale: 0.4,
            autoAlpha: 0,
            duration: 0.3,
            ease: "power2.in",
            overwrite: "auto",
          });
        else gsap.set(preview, { autoAlpha: 0 });
      });

      gsap.set(preview, { autoAlpha: 0, scale: 0.4 });
      const cleanups: (() => void)[] = [];
      for (const row of rows) {
        const slug = row.dataset.fieldRow!;
        const move = (event: PointerEvent) => {
          if (!window.matchMedia(HOVER).matches) return;
          show(slug, row, event.clientX - list.getBoundingClientRect().left);
        };
        const focus = () => show(slug, row);
        row.addEventListener("pointermove", move);
        row.addEventListener("focus", focus);
        cleanups.push(() => {
          row.removeEventListener("pointermove", move);
          row.removeEventListener("focus", focus);
        });
      }
      const leave = () => hide();
      const blur = (event: FocusEvent) => {
        if (!list.contains(event.relatedTarget as Node | null)) hide();
      };
      list.addEventListener("pointerleave", leave);
      list.addEventListener("focusout", blur);
      return () => {
        cleanups.forEach((off) => off());
        list.removeEventListener("pointerleave", leave);
        list.removeEventListener("focusout", blur);
        media.revert();
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
