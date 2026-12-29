import type { ComponentType, ReactNode } from "react";
import type { ArtProps } from "@/components/brand/art-props";
import { SectionMotion } from "@/features/home/motion/section-motion";
import { TalksMotion } from "@/features/home/v2/talks-motion";
import s from "./ticket.module.css";

/** A library item as a printed ticket: the drawing above, the text on its ivory stub. */
export function Ticket({
  Art,
  kicker,
  title,
  meta,
  children,
}: {
  Art: ComponentType<ArtProps>;
  kicker: string;
  title: string;
  meta?: string;
  children: ReactNode;
}) {
  return (
    <li className={s.ticket}>
      <TalksMotion>
        <SectionMotion as="div">
          <Art className={s.art} data-shutter />
        </SectionMotion>
      </TalksMotion>
      <SectionMotion as="div" className={s.stub}>
        <p className={`type-kicker ${s.kicker}`} data-text>
          {kicker}
        </p>
        <h3 className={`type-subheading ${s.title}`} data-text>
          {title}
        </h3>
        {meta && (
          <p className={`type-body ${s.meta}`} data-text>
            {meta}
          </p>
        )}
        <span className={s.rule} data-rule aria-hidden="true" />
        <div className={`type-body ${s.foot}`} data-text>
          {children}
        </div>
      </SectionMotion>
    </li>
  );
}
