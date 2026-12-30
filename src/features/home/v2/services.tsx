import Link from "next/link";
import { getPage, getServices } from "@/content";
import type { Locale } from "@/i18n/config";
import { SectionMotion } from "../motion/section-motion";
import s from "./services.module.css";

/**
 * Home section 8 (DESIGN.md 7.1): the services at Hanoi Museum. The heading, a photo as
 * wide as the screen, then the three services in one line each; Lĩnh vực & Dịch vụ has the full texts.
 * The link opens the space-booking form on Hợp tác & Liên hệ (`?luong=2`).
 */
export function Services({ lang }: { lang: Locale }) {
  const { title, location, cta } = getPage("sectors").services;
  const services = getServices();
  return (
    <section
      className={s.services}
      aria-labelledby="home-services-title"
      data-header="ivory"
    >
      <div className="columns">
        <SectionMotion as="div" className={s.head}>
          <h2
            id="home-services-title"
            className={`type-headline ${s.title}`}
            data-unfold
          >
            {title} {location}
          </h2>
        </SectionMotion>
      </div>
      <SectionMotion as="div" className={s.photo}>
        <div data-open>
          {/* A halftone: next/image would resize it (DESIGN.md 3.F). */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/media/halftone/gallery-room.webp"
            width={3059}
            height={1339}
            alt=""
            loading="lazy"
          />
        </div>
      </SectionMotion>
      <div className={`columns ${s.grid}`}>
        <ol className={s.list}>
          {services.map((service) => (
            <li key={service.code}>
              <SectionMotion as="div">
                <span className={s.rule} data-rule aria-hidden="true" />
                <h3 className={`type-subheading ${s.name}`} data-text>
                  {service.name}
                </h3>
                <p className={`type-body ${s.body}`} data-text>
                  {service.summary}
                </p>
              </SectionMotion>
            </li>
          ))}
        </ol>
        <SectionMotion as="div" className={s.action}>
          <Link
            href={`/${lang}/hop-tac-lien-he?luong=2`}
            className={s.cta}
            data-text
          >
            {cta}
          </Link>
        </SectionMotion>
      </div>
    </section>
  );
}
