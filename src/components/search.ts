/** Lowercase, without diacritics (đ counts as d) and with single spaces, for matching. */
export const fold = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/đ/gi, "d")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();

/** The items whose name contains the query, ignoring case and diacritics. */
export const search = <T extends { name: string }>(
  items: T[],
  query: string,
) => {
  const q = fold(query);
  return q ? items.filter((i) => fold(i.name).includes(q)) : [];
};

/** What the header search finds, in the order its groups show (SPEC Part 1, Flows). */
export const resultKinds = ["space", "field", "project"] as const;
export type ResultKind = (typeof resultKinds)[number];

export interface SearchEntry {
  kind: ResultKind;
  title: string;
  /** A second line: a space's address, a field's long name, a project's status. */
  detail?: string;
  href: string;
  /** Everything it can be found by, already folded (see `fold`). */
  terms: string;
  /** A placeholder space: its result says so. */
  sample?: boolean;
}

/**
 * The header search: the entries whose terms hold every word of the query (ignoring
 * case and diacritics), grouped by kind in `resultKinds` order, at most `limit` per
 * group. `total` counts every match in the group, not only the rows shown. Groups with
 * no match are left out.
 */
export function findEntries(
  entries: SearchEntry[],
  query: string,
  limit = 5,
): { kind: ResultKind; items: SearchEntry[]; total: number }[] {
  const words = fold(query).split(" ").filter(Boolean);
  if (!words.length) return [];
  const hits = entries.filter((e) => words.every((w) => e.terms.includes(w)));
  return resultKinds
    .map((kind) => {
      const matches = hits.filter((e) => e.kind === kind);
      return { kind, items: matches.slice(0, limit), total: matches.length };
    })
    .filter((group) => group.items.length);
}
