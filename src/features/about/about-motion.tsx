"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import {
  gsap,
  MOTION,
  ScrollTrigger,
  useGSAP,
} from "@/features/home/motion/gsap";
import { SectionMotion } from "@/features/home/motion/section-motion";
import { FieldScene } from "@/features/home/v2/field-scene";
import type { FieldTone } from "@/features/home/v2/field-tone";
import s from "./about.module.css";

/** Native disclosure keeps all three paragraphs reachable even without script. */
export function MoreIntro({
  readMore,
  readLess,
  children,
}: {
  readMore: string;
  readLess: string;
  children: ReactNode;
}) {
  const { contextSafe } = useGSAP();
  const toggle = contextSafe((details: HTMLDetailsElement) => {
    const content = details.querySelector("div")!;
    gsap.killTweensOf(content);
    if (details.open && window.matchMedia(MOTION).matches) {
      gsap.fromTo(
        content,
        { clipPath: "inset(110% -0.2em -10% -0.05em)" },
        {
          clipPath: "inset(-10% -0.2em -10% -0.05em)",
          duration: 0.42,
          ease: "expo.out",
          clearProps: "clipPath",
        },
      );
    } else {
      gsap.set(content, { clearProps: "clipPath" });
    }
    ScrollTrigger.refresh();
  });
  return (
    <details
      className={s.more}
      onToggle={(event) => toggle(event.currentTarget)}
    >
      <summary>
        <span className={s.readMore}>{readMore}</span>
        <span className={s.readLess}>{readLess}</span>
      </summary>
      <div>{children}</div>
    </details>
  );
}

const WIDE = "(min-width: 768px)";
function subscribe(update: () => void) {
  const media = window.matchMedia(WIDE);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

type Row = { slug: string; tone: FieldTone; label: ReactNode };

/** On phones and without JS the rows are text, with no inactive controls. */
export function RoofList({ rows, first }: { rows: Row[]; first: ReactNode }) {
  const interactive = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(WIDE).matches,
    () => false,
  );
  const [active, setActive] = useState(rows[0].slug);

  return (
    <>
      <SectionMotion as="div" className={s.poster}>
        <div data-open>
          <FieldScene active={active} first={first} />
        </div>
      </SectionMotion>
      <ol className={s.roofList}>
        {rows.map(({ slug, tone, label }) => (
          <li key={slug}>
            <SectionMotion as="div" className={s.roofRow}>
              <span className={s.rule} data-rule aria-hidden="true" />
              {interactive ? (
                <button
                  type="button"
                  className={`${s.roof} ${s[tone]}`}
                  aria-pressed={active === slug}
                  onPointerEnter={(event) => {
                    if (
                      event.pointerType !== "touch" &&
                      !ScrollTrigger.isScrolling()
                    )
                      setActive(slug);
                  }}
                  onFocus={() => setActive(slug)}
                  onClick={() => setActive(slug)}
                >
                  {label}
                </button>
              ) : (
                <div className={s.roof}>{label}</div>
              )}
            </SectionMotion>
          </li>
        ))}
      </ol>
    </>
  );
}
