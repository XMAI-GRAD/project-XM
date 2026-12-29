/**
 * The header's ground for the section under it: "cobalt" or "ivory". Sections not
 * rebuilt yet still mark "dark" (cobalt, the old navy ground) or nothing; both get a
 * readable header.
 */
export function headerTheme(marked?: string): "ivory" | "cobalt" {
  return marked === "cobalt" || marked === "dark" ? "cobalt" : "ivory";
}
