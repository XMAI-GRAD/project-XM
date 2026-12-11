"use client";

import { SearchFrame } from "@/features/home/art";
import { SearchIcon } from "@/components/search-icon";
import s from "./site-header.module.css";

/**
 * The header's search: the designer's tag-shaped outline around a search field. UI
 * only for now; issue #110 adds results across spaces, fields and projects.
 */
export function SearchPill({
  label,
  placeholder,
  className = "",
}: {
  label: string;
  placeholder: string;
  className?: string;
}) {
  return (
    <form
      role="search"
      className={`${s.search} ${className}`}
      onSubmit={(event) => event.preventDefault()}
    >
      <SearchFrame className={s.searchFrame} />
      <label className={s.searchField}>
        <SearchIcon />
        <span className="sr-only">{label}</span>
        <input type="search" name="q" placeholder={placeholder} />
      </label>
    </form>
  );
}
