"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * The fixed header element. It reads the section under its middle and switches its
 * colors: a section marked `data-header="dark"` (navy, a photo…) turns the header's
 * ink seashell; anything else keeps it navy (SPEC Part 3, Motion → Header).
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
      const theme =
        under?.closest<HTMLElement>("[data-header]")?.dataset.header === "dark"
          ? "dark"
          : "light";
      if (header.dataset.theme !== theme) header.dataset.theme = theme;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <header
      ref={root}
      id={id}
      tabIndex={-1}
      className={className}
      data-site-header
      data-theme="light"
    >
      {children}
    </header>
  );
}
