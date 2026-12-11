"use client";

import { useRouter } from "next/navigation";
import {
  useId,
  useMemo,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
} from "react";
import { SearchFrame } from "@/features/home/art";
import { SearchIcon } from "@/components/search-icon";
import { findEntries, type ResultKind, type SearchEntry } from "../search";
import s from "./site-header.module.css";

export interface SearchLabels {
  label: string;
  placeholder: string;
  results: string;
  none: string;
  count: string;
  sample: string;
  groups: Record<ResultKind, string>;
}

/**
 * The header's search (SPEC Part 1, Flows → Search): the designer's tag-shaped outline
 * around a combobox. Typing lists matches under it, grouped into spaces, fields and
 * projects/events, ignoring case and diacritics. Arrow keys move through them, Enter
 * opens the one chosen (or the first), Escape closes the list (and, pressed again,
 * clears the field). Clicking a result opens it too. A result in the page already (a
 * field's anchor) also closes the menu around the search, if it is in one.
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
  const router = useRouter();
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  const groups = useMemo(() => findEntries(entries, query), [entries, query]);
  const flat = groups.flatMap((group) => group.items);
  // Each result's place in one list across the groups, for the arrow keys.
  const place = new Map(flat.map((entry, i) => [entry, i]));
  const showing = open && query.trim() !== "";
  const optionId = (i: number) => `${id}-option-${i}`;

  const go = (entry: SearchEntry | undefined) => {
    if (!entry) return;
    setOpen(false);
    setActive(-1);
    setQuery("");
    form.current?.querySelector("input")?.blur();
    // Leaving through the menu: close it, even when only the hash changes.
    form.current?.closest("dialog")?.close();
    router.push(entry.href);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    switch (event.key) {
      case "ArrowDown":
      case "ArrowUp": {
        if (!flat.length) return;
        event.preventDefault();
        setOpen(true);
        // Round the list: past the last back to the first, and up from the first
        // (or from none) to the last.
        setActive((i) =>
          event.key === "ArrowDown"
            ? i >= flat.length - 1
              ? 0
              : i + 1
            : i <= 0
              ? flat.length - 1
              : i - 1,
        );
        break;
      }
      case "Enter":
        event.preventDefault();
        go(flat[active] ?? flat[0]);
        break;
      case "Escape":
        // Keep a menu around the search open: Escape closes the list first.
        if (showing) {
          event.preventDefault();
          setOpen(false);
          setActive(-1);
        } else if (query) {
          event.preventDefault();
          setQuery("");
        }
        break;
    }
  };

  const onBlur = (event: FocusEvent<HTMLFormElement>) => {
    if (!form.current?.contains(event.relatedTarget as Node | null)) {
      setOpen(false);
      setActive(-1);
    }
  };

  return (
    <form
      ref={form}
      role="search"
      className={`${s.search} ${className}`}
      onSubmit={(event) => event.preventDefault()}
      onBlur={onBlur}
    >
      <SearchFrame className={s.searchFrame} />
      <label className={s.searchField}>
        <SearchIcon />
        <span className="sr-only">{labels.label}</span>
        <input
          type="search"
          name="q"
          placeholder={labels.placeholder}
          autoComplete="off"
          role="combobox"
          aria-expanded={showing}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          aria-activedescendant={
            showing && active >= 0 && active < flat.length
              ? optionId(active)
              : undefined
          }
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
            setActive(-1);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
        />
      </label>
      <p className="sr-only" aria-live="polite">
        {showing ? `${flat.length} ${labels.count}` : ""}
      </p>
      <div
        className={s.searchPanel}
        hidden={!showing}
        onMouseDown={(event) => event.preventDefault()}
      >
        <ul
          id={`${id}-list`}
          role="listbox"
          aria-label={labels.results}
          className={s.searchList}
        >
          {groups.map((group) => (
            <li key={group.kind} role="presentation">
              <p
                id={`${id}-${group.kind}`}
                className={s.searchGroup}
                aria-hidden="true"
              >
                {labels.groups[group.kind]}
              </p>
              <ul role="group" aria-labelledby={`${id}-${group.kind}`}>
                {group.items.map((entry) => {
                  const i = place.get(entry)!;
                  return (
                    <li
                      key={entry.href}
                      id={optionId(i)}
                      role="option"
                      aria-selected={i === active}
                      className={s.searchOption}
                      onClick={() => go(entry)}
                      onMouseMove={() => setActive(i)}
                    >
                      <span className={s.searchTitle}>{entry.title}</span>
                      {(entry.detail || entry.sample) && (
                        <span className={s.searchDetail}>
                          {entry.sample
                            ? [labels.sample, entry.detail]
                                .filter(Boolean)
                                .join(" · ")
                            : entry.detail}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ul>
        {!flat.length && <p className={s.searchNone}>{labels.none}</p>}
      </div>
    </form>
  );
}
