import type { ReactNode } from "react";
import s from "./split-title.module.css";

/**
 * A section heading that starts with its count ("03 Tính chất Cốt lõi"). Both
 * stand together at the left, so a divider can follow the words (DESIGN.md 4).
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
      <span data-unfold>{count}</span>{" "}
      <span className={s.words}>
        <span data-unfold>{words}</span>
        {children}
      </span>
    </h2>
  );
}
