import type { Photo, Project } from "../../../content/types.ts";

/**
 * What a featured card shows in its picture slot: the project's first photo, else the
 * drawing of its first field, else the mandala.
 */
export function featuredPicture(
  project: Pick<Project, "images" | "fields">,
):
  | { kind: "photo"; photo: Photo }
  | { kind: "field"; slug: string }
  | { kind: "mandala" } {
  const [photo] = project.images;
  if (photo) return { kind: "photo", photo };
  const [slug] = project.fields;
  if (slug) return { kind: "field", slug };
  return { kind: "mandala" };
}
