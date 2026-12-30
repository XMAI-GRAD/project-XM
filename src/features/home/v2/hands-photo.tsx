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

/** The dots this near the pointer rise, the nearest the highest. */
const REACH = 250;
/** How high the largest dot stands. A smaller one stands lower, so pale skin stays pale. */
const HEIGHT_UP = 60;
/** A risen dot is this much smaller, so its neighbors' sides show between the tops. */
const SHRINK = 0.2;
/** The dots stand this high under a still mouse, and at the full height while it moves. */
const STILL = 0.35;
/** A move this long brings them to the full height. */
const STROKE = 100;
/** Seconds a dot takes for most of its way: up at once, down slowly behind the pointer. */
const UP = 0.09;
const DOWN = 0.2;
/** Seconds the height takes for most of its way down once the mouse stops. */
const CALM = 0.4;
/** Closer than this to its goal, a dot is there. */
const NEAR_ENOUGH = 0.02;
/** Over the empty ground the nearest dot of this size or larger answers. */
const EDGE_DOT = 6;

/** `reach` is the distance at which this dot starts to rise; `lift` goes from 0, flat, to 1. */
type Dot = { x: number; y: number; r: number; reach: number; lift: number };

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
      // Uneven from dot to dot, or the raised ones make a perfect circle.
      const uneven =
        0.85 + 0.3 * (((row * 7 + Math.round(x / ROW) * 13) % 10) / 10);
      dots.push({
        x,
        y,
        r: Math.min(MAX_DOT, ink / 2 + outside),
        reach: REACH * uneven,
        lift: 0,
      });
    }
  }
  return dots;
}

/**
 * The hands beside the core functions (DESIGN.md 7.1, section 2). Under a mouse the dots
 * near the pointer stand up from the page like pins, each on its own place: high while it
 * moves, lower when it stops, and flat again behind it. The picture is the designer's file
 * until the first hover, then a canvas with the same dots. It is decorative, so the
 * keyboard and screen readers skip it.
 */
export function HandsPhoto() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const photo = root.current!;
    const img = photo.querySelector("img")!;
    const canvas = photo.querySelector("canvas")!;

    gsap.matchMedia().add(HOVER, () => {
      const context = canvas.getContext("2d")!;
      // `x` and `y` in the picture, `clientX` and `clientY` on the screen.
      const pointer = { x: 0, y: 0, clientX: 0, clientY: 0, on: false };
      let height = STILL;
      let dots: Dot[] = [];
      let left = false;
      let ink = "";
      let side = "";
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
          // Lit and drawn in early, so a low pin already stands apart and is not dark.
          const light = Math.min(1, lift * 2.5);
          const r = printed * (1 - SHRINK * light);
          const top = y - HEIGHT_UP * lift * (printed / MAX_DOT);
          context.globalAlpha = 1;
          context.fillStyle = side;
          context.beginPath();
          context.moveTo(x, top - r);
          context.lineTo(x + r, top);
          context.lineTo(x + r, y);
          context.lineTo(x, y + r);
          context.lineTo(x - r, y);
          context.lineTo(x - r, top);
          context.fill();
          // From the printed color to the lit one.
          for (const [color, alpha] of [
            [ink, 1],
            [lit, light],
          ] as const) {
            context.fillStyle = color;
            context.globalAlpha = alpha;
            context.beginPath();
            context.moveTo(x, top - r);
            context.lineTo(x + r, top);
            context.lineTo(x, top + r);
            context.lineTo(x - r, top);
            context.fill();
          }
        }
        context.globalAlpha = 1;
      };

      // The canvas and the picture swap in one step, so no dot shows twice.
      const show = (on: boolean) => photo.toggleAttribute("data-live", on);

      /** Where the dots rise: at the pointer, or over the empty ground lower and toward the nearest hand. */
      const aim = () => {
        let gap = Infinity;
        let edge = dots[0];
        for (const dot of dots) {
          if (dot.r < EDGE_DOT) continue;
          const distance = Math.hypot(dot.x - pointer.x, dot.y - pointer.y);
          if (distance < gap) [gap, edge] = [distance, dot];
        }
        const pull = Math.min(1, gap / REACH);
        return {
          x: pointer.x + (edge.x - pointer.x) * pull,
          y: pointer.y + (edge.y - pointer.y) * pull,
          height: height * (1 - 0.5 * pull),
        };
      };

      const tick = (_time: number, delta: number) => {
        const part = (seconds: number) => 1 - Math.exp(-delta / 1000 / seconds);
        const [up, down] = [part(UP), part(DOWN)];
        height += (STILL - height) * part(CALM);
        if (height - STILL < NEAR_ENOUGH) height = STILL;
        let moving = height !== STILL;
        const target = aim();
        for (const dot of dots) {
          const far = pointer.on
            ? Math.hypot(dot.x - target.x, dot.y - target.y) / dot.reach
            : 1;
          const goal =
            far < 1 ? target.height * (1 - far) ** 2 * (1 + 2 * far) : 0;
          const way = goal - dot.lift;
          if (Math.abs(way) < NEAR_ENOUGH) dot.lift = goal;
          else {
            dot.lift += way * (way > 0 ? up : down);
            moving = true;
          }
        }
        draw();
        if (!moving) gsap.ticker.remove(tick);
      };

      const start = (box: DOMRect) => {
        const density = Math.min(2, window.devicePixelRatio);
        canvas.width = Math.round(box.width * density);
        canvas.height = Math.round(box.height * density);
        const style = getComputedStyle(photo);
        ink = style.getPropertyValue("--cobalt-700");
        side = style.getPropertyValue("--cobalt-500");
        lit = getComputedStyle(canvas).color;
        draw();
        show(true);
      };

      const rest = () => {
        if (!pointer.on) return;
        pointer.on = false;
        gsap.ticker.add(tick);
      };
      /** Finds the pointer's place in the picture again, after a move or a scroll. */
      const place = () => {
        const box = photo.getBoundingClientRect();
        const u = (pointer.clientX - box.left) / box.width;
        const v = (pointer.clientY - box.top) / box.height;
        if (u < 0 || u > 1 || v < 0 || v > 1) return rest();
        const x = u * WIDTH;
        const y = v * HEIGHT;
        const stroke = pointer.on
          ? Math.hypot(x - pointer.x, y - pointer.y)
          : 0;
        height = Math.min(1, height + stroke / STROKE);
        Object.assign(pointer, { x, y, on: true });
        if (!photo.hasAttribute("data-live")) start(box);
        // Adding it again while it runs changes nothing.
        gsap.ticker.add(tick);
      };
      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse" || !dots.length) return;
        pointer.clientX = e.clientX;
        pointer.clientY = e.clientY;
        place();
      };
      const scroll = () => pointer.on && place();
      // At a new size the picture shows until the next move, which fits the canvas again.
      const resize = new ResizeObserver(() => show(false));

      // The picture is lazy, so it loads, and is read, only when it comes near the screen.
      const read = async () => {
        await img.decode().catch(() => {});
        if (!left && img.naturalWidth) dots = readDots(img);
      };
      if (img.complete && img.naturalWidth) read();
      else img.addEventListener("load", read, { once: true });

      photo.addEventListener("pointermove", move);
      photo.addEventListener("pointerleave", rest);
      window.addEventListener("scroll", scroll, { passive: true });
      resize.observe(photo);
      return () => {
        left = true;
        img.removeEventListener("load", read);
        photo.removeEventListener("pointermove", move);
        photo.removeEventListener("pointerleave", rest);
        window.removeEventListener("scroll", scroll);
        resize.disconnect();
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
