"use client";

import { useSearchParams } from "next/navigation";
import { useRef } from "react";
import { wipeUp } from "@/components/wipe-up";
import { statuses as statusKeys, type Status } from "@/content/types";
import { gsap, HOVER, useGSAP } from "@/features/home/motion/gsap";
import { ProjectsView, type ProjectsViewProps } from "./projects-view";

/**
 * Dự án & Sự kiện filtered by its URL: `?linh-vuc=<field slug>&trang-thai=<status>`.
 * A value that isn't a known field or status is ignored, so a stale or mistyped link
 * shows everything rather than nothing. Rendered under Suspense, with the unfiltered
 * list as its fallback, so the page itself stays prerendered.
 *
 * The cards get the wipe-up on hover and focus, set again whenever the filters change
 * the cards on the page.
 */
export function FilteredProjects(
  props: Omit<ProjectsViewProps, "field" | "status">,
) {
  const params = useSearchParams();
  const root = useRef<HTMLDivElement>(null);
  const fieldParam = params.get("linh-vuc");
  const statusParam = params.get("trang-thai");
  const field =
    fieldParam && props.fields.some((f) => f.slug === fieldParam)
      ? fieldParam
      : null;
  const status =
    statusParam && (statusKeys as readonly string[]).includes(statusParam)
      ? (statusParam as Status)
      : null;

  useGSAP(
    () => {
      gsap.matchMedia().add(HOVER, () => wipeUp(root.current!));
    },
    { scope: root, dependencies: [field, status], revertOnUpdate: true },
  );

  return (
    <div ref={root}>
      <ProjectsView {...props} field={field} status={status} />
    </div>
  );
}
