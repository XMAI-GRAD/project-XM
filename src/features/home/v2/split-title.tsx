import type { ReactNode } from "react";
import s from "./split-title.module.css";

/**
 * A section heading that starts with its count ("03 Tính chất Cốt lõi"). From 1024px the
 * count stands in col 1 and the words on the page's second line, col 3 (DESIGN.md 4).
 */
export function SplitTitle({
  id,
  text,
  children,
}: {
  id?: string;
  text: string;
  /** Stands after the words, on their line. */
  children?: ReactNode;
}) {
  // The space after the count is a no-break space (src/content/no-break.ts); \s matches both.
  const [, count, words] = /^(\S+)\s(.*)$/.exec(text) ?? [, "", text];
  return (
    <h2 id={id} className={`type-headline ${s.title}`}>
      <span className={s.count} data-unfold>
        {count}
      </span>{" "}
      <span className={s.words}>
        <span data-unfold>{words}</span>
        {children}
      </span>
    </h2>
  );
}
