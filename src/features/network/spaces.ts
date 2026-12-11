import { fold } from "../../components/search.ts";
import type { Space } from "../../content/types.ts";

/** Spaces in the chosen field whose name or address contains the query (case and diacritics ignored). */
export function filterSpaces(
  spaces: Space[],
  { field, query = "" }: { field?: string; query?: string },
): Space[] {
  const q = fold(query);
  return spaces.filter(
    (s) =>
      (!field || s.fields.includes(field)) &&
      (!q || fold(`${s.name} ${s.address}`).includes(q)),
  );
}

/** Spaces that have a place on the artwork; the rest stay list-only. */
export const onMap = (spaces: Space[]) => spaces.filter((s) => s.mapPosition);

/** Artwork pixels (y down) to Leaflet's simple CRS [lat, lng] (y up). */
export const toLatLng = (
  { x, y }: { x: number; y: number },
  height: number,
): [number, number] => [height - y, x];
