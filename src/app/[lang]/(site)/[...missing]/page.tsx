import { notFound } from "next/navigation";

// This segment only ever renders the 404, so instant-navigation validation (dev only)
// has nothing to check: it would always report that rendering stopped at notFound().
export const instant = false;

// Unmatched paths under a locale render that locale's not-found.tsx.
export default function Missing() {
  notFound();
}
