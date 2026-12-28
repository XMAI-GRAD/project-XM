import { getPage } from "@/content";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { CountUp } from "../motion/count-up";
import s from "./network.module.css";

const pad = (n: number) => String(n + 1).padStart(2, "0");

/**
 * Home section 5 (plan: Home 5): the manifesto on a navy-400 band, the six participant
 * groups as translucent cards over a navy-tinted photo, and the three figures. A card
 * shows its number; on hover or keyboard focus a circle opens from its corner and
 * reveals the group's name (pure CSS, so it needs no script and stays instant under
 * reduced motion). The photo is not supplied yet, so a "temporary" tint stands in.
 */
export function Network({ lang }: { lang: Locale }) {
  const { network } = getPage("home");
  const { home } = getDictionary(lang);
  return (
    <section
      className={s.network}
      aria-labelledby="home-network-title"
      data-header="dark"
    >
      <h2 id="home-network-title" className="sr-only">
        {network.title}
      </h2>
      <p
        className={s.manifesto}
      >{`${network.manifesto.headline} ${network.manifesto.body}`}</p>
      <div className={s.photo}>
        <span className={s.temporary}>{home.temporaryPhoto}</span>
        <ol className={s.groups} aria-label={home.networkGroups}>
          {network.groups.map((group, i) => (
            // A card is keyboard-focusable so focus can open it like hover does.
            <li key={group} className={s.card} tabIndex={0}>
              <span className={s.code} aria-hidden="true">
                {pad(i)}
              </span>
              <span className={s.circle}>
                <span className={s.name}>{group}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
      <dl className={s.figures} aria-label={home.networkFigures}>
        {network.figures.map((figure) => (
          <div key={figure.label} className={s.figure}>
            <dd className={s.value}>
              <CountUp to={figure.value} />
            </dd>
            <dt className={s.label}>{figure.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}
