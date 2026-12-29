/**
 * The state of a shutter that reveals one field at a time.
 * `shown` is the field on screen, `target` the field wanted next, and `phase`
 * says whether the roof is open, closing, or opening again.
 */
export interface Shutter {
  shown: string;
  target: string;
  phase: "open" | "closing" | "opening";
}

/** A shutter that is open and showing `slug`, with nothing pending. */
export function openShutter(slug: string): Shutter {
  return { shown: slug, target: slug, phase: "open" };
}

/**
 * Asks for a new field. A newer request replaces the pending target rather than
 * queueing. Asking for the field already wanted changes nothing.
 */
export function request(s: Shutter, slug: string): Shutter {
  if (slug === s.target) return s;
  if (s.phase === "open") return { ...s, target: slug, phase: "closing" };
  return { ...s, target: slug };
}

/** The roof has shut: swap in the wanted field and start opening. */
export function closed(s: Shutter): Shutter {
  return { shown: s.target, target: s.target, phase: "opening" };
}

/**
 * The roof has fully opened. If the wanted field differs from the shown one,
 * close again; otherwise settle open.
 */
export function opened(s: Shutter): Shutter {
  return { ...s, phase: s.target !== s.shown ? "closing" : "open" };
}

/**
 * Distances each half of the shutter travels so the roof and base meet in the
 * middle of the gap. The roof moves down by half the gap, the base moves up by half.
 */
export function shutterTravel(
  roofBottom: number,
  baseTop: number,
): { roof: number; base: number } {
  const half = (baseTop - roofBottom) / 2;
  return { roof: half, base: -half };
}
