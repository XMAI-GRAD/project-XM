import Link from "next/link";
import { HalfLogoArt } from "@/components/brand/art/half-logo";
import { LogoCompactArt } from "@/components/brand/art/logo-compact";
import { getPage } from "@/content";
import { SectionMotion } from "@/features/home/motion/section-motion";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import s from "./site-footer.module.css";

/**
 * The v2 footer (DESIGN.md 7.0, Footer; the cobalt band): the logo lockup with the
 * designation, four cells divided by hairlines (headquarters, specialist contacts,
 * official channels, legal), the credits, and the full-width HANOI CREATIVE CITY
 * name. The half logo sits at the right edge behind the cells. Two separate entrances:
 * the cells (with their hairlines) and the large name, each playing when its own top
 * is reached (SectionMotion). A cobalt section for the header (data-header="cobalt").
 */
export function SiteFooter({ lang }: { lang: Locale }) {
  const { footer, nav } = getDictionary(lang);
  const site = getPage("site");
  const { headquarters, contacts, channels, legal } = site;
  const [mailbox, host] = site.email.split("@");

  return (
    <footer className={s.footer} data-header="cobalt">
      <SectionMotion as="div" className={s.body}>
        <HalfLogoArt className={s.half} />
        <div className={s.inner}>
          <div className={s.lockup}>
            <Link href={`/${lang}`} aria-label={nav.logo} className={s.logo}>
              <LogoCompactArt />
            </Link>
            <p className="type-kicker">{site.designation}</p>
          </div>

          <div className={s.cells}>
            <section className={s.cell} aria-labelledby="footer-hq">
              <span className={s.ruleTop} data-rule aria-hidden="true" />
              <span className={s.ruleSide} data-rule="y" aria-hidden="true" />
              <h2 id="footer-hq" className="type-kicker">
                {headquarters.title}
              </h2>
              <address className={`type-body ${s.lines}`}>
                {headquarters.address.map((line) => (
                  <span key={line}>{line}</span>
                ))}
                {headquarters.hours.map((line) => (
                  <span key={line}>{line}</span>
                ))}
                <span>
                  {footer.hotline}:{" "}
                  <a href={`tel:${headquarters.hotline.replace(/\s/g, "")}`}>
                    {headquarters.hotline}
                  </a>
                </span>
                <span>
                  {nav.contactEmail}:{" "}
                  <a href={`mailto:${site.email}`}>
                    {/* Breaks after the @ only, like the addresses beside it. */}
                    <span>
                      {mailbox}@<wbr />
                      {host}
                    </span>
                  </a>
                </span>
              </address>
            </section>

            <section className={s.cell} aria-labelledby="footer-units">
              <span className={s.ruleTop} data-rule aria-hidden="true" />
              <span className={s.ruleSide} data-rule="y" aria-hidden="true" />
              <h2 id="footer-units" className="type-kicker">
                {contacts.title}
              </h2>
              <address
                className={`type-body ${s.lines}`}
                aria-label={footer.units}
              >
                {contacts.items.map((unit) => {
                  const [local, domain] = unit.email.split("@");
                  return (
                    <span key={unit.email} className={s.unit}>
                      <span>{unit.name}</span>
                      <a href={`mailto:${unit.email}`}>
                        {/* A narrow cell breaks the address after the @, not mid-word.
                            The span keeps it one flex item of the link. */}
                        <span>
                          {local}@<wbr />
                          {domain}
                        </span>
                      </a>
                    </span>
                  );
                })}
              </address>
            </section>

            <section className={s.cell} aria-labelledby="footer-channels">
              <span className={s.ruleTop} data-rule aria-hidden="true" />
              <span className={s.ruleSide} data-rule="y" aria-hidden="true" />
              <h2 id="footer-channels" className="type-kicker">
                {channels.title}
              </h2>
              <ul className={`type-body ${s.lines}`}>
                {channels.items.map((channel) => (
                  <li key={channel.name}>
                    {channel.url ? (
                      <a href={channel.url}>{channel.name}</a>
                    ) : (
                      channel.name
                    )}
                  </li>
                ))}
              </ul>
            </section>

            <section className={s.cell} aria-labelledby="footer-legal">
              <span className={s.ruleTop} data-rule aria-hidden="true" />
              <span className={s.ruleSide} data-rule="y" aria-hidden="true" />
              <h2 id="footer-legal" className="type-kicker">
                {legal.title}
              </h2>
              <p className={`type-body ${s.lines}`}>
                {legal.items.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </p>
            </section>
          </div>

          <span className={s.rule} data-rule aria-hidden="true" />
          <div className={s.credits}>
            <p className="type-body">{site.credits}</p>
            {/* Kept in the HTML, not shown: the client's brief has no signature. */}
            <p className="type-body hidden">{site.madeBy}</p>
          </div>
        </div>
      </SectionMotion>

      <SectionMotion as="div" className={`${s.inner} ${s.nameBox}`}>
        <p className={s.name} aria-hidden="true" data-unfold>
          {site.wordmark}
        </p>
      </SectionMotion>
    </footer>
  );
}
