"use client";

import { useRef } from "react";
import { gsap, HOVER, useGSAP } from "../motion/gsap";
import s from "./dots-photo.module.css";

/**
 * The pictures and their dot grids, measured from the files. A grid fits only its own
 * file: a new picture needs new numbers. All sizes are in the picture's own pixels.
 * `maxDot` is the largest printed dot, from its center to a corner, in whole pixels.
 */
const PHOTOS = {
  hands: {
    src: "/media/halftone/collaborate-hands.webp",
    width: 2000,
    height: 3000,
    row: 22.5,
    halfColumn: 12.99,
    origin: { x: 12.72, y: 15 },
    maxDot: 15,
  },
  // Made by scripts/light-halftone.mjs.
  team: {
    src: "/media/halftone/process-team-light.webp",
    width: 2193,
    height: 1091,
    row: 7.794,
    halfColumn: 4.5,
    origin: { x: 0, y: 3.897 },
    maxDot: 6,
  },
};
type Photo = (typeof PHOTOS)[keyof typeof PHOTOS];

/*
 * `REACH`, `HEIGHT_UP`, `STROKE` and `EDGE_DOT` are in pixels of the hands picture. In
 * another picture they keep their proportion to its grid, so every picture moves alike.
 */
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
function readDots(img: HTMLImageElement, photo: Photo): Dot[] {
  const { width, height, row: rowHeight, halfColumn, origin, maxDot } = photo;
  const reach = REACH * (rowHeight / PHOTOS.hands.row);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { willReadFrequently: true })!;
  context.drawImage(img, 0, 0);
  const { data } = context.getImageData(0, 0, width, height);
  // Safari keeps the memory of a canvas until it is resized.
  canvas.width = canvas.height = 0;

  const dots: Dot[] = [];
  for (let row = 0; origin.y + row * rowHeight < height; row++) {
    const y = origin.y + row * rowHeight;
    // Every other row stands half a column to the side. One dot past each edge: the
    // picture cuts through it.
    for (
      let x = origin.x + ((row % 2) - 2) * halfColumn;
      x < width + halfColumn;
      x += 2 * halfColumn
    ) {
      const column = Math.min(width - 1, Math.max(0, Math.floor(x)));
      // A dot's height is the ink on the line through its center. No farther than the
      // largest dot: beyond it stand the corners of the next rows.
      let ink = 0;
      const last = Math.min(height - 1, Math.floor(y) + maxDot);
      for (let v = Math.max(0, Math.floor(y) - maxDot); v <= last; v++)
        ink += data[(v * width + column) * 4 + 3] / 255;
      if (ink < 0.3) continue;
      const outside = Math.max(0, -x, x - width);
      // That line is a pixel wide and seldom on the exact center, so it reads short by
      // its mean distance from there. A speck has no such slope to correct.
      const part = x - Math.floor(x);
      const short = outside ? 0 : (part ** 2 + (1 - part) ** 2) / 2;
      // Uneven from dot to dot, or the raised ones make a perfect circle.
      const uneven =
        0.85 + 0.3 * (((row * 7 + Math.round(x / rowHeight) * 13) % 10) / 10);
      dots.push({
        x,
        y,
        r: Math.min(maxDot, ink / 2 + short * Math.min(1, ink / 2) + outside),
        reach: reach * uneven,
        lift: 0,
      });
    }
  }
  return dots;
}

/**
 * A halftone whose dots answer the mouse (DESIGN.md 7.1, sections 2 and 4). The dots near
 * the pointer stand up from the page like pins, each on its own place: high while it
 * moves, lower when it stops, and flat again behind it. The picture is the file itself
 * until the first hover, then a canvas with the same dots. It is decorative, so the
 * keyboard and screen readers skip it.
 */
