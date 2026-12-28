"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { headerTheme } from "./header-theme";

/**
 * The fixed header element. It reads the section under its middle (the element under
 * the header's vertical centre, at the screen's centre) and sets `data-theme` to that
 * section's ground, "ivory" or "cobalt" (headerTheme). It re-reads on scroll, on resize,
 * on a route change, and when the page's height changes (content can arrive without a
 * scroll).
 */
export function HeaderShell({
  id,
  className,
  children,
}: {
  id?: string;
  className: string;
  children: ReactNode;
}) {
  const root = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const header = root.current;
    if (!header) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = header.offsetHeight / 2;
      const under = document
        .elementsFromPoint(window.innerWidth / 2, y)
        .find(
          (el) => !header.contains(el) && !(el instanceof HTMLDialogElement),
        );
      const theme = headerTheme(
        under?.closest<HTMLElement>("[data-header]")?.dataset.header,
      );
      if (header.dataset.theme !== theme) header.dataset.theme = theme;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const heights = new ResizeObserver(schedule);
    heights.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      heights.disconnect();
    };
  }, [pathname]);

  return (
    <header
      ref={root}
      id={id}
      tabIndex={-1}
      className={className}
      data-site-header
      data-theme="ivory"
    >
      {children}
    </header>
  );
}
