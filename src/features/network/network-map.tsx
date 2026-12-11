"use client";

import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Space } from "@/content/types";
import type { Dictionary } from "@/i18n/dictionaries";
import { toLatLng } from "./spaces";
import s from "./network.module.css";

/** The designer's map artwork; `mapPosition` in data/spaces.yaml is in its pixels. */
export const ARTWORK = {
  src: "/maps/v2/map-base.svg",
  width: 1094,
  height: 680,
};

export interface MapPoint {
  space: Space;
  tone: string;
}

const reduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Leaflet on the artwork, as v1 did it: a simple CRS with an image overlay. No tiles,
 * no API. Pins are real buttons, so hover effects also run on keyboard focus.
 */
export default function NetworkMap({
  points,
  selected,
  highlighted,
  onSelect,
  onHighlight,
  ui,
}: {
  points: MapPoint[];
  selected: string | null;
  highlighted: string | null;
  onSelect: (slug: string) => void;
  onHighlight: (slug: string | null) => void;
  ui: Dictionary["network"];
}) {
  const host = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const pins = useRef(new Map<string, { marker: L.Marker; el: HTMLElement }>());
  const callbacks = useRef({ onSelect, onHighlight });
  const [zoom, setZoom] = useState({ min: 0, max: 0, now: 0 });

  useEffect(() => {
    callbacks.current = { onSelect, onHighlight };
  });

  // The map itself: created once.
  useEffect(() => {
    const el = host.current!;
    const bounds = L.latLngBounds([0, 0], [ARTWORK.height, ARTWORK.width]);
    const m = L.map(el, {
      crs: L.CRS.Simple,
      zoomControl: false,
      attributionControl: false,
      zoomSnap: 0,
      zoomDelta: 0.5,
      maxZoom: 2,
      scrollWheelZoom: false,
      maxBounds: bounds,
      maxBoundsViscosity: 1,
      zoomAnimation: !reduced(),
      markerZoomAnimation: !reduced(),
    });
    map.current = m;
    const overlay = L.imageOverlay(ARTWORK.src, bounds, {
      alt: "",
      interactive: false,
    }).addTo(m);
    const sync = () => {
      // Dragging is needed only once zoomed in; at rest the page scrolls over the map.
      const fitted = m.getZoom() <= m.getMinZoom() + 0.01;
      m.dragging[fitted ? "disable" : "enable"]();
      setZoom({ min: m.getMinZoom(), max: m.getMaxZoom(), now: m.getZoom() });
    };
    let placed = false;
    const fit = () => {
      const size = m.getSize();
      if (!size.x || !size.y) return;
      const min = Math.log2(
        Math.max(size.x / ARTWORK.width, size.y / ARTWORK.height),
      );
      const atMin = m.getZoom() <= m.getMinZoom() + 0.01;
      m.setMinZoom(min);
      if (!placed || atMin || m.getZoom() < min) {
        m.setView(bounds.getCenter(), min, { animate: false });
        placed = true;
      }
      sync();
    };
    m.on("zoomend", sync);
    const resize = new ResizeObserver(() => {
      m.invalidateSize({ animate: false });
      fit();
    });
    resize.observe(el);
    fit();
    const markers = pins.current;
    return () => {
      resize.disconnect();
      overlay.remove();
      m.remove();
      map.current = null;
      markers.clear();
    };
  }, []);

  // Pins: one per space with a mapPosition; added and removed as the filter changes.
  useEffect(() => {
    const m = map.current!;
    const keep = new Set(points.map((p) => p.space.slug));
    for (const [slug, pin] of pins.current)
      if (!keep.has(slug)) {
        pin.marker.remove();
        pins.current.delete(slug);
      }
    for (const { space, tone } of points) {
      if (pins.current.has(space.slug) || !space.mapPosition) continue;
      const button = document.createElement("button");
      button.type = "button";
      button.className = s.pin;
      button.dataset.tone = tone;
      button.dataset.slug = space.slug;
      button.setAttribute("aria-label", space.name);
      button.setAttribute("aria-pressed", "false");
      const dot = document.createElement("span");
      dot.className = s.pinDot;
      const name = document.createElement("span");
      name.className = s.pinName;
      name.setAttribute("aria-hidden", "true");
      name.textContent = space.name;
      button.append(dot, name);
      button.addEventListener("click", () =>
        callbacks.current.onSelect(space.slug),
      );
      for (const on of ["pointerenter", "focus"])
        button.addEventListener(on, () =>
          callbacks.current.onHighlight(space.slug),
        );
      for (const off of ["pointerleave", "blur"])
        button.addEventListener(off, () => {
          if (!button.matches(":hover, :focus"))
            callbacks.current.onHighlight(null);
        });
      const marker = L.marker(toLatLng(space.mapPosition, ARTWORK.height), {
        keyboard: false,
        icon: L.divIcon({
          html: button,
          className: s.pinHost,
          iconSize: [32, 32],
          iconAnchor: [16, 16],
        }),
      }).addTo(m);
      L.DomEvent.disableClickPropagation(button);
      pins.current.set(space.slug, { marker, el: button });
    }
  }, [points]);

  // Selection and highlight from either side.
  useEffect(() => {
    for (const [slug, { marker, el }] of pins.current) {
      el.setAttribute("data-highlighted", String(slug === highlighted));
      el.setAttribute("aria-pressed", String(slug === selected));
      marker.setZIndexOffset(
        slug === selected ? 2000 : slug === highlighted ? 1000 : 0,
      );
    }
  }, [points, selected, highlighted]);

  // Bring a selected pin into view.
  useEffect(() => {
    const m = map.current;
    const pin = selected ? pins.current.get(selected) : undefined;
    if (!m || !pin) return;
    if (!m.getBounds().pad(-0.1).contains(pin.marker.getLatLng()))
      m.panTo(pin.marker.getLatLng(), { animate: !reduced() });
  }, [selected, points]);

  const step = (delta: number) =>
    map.current?.setZoom(
      Math.max(zoom.min, Math.min(zoom.max, map.current.getZoom() + delta)),
      { animate: !reduced() },
    );

  return (
    <div className={s.mapWrap}>
      <div
        ref={host}
        className={s.mapSurface}
        role="region"
        aria-label={ui.map}
        aria-roledescription="map"
      />
      <div className={s.zoomTools}>
        <button
          type="button"
          aria-label={ui.zoomIn}
          disabled={zoom.now >= zoom.max - 0.01}
          onClick={() => step(0.5)}
        >
          +
        </button>
        <button
          type="button"
          aria-label={ui.zoomOut}
          disabled={zoom.now <= zoom.min + 0.01}
          onClick={() => step(-0.5)}
        >
          −
        </button>
        <button
          type="button"
          aria-label={ui.reset}
          disabled={zoom.now <= zoom.min + 0.01}
          onClick={() =>
            map.current?.setView(
              [ARTWORK.height / 2, ARTWORK.width / 2],
              zoom.min,
              { animate: !reduced() },
            )
          }
        >
          ⌂
        </button>
      </div>
    </div>
  );
}
