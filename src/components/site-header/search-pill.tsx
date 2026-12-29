"use client";

import { useRouter } from "next/navigation";
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { SearchIcon } from "@/components/search-icon";
import { getLenis } from "@/components/smooth-scroll";
import type { ResultKind, SearchEntry } from "../search";
import { searchView, type Row } from "./search-rows";
import css from "./search-panel.module.css";

export interface SearchLabels {
  label: string;
  placeholder: string;
  results: string;
  none: string;
  count: string;
  sample: string;
  open: string;
  close: string;
  seeAll: string;
  groups: Record<ResultKind, string>;
}

/**
 * The header search (SPEC Part 1, Flows → Search). From 768px it is a pill with a
 * dropdown panel; below, a button opens a full-screen dialog with the same search.
 * Typing lists matches grouped by kind; before typing, and when nothing matches, the
 * five fields show as shortcuts. Arrow keys move, Enter opens the one chosen (or the
 * first), Escape closes the list and, pressed again, clears the field.
 */
export function SearchPill({
  labels,
  entries,
  className = "",
}: {
  labels: SearchLabels;
  entries: SearchEntry[];
  className?: string;
}) {
  const desk = useSearch();
  return (
    <div role="search" className={`${css.root} ${className}`}>
      <div className={css.desktop}>
        <Combo labels={labels} entries={entries} search={desk} variant="pill" />
      </div>
      <PhoneSearch labels={labels} entries={entries} />
    </div>
  );
}

interface Search {
  query: string;
  open: boolean;
  active: number;
  expanded: ReadonlySet<ResultKind>;
  type(query: string): void;
  clear(): void;
  reset(): void;
  setOpen(open: boolean): void;
  setActive(active: number): void;
  expand(kind: ResultKind): void;
}

function useSearch(): Search {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [expanded, setExpanded] = useState<ReadonlySet<ResultKind>>(
    () => new Set<ResultKind>(),
  );
  const clear = () => {
    setQuery("");
    setExpanded(new Set<ResultKind>());
    setActive(-1);
  };
  return {
    query,
    open,
    active,
    expanded,
    type(next) {
      setQuery(next);
      setExpanded(new Set<ResultKind>());
      setActive(-1);
      setOpen(true);
    },
    clear,
    reset() {
      clear();
      setOpen(false);
    },
    setOpen,
    setActive,
    expand(kind) {
      setExpanded((prev) => new Set(prev).add(kind));
    },
  };
}