export function DotsPhoto({ name }: { name: keyof typeof PHOTOS }) {
  const root = useRef<HTMLDivElement>(null);
  const { src, width, height } = PHOTOS[name];

  useGSAP(() => {
    const photo = root.current!;
    const img = photo.querySelector("img")!;
    const canvas = photo.querySelector("canvas")!;
    const { maxDot, row } = PHOTOS[name];
    const unit = row / PHOTOS.hands.row;

    gsap.matchMedia().add(HOVER, () => {
      const context = canvas.getContext("2d")!;
      // `x` and `y` in the picture, `clientX` and `clientY` on the screen.
      const pointer = { x: 0, y: 0, clientX: 0, clientY: 0, on: false };
      let rise = STILL;
      let dots: Dot[] = [];
      let left = false;
      let ink = "";
      let side = "";
      let lit = "";

      /** The picture with every dot flat, so a frame redraws only the dots that move. */
      const flat = document.createElement("canvas");

      /** The part of the canvas with risen dots, from the last frame. */
      let drawn: [x: number, y: number, w: number, h: number] | null = null;

      /** From the picture's pixels to the canvas's. */
      const fit = (target: CanvasRenderingContext2D) => {
        // The box shows the full height; a narrow one crops the left, as in the CSS.
        const scale = canvas.height / height;
        const x = canvas.width - width * scale;
        target.setTransform(scale, 0, 0, scale, x, 0);
        return { scale, x };
      };
      const diamonds = (target: CanvasRenderingContext2D, some: Dot[]) => {
        target.fillStyle = ink;
        target.beginPath();
        for (const { x, y, r } of some) {
          target.moveTo(x, y - r);
          target.lineTo(x + r, y);
          target.lineTo(x, y + r);
          target.lineTo(x - r, y);
        }
        target.fill();
      };

      const draw = () => {
        context.setTransform(1, 0, 0, 1, 0, 0);
        if (drawn) {
          context.clearRect(...drawn);
          context.drawImage(flat, ...drawn, ...drawn);
          drawn = null;
        }
        // The part with risen dots, in the picture's pixels.
        const area = {
          left: Infinity,
          top: Infinity,
          right: -Infinity,
          bottom: -Infinity,
        };
        for (const { x, y, lift } of dots) {
          if (!lift) continue;
          area.left = Math.min(area.left, x - maxDot);
          area.right = Math.max(area.right, x + maxDot);
          area.top = Math.min(area.top, y - maxDot - HEIGHT_UP * unit * lift);
          area.bottom = Math.max(area.bottom, y + maxDot);
        }
        if (area.left > area.right) return;
        // On whole pixels, or its edge shows as a line.
        const { scale, x: shift } = fit(context);
        const left = Math.max(0, Math.floor(area.left * scale + shift) - 1);
        const top = Math.max(0, Math.floor(area.top * scale) - 1);
        const right = Math.ceil(area.right * scale + shift) + 1;
        const bottom = Math.ceil(area.bottom * scale) + 1;
        drawn = [
          left,
          top,
          Math.min(canvas.width, right) - left,
          Math.min(canvas.height, bottom) - top,
        ];
        context.save();
        context.setTransform(1, 0, 0, 1, 0, 0);
        context.beginPath();
        context.rect(...drawn);
        context.clip();
        context.clearRect(...drawn);
        fit(context);
        const near = 2 * maxDot;
        diamonds(
          context,
          dots.filter(
            ({ x, y, lift }) =>
              !lift &&
              x > area.left - near &&
              x < area.right + near &&
              y > area.top - near &&
              y < area.bottom + near,
          ),
        );
        // Row by row from the top, so a pin stands before the ones behind it.
        for (const { x, y, r: printed, lift } of dots) {
          if (!lift) continue;
          // Lit and drawn in early, so a low pin already stands apart and is not dark.
          const light = Math.min(1, lift * 2.5);
          const r = printed * (1 - SHRINK * light);
          const top = y - HEIGHT_UP * lift * (printed / PHOTOS.hands.maxDot);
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
        context.restore();
      };

      // The canvas and the picture swap in one step, so no dot shows twice.
      const show = (on: boolean) => photo.toggleAttribute("data-live", on);

      /** Where the dots rise: at the pointer, or over the empty ground lower and toward the nearest large dot. */
      const aim = () => {
        let gap = Infinity;
        let edge = dots[0];
        for (const dot of dots) {
          if (dot.r < EDGE_DOT * unit) continue;
          const distance = Math.hypot(dot.x - pointer.x, dot.y - pointer.y);
          if (distance < gap) [gap, edge] = [distance, dot];
        }
        const pull = Math.min(1, gap / (REACH * unit));
        return {
          x: pointer.x + (edge.x - pointer.x) * pull,
          y: pointer.y + (edge.y - pointer.y) * pull,
          rise: rise * (1 - 0.5 * pull),
        };
      };

      const tick = (_time: number, delta: number) => {
        const part = (seconds: number) => 1 - Math.exp(-delta / 1000 / seconds);
        const [up, down] = [part(UP), part(DOWN)];
        rise += (STILL - rise) * part(CALM);
        if (rise - STILL < NEAR_ENOUGH) rise = STILL;
        let moving = rise !== STILL;
        const target = aim();
        for (const dot of dots) {
          const far = pointer.on
            ? Math.hypot(dot.x - target.x, dot.y - target.y) / dot.reach
            : 1;
          const goal =
            far < 1 ? target.rise * (1 - far) ** 2 * (1 + 2 * far) : 0;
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
        ink = style.getPropertyValue("--dot");
        ({ color: lit, outlineColor: side } = getComputedStyle(canvas));
        flat.width = canvas.width;
        flat.height = canvas.height;
        const flatContext = flat.getContext("2d")!;
        fit(flatContext);
        diamonds(flatContext, dots);
        context.drawImage(flat, 0, 0);
        drawn = null;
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
        const { clientX, clientY } = pointer;
        if (
          clientX < box.left ||
          clientX > box.right ||
          clientY < box.top ||
          clientY > box.bottom
        )
          return rest();
        const scale = box.height / height;
        const x = width - (box.right - clientX) / scale;
        const y = (clientY - box.top) / scale;
        const stroke = pointer.on
          ? Math.hypot(x - pointer.x, y - pointer.y)
          : 0;
        rise = Math.min(1, rise + stroke / (STROKE * unit));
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
        if (!left && img.naturalWidth) dots = readDots(img, PHOTOS[name]);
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
        // Safari keeps the memory of a canvas until it is resized.
        flat.width = flat.height = 0;
        show(false);
      };
    });
  });

  return (
    <div ref={root} className={s.photo} data-photo={name} data-open>
      {/* A halftone: next/image would resize it (DESIGN.md 3.F). */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} width={width} height={height} alt="" loading="lazy" />
      <canvas aria-hidden="true" />
    </div>
  );
}
