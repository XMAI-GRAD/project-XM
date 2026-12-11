"use client";

import { useRef, type ReactNode } from "react";
import { gsap, HOVER, useGSAP } from "@/features/home/motion/gsap";
import { wipeUp } from "./wipe-up";

/** A list whose `[data-wipe]` cards get the wipe-up on hover and focus (./wipe-up.ts). */
export function WipeGroup({
  className,
  label,
  children,
}: {
  className: string;
  label?: string;
  children: ReactNode;
}) {
  const root = useRef<HTMLUListElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add(HOVER, () => wipeUp(root.current!));
    },
    { scope: root },
  );
  return (
    <ul ref={root} className={className} aria-label={label}>
      {children}
    </ul>
  );
}
