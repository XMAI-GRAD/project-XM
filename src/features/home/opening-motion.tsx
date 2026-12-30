"use client";

import { useRef, type ReactNode } from "react";
import {
  gsap,
  restingTop,
  ScrollTrigger,
  useGSAP,
  MOTION,
} from "./motion/gsap";
import { shutterTravel } from "./motion/shutter";
import { scrollToImmediate } from "@/components/smooth-scroll";
import { takeHomeEntry } from "./section-link";
import { letterMove, unionBox } from "./letter-move";
import {
  OPENING_ENTRANCE,
  OPENING_REVEAL_TIMING as T,
  OPENING_SCROLL_VH,
  openingTransitionEnd,
  tiersStartFor,
} from "./opening-snap";
import s from "./opening-motion.module.css";

const FRAME_SHUT_EASE = "power2.inOut";

/**
 * Moves the opening's wordmark into the header logo as the page scrolls. The static
 * artwork stays in the DOM; a copy of it is moved in a fixed layer above the header.
 * The roof and base around it shrink onto the hero drawing and shut where that drawing
 * stands shut, so the hero opens the same shape.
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
        const frame = opening.querySelector<HTMLElement>(
          "[data-opening-frame]",
        );
        const halves = [
          ...opening.querySelectorAll<HTMLElement>("[data-opening-half]"),
        ];
        const scene = board?.querySelector<SVGSVGElement>(
          "[data-hero-scene] svg",
        );
        const logo = header.querySelector<HTMLElement>("[data-header-logo]");
        const marks = logo
          ? [...logo.querySelectorAll<SVGSVGElement>(":scope > svg")]
          : [];
        if (!backdrop || !entry || !art || !board || !logo || !marks.length)
          return;
        if (!frame || halves.length !== 2 || !scene) return;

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
        // The hero's own roof and base, and where they stand shut, for the ticker below.
        const heroHalves = ["roof", "base"].map((name) =>
          scene.querySelector<SVGGElement>(`[data-layer="${name}"]`)!,
        );
        const landing = { scale: 0, shut: [0, 0] };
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
          // Where the hero drawing stands on screen while the board is held.
          const drawing = scene.getBoundingClientRect();
          const drawingTop = restingTop(scene) - restingTop(board);
          const key = [
            drawing.left,
            drawingTop,
            drawing.width,
            ...halves.flatMap((half) => [half.offsetTop, half.offsetWidth]),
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
                // A refresh wipes the start states of the tweens that come later, which
                // left the header visible on the opening. Going to the end and back
                // renders them all again.
                onRefresh: (self) => {
                  const animation = self.animation;
                  if (!animation?.duration()) return;
                  const progress = animation.progress();
                  animation.progress(1, true).progress(progress, true);
                },
              },
            });
            current = timeline;
            // The board holds in view while the wordmark arrives.
            timeline.fromTo(board, { y: -edge }, { y: 0 }, 0);
            timeline.fromTo([backdrop, frame], { y: 0 }, { y: edge }, 0);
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
            // The roof and base go to the hero drawing, which holds the same two shapes
            // in the same units, and shut where it stands shut.
            const print = scene.viewBox.baseVal;
            const scale = drawing.width / print.width;
            const [heroRoof, heroBase] = heroHalves.map((el) => el.getBBox());
            const travel = shutterTravel(
              heroRoof.y + heroRoof.height,
              heroBase.y,
            );
            landing.scale = scale;
            landing.shut = [travel.roof, travel.base];
            halves.forEach((half, i) => {
              const shape = half.querySelector("svg")!;
              const view = shape.viewBox.baseVal;
              const shut = i === 0 ? travel.roof : travel.base;
              timeline.fromTo(
                shape,
                { x: 0, scale: 1, transformOrigin: "0 0" },
                {
                  x:
                    drawing.left +
                    (view.x - print.x) * scale -
                    origin.left -
                    half.offsetLeft,
                  scale: (view.width * scale) / half.offsetWidth,
                  duration: T.frameMoveEnd,
                  ease: "power1.inOut",
                },
                0,
              );
              timeline.fromTo(
                shape,
                { y: 0 },
                {
                  y:
                    drawingTop +
                    (view.y - print.y + shut) * scale -
                    half.offsetTop,
                  duration: T.frameShutEnd - T.frameShutStart,
                  ease: FRAME_SHUT_EASE,
                },
                T.frameShutStart,
              );
            });
            timeline.fromTo(
              frame,
              { opacity: 1 },
              { opacity: 0, duration: T.boardFadeEnd - T.frameFadeStart },
              T.frameFadeStart,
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
        [host, opening, art, header, scene, scene.closest("section")!].forEach(
          (element) => observer.observe(element),
        );

        // Entrance: the roof and base shut over the wordmark once, then open. It starts from
        // the open state, which the page shows before this script runs.
        // The boxes around the drawings carry what the scroll does not: the entrance, and
        // how far the hero's own roof and base stand from shut. The closer the frame is to
        // the hero, the more it copies them, so the two never show in different places while
        // the hero is still closing on the way back.
        const entrance = { shift: 0 };
        const shutEase = gsap.parseEase(FRAME_SHUT_EASE);
        const setters = halves.map((half) => ({
          x: gsap.quickSetter(half, "x", "px"),
          y: gsap.quickSetter(half, "y", "px"),
        }));
        const follow = () => {
          const progress = current?.progress() ?? 0;
          if (progress === 1) return;
          const near = shutEase(
            gsap.utils.clamp(
              0,
              1,
              (progress - T.frameShutStart) /
                (T.frameShutEnd - T.frameShutStart),
            ),
          );
          const pull = near * landing.scale;
          setters.forEach((set, i) => {
            const x = Number(gsap.getProperty(heroHalves[i], "x"));
            const y = Number(gsap.getProperty(heroHalves[i], "y"));
            const inward = i === 0 ? entrance.shift : -entrance.shift;
            set.x(x * pull);
            set.y(inward + (y - landing.shut[i]) * pull);
          });
        };
        gsap.ticker.add(follow);

        const origin = opening.querySelector("[data-opening-origin]")!;
        const endEntrance = () =>
          gsap.set([...halves, origin], {
            clearProps: "transform,translate,rotate,scale,clipPath",
          });
        if (window.scrollY < 1 && !window.location.hash) {
          const [roof, base] = halves;
          const half =
            (base.offsetTop - roof.offsetTop - roof.offsetHeight) / 2;
          const covered = art.getBoundingClientRect().height / 2;
          const gate = { open: 1 };
          gsap
            .timeline({
              onUpdate: () => {
                const gap = half * gate.open;
                entrance.shift = half - gap;
                // The wordmark shows only between them.
                gsap.set(origin, {
                  clipPath: `inset(${covered - gap}px -10%)`,
                });
              },
              onComplete: () => gsap.set(origin, { clearProps: "clipPath" }),
            })
            .to(gate, {
              open: 0,
              duration: OPENING_ENTRANCE.shut,
              ease: "power3.in",
            })
            .to(
              gate,
              { open: 1, duration: OPENING_ENTRANCE.open, ease: "expo.out" },
              `+=${OPENING_ENTRANCE.hold}`,
            );
        }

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
          gsap.ticker.remove(follow);
          layout?.revert();
          endEntrance();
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
