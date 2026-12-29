"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { OPENING_REVEAL_TIMING } from "../opening-snap";

gsap.registerPlugin(useGSAP, ScrollTrigger, DrawSVGPlugin);

/** Home motion plays only here; under reduced motion everything stays in place. */
export const MOTION = "(prefers-reduced-motion: no-preference)";
/** Hover effects, for pointers that can hover. */
export const HOVER =
  "(prefers-reduced-motion: no-preference) and (hover: hover)";
/** Depth drift: only where a section's parts stand side by side. */
export const DEPTH = `${MOTION} and (min-width: 80rem)`;
/** A pinned stage. The same query as in fields.module.css, which gives it its height. */
export const STAGE = `${MOTION} and (min-width: 1024px) and (min-height: 640px)`;

/**
 * A Home element's document top at rest. The opening translates the board (by up to
 * 0.7 × the viewport at the top of the page) and the logo hold translates main; a
 * ScrollTrigger refresh can catch either mid-move, so a Home trigger computes its
 * start and end from this, never from a plain "top …" string. The same goes for a
 * `Drift` around the target, and for a pinned stage, which may already be stuck.
 */
export function restingTop(target: Element): number {
  const pin = target.closest<HTMLElement>("[data-pin]");
  if (pin && pin !== target && getComputedStyle(pin).position === "sticky")
    return (
      restingTop(pin.parentElement!) +
      target.getBoundingClientRect().top -
      pin.getBoundingClientRect().top
    );
  let top = target.getBoundingClientRect().top + window.scrollY;
  for (
    let drift = target.closest("[data-drift]");
    drift;
    drift = drift.parentElement?.closest("[data-drift]") ?? null
  )
    top -= Number(gsap.getProperty(drift, "y")) || 0;
  const board = target.closest<HTMLElement>('[data-home-design="web-02"]');
  if (board) {
    top -= Number(gsap.getProperty(board, "y")) || 0;
    const main = board.querySelector("main");
    if (main) top -= Number(gsap.getProperty(main, "y")) || 0;
  }
  return top;
}

/**
 * Keep dev's entrance thresholds in the visible scene: from when the board is fully
 * visible, which can be before the opening ends.
 */
export function homeEnter(
  target: Element | null,
  viewport = 0.7,
  hero = false,
) {
  return () => {
    if (!target) return 0;
    const board = target.closest<HTMLElement>('[data-home-design="web-02"]');
    const main = board?.querySelector("main");
    const opening = board?.parentElement?.querySelector("[data-opening]");
    let top = restingTop(target);
    if (board && main && opening) {
      if (!hero)
        top +=
          parseFloat(
            getComputedStyle(board).getPropertyValue("--brand-hold"),
          ) || 0;
      const openingEnd =
        opening.getBoundingClientRect().bottom + window.scrollY;
      // The board is held still on screen and fully visible from here, so the hero
      // can play before the opening ends. The logo link and keyboard entry land past
      // it, so it plays there too without a wheel.
      return Math.max(
        openingEnd * OPENING_REVEAL_TIMING.boardFadeEnd,
        top - window.innerHeight * viewport,
      );
    }
    return top - window.innerHeight * viewport;
  };
}

/**
 * What a word's tween must clear when it ends. A split word is an inline-block in a
 * heading trimmed to its capitals (text-box); left with an inline transform, Chrome
 * can lay its line out taller, so the lines below shift once the motion is over.
 */
export const CLEAR_WORD = "transform,translate,rotate,scale,opacity";

export { gsap, ScrollTrigger, useGSAP };
