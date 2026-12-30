/** Edges on the screen, in pixels, as `getBoundingClientRect` gives them. */
export type Edges = {
  left: number;
  right: number;
  top: number;
  bottom: number;
};

/** The part of the video that shows: where it stands across the screen, and how high it is. */
export type Frame = { left: number; right: number; height: number };

export const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const lerp = (from: number, to: number, t: number) => from + (to - from) * t;

/**
 * The frame while it grows from `slot` to `full`. Its middle moves `way` pixels down the
 * page meanwhile, as fast as the page scrolls, so on the screen it stands still and the
 * `text` at its right scrolls past. It stays left of the text until the last line has
 * gone by, and only then takes the whole width.
 */
export function growFrame(
  progress: number,
  way: number,
  slot: Edges,
  text: Edges,
  full: { width: number; height: number },
): Frame {
  const slotHeight = slot.bottom - slot.top;
  const middle = (slot.top + slot.bottom) / 2;
  const passed = text.bottom - middle + Math.max(slotHeight, full.height) / 2;
  const split = Math.min(0.95, passed / way);
  const beside = lerp(slot.right, text.left, 0.9);
  return {
    left: lerp(slot.left, 0, progress),
    right:
      progress < split
        ? lerp(slot.right, beside, progress / split)
        : lerp(beside, full.width, (progress - split) / (1 - split)),
    height: lerp(slotHeight, full.height, progress),
  };
}

/**
 * How loud the video is: 1 around the middle of the screen, 0 once it is out of sight.
 * `offset` is the distance between the two middles. Squared, because the ear hears a
 * straight fade as a late one.
 */
export function loudness(offset: number, height: number, viewport: number) {
  const away = Math.abs(offset) / ((viewport + height) / 2);
  return clamp01((1 - away) * 1.4) ** 2;
}
