/** One row of the timeline in path units; the path's viewBox is 100 wide × n rows tall. */
export const ROW = 100;

export interface MilestoneSlot {
  /** Badge centre in viewBox units (x is a percent of the width). */
  x: number;
  y: number;
  /** Which side of the line the card sits on. */
  side: "left" | "right";
}

/** Badges sway left and right of centre; each card takes the side the badge leaves. */
export function milestoneSlots(count: number): MilestoneSlot[] {
  return Array.from({ length: count }, (_, i) => ({
    x: i % 2 === 0 ? 42 : 58,
    y: i * ROW + ROW / 2,
    side: i % 2 === 0 ? "right" : "left",
  }));
}

/** The winding line: a vertical-tangent S-curve from each badge to the next. */
export function windingPath(slots: MilestoneSlot[]): string {
  if (slots.length < 2) return "";
  let d = `M${slots[0].x} ${slots[0].y}`;
  for (let i = 1; i < slots.length; i++) {
    const a = slots[i - 1];
    const b = slots[i];
    const mid = (a.y + b.y) / 2;
    d += ` C${a.x} ${mid} ${b.x} ${mid} ${b.x} ${b.y}`;
  }
  return d;
}
