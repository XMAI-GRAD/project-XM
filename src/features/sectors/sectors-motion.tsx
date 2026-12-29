"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { getLenis } from "@/components/smooth-scroll";
import { wipeUp } from "@/components/wipe-up";
import {
  gsap,
  HOVER,
  MOTION,
  ScrollTrigger,
  useGSAP,
} from "@/features/home/motion/gsap";

/** Where a field becomes the active one: its section crosses this share of the window. */
const ACTIVE_AT = 0.4;
/** Space kept between the fixed header and a field the index jumps to. */
const JUMP_GAP = 24;
/** What takes the scroll back from a jump under way. */
const interrupts = ["wheel", "touchstart", "keydown"] as const;
/** A roof module's way in when its field becomes active: wiped up from its foot. */
const SHUT = "inset(100% 0% 0% 0%)";
const OPEN = "inset(0% 0% 0% 0%)";
const SWAP = 0.6;
/** Where the roof modules show (sectors.module.css hides them below it). */
const WIDE = "(min-width: 901px)";

/**
 * Part A's behaviour on Lĩnh vực & Dịch vụ. The index follows the scroll: the field
 * whose section is under 40% of the window is current, and its roof module shows.
 * Clicking an index link scrolls (smoothly, through Lenis, unless motion is reduced)
 * to the field, leaves its hash in the address, and moves focus there.
 *
 * With motion, the new roof module wipes up over the last one; under reduced motion
 * it swaps at once.
 */
export function SectorsMotion({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);

  // The posters' photos: the one showing first, the others once it is in, so a swap
  // never shows a poster without its photo. None on a phone, where no module shows.
  useEffect(() => {
    const media = window.matchMedia(WIDE);
    const load = (photos: Iterable<Element>) => {
      for (const photo of photos)
        photo.setAttribute("href", photo.getAttribute("data-href")!);
    };
    const start = () => {
      if (!media.matches) return;
      media.removeEventListener("change", start);
      const photos = [
        ...root.current!.querySelectorAll("[data-roof] image[data-href]"),
      ];
      const first = photos.find((photo) => photo.closest("[data-active]"));
      const rest = photos.filter((photo) => photo !== first);
      if (!first) return load(rest);
      first.addEventListener("load", () => load(rest), { once: true });
      first.addEventListener("error", () => load(rest), { once: true });
      load([first]);
    };
    start();
    media.addEventListener("change", start);
    return () => media.removeEventListener("change", start);
  }, []);

  useGSAP(
    (_, contextSafe) => {
      const columns = root.current!;
      const links = new Map(
        [...columns.querySelectorAll<HTMLAnchorElement>("[data-index]")].map(
          (link) => [link.dataset.index!, link],
        ),
      );
      const roofs = new Map(
        [...columns.querySelectorAll<HTMLElement>("[data-roof]")].map(
          (roof) => [roof.dataset.roof!, roof],
        ),
      );
      const sections = [
        ...columns.querySelectorAll<HTMLElement>("[data-field]"),
      ];
      const animate = () => window.matchMedia(MOTION).matches;

      let current = sections[0]?.dataset.field ?? "";
      const activate = contextSafe!((slug: string) => {
        if (!slug || slug === current) return;
        const last = roofs.get(current);
        const next = roofs.get(slug);
        current = slug;
        links.forEach((link, key) =>
          key === slug
            ? link.setAttribute("aria-current", "true")
            : link.removeAttribute("aria-current"),
        );
        if (!next) return;
        // A swap still running stops where it is: only the module it was showing and
        // the new one stay, the new one over it.
        const all = [...roofs.values()];
        gsap.killTweensOf(all);
        all.forEach((roof) => {
          roof.style.removeProperty("z-index");
          roof.style.removeProperty("clip-path");
          if (roof !== next && roof !== last)
            roof.removeAttribute("data-active");
        });
        next.setAttribute("data-active", "");
        next.style.zIndex = "2";
        if (last && last !== next) last.style.zIndex = "1";
        const done = () =>
          all.forEach((roof) => {
            roof.style.removeProperty("z-index");
            if (roof !== next) roof.removeAttribute("data-active");
          });
        if (!animate()) return done();
        gsap.fromTo(
          next,
          { clipPath: SHUT },
          {
            clipPath: OPEN,
            duration: SWAP,
            ease: "power3.out",
            overwrite: true,
            clearProps: "clipPath",
            onComplete: done,
          },
        );
      });

      // The field under ACTIVE_AT of the window is current.
      let jumping = false;
      sections.forEach((section) =>
        ScrollTrigger.create({
          trigger: section,
          start: () => `top ${ACTIVE_AT * 100}%`,
          end: () => `bottom ${ACTIVE_AT * 100}%`,
          onToggle: (self) => {
            // Not on the way to a field the index jumps to.
            if (self.isActive && !jumping) activate(section.dataset.field!);
          },
        }),
      );

      // The index jumps to a field.
      const jump = contextSafe!((event: MouseEvent) => {
        const link = event.currentTarget as HTMLAnchorElement;
        const target = document.getElementById(link.dataset.index!);
        if (!target) return;
        event.preventDefault();
        const header =
          document.querySelector<HTMLElement>("[data-site-header]")
            ?.offsetHeight ?? 0;
        const top =
          target.getBoundingClientRect().top +
          window.scrollY -
          header -
          JUMP_GAP;
        history.replaceState(null, "", `#${target.id}`);
        target.focus({ preventScroll: true });
        activate(target.dataset.field!);
        const lenis = getLenis();
        if (lenis && animate()) {
          // Until it lands, or the reader takes the scroll back (Lenis then stops
          // without completing).
          jumping = true;
          const release = () => {
            jumping = false;
            interrupts.forEach((type) =>
              window.removeEventListener(type, release),
            );
          };
          interrupts.forEach((type) =>
            window.addEventListener(type, release, { passive: true }),
          );
          lenis.scrollTo(top, { onComplete: release });
        } else window.scrollTo({ top, behavior: "instant" });
      });
      links.forEach((link) => link.addEventListener("click", jump));

      return () =>
        links.forEach((link) => link.removeEventListener("click", jump));
    },
    { scope: root },
  );

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}

/**
 * Part B's service cards: the wipe-up on hover and keyboard focus (src/components/
 * wipe-up.ts). Without hover motion, the card's CSS hover state shows the fill at once.
 */
export function ServicesMotion({
  className,
  label,
  children,
}: {
  className: string;
  label: string;
  children: ReactNode;
}) {
  const root = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(HOVER, () => wipeUp(root.current!));
    },
    { scope: root },
  );

  return (
    <ol ref={root} className={className} aria-label={label}>
      {children}
    </ol>
  );
}
