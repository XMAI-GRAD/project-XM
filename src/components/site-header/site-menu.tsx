"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { getLenis } from "@/components/smooth-scroll";
import { gsap, MOTION, useGSAP } from "@/features/home/motion/gsap";
import type { NavItem } from "./nav";
import s from "./site-header.module.css";

/**
 * The Menu pill and the full-screen menu it opens: the five numbered pages, then
 * `aside` (contacts, search…). A modal <dialog> traps focus, closes on Escape and
 * returns focus to the pill. The panel drops in and the links rise; under reduced
 * motion it simply appears.
 */
export function SiteMenu({
  items,
  labels,
  aside,
}: {
  items: NavItem[];
  labels: { menu: string; open: string; close: string; title: string };
  aside: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const timeline = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        const panel = dialog.current!;
        timeline.current = gsap
          .timeline({ paused: true })
          .fromTo(
            panel,
            { clipPath: "inset(0% 0% 100% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.55,
              ease: "power3.inOut",
            },
          )
          .fromTo(
            panel.querySelectorAll("[data-menu-item]"),
            { yPercent: 110 },
            { yPercent: 0, duration: 0.6, stagger: 0.05, ease: "power3.out" },
            0.25,
          )
          .fromTo(
            panel.querySelectorAll("[data-menu-aside]"),
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" },
            0.45,
          );
        return () => {
          timeline.current = null;
        };
      });
    },
    { scope: dialog },
  );

  const show = () => {
    const panel = dialog.current;
    if (!panel || panel.open) return;
    panel.showModal();
    setOpen(true);
    getLenis()?.stop();
    timeline.current?.timeScale(1).play(0);
  };
  const hide = () => {
    const panel = dialog.current;
    if (!panel?.open) return;
    const done = () => {
      panel.close();
      setOpen(false);
      getLenis()?.start();
    };
    const tl = timeline.current;
    if (tl)
      tl.timeScale(1.6).reverse().eventCallback("onReverseComplete", done);
    else done();
  };

  // A link inside the menu changes the page: close without the reverse motion.
  useEffect(() => {
    const panel = dialog.current;
    if (panel?.open) {
      timeline.current?.pause(0);
      panel.close();
      setOpen(false);
      getLenis()?.start();
    }
  }, [pathname]);

  return (
    <>
      <button
        type="button"
        className={s.menuButton}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={labels.open}
        onClick={show}
      >
        <span aria-hidden="true">{labels.menu}</span>
      </button>
      <dialog
        ref={dialog}
        className={s.menu}
        aria-label={labels.title}
        onCancel={(event) => {
          event.preventDefault();
          hide();
        }}
      >
        <div className={s.menuTop}>
          <button
            type="button"
            className={s.menuClose}
            onClick={hide}
            aria-label={labels.close}
          >
            <span aria-hidden="true">✕</span>
          </button>
        </div>
        <div className={s.menuBody}>
          <nav aria-label={labels.title}>
            <ol className={s.menuList}>
              {items.map((item) => (
                <li key={item.key} className={s.menuRow}>
                  <Link
                    href={item.href}
                    className={s.menuLink}
                    data-menu-item
                    aria-current={pathname === item.href ? "page" : undefined}
                  >
                    <span className={s.menuNumber}>{item.number}</span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
          <div className={s.menuAside} data-menu-aside>
            {aside}
          </div>
        </div>
      </dialog>
    </>
  );
}
