/** Opening scroll distance as a multiple of one viewport height (0.7 = 70% of 100svh). */
export const OPENING_SCROLL_VH = 0.7;

/**
 * Opening reveal choreography timings (all values are scroll progress 0..1).
 * - The UNESCO line is gone by `taglineFadeEnd`.
 * - The three tiers of the mark arrive between `tiersStart` and `tiersEnd`.
 * - The letters stand on their places by `crossfadeStart` and are cross-faded to
 *   the real header logo by `crossfadeEnd`, which is `wordmarkEnd`.
 * - Header controls slide only `headerSlideY`.
 */
export const OPENING_REVEAL_TIMING = {
  taglineFadeEnd: 0.3,
  tiersStart: 0.5,
  tiersEnd: 0.72,
  crossfadeStart: 0.66,
  crossfadeEnd: 0.72,
  wordmarkEnd: 0.72,
  boardFadeStart: 0.62,
  boardFadeEnd: 0.86,
  headerEnterStart: 0.72,
  headerEnterEnd: 0.94,
  headerSlideY: -18,
} as const;

/** Progress at which the tiers start. With no partner letter on screen (a phone) they follow the fade, so the screen is never empty. */
export function tiersStartFor(partneredLetters: number): number {
  const T = OPENING_REVEAL_TIMING;
  return partneredLetters ? T.tiersStart : T.taglineFadeEnd;
}

/**
 * Shared document-Y end of the opening transition (0.7*vh under motion).
 * Under reduced motion the opening is hidden (display: none), so the content starts at the top.
 */
export function openingTransitionEnd(
  openingBottom: number,
  scrollY: number,
  hidden = false,
): number {
  return hidden ? 0 : Math.max(0, Math.ceil(openingBottom + scrollY));
}
