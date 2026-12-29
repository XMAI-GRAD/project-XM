export interface Dot {
  x: number;
  y: number;
  size: number;
  color: string;
}

/** Pairs each target with the nearest unused mandala dot of its color. `rest` is the unused mandala indexes. */
export function mandalaFlight(
  targets: readonly Dot[],
  mandala: readonly Dot[],
): { starts: number[]; rest: number[] } {
  const used = new Set<number>();
  const starts = targets.map((target) => {
    let best = -1;
    let bestDistance = Infinity;
    mandala.forEach((dot, i) => {
      if (used.has(i) || dot.color !== target.color) return;
      const distance = (dot.x - target.x) ** 2 + (dot.y - target.y) ** 2;
      if (distance < bestDistance) {
        best = i;
        bestDistance = distance;
      }
    });
    if (best < 0)
      throw new Error(`No free mandala dot for color ${target.color}`);
    used.add(best);
    return best;
  });
  const rest = mandala.map((_, i) => i).filter((i) => !used.has(i));
  return { starts, rest };
}
