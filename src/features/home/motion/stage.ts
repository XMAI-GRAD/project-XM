/** The share of each step, around its middle, where the print stands whole. */
const HOLD = 0.35;

/**
 * Where a pinned stage of `count` steps is at `progress` (0–1): the step on show, and how
 * far its layers stand from the print, from -1 (arriving) through 0 (held) to 1 (leaving).
 */
export function stageAt(
  progress: number,
  count: number,
): { index: number; offset: number } {
  const at = Math.min(Math.max(progress, 0), 1) * count;
  const index = Math.min(Math.floor(at), count - 1);
  const t = (at - index) * 2 - 1;
  const away = Math.max(0, Math.abs(t) - HOLD) / (1 - HOLD);
  return { index, offset: away && Math.sign(t) * away };
}
