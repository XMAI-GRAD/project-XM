"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import {
  gsap,
  homeEnter,
  HOVER,
  MOTION,
  ScrollTrigger,
  useGSAP,
} from "../motion/gsap";
import { shutterTravel } from "../motion/shutter";

/** How far the pointer pulls each plane, in the drawing's units: near, middle, far. */
const PLANES = [
  // The roof and base open along y, so they move along x only.
  { layers: ["roof", "base"], x: -8, y: 0 },
  // One plane, so the links stay on their diamonds and the people over them.
  { layers: ["links", "nodes", "people"], x: -4, y: -3 },
  { layers: ["matrix-1", "matrix-2"], x: 4, y: 3 },
];
/** The roof and base stay shut for this long, then open. Short, because the opening has just
 *  brought them here shut. */
const HOLD = 0.1;
const OPEN = 1;
/** The pointer picks the nearest diamond within this distance, in the drawing's units. */
const REACH = 48;

const paths = (scene: HTMLElement, layer: string) => [
  ...scene.querySelectorAll<SVGPathElement>(`[data-layer="${layer}"] path`),
];

/** The diamonds and, for each link, the two it joins. The printed links end on their edges. */
function readNetwork(scene: HTMLElement) {
  const nodes = paths(scene, "nodes").map((el) => {
    const { x, y, width, height } = el.getBBox();
    return {
      el,
      x: x + width / 2,
      y: y + height / 2,
      halfWidth: width / 2,
      halfHeight: height / 2,
    };
  });
  const at = (p: DOMPoint) =>
    nodes.find(
      (n) =>
        Math.abs(p.x - n.x) / n.halfWidth + Math.abs(p.y - n.y) / n.halfHeight <
        1.2,
    );
  const links = paths(scene, "links").map((el) => ({
    el,
    ends: [
      at(el.getPointAtLength(0)),
      at(el.getPointAtLength(el.getTotalLength())),
    ],
  }));
  return { nodes, links };
}

/**
 * The hero's network drawing (DESIGN.md 7.1, section 1). On entrance the roof and base stand
 * shut for a moment and open, the matrices ripple out, the diamonds grow, the links draw
 * between them and the people fade in. It closes again on the way back to the opening, so
 * the entrance plays on every arrival from there. After that it moves only with the pointer: the planes shift by a few pixels, and the diamond nearest
 * to the pointer (or tapped) grows and shows its links. It is decorative, so the keyboard
 * and screen readers skip it.
 */
