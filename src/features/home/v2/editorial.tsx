import { Fragment } from "react";
import { Drift } from "../motion/drift";
import s from "./editorial.module.css";

/** The brand's small diamond, as wide as about a third of the text beside it. */
export function Diamond({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 10 10"
      className={`${s.diamond} ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M5 0 L10 5 L5 10 L0 5 Z" fill="currentColor" />
    </svg>
  );
}

/** A heading in parts that stand apart across the page. It reads as one line of text. */
export function SpreadHeading({
  as: Tag = "h2",
  id,
  parts,
  className = "",
}: {
  as?: "h2" | "h3";
  id?: string;
  parts: string[];
  className?: string;
}) {
  return (
    <Tag id={id} className={`type-headline ${s.spread} ${className}`}>
      {parts.map((part, i) => (
        <Fragment key={part}>
          {i > 0 && " "}
          <span data-unfold>{part}</span>
        </Fragment>
      ))}
    </Tag>
  );
}

/**
 * A line of large words that runs past both edges and moves with the scroll. It only
 * repeats text that the section says elsewhere, so it is hidden from readers. The class
 * sets its size.
 */
export function Running({
  items,
  className,
}: {
  items: string[];
  className: string;
}) {
  return (
    <div className={`${s.running} ${className}`} aria-hidden="true">
      <Drift across={0.14} className={s.track}>
        {[0, 1, 2].map((round) =>
          items.map((item) => (
            <Fragment key={`${round}-${item}`}>
              <span>{item}</span>
              <Diamond />
            </Fragment>
          )),
        )}
      </Drift>
    </div>
  );
}
