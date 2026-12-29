import Link from "next/link";
import { getPage, getServices } from "@/content";
import type { Locale } from "@/i18n/config";
import { SectionMotion } from "../motion/section-motion";
import { Running, SpreadHeading } from "./editorial";
import s from "./services.module.css";

/**
 * Home section 9 (DESIGN.md 7.1): the services at Hanoi Museum. A ruled line of running
 * words and a photo, both as wide as the screen, then the three services in full. The link
 * opens the space-booking form on Hợp tác & Liên hệ (`?luong=2`).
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
      <Running
        items={services.flatMap((service) => service.subtitle ?? [])}
        className={s.ticker}
      />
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
        <SectionMotion as="div" className={s.head}>
          <SpreadHeading id="home-services-title" parts={[title, location]} />
        </SectionMotion>
        <ol className={s.list}>
          {services.map((service) => (
            <li key={service.code}>
              <SectionMotion as="div">
                <span className={s.rule} data-rule aria-hidden="true" />
                <p className={`type-kicker ${s.code}`} data-text>
                  {service.code}
                  {service.subtitle && (
                    <>
                      {" · "}
                      <span lang="en">{service.subtitle}</span>
                    </>
                  )}
                </p>
                <h3 className={`type-subheading ${s.name}`} data-text>
                  {service.name}
                </h3>
                <p className={`type-body ${s.body}`} data-text>
                  {service.body}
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
