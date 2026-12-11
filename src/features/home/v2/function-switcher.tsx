"use client";

import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { gsap, MOTION, useGSAP } from "../motion/gsap";
import { HERO_ENTER } from "./hero-motion";
import s from "./hero.module.css";

/** Seconds each function stays before the next one (SPEC Part 3, Motion). */
const STEP = 4;

interface Item {
  name: string;
  subtitle: string;
  body: string;
}

/**
 * The hero's three core functions as tabs (layout from the "The Dots" reference): a
 * kicker, the numbered names, the active one's text sliding up out of a mask, and a
 * progress line "01 ——— 03" that fills while it waits. It advances every STEP seconds,
 * pausing while hovered, focused, off screen or paused with its button; under reduced
 * motion it never advances on its own.
 */
export function FunctionSwitcher({
  title,
  items,
  labels,
}: {
  title: string;
  items: Item[];
  labels: { pause: string; play: string };
}) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  const progress = useRef<gsap.core.Tween | null>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [entered, setEntered] = useState(false);
  const [motion, setMotion] = useState(false);

  // Wait for the hero's arrival before cycling, so nothing changes behind the opening.
  // A layout effect: it must listen before the hero's own motion (a parent) starts.
  useLayoutEffect(() => {
    const hero = root.current?.closest<HTMLElement>("section");
    if (!hero || "heroEntered" in hero.dataset) {
      setEntered(true);
      return;
    }
    const enter = () => setEntered(true);
    hero.addEventListener(HERO_ENTER, enter);
    return () => hero.removeEventListener(HERO_ENTER, enter);
  }, []);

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

  // One progress tween per function; finishing it moves to the next.
  useEffect(() => {
    if (!motion || !fill.current) return;
    const tween = gsap.fromTo(
      fill.current,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: STEP,
        ease: "none",
        paused: true,
        onComplete: () => setActive((a) => (a + 1) % items.length),
      },
    );
    progress.current = tween;
    return () => {
      tween.kill();
      if (progress.current === tween) progress.current = null;
    };
  }, [active, motion, items.length]);

  const running = motion && entered && !paused && !held && onScreen;
  useEffect(() => {
    const tween = progress.current;
    if (!tween) return;
    if (running) tween.resume();
    else tween.pause();
  }, [running, active]);

  // The new function's text slides up out of its mask.
  useGSAP(
    () => {
      if (!motion) return;
      gsap.fromTo(
        `[data-panel="${active}"] [data-panel-text]`,
        { yPercent: 105 },
        { yPercent: 0, duration: 0.7, ease: "power3.out" },
      );
    },
    { scope: root, dependencies: [active, motion] },
  );

  const select = (index: number) => {
    setActive(index);
    tabs.current[index]?.focus();
  };
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = items.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowDown: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      ArrowUp: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
  };

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div
      ref={root}
      className={s.switcher}
      data-hero-switcher
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHeld(false);
      }}
    >
      <p className={s.kicker} id={`${id}-title`}>
        <span aria-hidden="true">(↓)</span> {title}
      </p>
      <div role="tablist" aria-labelledby={`${id}-title`} className={s.tabs}>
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
            className={s.tab}
            onClick={() => setActive(i)}
            onKeyDown={onKeyDown}
          >
            <span className={s.tabNumber}>
              {pad(i + 1)} / {pad(items.length)}
            </span>
            <span className={s.tabName}>{item.name}</span>
            <span className={s.tabSubtitle}>{item.subtitle}</span>
          </button>
        ))}
      </div>
      {items.map((item, i) => (
        <div
          key={item.name}
          role="tabpanel"
          id={`${id}-panel-${i}`}
          aria-labelledby={`${id}-tab-${i}`}
          hidden={i !== active}
          className={s.panel}
          data-panel={i}
        >
          <p className={s.panelText} data-panel-text>
            {item.body}
          </p>
        </div>
      ))}
      <div className={s.progress}>
        <span className={s.progressNumber}>{pad(active + 1)}</span>
        <span className={s.progressLine} aria-hidden="true">
          <span ref={fill} className={s.progressFill} />
        </span>
        <span className={s.progressNumber}>{pad(items.length)}</span>
        {motion && (
          <button
            type="button"
            className={s.pause}
            onClick={() => setPaused((p) => !p)}
          >
            <span aria-hidden="true">{paused ? "▶" : "❚❚"}</span>
            <span className="sr-only">
              {paused ? labels.play : labels.pause}
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
