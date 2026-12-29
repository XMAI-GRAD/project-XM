"use client";

import { LazyPhotos } from "@/components/brand/lazy-photos";
import { ProjectsView } from "./projects-view";
import type { ProjectsViewProps } from "./shared";
import { useFilter } from "./use-filter";

/**
 * Dự án & Sự kiện filtered by its URL (see `useFilter`). Rendered under Suspense, with the
 * unfiltered list as its fallback, so the page itself stays prerendered. A new filter
 * brings new drawings, so their photos are looked up again.
 */
export function FilteredProjects(
  props: Omit<ProjectsViewProps, "field" | "status" | "still">,
) {
  const { field, status, key, still } = useFilter(props.fields);
  return (
    <>
      <ProjectsView {...props} field={field} status={status} still={still} />
      <LazyPhotos key={key} />
    </>
  );
}
