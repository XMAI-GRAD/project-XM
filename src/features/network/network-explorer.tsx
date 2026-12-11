"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import type { Field, Space } from "@/content/types";
import { gsap, MOTION, useGSAP } from "@/features/home/motion/gsap";
import { fieldArt } from "@/features/home/v2/field-art";
import type { Dictionary } from "@/i18n/dictionaries";
import { filterSpaces, onMap } from "./spaces";
import s from "./network.module.css";

const NetworkMap = dynamic(() => import("./network-map"), { ssr: false });

const toneOf = (space: Space) => fieldArt[space.fields[0]]?.tone ?? "gold";

/** The map and the list of the member spaces, in step: a pick on either opens the card. */
export function NetworkExplorer({
  spaces,
  fields,
  ui,
}: {
  spaces: Space[];
  fields: Field[];
  ui: Dictionary["network"];
}) {
  const [field, setField] = useState<string>();
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState<string | null>(null);
  const [highlighted, setHighlighted] = useState<string | null>(null);
  const root = useRef<HTMLElement>(null);
  const card = useRef<HTMLElement>(null);

  const visible = useMemo(
    () => filterSpaces(spaces, { field, query }),
    [spaces, field, query],
  );
  const points = useMemo(
    () => onMap(visible).map((space) => ({ space, tone: toneOf(space) })),
    [visible],
  );
  // A space the filter hides closes its card.
  const selected = visible.find((x) => x.slug === picked) ?? null;
  const fieldName = (slug: string) =>
    fields.find((f) => f.slug === slug)?.name ?? slug;

  useGSAP(
    () => {
      if (!selected || !card.current) return;
      const media = gsap.matchMedia();
      media.add(MOTION, () => {
        gsap.from(card.current, {
          opacity: 0,
          y: 12,
          duration: 0.3,
          ease: "power2.out",
          clearProps: "opacity,transform",
        });
      });
      return () => media.revert();
    },
    { scope: root, dependencies: [selected?.slug] },
  );

  return (
    <section ref={root} className={s.explorer}>
      <div className={s.controls}>
        <div className={s.chips} role="group" aria-label={ui.filters}>
          <button
            type="button"
            className={s.chip}
            aria-pressed={!field}
            onClick={() => setField(undefined)}
          >
            {ui.all}
          </button>
          {fields.map((f) => (
            <button
              key={f.slug}
              type="button"
              className={`${s.chip} ${s[fieldArt[f.slug]?.tone ?? "gold"]}`}
              aria-pressed={field === f.slug}
              onClick={() => setField(field === f.slug ? undefined : f.slug)}
            >
              {f.name}
            </button>
          ))}
        </div>
        <label className={s.search}>
          <span className="sr-only">{ui.search}</span>
          <input
            type="search"
            value={query}
            placeholder={ui.search}
            autoComplete="off"
            spellCheck={false}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>

      <div className={s.layout}>
        <div className={s.mapColumn}>
          <NetworkMap
            points={points}
            selected={selected?.slug ?? null}
            highlighted={highlighted}
            onSelect={setPicked}
            onHighlight={setHighlighted}
            ui={ui}
          />
          {selected && (
            <article
              ref={card}
              className={`${s.card} ${s[toneOf(selected)]}`}
              aria-labelledby="space-card-title"
            >
              <button
                type="button"
                className={s.cardClose}
                aria-label={ui.closeCard}
                onClick={() => setPicked(null)}
              >
                ×
              </button>
              {selected.image && (
                <Image
                  className={s.cardImage}
                  src={selected.image.src}
                  alt={selected.image.alt}
                  width={selected.image.width}
                  height={selected.image.height}
                  sizes="(max-width: 768px) 90vw, 30vw"
                />
              )}
              {selected.sample && <p className={s.badge}>{ui.sampleBadge}</p>}
              <h2 id="space-card-title" className={s.cardTitle}>
                {selected.name}
              </h2>
              <dl className={s.facts}>
                <dt>{ui.address}</dt>
                <dd>
                  {selected.address}
                  {selected.district && `, ${selected.district}`}
                </dd>
                <dt>{ui.fields}</dt>
                <dd>{selected.fields.map(fieldName).join(" · ")}</dd>
              </dl>
              {!selected.mapPosition && <p className={s.note}>{ui.notOnMap}</p>}
            </article>
          )}
        </div>

        <div className={s.listColumn}>
          <p className={s.count} aria-live="polite">
            {ui.results.replace("{n}", String(visible.length))}
          </p>
          {visible.length === 0 ? (
            <p className={s.empty}>{ui.empty}</p>
          ) : (
            <ul className={s.list} aria-label={ui.list}>
              {visible.map((space) => (
                <li key={space.slug}>
                  <button
                    type="button"
                    className={`${s.row} ${s[toneOf(space)]}`}
                    aria-pressed={selected?.slug === space.slug}
                    data-highlighted={highlighted === space.slug}
                    onClick={() => setPicked(space.slug)}
                    onPointerEnter={() => setHighlighted(space.slug)}
                    onPointerLeave={() => setHighlighted(null)}
                    onFocus={() => setHighlighted(space.slug)}
                    onBlur={() => setHighlighted(null)}
                  >
                    <span className={s.rowDot} aria-hidden="true" />
                    <span className={s.rowText}>
                      <span className={s.rowName}>{space.name}</span>
                      <span className={s.rowAddress}>{space.address}</span>
                    </span>
                    {space.sample && (
                      <span className={s.rowTag}>{ui.sampleBadge}</span>
                    )}
                    {!space.mapPosition && (
                      <span className={s.rowTag}>{ui.notOnMap}</span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
