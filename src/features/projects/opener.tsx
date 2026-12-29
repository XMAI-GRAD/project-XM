import { getPage } from "@/content";
import { SectionMotion } from "@/features/home/motion/section-motion";
import s from "./shared.module.css";

/**
 * The page's opening, laid out as on Lĩnh vực & Dịch vụ and Hợp tác & Liên hệ: the
 * subtitle, the title, and a rule. Only the title moves (owner's choice, 2026-12-30).
 */
export function Opener() {
  const page = getPage("projects");
  return (
    <SectionMotion
      className={s.opener}
      data-header="ivory"
      aria-labelledby="projects-title"
    >
      <div className={s.intro}>
        <p className={s.subtitle} lang="en">
          {page.subtitle}
        </p>
        <h1
          id="projects-title"
          className={`type-page-title ${s.title}`}
          data-unfold
        >
          {page.title}
        </h1>
      </div>
    </SectionMotion>
  );
}
