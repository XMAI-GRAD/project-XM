import { getPage } from "@/content";
import { MandalaCobaltArt } from "@/components/brand/art/mandala-cobalt";
import { Drift } from "../motion/drift";
import { SectionMotion } from "../motion/section-motion";
import s from "./manifesto.module.css";

/**
 * Home section 4: the manifesto on a cobalt band. The headline unfolds and the
 * body fades in beside it; the mandala sits flush with the band's left and bottom edges.
 * All the copy is content, so it needs no `lang`.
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
        <p className={`type-body ${s.body}`} data-text>
          {body}
        </p>
      </SectionMotion>
      <SectionMotion as="div" className={s.art}>
        {/* It grows out of the corner it is cut for, so both edges stay flush. */}
        <Drift scale={[0.5, 1.2]} origin="0% 100%">
          <MandalaCobaltArt data-wave />
        </Drift>
      </SectionMotion>
    </section>
  );
}
