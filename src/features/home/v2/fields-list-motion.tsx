"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ScrollTrigger } from "../motion/gsap";
import { SectionMotion } from "../motion/section-motion";
import { FieldScene } from "./field-scene";
import s from "./fields.module.css";

/**
 * Keeps the poster stage in step with the rows. Pointing at a row (after 80 ms, so a
 * pass across the list does not flip it) or focusing it shows that field. Leaving the
 * list keeps the last field shown. The scroll changes nothing.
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

  useEffect(() => {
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
          if (!ScrollTrigger.isScrolling()) setActive(slug);
        }, 80);
      };
      const focus = () => {
        window.clearTimeout(timer);
        setActive(slug);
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
