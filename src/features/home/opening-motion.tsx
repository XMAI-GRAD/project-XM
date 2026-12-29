"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION } from "./motion/gsap";
import { scrollToImmediate } from "@/components/smooth-scroll";
import { takeHomeEntry } from "./section-link";
import { letterMove, unionBox } from "./letter-move";
import {
  OPENING_REVEAL_TIMING as T,
  OPENING_SCROLL_VH,
  openingTransitionEnd,
  tiersStartFor,
} from "./opening-snap";
import s from "./opening-motion.module.css";

/**
 * Moves the opening's wordmark into the header logo as the page scrolls. The static
 * artwork stays in the DOM; a copy of it is moved in a fixed layer above the header.
 */
export function HomeOpeningMotion({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const host = root.current;
      const overlay = layer.current;
      const opening = host?.querySelector<HTMLElement>("[data-opening]");
      const header = host?.querySelector<HTMLElement>("[data-site-header]");
      if (!host || !overlay || !opening || !header) return;
      const contentTop = () =>
        openingTransitionEnd(
          opening.getBoundingClientRect().bottom,
          window.scrollY,
          opening.getClientRects().length === 0,
        );

      const media = gsap.matchMedia();
      media.add(MOTION, () => {
        const backdrop = opening.querySelector<HTMLElement>(
          "[data-opening-backdrop]",
        );
        const entry = opening.querySelector<HTMLAnchorElement>(
          "[data-opening-logo]",
        );
        const art = entry?.querySelector<SVGSVGElement>("svg");
        const board = host.querySelector<HTMLElement>(
          '[data-home-design="web-02"]',
        );
        const logo = header.querySelector<HTMLElement>("[data-header-logo]");
        const marks = logo
          ? [...logo.querySelectorAll<SVGSVGElement>(":scope > svg")]
          : [];
        if (!backdrop || !entry || !art || !board || !logo || !marks.length)
          return;

        const wordmark = art.cloneNode(true) as SVGSVGElement;
        overlay.replaceChildren(wordmark);
        const letters = [
          ...wordmark.querySelectorAll<SVGPathElement>("[data-letter]"),
        ];
        const taglines = [
          ...wordmark.querySelectorAll<SVGPathElement>("[data-tagline]"),
        ];
        const real = [
          ...logo.querySelectorAll<SVGPathElement>("[data-letter]"),
        ];

        // The scroll height and the phase must be set before the first measurement.
        host.style.setProperty(
          "--opening-scroll-vh",
          String(OPENING_SCROLL_VH),
        );
        host.dataset.openingMotion = "active";

        let layout: gsap.Context | undefined;
        let current: gsap.core.Timeline | undefined;
        let scheduled = 0;
        let previous = "";
        const rebuild = () => {
          const mark = marks.find((m) => m.getClientRects().length > 0);
          if (!mark) return;
          const origin = host.getBoundingClientRect();
          const artRect = art.getBoundingClientRect();
          const slot = mark.getBoundingClientRect();
          const edge = opening.getBoundingClientRect().bottom - origin.top;
          if (!origin.width || !artRect.width) return;
          // Where the wordmark sits at scroll 0.
          const box = {
            left: artRect.left,
            top: artRect.top - origin.top,
            width: artRect.width,
            height: artRect.height,
          };
          const key = [
            origin.width,
            edge,
            box.left,
            box.top,
            box.width,
            box.height,
            slot.left,
            slot.top,
            slot.width,
            slot.height,
          ]
            .map((n) => n.toFixed(2))
            .join();
          if (key === previous) return;
          previous = key;
          layout?.revert();
          layout = gsap.context(() => {
            gsap.set(wordmark, {
              position: "absolute",
              left: box.left,
              top: box.top,
              width: box.width,
              height: box.height,
              overflow: "visible",
            });
            // Measured after the placement above.
            const view = wordmark.viewBox.baseVal;
            const at = wordmark.getBoundingClientRect();
            const unit = {
              x: view.width / at.width,
              y: view.height / at.height,
            };
            const pairs = letters.map((path) => {
              const key = path.dataset.letter ?? "";
              const target = unionBox(
                [
                  ...logo.querySelectorAll<SVGPathElement>(
                    `[data-letter="${key}"]`,
                  ),
                ].map((p) => p.getBoundingClientRect()),
              );
              const from = path.getBBox();
              const to = target.width
                ? {
                    x: view.x + (target.x - at.left) * unit.x,
                    y: view.y + (target.y - at.top) * unit.y,
                    width: target.width * unit.x,
                    height: target.height * unit.y,
                  }
                : { x: 0, y: 0, width: 0, height: 0 };
              return {
                path,
                from,
                move: letterMove(from, to),
                partner: target.width > 0,
              };
            });
            const partnered = pairs.filter((pair) => pair.partner);
            const unpartnered = pairs.filter((pair) => !pair.partner);

            // Next lands a #section with scrollIntoView() while the board is still held
            // up, and would stop short by that hold. Taking it off the margin cancels it.
            const targets = [
              ...board.querySelectorAll<HTMLElement>("main[id], section[id]"),
            ].map((section) => {
              section.style.removeProperty("scroll-margin-top");
              return {
                section,
                margin: getComputedStyle(section).scrollMarginTop,
              };
            });

            const timeline = gsap.timeline({
              defaults: { duration: 1, ease: "none" },
              scrollTrigger: {
                trigger: opening,
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            });
            current = timeline;
            // The board holds in view while the wordmark arrives.
            timeline.fromTo(board, { y: -edge }, { y: 0 }, 0);
            timeline.fromTo(backdrop, { y: 0 }, { y: edge }, 0);
            // Solid until the board comes in; the page behind it still has the old ground.
            timeline.fromTo(
              backdrop,
              { opacity: 1 },
              {
                opacity: 0,
                duration: T.wordmarkEnd - T.boardFadeStart,
                ease: "power1.inOut",
              },
              T.boardFadeStart,
            );
            timeline.fromTo(
              board,
              { opacity: 0 },
              {
                opacity: 1,
                duration: T.boardFadeEnd - T.boardFadeStart,
                ease: "power1.inOut",
              },
              T.boardFadeStart,
            );
            const fading = [
              ...taglines,
              ...unpartnered.map((pair) => pair.path),
            ];
            if (fading.length)
              timeline.to(
                fading,
                { opacity: 0, duration: T.taglineFadeEnd },
                0,
              );
            for (const pair of partnered)
              timeline.to(
                pair.path,
                {
                  ...pair.move,
                  svgOrigin: `${pair.from.x} ${pair.from.y}`,
                  duration: T.crossfadeStart,
                },
                0,
              );
            // Cross-fade the copy into the real logo letters, with no dip in between.
            const half = (T.crossfadeEnd - T.crossfadeStart) / 2;
            timeline.fromTo(
              real,
              { opacity: 0 },
              { opacity: 1, duration: half },
              T.crossfadeStart,
            );
            if (partnered.length)
              timeline.to(
                partnered.map((pair) => pair.path),
                { opacity: 0, duration: half },
                T.crossfadeStart + half,
              );

            const roof =
              mark.querySelector<SVGGraphicsElement>('[data-tier="roof"]');
            const base =
              mark.querySelector<SVGGraphicsElement>('[data-tier="base"]');
            const middle = mark.querySelector<SVGGraphicsElement>(
              '[data-tier="middle"]',
            );
            if (roof && base && middle) {
              const tiersStart = tiersStartFor(partnered.length);
              const height = unionBox(
                [
                  ...mark.querySelectorAll<SVGGraphicsElement>("[data-tier]"),
                ].map((tier) => tier.getBBox()),
              ).height;
              const tierVars = {
                duration: T.tiersEnd - tiersStart,
                ease: "power2.out",
              };
              timeline.fromTo(
                roof,
                { y: -height, opacity: 0 },
                { y: 0, opacity: 1, ...tierVars },
                tiersStart,
              );
              timeline.fromTo(
                base,
                { y: height, opacity: 0 },
                { y: 0, opacity: 1, ...tierVars },
                tiersStart,
              );
              timeline.fromTo(
                middle,
                { scale: 0, transformOrigin: "50% 50%" },
                { scale: 1, ...tierVars },
                tiersStart,
              );
            }
            // The header's other controls enter from above once the wordmark settles.
            const parts = [...header.children].filter(
              (child) => child !== logo,
            );
            if (parts.length)
              timeline.fromTo(
                parts,
                { y: T.headerSlideY, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: T.headerEnterEnd - T.headerEnterStart,
                  ease: "power2.out",
                },
                T.headerEnterStart,
              );

            const syncPhase = () => {
              const hold = -Number(gsap.getProperty(board, "y"));
              for (const { section, margin } of targets)
                section.style.scrollMarginTop = `calc(${margin} - ${hold}px)`;
              const progress = timeline.progress();
              const phase =
                progress === 0
                  ? "start"
                  : progress === 1
                    ? "end"
                    : progress < T.wordmarkEnd
                      ? "morph"
                      : "reveal";
              if (host.dataset.openingPhase !== phase) {
                host.dataset.openingPhase = phase;
                entry.tabIndex = phase === "end" ? -1 : 0;
              }
            };
            timeline.eventCallback("onUpdate", syncPhase);
            // Re-measure the Home triggers now that the opening's scroll height applies.
            ScrollTrigger.refresh();
            syncPhase();
          }, host);
        };
        const schedule = () => {
          cancelAnimationFrame(scheduled);
          scheduled = requestAnimationFrame(rebuild);
        };
        rebuild();
        const observer = new ResizeObserver(schedule);
        [host, opening, art, header].forEach((element) =>
          observer.observe(element),
        );

        // Keyboard users must never focus controls behind the fading backdrop.
        const revealFocusedContent = () => {
          const end = contentTop();
          if (window.scrollY < end) {
            scrollToImmediate(end);
            current?.progress(1);
          }
        };
        board.addEventListener("focusin", revealFocusedContent);
        header.addEventListener("focusin", revealFocusedContent);
        window.addEventListener("pageshow", schedule);
        return () => {
          cancelAnimationFrame(scheduled);
          observer.disconnect();
          board.removeEventListener("focusin", revealFocusedContent);
          header.removeEventListener("focusin", revealFocusedContent);
          window.removeEventListener("pageshow", schedule);
          layout?.revert();
          overlay.replaceChildren();
          for (const section of board.querySelectorAll<HTMLElement>(
            "main[id], section[id]",
          ))
            section.style.removeProperty("scroll-margin-top");
          host.style.removeProperty("--opening-scroll-vh");
          delete host.dataset.openingMotion;
          delete host.dataset.openingPhase;
          entry.removeAttribute("tabindex");
        };
      });

      // The shared header can navigate here while the retained home DOM is hidden.
      // Finish the requested entry after the motion is set up; otherwise Next sees the
      // translated header at y=0 and skips anchor scrolling.
      const entryFrame = requestAnimationFrame(() => {
        // Consume after scheduling so React's development effect replay can cancel
        // the first frame without losing the navigation request.
        if (!takeHomeEntry(header.id)) return;
        scrollToImmediate(contentTop());
        header.focus({ preventScroll: true });
      });
      return () => {
        cancelAnimationFrame(entryFrame);
        media.revert();
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} className={`${className} ${s.root}`} data-opening-host>
      {children}
      <div
        ref={layer}
        className={s.overlay}
        aria-hidden="true"
        data-opening-layer
      />
    </div>
  );
}