/** The combobox: field, live count, and the results list. `sheet` is the phone dialog. */
function Combo({
  labels,
  entries,
  search,
  variant,
  trailing,
  onChoose,
}: {
  labels: SearchLabels;
  entries: SearchEntry[];
  search: Search;
  variant: "pill" | "sheet";
  trailing?: ReactNode;
  onChoose?: () => void;
}) {
  const router = useRouter();
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const { active } = search;
  const view = useMemo(
    () => searchView(entries, search.query, search.expanded),
    [entries, search.query, search.expanded],
  );
  // The phone dialog always shows its results; the pill shows them while open.
  const listOpen = variant === "sheet" || search.open;
  const trimmed = search.query.trim();
  const optionId = (i: number) => `${id}-option-${i}`;

  useEffect(() => {
    if (!listOpen || active < 0) return;
    document
      .getElementById(`${id}-option-${active}`)
      ?.scrollIntoView?.({ block: "nearest" });
  }, [id, listOpen, active]);

  const choose = (row: Row | undefined) => {
    if (!row) return;
    if (row.type === "more") {
      search.expand(row.kind);
      return;
    }
    search.reset();
    input.current?.blur();
    onChoose?.();
    router.push(row.entry.href);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    switch (event.key) {
      case "ArrowDown":
      case "ArrowUp": {
        if (!view.rows.length) return;
        event.preventDefault();
        search.setOpen(true);
        // Round the list: past the last back to the first, and up from the first to the last.
        const last = view.rows.length - 1;
        search.setActive(
          event.key === "ArrowDown"
            ? active >= last
              ? 0
              : active + 1
            : active <= 0
              ? last
              : active - 1,
        );
        break;
      }
      case "Enter":
        event.preventDefault();
        choose(view.enter(active));
        break;
      case "Escape":
        // The phone dialog leaves Escape to close the dialog.
        if (variant === "sheet") break;
        if (listOpen) {
          event.preventDefault();
          search.setOpen(false);
          search.setActive(-1);
        } else if (search.query) {
          event.preventDefault();
          search.clear();
        }
        break;
    }
  };

  const onBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!root.current?.contains(event.relatedTarget as Node | null)) {
      search.setOpen(false);
      search.setActive(-1);
    }
  };

  const liveText = trimmed
    ? view.matches
      ? `${view.matches} ${labels.count}`
      : labels.none
    : "";

  return (
    <div
      ref={root}
      className={variant === "sheet" ? css.sheet : css.combo}
      onBlur={onBlur}
    >
      <div className={css.fieldRow}>
        <label className={css.pill}>
          <SearchIcon />
          <span className="sr-only">{labels.label}</span>
          <input
            ref={input}
            type="search"
            name="q"
            placeholder={labels.placeholder}
            autoComplete="off"
            role="combobox"
            aria-expanded={listOpen}
            aria-controls={`${id}-list`}
            aria-autocomplete="list"
            aria-activedescendant={
              listOpen && active >= 0 && active < view.rows.length
                ? optionId(active)
                : undefined
            }
            value={search.query}
            onChange={(event) => search.type(event.target.value)}
            onFocus={() => search.setOpen(true)}
            onClick={() => search.setOpen(true)}
            onKeyDown={onKeyDown}
          />
        </label>
        {trailing}
      </div>
      <p className="sr-only" aria-live="polite">
        {liveText}
      </p>
      <div
        className={css.panel}
        hidden={!listOpen}
        data-lenis-prevent
        onMouseDown={(event) => event.preventDefault()}
      >
        {trimmed && !view.matches && <p className={css.none}>{labels.none}</p>}
        <ul
          id={`${id}-list`}
          role="listbox"
          aria-label={labels.results}
          className={css.list}
        >
          {view.groups.map((group) => (
            <li key={group.kind} role="presentation">
              <p
                id={`${id}-${group.kind}`}
                className={`type-kicker ${css.heading}`}
              >
                {view.shortcuts
                  ? labels.groups[group.kind]
                  : `${labels.groups[group.kind]} · ${group.total}`}
              </p>
              <ul
                role="group"
                aria-labelledby={`${id}-${group.kind}`}
                className={css.list}
              >
                {group.rows.map((row) => {
                  const i = view.rows.indexOf(row);
                  if (row.type === "more") {
                    return (
                      <li
                        key={optionId(i)}
                        id={optionId(i)}
                        role="option"
                        aria-selected={i === active}
                        className={css.option}
                        onClick={() => choose(row)}
                        onMouseMove={() => search.setActive(i)}
                      >
                        <span className={css.rowTitle}>{labels.seeAll}</span>
                      </li>
                    );
                  }
                  const { entry } = row;
                  return (
                    <li
                      key={optionId(i)}
                      id={optionId(i)}
                      role="option"
                      aria-selected={i === active}
                      className={css.option}
                      onClick={() => choose(row)}
                      onMouseMove={() => search.setActive(i)}
                    >
                      <span className={css.rowTitle}>{entry.title}</span>
                      {(entry.detail || entry.sample) && (
                        <span className={css.rowDetail}>
                          {entry.sample && (
                            <span className={css.sample}>{labels.sample}</span>
                          )}
                          {entry.detail}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Below 768px: a button that opens the full-screen search dialog. */
function PhoneSearch({
  labels,
  entries,
}: {
  labels: SearchLabels;
  entries: SearchEntry[];
}) {
  const search = useSearch();
  const dialog = useRef<HTMLDialogElement>(null);
  const shown = useRef(false);

  // Unmounting while open must not leave the page's smooth scroll stopped.
  useEffect(
    () => () => {
      if (shown.current) getLenis()?.start();
    },
    [],
  );

  const show = () => {
    dialog.current?.showModal();
    shown.current = true;
    getLenis()?.stop();
  };
  // Every cleanup happens here: Escape, the close button and a chosen result all land here.
  const onClose = () => {
    shown.current = false;
    search.reset();
    getLenis()?.start();
  };

  return (
    <div className={css.phone}>
      <button
        type="button"
        className={css.phoneButton}
        aria-label={labels.open}
        aria-haspopup="dialog"
        onClick={show}
      >
        <SearchIcon />
      </button>
      <dialog
        ref={dialog}
        className={css.dialog}
        aria-label={labels.label}
        onClose={onClose}
      >
        <Combo
          labels={labels}
          entries={entries}
          search={search}
          variant="sheet"
          onChoose={() => dialog.current?.close()}
          trailing={
            <button
              type="button"
              className={css.close}
              aria-label={labels.close}
              onClick={() => dialog.current?.close()}
            >
              <svg
                viewBox="0 0 16 16"
                width="16"
                height="16"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M3 3l10 10M13 3 3 13"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="square"
                />
              </svg>
            </button>
          }
        />
      </dialog>
    </div>
  );
}
