/** Edges on the screen, in pixels, as `getBoundingClientRect` gives them. */
export type Edges = {
  left: number;
  right: number;
  top: number;
  bottom: number;
};

/** The part of the video that shows: where it stands across the screen, and how high it is. */
export type Frame = { left: number; right: number; height: number };

/** The first move takes this much of the scroll on which the text goes by. */
const OPEN = 0.55;

export const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const lerp = (from: number, to: number, t: number) => from + (to - from) * t;
/** Starts and stops softly, so the frame never changes speed at once. */
const soft = (t: number) => t * t * (3 - 2 * t);

const height = (edges: Edges) => edges.bottom - edges.top;
const between = (from: Edges, to: Edges, t: number): Frame => ({
  left: lerp(from.left, to.left, soft(t)),
  right: lerp(from.right, to.right, soft(t)),
  height: lerp(height(from), height(to), soft(t)),
});

/**
 * The frame after `scrolled` of the `way` pixels on which it grows. Its middle stands
 * still on the screen while the `text` at its right scrolls past. Two moves:
 *
 * 1. From the tall `slot` it opens to `beside`, the whole picture left of the text. It
 *    rests there until the last line has gone by.
 * 2. Then the whole picture grows to `full`, its last place.
 */
export function growFrame(
  scrolled: number,
  way: number,
  slot: Edges,
  beside: Edges,
  text: Edges,
  full: Edges,
): Frame {
  const middle = (slot.top + slot.bottom) / 2;
  const passed = text.bottom - middle + height(beside) / 2;
  if (scrolled < passed)
    return between(slot, beside, clamp01(scrolled / (passed * OPEN)));
  return between(beside, full, clamp01((scrolled - passed) / (way - passed)));
}

/**
 * How loud the video is: 1 around the middle of the screen, 0 once it is out of sight.
 * `offset` is the distance between the two middles, `screen` the height below the
 * header. Squared, because the ear hears a straight fade as a late one.
 */
export function loudness(offset: number, height: number, screen: number) {
  const away = Math.abs(offset) / ((screen + height) / 2);
  return clamp01((1 - away) * 1.4) ** 2;
}
