"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  gsap,
  restingTop,
  ScrollTrigger,
  STAGE,
  useGSAP,
} from "../motion/gsap";
import { SectionMotion } from "../motion/section-motion";
import { stageAt } from "../motion/stage";
import { FieldScene } from "./field-scene";
import s from "./fields.module.css";

/**
 * How far a poster's layers stand from the print at the ends of its step, in the poster's
 * own units. The roof and base stay: the shutter moves them.
 */
const LAYERS = [
  ['[data-layer="photo"], [data-layer="backing"]', 24],
  ['[data-layer="accent-1"], [data-layer="accent-3"]', 90],
  ['[data-layer="accent-2"], [data-layer="accent-4"]', 55],
] as const;

/**
 * Keeps the poster stage in step with the rows. On a wide screen the section is pinned
 * and the scroll steps through the fields. Pointing at a row (after 80 ms, so a pass
 * across the list does not flip it) or focusing it shows that field, until the scroll
 * reaches the next step. Leaving the list keeps the last field shown.
 */
export function FieldsListMotion({
  initial,
  drawing,
  children,
}: {
  initial: string;
  drawing: ReactNode;
  children: ReactNode;
}) {
  const [active, setActive] = useState(initial);
  const list = useRef<HTMLDivElement>(null);
  /** The field chosen by pointing or focus, until the scroll moves on. */
  const pointed = useRef<string | null>(null);

  useGSAP(() => {
    const pin = list.current!.closest<HTMLElement>("[data-pin]")!;
    const section = pin.parentElement!;
    const slugs = [
      ...list.current!.querySelectorAll<HTMLElement>("[data-field-row]"),
    ].map((row) => row.dataset.fieldRow!);

    gsap.matchMedia().add(STAGE, () => {
      let step = -1;
      const sync = ({ progress }: ScrollTrigger) => {
        const { index, offset } = stageAt(progress, slugs.length);
        if (index !== step) {
          step = index;
          pointed.current = null;
          setActive(slugs[index]);
        }
        // Looked up every time: four of the posters mount later.
        for (const scene of pin.querySelectorAll<HTMLElement>("[data-scene]")) {
          const slug = scene.dataset.scene!;
          const i = slugs.indexOf(slug);
          // A poster waiting its turn already stands where its step begins (or ended).
          // One that is only pointed at shows the print.
          const away =
            i === index
              ? offset
              : slug === pointed.current
                ? 0
                : Math.sign(index - i);
          for (const [layers, reach] of LAYERS) {
            const found = scene.querySelectorAll(layers);
            if (found.length) gsap.set(found, { y: -away * reach });
          }
        }
      };
      const trigger = ScrollTrigger.create({
        trigger: section,
        start: () => restingTop(section),
        end: () =>
          restingTop(section) + section.offsetHeight - pin.offsetHeight,
        onUpdate: sync,
        onRefresh: sync,
      });
      // A field pointed at changes with no scroll.
      const point = () => sync(trigger);
      pin.addEventListener("fieldpoint", point);
      return () => {
        pin.removeEventListener("fieldpoint", point);
        // Set while scrolling, so matchMedia does not undo them by itself.
        for (const [layers] of LAYERS)
          gsap.set(pin.querySelectorAll(layers), { y: 0 });
      };
    });
  });

  useEffect(() => {
    const show = (slug: string) => {
      pointed.current = slug;
      list.current?.dispatchEvent(new Event("fieldpoint", { bubbles: true }));
      setActive(slug);
    };
    const rows = [
      ...list.current!.querySelectorAll<HTMLElement>("[data-field-row]"),
    ];
    let timer = 0;
    const offs = rows.map((row) => {
      const slug = row.dataset.fieldRow!;
      const enter = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        window.clearTimeout(timer);
        timer = window.setTimeout(() => {
          // A row that slid under a still pointer was not pointed at.
          if (!ScrollTrigger.isScrolling()) show(slug);
        }, 80);
      };
      const focus = () => {
        window.clearTimeout(timer);
        show(slug);
      };
      row.addEventListener("pointerenter", enter);
      row.addEventListener("focus", focus);
      return () => {
        row.removeEventListener("pointerenter", enter);
        row.removeEventListener("focus", focus);
      };
    });
    return () => {
      offs.forEach((off) => off());
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    for (const row of list.current!.querySelectorAll<HTMLElement>(
      "[data-field-row]",
    ))
      row.toggleAttribute("data-active", row.dataset.fieldRow === active);
  }, [active]);

  return (
    <>
      <SectionMotion as="div" className={s.stage}>
        <div data-open>
          <FieldScene active={active} first={drawing} />
        </div>
      </SectionMotion>
      <div ref={list} className={s.list}>
        {children}
      </div>
    </>
  );
}
