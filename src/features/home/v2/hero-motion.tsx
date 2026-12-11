"use client";

import { useRef, type ReactNode } from "react";
import { CLEAR_WORD, gsap, homeEnter, MOTION, useGSAP } from "../motion/gsap";
import { OVERSHOOT_EASE, REVEAL_CAP } from "../motion/timing";

/** Fired on the hero section when its arrival starts (data-hero-entered is set too). */
export const HERO_ENTER = "hero-enter";

/**
 * The hero's arrival, once the opening has landed: the colour dots pop in, the
 * headline's words rise, the lead and actions follow, the petal grows and turns into
 * place, and the switcher fades up. The petal then keeps turning slowly, like the
 * reference's rotating object. Under reduced motion nothing moves.
 */
export function HeroMotion({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        const hero = root.current!;
        const q = gsap.utils.selector(hero);
        const petal = q("[data-hero-petal]");
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: hero,
            start: homeEnter(hero, 0.7, true),
            once: true,
            invalidateOnRefresh: true,
          },
          // Tell the functions switcher the hero is in view (it waits before cycling).
          onStart: () => {
            hero.dataset.heroEntered = "";
            hero.dispatchEvent(new Event(HERO_ENTER));
          },
        });
        const dots = q("[data-hero-dot]");
        const words = q("[data-hero-title] [data-word]");
        const reveals = q("[data-hero-reveal]");
        const centre = q("[data-hero-centre]");
        const switcher = q("[data-hero-switcher]");
        // Set every starting state up front: a staggered from() in a paused timeline
        // pre-renders only its first target, leaving the rest shown before they arrive.
        gsap.set(dots, { scale: 0 });
        gsap.set(words, { yPercent: 60, opacity: 0 });
        gsap.set([...reveals, ...switcher], { y: 24, opacity: 0 });
        gsap.set(centre, { scale: 0.7, rotation: -30, opacity: 0 });
        tl.to(dots, {
          scale: 1,
          duration: 0.6,
          stagger: 0.06,
          ease: OVERSHOOT_EASE,
        })
          .to(
            words,
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.04,
              clearProps: CLEAR_WORD,
            },
            0.1,
          )
          .to(reveals, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08 }, 0.45)
          .to(
            centre,
            {
              scale: 1,
              rotation: 0,
              opacity: 1,
              duration: 1.2,
              ease: OVERSHOOT_EASE,
            },
            0.2,
          )
          .to(switcher, { y: 0, opacity: 1, duration: 0.8 }, 0.6);
        tl.duration(Math.min(tl.duration(), REVEAL_CAP));

        // The petal turns on, slowly.
        gsap.to(petal, {
          rotation: 360,
          duration: 60,
          ease: "none",
          repeat: -1,
          transformOrigin: "50% 50%",
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className={className} data-header="light">
      {children}
    </section>
  );
}
