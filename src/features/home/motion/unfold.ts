import { SplitText } from "gsap/SplitText";
import { gsap } from "./gsap";

gsap.registerPlugin(SplitText);

// DESIGN.md 5.A, row 2.
const CLIP_SHUT = "inset(110% -0.2em -10% -0.05em)";
const CLIP_OPEN = "inset(-10% -0.2em -10% -0.05em)";
const LINE = 0.42;
const STAGGER = 0.08;
// ponytail: headlines are 4 lines at most (DESIGN.md 2.D), so the timeline has a fixed
// length; a longer one jumps to its end. Count the lines first if that limit changes.
const DURATION = LINE + 3 * STAGGER;

/**
 * Primitive 2, the headline unfold. Hides the heading at once. The lines are split when
 * the timeline first plays and the split is undone when it ends, so a later resize wraps
 * the text as usual. Call it inside a MOTION `gsap.matchMedia()` branch or `useGSAP`.
 *
 * Undoing the split rewrites the heading's innerHTML: give it static markup only (no
 * `Link` or other client component inside). Never uses SplitText's `mask`, which clips
 * Vietnamese accents.
 */
export function unfold(heading: Element): gsap.core.Timeline {
  let split: SplitText | undefined;
  let lines: gsap.core.Tween | undefined;
  const clock = { time: 0 };
  // Made here, this context belongs to the caller's one, so reverting that reverts the split.
  const context = gsap.context(() => {});
  const start = () =>
    context.add(() => {
      split = SplitText.create(heading, {
        type: "lines",
        // Splits again if the width changes or a font arrives while it moves.
        autoSplit: true,
        onSplit: (self: SplitText) =>
          (lines = gsap.fromTo(
            self.lines,
            { clipPath: CLIP_SHUT, yPercent: 100 },
            {
              clipPath: CLIP_OPEN,
              yPercent: 0,
              duration: LINE,
              stagger: STAGGER,
              ease: "expo.out",
              paused: true,
            },
          )),
      });
      gsap.set(heading, { opacity: 1 });
    });
  gsap.set(heading, { opacity: 0 });
  return gsap.timeline().to(clock, {
    time: DURATION,
    duration: DURATION,
    ease: "none",
    onUpdate: () => {
      if (!split) start();
      lines?.time(clock.time);
    },
    onComplete: () => {
      split?.revert();
      gsap.set(heading, { clearProps: "opacity" });
    },
  });
}
