"use client";

import { useRef, useState, type ReactNode } from "react";
import type { Photo } from "@/content/types";
import { gsap, MOTION, useGSAP } from "../motion/gsap";
import { clamp01, growFrame, loudness, type Frame } from "./core-frame";
import s from "./core.module.css";

interface Props {
  src: string;
  poster: Photo;
  labels: { pause: string; soundOn: string; soundOff: string };
  /** The three functions, beside the video's first place. */
  children: ReactNode;
}

/** On a small screen the video starts at this part of the screen's width. */
const SMALL = 0.6;
/** At its full size the video rests for this part of the screen's height (`.end`). */
const REST = 0.4;
/** From here on the buttons are on the video; below it they stand under it. */
const WIDE = "(min-width: 1024px)";
/** The buttons stay this far inside the frame. */
const INSET = 16;
const BUTTON = 44;

/**
 * The TVC beside the functions (DESIGN.md 7.1, 2). It starts in the tall slot beside the
 * text, opens to the whole picture, and grows to the width of the page once the text has
 * gone by; its sound follows how near it is to the middle of the screen. The page itself
 * is never held: a sticky point travels down the rail, and the video hangs on it.
 *
 * A browser plays sound only after a click, a tap or a key, so until then it is muted.
 * Under reduced motion it stands still at its full size and waits for the play button.
 */
