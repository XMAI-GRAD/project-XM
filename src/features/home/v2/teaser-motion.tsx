"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  gsap,
  homeEnter,
  MOTION,
  ScrollTrigger,
  useGSAP,
} from "../motion/gsap";
import { mandalaFlight, type Dot } from "./mandala-flight";
import { switcherRuns } from "./switcher";
import s from "./teaser.module.css";

const WIDE = "(min-width: 768px)";
const PHONE = "(max-width: 767.98px)";

type Scene = "wide" | "tall" | null;

/**
 * Puts the moved paths back to the print. GSAP's own clearing leaves a transform origin
 * (and, on revert, an identity transform) behind, which would throw off the hover growth.
 * The generated art gives these elements neither attribute.
 */
function reprint(els: Element[]) {
  els.forEach((el) => {
    el.removeAttribute("transform");
    el.removeAttribute("style");
  });
}

/** A drawing element's centre and size, in its own user units. */
function dot(el: SVGGraphicsElement): Dot {
  const box = el.getBBox();
  return {
    x: box.x + box.width / 2,
    y: box.y + box.height / 2,
    size: Math.max(box.width, box.height),
    color: el.getAttribute("fill") ?? "",
  };
}

/**
 * Maps the mandala's user units into the drawing's. Both svgs are centred by CSS, so only
 * the difference of their screen boxes matters, not the page's position.
 */
function frame(drawing: SVGSVGElement, mandala: SVGSVGElement) {
  const d = drawing.getBoundingClientRect();
  const m = mandala.getBoundingClientRect();
  const dv = drawing.viewBox.baseVal;
  const mv = mandala.viewBox.baseVal;
  const k = m.width / mv.width / (d.width / dv.width);
  const left = dv.x + ((m.left - d.left) * dv.width) / d.width - mv.x * k;
  const top = dv.y + ((m.top - d.top) * dv.height) / d.height - mv.y * k;
  return {
    k,
    at: (x: number, y: number) => ({ x: left + x * k, y: top + y * k }),
  };
}

/**
 * The entrance for one visible drawing. Every change goes through gsap inside the caller's
 * matchMedia context, so a breakpoint change mid-flight reverts the print exactly.
 * Returns the context's cleanup, which runs after that revert.
 */
function flight(scene: HTMLElement, onStart: () => void, onDone: () => void) {
  const drawing = scene.querySelector<SVGSVGElement>("svg[data-drawing]")!;
  const mandala = scene.querySelector<SVGSVGElement>("svg[data-mandala]")!;
  const targets = [
    ...drawing.querySelectorAll<SVGPathElement>(
      '[data-layer="nodes"] path, [data-layer^="matrix-"] path',
    ),
  ];
  const pieces = [...mandala.querySelectorAll<SVGPathElement>("path")];
  const links = [
    ...drawing.querySelectorAll<SVGPathElement>('[data-layer="links"] path'),
  ];
  const people = drawing.querySelector<SVGGElement>('[data-layer="people"]');

  const moved = [...targets, ...links, ...(people ? [people] : [])];
  const map = frame(drawing, mandala);
  const targetDots = targets.map((el) => dot(el));
  const mandalaDots = pieces.map((el) => {
    const d = dot(el);
    const at = map.at(d.x, d.y);
    return { x: at.x, y: at.y, size: d.size * map.k, color: d.color };
  });
  const { starts, rest } = mandalaFlight(targetDots, mandalaDots);

  gsap.set(mandala, { visibility: "visible" });
  gsap.set(targets, { opacity: 0 });
  // Each link grows from its first point. The origin is set together with the hidden
  // scale: changing it later would make GSAP offset the line to keep it in place.
  links.forEach((el) => {
    const p = el.getPointAtLength(0);
    gsap.set(el, { svgOrigin: `${p.x} ${p.y}`, scale: 0 });
  });
  if (people) gsap.set(people, { opacity: 0 });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: mandala,
      // ScrollTrigger: no `once` here, see section-motion.tsx.
      start: () =>
        Math.min(
          homeEnter(mandala, 0.78)(),
          ScrollTrigger.maxScroll(window) - 1,
        ),
    },
    onStart,
    onComplete: () => {
      reprint(moved);
      gsap.set(mandala, { visibility: "hidden" });
      onDone();
    },
  });

  // Each mandala piece used as a start vanishes as its diamond appears, at 0.
  tl.set(
    starts.map((j) => pieces[j]),
    { opacity: 0, immediateRender: false },
    0,
  );
  tl.set(targets, { opacity: 1, immediateRender: false }, 0);
  targets.forEach((el, i) => {
    const from = mandalaDots[starts[i]];
    const to = targetDots[i];
    tl.fromTo(
      el,
      {
        x: from.x - to.x,
        y: from.y - to.y,
        scale: from.size / to.size,
        transformOrigin: "50% 50%",
      },
      {
        x: 0,
        y: 0,
        scale: 1,
        duration: 0.75,
        ease: "expo.inOut",
        immediateRender: false,
      },
      0,
    );
  });

  // Leftover pieces shrink away.
  tl.to(
    rest.map((j) => pieces[j]),
    {
      scale: 0,
      transformOrigin: "50% 50%",
      duration: 0.4,
      immediateRender: false,
    },
    0,
  );

  // Then the links draw, 0.1s of stagger across them all.
  tl.to(
    links,
    { scale: 1, duration: 0.3, ease: "expo.out", stagger: { amount: 0.1 } },
    0.65,
  );

  if (people)
    tl.fromTo(
      people,
      { opacity: 0 },
      { opacity: 1, duration: 0.3, immediateRender: false },
      0.9,
    );

  return () => reprint(moved);
}

