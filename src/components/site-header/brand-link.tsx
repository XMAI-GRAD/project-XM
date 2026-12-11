"use client";

import type { ComponentProps, MouseEvent } from "react";
import { getLenis } from "@/components/smooth-scroll";
import { openingTransitionEnd } from "@/features/home/opening-snap";
import { HomeSectionLink } from "@/features/home/section-link";

/**
 * The header logo. From another page it opens Home past its opening. On Home, where
 * the header is fixed and an anchor can't move the page, it scrolls back to the top
 * of the content (the end of the opening) instead.
 */
export function BrandLink({
  onClick,
  ...props
}: ComponentProps<typeof HomeSectionLink>) {
  const backToContent = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    const opening = document.querySelector("[data-opening]");
    if (event.defaultPrevented || !opening) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey)
      return;
    event.preventDefault();
    const top = openingTransitionEnd(
      opening.getBoundingClientRect().bottom,
      window.scrollY,
    );
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(top, { duration: 0.9, force: true });
    else window.scrollTo({ top, behavior: "instant" });
  };
  return <HomeSectionLink {...props} onClick={backToContent} />;
}
