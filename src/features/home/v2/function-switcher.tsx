"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { FunctionsArt } from "@/components/brand/art/functions";
import {
  gsap,
  homeEnter,
  MOTION,
  ScrollTrigger,
  useGSAP,
} from "../motion/gsap";
import { unfold } from "../motion/unfold";
import { switcherRuns, tabForKey } from "./switcher";
import s from "./hero.module.css";

/** Seconds each function stays before the next one (SPEC Part 3, Motion). */
const STEP = 4;

/**
 * The viewBox of each diamond inside FunctionsArt's viewBox (the phone shows one).
 * ponytail: hand-copied from the art's own boxes; re-measure if the artwork changes.
 */
const CROPS = [
  "255.89 239.93 148.82 148.82",
  "451.09 75.98 148.82 148.82",
  "646.7 239.93 148.82 148.82",
];

interface Item {
  name: string;
  subtitle: string;
  body: string;
}

/**
 * The hero's three core functions as tabs: the art's three diamonds (one per tab), the
 * numbered names, the active function's text unfolding, and a progress rail "01 ——— 03"
 * that fills across the whole set. It advances every STEP seconds while `switcherRuns`
 * allows it. Choosing a function, by click or key, stops the auto-advance for good.
 */
export function FunctionSwitcher({
  title,
  items,
  pauseLabel,
}: {
  title: string;
  items: Item[];
  pauseLabel: string;
}) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  const marker = useRef<HTMLSpanElement>(null);
  const progress = useRef<gsap.core.Tween | null>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const shown = useRef(0);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [chosen, setChosen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [entered, setEntered] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [motion, setMotion] = useState(false);

  // Wait for the hero's entrance before cycling, so nothing changes behind it.
  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: root.current,
        start: homeEnter(root.current, 0.78),
        once: true,
        onEnter: () => setEntered(true),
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

  const runs = switcherRuns({
    motion,
    entered,
    chosen,
    paused,
    held: hovered || focused,
    onScreen,
    tabVisible,
  });
  const auto = motion && !chosen;

  // Progress across all the functions: one tween per step, and finishing it moves on.
  useEffect(() => {
    const count = items.length;
    const at = (t: number) => {
      const p = (active + t) / count;
      gsap.set(fill.current, { scaleX: p });
      gsap.set(marker.current, { xPercent: p * 100 });
    };
    if (!auto) return void at(1);
    at(0);
    const clock = { t: 0 };
    const tween = gsap.to(clock, {
      t: 1,
      duration: STEP,
      ease: "none",
      paused: true,
      onUpdate: () => at(clock.t),
      onComplete: () => setActive((a) => (a + 1) % count),
    });
    progress.current = tween;
    return () => {
      tween.kill();
      progress.current = null;
    };
  }, [active, auto, items.length]);

  useEffect(() => {
    progress.current?.[runs ? "resume" : "pause"]();
  }, [runs, active, auto]);

  // The new function's text unfolds, line by line. Never on mount.
  useGSAP(
    () => {
      if (shown.current === active) return;
      shown.current = active;
      if (!motion) return;
      const tl = gsap.timeline();
      root
        .current!.querySelectorAll(`[data-panel="${active}"] [data-panel-text]`)
        .forEach((el, i) => tl.add(unfold(el), i * 0.08));
    },
    { scope: root, dependencies: [active, motion], revertOnUpdate: true },
  );

  const choose = (index: number) => {
    setActive(index);
    setChosen(true);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const next = tabForKey(event.key, active, items.length);
    if (next === undefined) return;
    event.preventDefault();
    choose(next);
    tabs.current[next]?.focus();
  };

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div
      ref={root}
      className={s.switcher}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
    >
      <p className={`type-kicker ${s.kicker}`} id={`${id}-title`} data-text>
        {title}
      </p>
      <div className={s.stage}>
        <FunctionsArt className={s.art} data-wave />
        <div className={s.solo} aria-hidden="true">
          <FunctionsArt
            className={s.soloArt}
            viewBox={CROPS[active]}
            data-wave
          />
          <span className={s.soloNumber} data-text>
            {pad(active + 1)}
          </span>
        </div>
        <div
          role="tablist"
          aria-labelledby={`${id}-title`}
          className={s.tabs}
          data-text
        >
          {items.map((item, i) => (
            <button
              key={item.name}
              ref={(node) => {
                tabs.current[i] = node;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${i}`}
              aria-selected={i === active}
              aria-controls={`${id}-panel-${i}`}
              tabIndex={i === active ? 0 : -1}
              data-i={i}
              className={s.tab}
              onClick={() => choose(i)}
              onKeyDown={onKeyDown}
            >
              <span className={`type-number ${s.tabNumber}`}>{pad(i + 1)}</span>{" "}
              <span className="sr-only">{item.name}</span>
            </button>
          ))}
        </div>
      </div>
      <div className={s.panels} data-text>
        {items.map((item, i) => (
          <div
            key={item.name}
            role="tabpanel"
            id={`${id}-panel-${i}`}
            aria-labelledby={`${id}-tab-${i}`}
            className={s.panel}
            data-panel={i}
            data-i={i}
            data-on={i === active || undefined}
          >
            <p className={`type-subheading ${s.name}`} data-panel-text>
              <span className={s.panelNumber}>{pad(i + 1)}</span>
              {item.name}
              <span className={s.subtitle} lang="en">
                {item.subtitle}
              </span>
            </p>
            <p className={`type-body ${s.body}`} data-panel-text>
              {item.body}
            </p>
          </div>
        ))}
      </div>
      <div className={s.rail} data-text>
        <span className={s.track} aria-hidden="true">
          <span ref={fill} className={s.fill} />
          <span ref={marker} className={s.marker}>
            <svg viewBox="0 0 10 10">
              <path d="M5 0 L10 5 L5 10 L0 5 Z" fill="currentColor" />
            </svg>
          </span>
        </span>
        <span className="type-kicker">
          {pad(active + 1)} / {pad(items.length)}
        </span>
        {motion && (
          <button
            type="button"
            className={s.pause}
            aria-pressed={paused}
            data-done={chosen || undefined}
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
    </div>
  );
}
