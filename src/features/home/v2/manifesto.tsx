import { getPage } from "@/content";
import { MandalaCobaltArt } from "@/components/brand/art/mandala-cobalt";
import { Drift } from "../motion/drift";
import { SectionMotion } from "../motion/section-motion";
import s from "./manifesto.module.css";

/**
 * Home section 4 (DESIGN.md 7.1): the manifesto as a very large quote on a cobalt band.
 * Its first sentence is solid and its second outlined. Below stand the mandala, flush with
 * the left and bottom edges, and a photo. All the copy is content, so it needs no `lang`.
 */
export function Manifesto() {
  const { network } = getPage("home");
  const { headline, body } = network.manifesto;
  return (
    <section
      className={s.manifesto}
      aria-labelledby="home-manifesto-title"
      data-header="cobalt"
    >
      <SectionMotion as="div" className={`columns ${s.text}`}>
        <h2
          id="home-manifesto-title"
          className={`type-headline ${s.title}`}
          data-unfold
        >
          {headline}
        </h2>
        <p className={`type-headline ${s.body}`} data-text>
          {body}
        </p>
      </SectionMotion>
      <div className={s.foot}>
        <SectionMotion as="div" className={s.art}>
          {/* It grows out of the corner it is cut for, so both edges stay flush. */}
          <Drift scale={[0.5, 1.2]} origin="0% 100%">
            <MandalaCobaltArt data-wave />
          </Drift>
        </SectionMotion>
        <SectionMotion as="div" className={s.photo}>
          <div data-open>
            {/* A halftone: next/image would resize it (DESIGN.md 3.F). */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/media/halftone/process-team.webp"
              width={1835}
              height={811}
              alt=""
              loading="lazy"
            />
          </div>
        </SectionMotion>
      </div>
    </section>
  );
}