/**
 * The network teaser's frame. Under motion it plays the entrance once, then drifts the
 * visible drawing's nodes and links a few pixels. The drift and the entrance wait for the
 * visitor, a hover (mouse) or focus (keyboard) holds the drift, and the pause button stops it
 * for good. Under reduced motion the drawing is printed and nothing moves.
 */
export function TeaserMotion({
  className,
  pauseLabel,
  children,
}: {
  className: string;
  pauseLabel: string;
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const played = useRef(false);
  const drift = useRef<gsap.core.Tween[]>([]);
  const [scene, setScene] = useState<Scene>(null);
  const [motion, setMotion] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [entered, setEntered] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);

  useGSAP(
    () => {
      gsap
        .matchMedia()
        .add({ wide: WIDE, tall: PHONE, motion: MOTION }, (ctx) => {
          const c = ctx.conditions;
          if (!c?.motion) return;
          // Once started, the entrance never plays again: a breakpoint change after it
          // just leaves the printed drawing standing.
          if (played.current) return void setEntered(true);
          const scene = root.current!.querySelector<HTMLElement>(
            `[data-scene="${c.wide ? "wide" : "tall"}"]`,
          )!;
          return flight(
            scene,
            () => (played.current = true),
            () => setEntered(true),
          );
        });
    },
    { scope: root },
  );

  useEffect(() => {
    const media = window.matchMedia(MOTION);
    const sync = () => setMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const wide = window.matchMedia(WIDE);
    const sync = () => setScene(wide.matches ? "wide" : "tall");
    sync();
    wide.addEventListener("change", sync);
    return () => wide.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) =>
      setOnScreen(entry.isIntersecting),
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sync = () => setTabVisible(document.visibilityState === "visible");
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  // The drift: one movement for the visible drawing's nodes and links, at most 6px.
  useEffect(() => {
    if (!motion || !entered || !scene) return;
    const svg = root.current!.querySelector<SVGSVGElement>(
      `[data-scene="${scene}"] svg[data-drawing]`,
    )!;
    const groups = [
      ...svg.querySelectorAll<SVGGElement>(
        '[data-layer="nodes"], [data-layer="links"]',
      ),
    ];
    const p = { x: -1, y: -1 };
    const move = () => {
      const u = svg.viewBox.baseVal.width / svg.getBoundingClientRect().width;
      gsap.set(groups, { x: p.x * 5 * u, y: p.y * 3.3 * u });
    };
    const tweens = [
      gsap.to(p, {
        x: 1,
        duration: 3.5,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        paused: true,
        onUpdate: move,
      }),
      gsap.to(p, {
        y: 1,
        duration: 4.5,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        paused: true,
        onUpdate: move,
      }),
    ];
    // Start each loop at its middle, so the drawing begins at rest.
    tweens.forEach((t) => t.progress(0.5));
    drift.current = tweens;
    return () => {
      tweens.forEach((t) => t.kill());
      drift.current = [];
      gsap.set(groups, { clearProps: "transform" });
    };
  }, [motion, entered, scene]);

  const runs = switcherRuns({
    motion,
    entered,
    chosen: false,
    paused,
    held: hovered || focused,
    onScreen,
    tabVisible,
  });

  useEffect(() => {
    drift.current.forEach((t) => t[runs ? "resume" : "pause"]());
  }, [runs, motion, entered, scene]);

  return (
    <div
      ref={root}
      className={className}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
    >
      <div className={s.scene} aria-hidden="true">
        {children}
      </div>
      {motion && (
        <button
          type="button"
          className={s.pause}
          aria-pressed={paused}
          onClick={() => setPaused((p) => !p)}
        >
          {/* Two bars while it runs, a triangle when paused. */}
          <svg
            viewBox="0 0 10 10"
            width="10"
            height="10"
            aria-hidden="true"
            focusable="false"
          >
            {paused ? (
              <path d="M2 1 L9 5 L2 9 Z" fill="currentColor" />
            ) : (
              <path d="M2 1H4V9H2ZM6 1H8V9H6Z" fill="currentColor" />
            )}
          </svg>
          <span className="sr-only">{pauseLabel}</span>
        </button>
      )}
    </div>
  );
}
