export type BadgeTone = "red" | "blue" | "green" | "amber";

export interface Milestone {
  year: string;
  body: string;
}

export interface MilestoneBadge {
  tone: BadgeTone;
  first: string;
  last?: string;
  items: Milestone[];
}

/** The printed badges and the last year each one covers. */
const UNTIL: [BadgeTone, number][] = [
  ["red", 2019],
  ["blue", 2023],
  ["green", 2024],
  ["amber", Infinity],
];

/** Groups the entries, in year order, under the four printed badges. */
export function milestoneBadges(items: Milestone[]): MilestoneBadge[] {
  return UNTIL.flatMap(([tone, until], i) => {
    const after = i ? UNTIL[i - 1][1] : -Infinity;
    const own = items.filter(
      (item) => Number(item.year) > after && Number(item.year) <= until,
    );
    if (!own.length) return [];
    const last = own.length > 1 ? own[own.length - 1].year : undefined;
    return [{ tone, first: own[0].year, last, items: own }];
  });
}

/*
 * The printed line, `M82.72 176.05 h76.69 v180.02 h585.54` in scenes/milestones.svg:
 * across, down, then right. Badge centres are the printed x of each badge.
 */
const LINE = { from: 82.72, across: 76.69, down: 180.02, last: 585.54 };
const CORNER = LINE.from + LINE.across;
const LENGTH = LINE.across + LINE.down + LINE.last;
const lower = (x: number) =>
  (LINE.across + LINE.down + Math.max(0, x - CORNER)) / LENGTH;

/** How much of the line (0 to 1) is drawn when it reaches each badge. */
export const badgeReach: Record<BadgeTone, number> = {
  red: (159.02 - LINE.from) / LENGTH,
  blue: lower(159.06),
  green: lower(392.43),
  amber: lower(631.26),
};
