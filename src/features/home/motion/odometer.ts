/**
 * Splits a figure into one part per character. A digit 0-9 becomes a rolling
 * `{ digit }`; every other character (separators, suffixes) stays fixed as `{ mark }`.
 */
export function odometerParts(
  value: string,
): ({ digit: number } | { mark: string })[] {
  return [...value].map((char) =>
    /^[0-9]$/.test(char) ? { digit: Number(char) } : { mark: char },
  );
}
