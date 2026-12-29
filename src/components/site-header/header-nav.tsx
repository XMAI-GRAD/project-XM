"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "./nav";
import s from "./site-header.module.css";

/**
 * The four numbered links. The page you are on gets `aria-current` and a diamond
 * before its number; a link under it (a sub-path) gets `aria-current="true"`.
 */
export function HeaderNav({
  items,
  label,
}: {
  items: NavItem[];
  label: string;
}) {
  const pathname = usePathname();
  return (
    <nav aria-label={label} className={s.nav}>
      <ol>
        {items.map((item) => {
          const exact = pathname === item.href;
          const within = pathname.startsWith(`${item.href}/`);
          return (
            <li key={item.key}>
              <Link
                href={item.href}
                className={s.navLink}
                aria-current={exact ? "page" : within ? "true" : undefined}
              >
                {exact || within ? (
                  <svg
                    className={s.diamond}
                    viewBox="0 0 10 10"
                    width="10"
                    height="10"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M5 0 L10 5 L5 10 L0 5 Z" fill="currentColor" />
                  </svg>
                ) : null}
                <span className={s.navNumber}>{item.number}</span>
                {item.label}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
