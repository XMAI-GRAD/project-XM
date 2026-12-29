"use client";

import dynamic from "next/dynamic";
import {
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type ReactNode,
} from "react";
import type { ArtProps } from "@/components/brand/art-props";
import { gsap, MOTION, useGSAP } from "../motion/gsap";
import {
  closed,
  openShutter,
  opened,
  request,
  shutterTravel,
} from "../motion/shutter";
import s from "./fields.module.css";

/** The five field posters, loaded only when the stage is wide enough to show them. */
const loaders: Record<string, () => Promise<ComponentType<ArtProps>>> = {
  "thiet-ke-ung-dung": () =>
    import("@/components/brand/art/field-thiet-ke-ung-dung").then(
      (m) => m.FieldThietKeUngDungArt,
    ),
  "kien-truc-do-thi": () =>
    import("@/components/brand/art/field-kien-truc-do-thi").then(
      (m) => m.FieldKienTrucDoThiArt,
    ),
  "thu-cong-my-nghe": () =>
    import("@/components/brand/art/field-thu-cong-my-nghe").then(
      (m) => m.FieldThuCongMyNgheArt,
    ),
  "nghe-thuat-bieu-dien": () =>
    import("@/components/brand/art/field-nghe-thuat-bieu-dien").then(
      (m) => m.FieldNgheThuatBieuDienArt,
    ),
  "my-thuat-thi-giac": () =>
    import("@/components/brand/art/field-my-thuat-thi-giac").then(
      (m) => m.FieldMyThuatThiGiacArt,
    ),
};

const drawings: Record<string, ComponentType<ArtProps>> = Object.fromEntries(
  Object.entries(loaders).map(([slug, load]) => [
    slug,
    dynamic(load, { ssr: false }),
  ]),
);

const WIDE = "(min-width: 768px)";

/**
 * The poster stage. The five posters stack in one box; one shows at a time. A new
 * field is shown by a roof shutter: it shuts, the next poster swaps in behind it, and
 * it opens again. The first poster is server-rendered; the others load on wide screens
 * after the page is idle.
 */
export function FieldScene({
  active,
  first,
}: {
  active: string;
  first: ReactNode;
}) {
  const [firstSlug] = useState(active);
  const [shutter, setShutter] = useState(() => openShutter(active));
  const [ready, setReady] = useState(false);
  const wanted = useRef(active);
  const root = useRef<HTMLDivElement>(null);

  // Load the other posters once the page is idle, on wide screens only.
  useEffect(() => {
    const media = window.matchMedia(WIDE);
    let idle = 0;
    let timer = 0;
    const cancel = () => {
      if (typeof window.cancelIdleCallback === "function")
        window.cancelIdleCallback(idle);
      window.clearTimeout(timer);
    };
    const arm = () => {
      cancel();
      if (!media.matches) return;
      if (typeof window.requestIdleCallback === "function")
        idle = window.requestIdleCallback(() => setReady(true));
      else timer = window.setTimeout(() => setReady(true), 200);
    };
    arm();
    media.addEventListener("change", arm);
    return () => {
      media.removeEventListener("change", arm);
      cancel();
    };
  }, []);

  // A new field: load its poster and its photo first, then let the roof shut.
  useEffect(() => {
    const load = loaders[active];
    if (!load || active === wanted.current) return;
    if (!window.matchMedia(WIDE).matches) return;
    wanted.current = active;
    const photo = new Image();
    photo.src = `/fields/${active}.webp`;
    Promise.all([load(), photo.decode()])
      .catch(() => {})
      .then(() => {
        if (wanted.current !== active) return;
        setReady(true);
        const move = window.matchMedia(MOTION).matches;
        setShutter((now) =>
          move ? request(now, active) : openShutter(active),
        );
      });
  }, [active]);

  useGSAP(
    () => {
      const drawing = root.current!.querySelector<HTMLElement>(
        `[data-scene="${shutter.shown}"]`,
      );
      const roof =
        drawing?.querySelector<SVGGraphicsElement>('[data-layer="roof"]') ??
        null;
      const base =
        drawing?.querySelector<SVGGraphicsElement>('[data-layer="base"]') ??
        null;
      const rest = drawing
        ? [
            ...drawing.querySelectorAll(
              '[data-layer="photo"], [data-layer="backing"]',
            ),
          ]
        : [];

      if (shutter.phase === "open") {
        if (roof && base) {
          gsap.set([roof, base], { y: 0 });
          gsap.set(rest, { opacity: 1 });
        }
        return;
      }

      const done = () =>
        setShutter(shutter.phase === "closing" ? closed : opened);
      if (!roof || !base) {
        queueMicrotask(done);
        return;
      }

      const top = roof.getBBox();
      const travel = shutterTravel(top.y + top.height, base.getBBox().y);
      // The photo is drawn over the roof and base, so it has to be out of the way
      // while they move: gone at once on closing, back late on opening.
      if (shutter.phase === "closing") {
        gsap
          .timeline({
            defaults: { duration: 0.18, ease: "power3.in" },
            onComplete: done,
          })
          .to(roof, { y: travel.roof }, 0)
          .to(base, { y: travel.base }, 0)
          .to(rest, { opacity: 0, duration: 0.06, ease: "none" }, 0);
      } else {
        // The from state paints the shut pose before the first frame.
        gsap
          .timeline({
            defaults: { duration: 0.28, ease: "expo.out" },
            onComplete: done,
          })
          .fromTo(roof, { y: travel.roof }, { y: 0 }, 0)
          .fromTo(base, { y: travel.base }, { y: 0 }, 0)
          .fromTo(
            rest,
            { opacity: 0 },
            { opacity: 1, duration: 0.18, ease: "none" },
            0.1,
          );
      }
    },
    { dependencies: [shutter.phase, shutter.shown], scope: root },
  );

  return (
    <div ref={root} className={s.scene} aria-hidden="true">
      <div
        className={s.layer}
        data-scene={firstSlug}
        data-shown={shutter.shown === firstSlug ? "" : undefined}
      >
        {first}
      </div>
      {ready &&
        Object.keys(drawings)
          .filter((slug) => slug !== firstSlug)
          .map((slug) => {
            const Art = drawings[slug];
            return (
              <div
                key={slug}
                className={s.layer}
                data-scene={slug}
                data-shown={shutter.shown === slug ? "" : undefined}
              >
                <Art
                  className={s.art}
                  eager={slug === shutter.shown || slug === shutter.target}
                />
              </div>
            );
          })}
    </div>
  );
}
