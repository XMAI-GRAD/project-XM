import { findEntries, type ResultKind, type SearchEntry } from "../search.ts";

/** Rows shown per group before its "more" row. */
const PREVIEW = 5;

export type Row =
  { type: "entry"; entry: SearchEntry } | { type: "more"; kind: ResultKind };

export interface Group {
  kind: ResultKind;
  total: number;
  rows: Row[];
}

export interface SearchView {
  groups: Group[];
  /** Every row, flattened in visual order (the arrow-key order). */
  rows: Row[];
  /** Sum of the group totals; 0 for an empty query. */
  matches: number;
  /** Bare field shortcuts: an empty query, or nothing matches. */
  shortcuts: boolean;
  /** The row Enter opens: the active one, else the first when there are matches. */
  enter(active: number): Row | undefined;
}

/** What the header search panel shows for a query (SPEC Part 1, Flows → Search). */
export function searchView(
  entries: SearchEntry[],
  query: string,
  expanded: ReadonlySet<ResultKind>,
): SearchView {
  const found = findEntries(entries, query, Infinity);
  const matches = found.reduce((sum, g) => sum + g.total, 0);
  const shortcuts = matches === 0;

  const groups = (
    shortcuts
      ? [
          groupOf(
            "field",
            entries.filter((e) => e.kind === "field"),
            expanded,
          ),
        ]
      : found.map((g) => groupOf(g.kind, g.items, expanded, g.total))
  ).filter((group) => group.rows.length);

  const rows = groups.flatMap((group) => group.rows);
  return {
    groups,
    rows,
    matches,
    shortcuts,
    enter: (active) => rows[active] ?? (matches ? rows[0] : undefined),
  };
}

function groupOf(
  kind: ResultKind,
  items: SearchEntry[],
  expanded: ReadonlySet<ResultKind>,
  total = items.length,
): Group {
  const isOpen = expanded.has(kind);
  const rows: Row[] = (isOpen ? items : items.slice(0, PREVIEW)).map(
    (entry) => ({ type: "entry", entry }),
  );
  if (!isOpen && total > PREVIEW) rows.push({ type: "more", kind });
  return { kind, total, rows };
}
