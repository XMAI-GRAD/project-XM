import { getPage } from "@/content";
import { SectionMotion } from "../motion/section-motion";
import s from "./manifesto.module.css";

/**
 * Home section 4 (DESIGN.md 7.1): the manifesto on a cobalt band that the page fades into
 * from ivory. Below stands a photo, flush with the right and bottom edges. All the copy is content, so it needs no `lang`.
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
      <div className={s.fade} data-header="ivory" aria-hidden="true" />
      <SectionMotion as="div" className={`columns ${s.text}`}>
        <h2
          id="home-manifesto-title"
          className={`type-headline ${s.title}`}
          data-unfold
        >
          {headline}
        </h2>
        <p className={`type-subheading ${s.body}`} data-text>
          {body}
        </p>
      </SectionMotion>
      <div className="columns">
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
