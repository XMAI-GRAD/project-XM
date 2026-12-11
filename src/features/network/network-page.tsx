import { getFields, getPage, getSpaces } from "@/content";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { NetworkExplorer } from "./network-explorer";
import s from "./network.module.css";

/** Mạng lưới Không gian (SPEC Part 1, Screens): the member spaces on our map, with a list. */
export function NetworkPage({ lang }: { lang: Locale }) {
  const page = getPage("network");
  const spaces = getSpaces();
  return (
    <article className={s.page}>
      <header className={s.intro}>
        <p className={s.kicker}>{page.subtitle}</p>
        <h1 className={s.title}>{page.title}</h1>
        {spaces.some((x) => x.sample) && (
          <p className={s.sampleNote} role="note">
            {page.sampleNote}
          </p>
        )}
      </header>
      <NetworkExplorer
        spaces={spaces}
        fields={getFields()}
        ui={getDictionary(lang).network}
      />
    </article>
  );
}
