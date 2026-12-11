/** A figure from the YAML ("128", "500+", "1.000+") as a number and its suffix. */
export function parseFigure(
  text: string,
): { target: number; suffix: string } | null {
  const m = /^(\d{1,3}(?:\.\d{3})*|\d+)(\D*)$/.exec(text.trim());
  if (!m) return null;
  return { target: Number(m[1].replaceAll(".", "")), suffix: m[2] };
}

/** The reverse: thousands grouped with a dot, as Vietnamese writes them. */
export function formatFigure(value: number, suffix: string): string {
  return `${String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}${suffix}`;
}
