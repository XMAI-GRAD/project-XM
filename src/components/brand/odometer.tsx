import type { CSSProperties } from "react";
import { odometerParts } from "@/features/home/motion/odometer";
import s from "./odometer.module.css";

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/**
 * A figure ("128", "500+", "1.000+") as one 0-9 strip per digit (DESIGN.md 5.A, row 5).
 * Screen readers get the value once, as plain text. Without script, and under reduced
 * motion, the strips rest on the final value. Motion code finds it by `data-odometer`,
 * each strip by `data-strip` (its final digit) and each fixed character by `data-mark`.
 */
export function Odometer({ value }: { value: string }) {
  return (
    <span data-odometer>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className={s.face}>
        {odometerParts(value).map((part, i) =>
          "digit" in part ? (
            <span key={i} className={s.cell}>
              <span className={s.ghost}>{part.digit}</span>
              <span
                data-strip={part.digit}
                className={s.strip}
                style={{ "--digit": part.digit } as CSSProperties}
              >
                {DIGITS.map((digit) => (
                  <span key={digit}>{digit}</span>
                ))}
              </span>
            </span>
          ) : (
            <span key={i} data-mark>
              {part.mark}
            </span>
          ),
        )}
      </span>
    </span>
  );
}
