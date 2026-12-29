"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { statuses, type Status } from "@/content/types";
import type { FieldInfo, Filter } from "./shared";

/**
 * The filters in the URL: `?linh-vuc=<field slug>&trang-thai=<status>`. A value that
 * isn't a known field or status is ignored, so a stale or mistyped link shows everything
 * rather than nothing. `still` turns on with the first change of filter.
 */
export function useFilter(
  fields: FieldInfo[],
): Filter & { key: string; still: boolean } {
  const params = useSearchParams();
  const fieldParam = params.get("linh-vuc");
  const statusParam = params.get("trang-thai");
  const field = fields.some((f) => f.slug === fieldParam) ? fieldParam : null;
  const status = (statuses as readonly (string | null)[]).includes(statusParam)
    ? (statusParam as Status)
    : null;
  const key = `${field}/${status}`;
  const [first] = useState(key);
  const [still, setStill] = useState(false);
  if (!still && key !== first) setStill(true);
  return { field, status, key, still };
}
