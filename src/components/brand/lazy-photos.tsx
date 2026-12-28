"use client";

import { useEffect } from "react";

/**
 * The generated drawings write `data-href` on their halftones. This gives each one its
 * `href` when its drawing comes within one screen of the viewport.
 */
export function LazyPhotos() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          for (const image of target.querySelectorAll("image[data-href]"))
            image.setAttribute("href", image.getAttribute("data-href")!);
        }
      },
      { rootMargin: "100% 0px" },
    );
    for (const image of document.querySelectorAll<SVGImageElement>(
      "image[data-href]",
    ))
      if (image.ownerSVGElement) observer.observe(image.ownerSVGElement);
    return () => observer.disconnect();
  }, []);
  return null;
}
