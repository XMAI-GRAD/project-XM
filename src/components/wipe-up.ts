"use client";

import { gsap } from "@/features/home/motion/gsap";

const UP = 0.45;
const DOWN = 0.35;

/**
 * The Fyrtel wipe-up (SPEC Part 3, Motion): each card's fill rises from its foot on
 * hover or keyboard focus, and sinks back after. A card is any `[data-wipe]` under
 * `root`, its fill the `[data-fill]` inside it, at rest below the card in CSS
 * (`transform: translateY(101%)`). Call it inside a HOVER `gsap.matchMedia()` branch
 * and return what it returns: without hover motion the card's CSS hover state shows
 * the fill at once.
 */
export function wipeUp(root: Element) {
  const off = [...root.querySelectorAll<HTMLElement>("[data-wipe]")].map(
    (card) => {
      const fill = card.querySelector<HTMLElement>("[data-fill]");
      if (!fill) return () => {};
      // The CSS rest state reads back as pixels: keep it all in yPercent, so the
      // fill follows the card's height.
      gsap.set(fill, { y: 0, yPercent: 101 });
      const rise = () =>
        gsap.to(fill, {
          yPercent: 0,
          duration: UP,
          ease: "power3.out",
          overwrite: true,
        });
      const sink = (event: Event) => {
        // Not while focus only moves within the card, nor when the pointer leaves a
        // card that still has focus.
        const next = (event as FocusEvent).relatedTarget;
        if (
          event.type === "focusout" &&
          next instanceof Node &&
          card.contains(next)
        )
          return;
        if (
          event.type === "pointerleave" &&
          card.contains(document.activeElement)
        )
          return;
        gsap.to(fill, {
          yPercent: 101,
          duration: DOWN,
          ease: "power2.in",
          overwrite: true,
        });
      };
      card.addEventListener("pointerenter", rise);
      card.addEventListener("pointerleave", sink);
      card.addEventListener("focusin", rise);
      card.addEventListener("focusout", sink);
      return () => {
        card.removeEventListener("pointerenter", rise);
        card.removeEventListener("pointerleave", sink);
        card.removeEventListener("focusin", rise);
        card.removeEventListener("focusout", sink);
      };
    },
  );
  return () => off.forEach((o) => o());
}