export function CoreVideo({ src, poster, labels, children }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [audible, setAudible] = useState(false);
  const controls = useRef({ pause: () => {}, sound: () => {} });

  useGSAP(
    () => {
      const track = root.current!;
      const find = (part: string) =>
        track.querySelector<HTMLElement>(`[data-part="${part}"]`)!;
      const slot = find("slot");
      const beside = find("beside");
      const text = find("text");
      const end = find("end");
      const rail = find("rail");
      const point = find("point");
      const buttons = find("buttons");
      const video = track.querySelector("video")!;
      const motion = window.matchMedia(MOTION);
      const wide = window.matchMedia(WIDE);

      let visible = false;
      let stopped = !motion.matches;
      let sound = true;
      /** The browser refused to play with sound; the next click or key lifts it. */
      let blocked = false;
      /** It has really played with sound. */
      let heard = false;
      /** Where the video's middle stands on the screen: halfway below the header. */
      let center = 0;

      const show = () => {
        setPaused(stopped);
        setAudible(sound && heard && !blocked);
      };
      const refused = (error: unknown) =>
        error instanceof DOMException && error.name === "NotAllowedError";

      const apply = () => {
        if (!visible || stopped || document.hidden) {
          video.pause();
          return;
        }
        video.muted = !sound || blocked;
        const started = () => {
          heard = !video.muted;
          show();
        };
        video.play().then(started, (error: unknown) => {
          // Any other error is a pause that came before the video had started.
          if (!refused(error)) return;
          if (!video.muted) {
            blocked = true;
            show();
            apply();
          } else {
            // Not even muted, as in the low power mode of an iPhone.
            stopped = true;
            show();
          }
        });
        show();
      };

      const unblock = (event: Event) => {
        // The buttons do it themselves; Enter on one would otherwise count twice.
        if (!blocked || buttons.contains(event.target as Node)) return;
        blocked = false;
        show();
        apply();
      };
      controls.current = {
        pause: () => {
          stopped = !stopped;
          blocked = false;
          show();
          apply();
        },
        sound: () => {
          sound = blocked || !sound;
          blocked = false;
          show();
          apply();
        },
      };

      /** The rail runs from the middle of the slot to the middle of the video's last place. */
      const lay = () => {
        const grows = motion.matches && slot.offsetWidth > 0;
        rail.style.top = grows
          ? `${slot.offsetTop + slot.offsetHeight / 2}px`
          : "";
        const middle = end.offsetTop + end.offsetHeight / 2;
        rail.style.bottom = `${track.offsetHeight - middle}px`;
        center = parseFloat(getComputedStyle(point).top);
      };

      const tick = () => {
        const viewport = window.innerHeight;
        const full = end.getBoundingClientRect();
        const { width, height } = full;
        const line = rail.getBoundingClientRect();
        // How far the point has gone down the rail; the last part of it is the rest.
        const gone = Math.min(line.height, Math.max(0, center - line.top));
        const middle = line.top + gone;

        let frame: Frame = { left: full.left, right: full.right, height };
        if (motion.matches) {
          if (line.height) {
            frame = growFrame(
              gone,
              line.height - REST * viewport,
              slot.getBoundingClientRect(),
              beside.getBoundingClientRect(),
              text.getBoundingClientRect(),
              full,
            );
          } else {
            // In its place, from when its top comes in until it stands in the middle.
            const lowest = viewport + height / 2;
            const near = clamp01((lowest - middle) / (lowest - center));
            const size = SMALL + (1 - SMALL) * near;
            const side = (width * (1 - size)) / 2;
            frame = {
              left: full.left + side,
              right: full.right - side,
              height: height * size,
            };
          }
        }

        const scale = frame.height / height;
        const cut = Math.max(
          0,
          (width - (frame.right - frame.left) / scale) / 2,
        );
        gsap.set(video, {
          x: (frame.left + frame.right - full.left - full.right) / 2,
          scale,
          clipPath: `inset(0px ${cut}px)`,
        });
        // At the frame's lower right corner, or above the screen's edge if that is higher.
        const lower = Math.min(frame.height / 2, viewport - middle);
        gsap.set(
          buttons,
          wide.matches
            ? {
                x: frame.right - line.right - INSET,
                y:
                  Math.max(lower, BUTTON + 2 * INSET - frame.height / 2) -
                  INSET,
              }
            : { x: 0, y: 0 },
        );

        const level = loudness(
          middle - center,
          frame.height,
          2 * (viewport - center),
        );
        // ponytail: an iPhone ignores `volume`, so there the sound is on or off with the
        // video; a Web Audio gain node would fade it too.
        video.volume = level;
        if (level > 0 === visible) return;
        visible = level > 0;
        apply();
      };

      const resized = new ResizeObserver(lay);
      resized.observe(track);
      const near = new IntersectionObserver(
        ([entry]) => {
          gsap.ticker.remove(tick);
          if (entry.isIntersecting) {
            video.preload = "auto";
            gsap.ticker.add(tick);
          } else if (visible) {
            visible = false;
            apply();
          }
        },
        { rootMargin: "50% 0%" },
      );
      near.observe(track);
      show();

      motion.addEventListener("change", lay);
      document.addEventListener("visibilitychange", apply);
      // Safari counts a click, not `pointerup`; an iPhone sends no click for plain ground.
      window.addEventListener("click", unblock);
      window.addEventListener("pointerup", unblock);
      window.addEventListener("keydown", unblock);
      return () => {
        gsap.ticker.remove(tick);
        resized.disconnect();
        near.disconnect();
        video.pause();
        motion.removeEventListener("change", lay);
        document.removeEventListener("visibilitychange", apply);
        window.removeEventListener("click", unblock);
        window.removeEventListener("pointerup", unblock);
        window.removeEventListener("keydown", unblock);
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} className={s.track}>
      <div className="columns">
        <div className={s.slot} data-part="slot" />
        <div className={s.beside} data-part="beside" />
        <div className={s.text} data-part="text">
          {children}
        </div>
      </div>
      <div className={s.end} data-part="end" />
      <div className={s.rail} data-part="rail">
        <div className={s.point} data-part="point">
          <video
            className={s.video}
            src={src}
            poster={poster.src}
            width={poster.width}
            height={poster.height}
            aria-label={poster.alt}
            muted
            loop
            playsInline
            preload="none"
          />
          <div className={s.buttons} data-part="buttons">
            <button
              type="button"
              aria-label={audible ? labels.soundOff : undefined}
              onClick={() => controls.current.sound()}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
                <path
                  d={
                    audible
                      ? "M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"
                      : "M16 9.5l5 5M21 9.5l-5 5"
                  }
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                />
              </svg>
              {audible ? null : labels.soundOn}
            </button>
            <button
              type="button"
              aria-label={labels.pause}
              aria-pressed={paused}
              onClick={() => controls.current.pause()}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path
                  d={
                    paused
                      ? "M7 5l12 7-12 7z"
                      : "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"
                  }
                  fill="currentColor"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
