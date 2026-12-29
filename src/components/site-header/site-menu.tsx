"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { LogoCompactArt } from "@/components/brand/art/logo-compact";
import { LogoSymbolArt } from "@/components/brand/art/logo-symbol";
import { getLenis } from "@/components/smooth-scroll";
import { gsap, MOTION } from "@/features/home/motion/gsap";
import { unfold } from "@/features/home/motion/unfold";
import { BrandLink } from "./brand-link";
import type { NavItem } from "./nav";
import s from "./site-menu.module.css";

/**
 * The Menu pill and the full-screen menu it opens (DESIGN 7.0): a logo and close row,
 * the four numbered links, then the contacts. A modal <dialog> traps focus, closes on
 * Escape and returns focus to the pill. On open, the hairlines draw, then the labels
 * unfold one after another, then the contacts fade in. Under reduced motion nothing moves.
 */
export function SiteMenu({
  items,
  labels,
  homeHref,
  email,
  designation,
  contacts,
  channels,
}: {
  items: NavItem[];
  labels: {
    menu: string;
    open: string;
    close: string;
    title: string;
    logo: string;
  };
  homeHref: string;
  email: string;
  designation: string;
  contacts: { name: string; email: string }[];
  channels: { name: string; url?: string }[];
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const context = useRef<gsap.Context | null>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const closing = useRef<gsap.core.Tween | null>(null);

  const show = () => {
    const panel = dialog.current;
    if (!panel || panel.open) return;
    panel.showModal();
    // The dialog would focus the logo, its first link; start on Close, as before.
    closeButton.current?.focus();
    setOpen(true);
    getLenis()?.stop();
    if (!window.matchMedia(MOTION).matches) return;
    context.current = gsap.context(() => {
      const tl = gsap.timeline();
      tl.fromTo(
        panel.querySelectorAll("[data-menu-rule]"),
        { scaleX: 0 },
        { scaleX: 1, duration: 0.3, ease: "expo.out", stagger: 0.04 },
        0,
      );
      panel
        .querySelectorAll<HTMLElement>("[data-menu-label]")
        .forEach((label, i) => {
          tl.add(unfold(label), 0.1 + i * 0.08);
        });
      tl.fromTo(
        panel.querySelectorAll("[data-menu-contacts]"),
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: "expo.out" },
        0.7,
      );
      timeline.current = tl;
    }, panel);
  };

  // With motion: stop the entrance, fade the dialog out, then close. Without: close now.
  const hide = () => {
    const panel = dialog.current;
    if (!panel?.open) return;
    if (!context.current) {
      panel.close();
      return;
    }
    timeline.current?.pause();
    closing.current?.kill();
    closing.current = gsap.to(panel, {
      opacity: 0,
      duration: 0.2,
      onComplete: () => panel.close(),
    });
  };

  // A link that stays on this site closes the menu at once, even to the current page.
  // Scroll starts here too: the close event comes later, and `start()` then would cancel a
  // scroll the link has just begun (the logo's, on Home).
  const closeMenu = () => {
    dialog.current?.close();
    getLenis()?.start();
  };

  // All cleanup lives here: Escape and the close button both end up in this callback.
  const onClose = () => {
    closing.current?.kill();
    closing.current = null;
    context.current?.revert();
    context.current = null;
    timeline.current = null;
    if (dialog.current) dialog.current.style.opacity = "";
    setOpen(false);
    getLenis()?.start();
  };

  // Close when the page changes.
  useEffect(() => {
    const panel = dialog.current;
    if (panel?.open) panel.close();
  }, [pathname]);

  // Unmount (e.g. Home renders its own header): revert the motion and release the scroll lock.
  useEffect(() => {
    const panel = dialog.current;
    return () => {
      closing.current?.kill();
      context.current?.revert();
      context.current = null;
      timeline.current = null;
      if (panel?.open) getLenis()?.start();
    };
  }, []);

  return (
    <>
      <button
        type="button"
        className={s.trigger}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={labels.open}
        onClick={show}
      >
        {labels.menu}
      </button>
      <dialog
        ref={dialog}
        className={s.menu}
        aria-label={labels.title}
        onCancel={(event) => {
          event.preventDefault();
          hide();
        }}
        onClose={onClose}
      >
        <div className={s.top}>
          <BrandLink
            href={homeHref}
            className={s.logo}
            aria-label={labels.logo}
            onClick={closeMenu}
          >
            <LogoCompactArt className={s.logoCompact} />
            <LogoSymbolArt className={s.logoSymbol} />
          </BrandLink>
          <button
            ref={closeButton}
            type="button"
            className={s.close}
            onClick={hide}
            aria-label={labels.close}
          >
            <svg
              viewBox="0 0 18 18"
              width="18"
              height="18"
              aria-hidden="true"
              focusable="false"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="square"
            >
              <path d="M2 2 L16 16 M16 2 L2 16" />
            </svg>
          </button>
        </div>
        <nav aria-label={labels.title}>
          <ol className={s.list}>
            {items.map((item, i) => {
              const exact = pathname === item.href;
              const within = pathname.startsWith(`${item.href}/`);
              const current = exact || within;
              return (
                <li key={item.key} className={s.row}>
                  <span className={s.rule} data-menu-rule aria-hidden="true" />
                  <Link
                    href={item.href}
                    className={s.link}
                    style={
                      {
                        "--i": i,
                        gridColumnStart: i + 1,
                      } as CSSProperties
                    }
                    onClick={closeMenu}
                    aria-current={exact ? "page" : within ? "true" : undefined}
                  >
                    {current ? (
                      <svg
                        className={s.diamond}
                        viewBox="0 0 10 10"
                        width="10"
                        height="10"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <path d="M5 0 L10 5 L5 10 L0 5 Z" />
                      </svg>
                    ) : null}
                    <span className="type-kicker">{item.number}</span>
                    <span
                      className={`type-headline ${s.label}`}
                      data-menu-label
                    >
                      {item.label}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
          <span className={s.rule} data-menu-rule aria-hidden="true" />
        </nav>
        <div className={s.details} data-menu-contacts>
          <address className={s.address}>
            <a className={s.contactLink} href={`mailto:${email}`}>
              {email}
            </a>
            {contacts.map((contact) => (
              <div
                className={s.contact}
                key={`${contact.name}-${contact.email}`}
              >
                <span>{contact.name}</span>
                <a className={s.contactLink} href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
              </div>
            ))}
          </address>
          <ul className={s.channels}>
            {channels.map((channel) => (
              <li key={channel.name}>
                {channel.url ? (
                  <a className={s.contactLink} href={channel.url}>
                    {channel.name}
                  </a>
                ) : (
                  <span className={s.plain}>{channel.name}</span>
                )}
              </li>
            ))}
          </ul>
          <p className={`type-kicker ${s.designation}`}>{designation}</p>
        </div>
      </dialog>
    </>
  );
}
