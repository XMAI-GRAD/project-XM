"use client";

import { useRef } from "react";
import { gsap, HOVER, useGSAP } from "../motion/gsap";
import s from "./core.module.css";

/**
 * The dot grid of `collaborate-hands.webp`, measured from the file. It fits only this file:
 * a new picture needs new numbers. All sizes below are in the picture's own pixels.
 */
const WIDTH = 2000;
const HEIGHT = 3000;
const ROW = 22.5;
const HALF_COLUMN = 12.99;
const ORIGIN = { x: 12.72, y: 15 };
/** The largest printed dot, from its center to a corner. */
const MAX_DOT = 15;

/** The dots this near the pointer rise, the nearest to the full height. */
const REACH = 250;
const HEIGHT_UP = 60;
/** A risen dot is this much smaller, so its neighbors' sides show between the tops. */
const SHRINK = 0.2;
/** Seconds a dot takes for most of its way: up at once, down slowly behind the pointer. */
const UP = 0.09;
const DOWN = 0.35;

/** `lift` goes from 0, flat on the page, to 1. */
type Dot = { x: number; y: number; r: number; lift: number };

/** Every printed dot: its center, and the distance from there to a corner. */
function readDots(img: HTMLImageElement): Dot[] {
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const context = canvas.getContext("2d", { willReadFrequently: true })!;
  context.drawImage(img, 0, 0);
  const { data } = context.getImageData(0, 0, WIDTH, HEIGHT);
  // Safari keeps the memory of a canvas until it is resized.
  canvas.width = canvas.height = 0;

  const dots: Dot[] = [];
  for (let row = 0; ORIGIN.y + row * ROW < HEIGHT; row++) {
    const y = ORIGIN.y + row * ROW;
    // Every other row stands half a column to the side. One dot past each edge: the
    // picture cuts through it.
    for (
      let x = ORIGIN.x + ((row % 2) - 2) * HALF_COLUMN;
      x < WIDTH + HALF_COLUMN;
      x += 2 * HALF_COLUMN
    ) {
      const column = Math.min(WIDTH - 1, Math.max(0, Math.floor(x)));
      // A dot's height is the ink on the line through its center.
      let ink = 0;
      const last = Math.min(HEIGHT - 1, Math.floor(y) + MAX_DOT + 2);
      for (let v = Math.max(0, Math.floor(y) - MAX_DOT - 2); v <= last; v++)
        ink += data[(v * WIDTH + column) * 4 + 3] / 255;
      if (ink < 0.3) continue;
      const outside = Math.max(0, -x, x - WIDTH);
      dots.push({ x, y, r: Math.min(MAX_DOT, ink / 2 + outside), lift: 0 });
    }
  }
  return dots;
}

/**
 * The hands beside the core functions (DESIGN.md 7.1, section 2). Under a mouse the dots
 * near the pointer stand up from the page like pins, each on its own place, and sink again
 * behind it. A canvas draws this over the picture and is gone at rest, so the picture is
 * then the designer's file. It is decorative, so the keyboard and screen readers skip it.
 */
export function HandsPhoto() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const photo = root.current!;
    const img = photo.querySelector("img")!;
    const canvas = photo.querySelector("canvas")!;

    gsap.matchMedia().add(HOVER, () => {
      const context = canvas.getContext("2d")!;
      const pointer = { x: 0, y: 0, on: false };
      let dots: Dot[] = [];
      let left = false;
      let ink = "";
      let lit = "";

      const draw = () => {
        const scale = canvas.width / WIDTH;
        context.setTransform(1, 0, 0, 1, 0, 0);
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.setTransform(scale, 0, 0, scale, 0, 0);
        context.fillStyle = ink;
        context.beginPath();
        for (const { x, y, r, lift } of dots) {
          if (lift) continue;
          context.moveTo(x, y - r);
          context.lineTo(x + r, y);
          context.lineTo(x, y + r);
          context.lineTo(x - r, y);
        }
        context.fill();
        // Row by row from the top, so a pin stands before the ones behind it.
        for (const { x, y, r: printed, lift } of dots) {
          if (!lift) continue;
          const r = printed * (1 - SHRINK * lift);
          const top = y - HEIGHT_UP * lift;
          context.fillStyle = ink;
          context.beginPath();
          context.moveTo(x, top - r);
          context.lineTo(x + r, top);
          context.lineTo(x + r, y);
          context.lineTo(x, y + r);
          context.lineTo(x - r, y);
          context.lineTo(x - r, top);
          context.fill();
          context.fillStyle = lit;
          context.globalAlpha = Math.min(1, lift * 1.3);
          context.beginPath();
          context.moveTo(x, top - r);
          context.lineTo(x + r, top);
          context.lineTo(x, top + r);
          context.lineTo(x - r, top);
          context.fill();
          context.globalAlpha = 1;
        }
      };

      // The canvas and the picture swap in one step, so no dot shows twice.
      const show = (on: boolean) => photo.toggleAttribute("data-live", on);

      const tick = (_time: number, delta: number) => {
        const up = 1 - Math.exp(-delta / 1000 / UP);
        const down = 1 - Math.exp(-delta / 1000 / DOWN);
        let moving = false;
        for (const dot of dots) {
          const far = pointer.on
            ? Math.hypot(dot.x - pointer.x, dot.y - pointer.y) / REACH
            : 1;
          const goal = far < 1 ? (1 - far) ** 2 * (1 + 2 * far) : 0;
          const way = goal - dot.lift;
          if (Math.abs(way) < 0.004) dot.lift = goal;
          else {
            dot.lift += way * (way > 0 ? up : down);
            moving = true;
          }
        }
        draw();
        if (moving) return;
        gsap.ticker.remove(tick);
        if (!pointer.on) show(false);
      };

      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse" || !dots.length) return;
        const box = photo.getBoundingClientRect();
        pointer.x = ((e.clientX - box.left) / box.width) * WIDTH;
        pointer.y = ((e.clientY - box.top) / box.height) * HEIGHT;
        pointer.on = true;
        if (!photo.hasAttribute("data-live")) {
          const density = Math.min(2, window.devicePixelRatio);
          canvas.width = Math.round(box.width * density);
          canvas.height = Math.round(box.height * density);
          const style = getComputedStyle(photo);
          ink = style.getPropertyValue("--cobalt-700");
          lit = style.getPropertyValue("--cobalt-300");
          draw();
          show(true);
        }
        // Adding it again while it runs changes nothing.
        gsap.ticker.add(tick);
      };
      const rest = () => {
        if (!pointer.on) return;
        pointer.on = false;
        gsap.ticker.add(tick);
      };

      // The picture is lazy, so it loads, and is read, only when it comes near the screen.
      const read = async () => {
        await img.decode().catch(() => {});
        if (!left && img.naturalWidth) dots = readDots(img);
      };
      if (img.complete && img.naturalWidth) read();
      else img.addEventListener("load", read, { once: true });

      photo.addEventListener("pointermove", move);
      photo.addEventListener("pointerleave", rest);
      return () => {
        left = true;
        img.removeEventListener("load", read);
        photo.removeEventListener("pointermove", move);
        photo.removeEventListener("pointerleave", rest);
        gsap.ticker.remove(tick);
        show(false);
      };
    });
  });

  return (
    <div ref={root} className={s.hands} data-open>
      {/* A halftone: next/image would resize it (DESIGN.md 3.F). */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/media/halftone/collaborate-hands.webp"
        width={WIDTH}
        height={HEIGHT}
        alt=""
        loading="lazy"
      />
      <canvas aria-hidden="true" />
    </div>
  );
}