export function HeroScene({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const network = useRef<ReturnType<typeof readNetwork> | null>(null);

  useGSAP(() => {
    const scene = root.current!;
    const layer = (name: string) =>
      scene.querySelector<SVGGElement>(`[data-layer="${name}"]`)!;
    const media = gsap.matchMedia();

    media.add(MOTION, () => {
      const nodes = paths(scene, "nodes");
      const links = paths(scene, "links");
      const matrices = ["matrix-1", "matrix-2"].map((m) => paths(scene, m));
      const people = layer("people");
      const roof = layer("roof");
      const base = layer("base");
      const top = roof.getBBox();
      const travel = shutterTravel(top.y + top.height, base.getBBox().y);
      const moved = [...nodes, ...links, ...matrices.flat()];
      // GSAP leaves a transform and its origin behind, which would shift the growth on hover.
      // The generated art gives its paths neither attribute.
      const print = () =>
        moved.forEach((el) => {
          el.removeAttribute("transform");
          el.removeAttribute("style");
        });

      gsap.set(roof, { y: travel.roof });
      gsap.set(base, { y: travel.base });
      gsap.set([...nodes, ...matrices.flat()], {
        scale: 0,
        transformOrigin: "50% 50%",
      });
      // Each link grows from its first point.
      links.forEach((el) => {
        const p = el.getPointAtLength(0);
        gsap.set(el, { svgOrigin: `${p.x} ${p.y}`, scale: 0 });
      });
      gsap.set(people, { opacity: 0 });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: scene,
          // The same moment as the text beside it (section-motion.tsx, also on `once`).
          start: () =>
            Math.min(
              homeEnter(scene, 0.78)(),
              ScrollTrigger.maxScroll(window) - 1,
            ),
          toggleActions: "play none none reverse",
          onEnter: () => timeline.timeScale(1),
          // Faster on the way back; the opening's roof and base copy it (opening-motion.tsx).
          // Negative: a positive scale would play it forward again.
          onLeaveBack: () => timeline.timeScale(-4),
        },
        onComplete: print,
      });
      timeline.to(
        [roof, base],
        // Starts slowly: they travel far, and an ease-out jumped 90px in its first frame.
        { y: 0, duration: OPEN, ease: "power3.inOut" },
        HOLD,
      );
      matrices.forEach((dots) =>
        timeline.to(
          dots,
          {
            scale: 1,
            duration: 0.5,
            ease: "sine.inOut",
            stagger: { grid: [5, 5], from: "center", amount: 0.45 },
          },
          HOLD + 0.25,
        ),
      );
      timeline
        .to(
          nodes,
          {
            scale: 1,
            duration: 0.35,
            ease: "expo.out",
            stagger: { amount: 0.25 },
          },
          HOLD + 0.4,
        )
        .to(
          links,
          {
            scale: 1,
            duration: 0.3,
            ease: "expo.out",
            stagger: { amount: 0.2 },
          },
          HOLD + 0.7,
        )
        .to(people, { opacity: 1, duration: 0.3 }, HOLD + 0.9);
      return print;
    });

    media.add(HOVER, () => {
      const section = scene.closest("section")!;
      const follow = { duration: 0.8, ease: "power3.out" };
      const pulls = PLANES.flatMap(({ layers, x, y }) =>
        layers.map((name) => {
          const toX = gsap.quickTo(layer(name), "x", follow);
          const toY = y ? gsap.quickTo(layer(name), "y", follow) : undefined;
          return (px: number, py: number) => {
            toX(px * x);
            toY?.(py * y);
          };
        }),
      );
      // -1 to 1 across the screen.
      const move = (e: globalThis.PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        const px = (e.clientX / window.innerWidth) * 2 - 1;
        const py = (e.clientY / window.innerHeight) * 2 - 1;
        pulls.forEach((pull) => pull(px, py));
      };
      const rest = () => pulls.forEach((pull) => pull(0, 0));
      section.addEventListener("pointermove", move);
      section.addEventListener("pointerleave", rest);
      return () => {
        section.removeEventListener("pointermove", move);
        section.removeEventListener("pointerleave", rest);
      };
    });
  });

  const pick = (chosen?: SVGPathElement) => {
    const scene = root.current!;
    // Measured on the first use: the print never changes.
    const { nodes, links } = (network.current ??= readNetwork(scene));
    const near = new Set<Element | undefined>();
    scene.toggleAttribute("data-active", !!chosen);
    links.forEach(({ el, ends }) => {
      const on = !!chosen && ends.some((n) => n?.el === chosen);
      el.toggleAttribute("data-active", on);
      if (on) ends.forEach((n) => near.add(n?.el));
    });
    nodes.forEach(({ el }) => {
      el.toggleAttribute("data-active", el === chosen);
      el.toggleAttribute("data-near", el !== chosen && near.has(el));
    });
  };

  const seek = (e: PointerEvent<HTMLDivElement>) => {
    const scene = root.current!;
    const matrix = scene
      .querySelector<SVGGElement>('[data-layer="nodes"]')
      ?.getScreenCTM();
    if (!matrix) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(
      matrix.inverse(),
    );
    network.current ??= readNetwork(scene);
    let nearest: SVGPathElement | undefined;
    let reach = REACH;
    for (const { el, x, y } of network.current.nodes) {
      const distance = Math.hypot(p.x - x, p.y - y);
      if (distance < reach) [nearest, reach] = [el, distance];
    }
    pick(nearest);
  };

  return (
    <div
      ref={root}
      className={className}
      data-hero-scene
      onPointerDown={seek}
      onPointerMove={(e) => e.pointerType === "mouse" && seek(e)}
      onPointerLeave={(e) => e.pointerType === "mouse" && pick()}
    >
      {children}
    </div>
  );
}
