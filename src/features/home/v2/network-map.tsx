"use client";

import type {
  LayerSpecification,
  Map as MapLibre,
  StyleSpecification,
} from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { MapPoint } from "@/content/types";
import type { Dictionary } from "@/i18n/dictionaries";
import s from "./network-map.module.css";

/** An open base map with no API key (openfreemap.org), recolored below. */
const STYLE = "https://tiles.openfreemap.org/styles/positron";
/** The old quarter and Ba Đình, as in the picture this replaces: [longitude, latitude]. */
const CENTER: [number, number] = [105.842, 21.028];
/** From this zoom on, names show without hovering: one press of + on a desktop, two on a phone. */
const NAMES_ZOOM = 13.7;
/** Greater Hà Nội: nothing to see further out. */
const BOUNDS: [[number, number], [number, number]] = [
  [105.2, 20.6],
  [106.5, 21.45],
];
const SPACES = "spaces";
const NAMES = "spaces-names";

/** The base map in the brand's cobalt and ivory; layers that don't help are dropped. */
function recolor(style: StyleSpecification, token: (name: string) => string) {
  const ivory = token("--ivory");
  const line = token("--cobalt-100");
  const water = token("--cobalt-300");
  const ink = token("--cobalt-500");
  const drop = /shield|building|boundary|country|state|airport|aeroway|shaded/;
  const layers = style.layers.flatMap((layer): LayerSpecification[] => {
    if (drop.test(layer.id)) return [];
    switch (layer.type) {
      case "background":
        return [{ ...layer, paint: { "background-color": ivory } }];
      case "fill": {
        const isWater = layer["source-layer"] === "water";
        const isGreen = /park|wood/.test(layer.id);
        return [
          {
            ...layer,
            paint: {
              "fill-color": isWater ? water : isGreen ? line : ivory,
              "fill-opacity": isWater ? 0.75 : isGreen ? 0.55 : 1,
            },
          },
        ];
      }
      case "line":
        return [
          {
            ...layer,
            paint: {
              ...layer.paint,
              "line-color":
                layer["source-layer"] === "waterway"
                  ? water
                  : /inner|dashline/.test(layer.id)
                    ? ivory
                    : line,
            },
          },
        ];
      case "symbol":
        return [
          {
            ...layer,
            layout: {
              ...layer.layout,
              "text-field": ["coalesce", ["get", "name:vi"], ["get", "name"]],
            },
            paint: {
              "text-color": ink,
              "text-halo-color": ivory,
              "text-halo-width": 1.5,
            },
          },
        ];
      default:
        return [];
    }
  });
  return { ...style, layers };
}

/**
 * Proof of concept: the map of the network's spaces, in place of a project's picture.
 * Zoom with the buttons, Ctrl + wheel or two fingers, drag to move, and point at (or tap)
 * a dot for its name. A plain wheel keeps scrolling the page.
 *
 * `children` is the picture it replaces. It stays until the map is ready, and for good
 * without JavaScript, WebGL or the base map.
 */
export function NetworkMap({
  points,
  source,
  t,
  children,
}: {
  points: MapPoint[];
  source: { name: string; url: string };
  t: Dictionary["home"]["map"];
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let map: MapLibre | undefined;
    const abort = new AbortController();

    const start = async () => {
      const [lib, style] = await Promise.all([
        import("maplibre-gl"),
        fetch(STYLE, { signal: abort.signal }).then((r) => {
          if (!r.ok) throw new Error(`base map: ${r.status}`);
          return r.json() as Promise<StyleSpecification>;
        }),
      ]);
      if (abort.signal.aborted) return;
      // Turbopack doesn't find the library's own worker, so name its file here.
      lib.setWorkerUrl(
        new URL("maplibre-gl/dist/maplibre-gl-worker.mjs", import.meta.url)
          .href,
      );
      const css = getComputedStyle(document.documentElement);
      const token = (name: string) => css.getPropertyValue(name).trim();

      const view = new lib.Map({
        container: canvas.current!,
        style: recolor(style, token),
        center: CENTER,
        zoom: canvas.current!.clientWidth < 500 ? 11.8 : 13,
        minZoom: 9.5,
        maxZoom: 17,
        maxBounds: BOUNDS,
        cooperativeGestures: true,
        dragRotate: false,
        pitchWithRotate: false,
        touchPitch: false,
        attributionControl: false,
        locale: {
          "Map.Title": t.label,
          "NavigationControl.ZoomIn": t.zoomIn,
          "NavigationControl.ZoomOut": t.zoomOut,
          "CooperativeGesturesHandler.WindowsHelpText": t.ctrlZoom,
          "CooperativeGesturesHandler.MacHelpText": t.cmdZoom,
          "CooperativeGesturesHandler.MobileHelpText": t.twoFingers,
        },
      });
      map = view;
      view.touchZoomRotate.disableRotation();
      view.keyboard.disableRotation();
      view.addControl(new lib.NavigationControl({ showCompass: false }));
      view.addControl(new lib.AttributionControl({ compact: false }));

      const name = new lib.Popup({
        closeButton: false,
        closeOnClick: false,
        offset: 14,
        maxWidth: "260px",
        className: s.name,
      });

      view.on("load", () => {
        view.addSource(SPACES, {
          type: "geojson",
          data: {
            type: "FeatureCollection",
            features: points.map(({ name, at: [lat, lng] }, id) => ({
              type: "Feature",
              id,
              properties: { name },
              geometry: { type: "Point", coordinates: [lng, lat] },
            })),
          },
        });
        view.addLayer({
          id: SPACES,
          type: "circle",
          source: SPACES,
          paint: {
            "circle-radius": [
              "interpolate",
              ["linear"],
              ["zoom"],
              10,
              5,
              13,
              9,
              16,
              14,
            ],
            "circle-color": [
              "case",
              ["boolean", ["feature-state", "on"], false],
              token("--vermilion-500"),
              token("--cobalt-500"),
            ],
            "circle-opacity": 0.9,
            "circle-stroke-width": 1.5,
            "circle-stroke-color": token("--ivory"),
          },
        });
        // Closer in, the names show by themselves. Where they would overlap,
        // the map hides some; hovering the dot still names them.
        view.addLayer({
          id: NAMES,
          type: "symbol",
          source: SPACES,
          minzoom: NAMES_ZOOM,
          layout: {
            "text-field": ["get", "name"],
            "text-font": ["Noto Sans Bold"],
            "text-size": 13,
            "text-max-width": 9,
            "text-variable-anchor": ["left", "right", "top", "bottom"],
            "text-radial-offset": 1.1,
            "text-justify": "auto",
          },
          paint: {
            "text-color": token("--cobalt-700"),
            "text-halo-color": token("--ivory"),
            "text-halo-width": 2,
          },
        });

        let on: number[] = [];
        const show = (ids: number[]) => {
          on.forEach((id) =>
            view.setFeatureState({ source: SPACES, id }, { on: false }),
          );
          ids.forEach((id) =>
            view.setFeatureState({ source: SPACES, id }, { on: true }),
          );
          on = ids;
          view.getCanvas().style.cursor = ids.length ? "pointer" : "";
          if (!ids.length) return void name.remove();
          // Spaces at one address share a dot: name them all.
          const list = document.createElement("div");
          ids.forEach((id) => {
            const line = document.createElement("p");
            line.textContent = points[id].name;
            list.append(line);
          });
          const [lat, lng] = points[ids[0]].at;
          name.setLngLat([lng, lat]).setDOMContent(list).addTo(view);
        };
        // A name already written on the map needs no hover.
        const unnamed = (ids: number[]) => {
          if (!ids.length) return ids;
          const written = new Set(
            view.queryRenderedFeatures({ layers: [NAMES] }).map((f) => f.id),
          );
          return ids.filter((id) => !written.has(id));
        };
        const under = (point: { x: number; y: number }) =>
          unnamed([
            ...new Set(
              view
                .queryRenderedFeatures([point.x, point.y], {
                  layers: [SPACES],
                })
                .map((f) => f.id as number),
            ),
          ]).slice(0, 5);
        view.on("mousemove", (event) => {
          const ids = under(event.point);
          if (ids.join() !== on.join()) show(ids);
        });
        view.on("mouseout", () => show([]));
        view.on("click", (event) => show(under(event.point)));
        // Zooming in can write the name whose popup is open.
        view.on("idle", () => {
          const ids = unnamed(on);
          if (ids.length !== on.length) show(ids);
        });
        setReady(true);
      });
    };

    // Load the library and the map only when the card is near.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        start().catch((error) => {
          if (!abort.signal.aborted) console.warn("Network map:", error);
        });
      },
      { rootMargin: "50% 0px" },
    );
    near.observe(root.current!);

    return () => {
      abort.abort();
      near.disconnect();
      map?.remove();
      setReady(false);
    };
  }, [points, t]);

  return (
    <div className={s.root}>
      <div ref={root} className={s.frame} data-ready={ready ? "" : undefined}>
        <div className={s.picture}>{children}</div>
        <div ref={canvas} className={s.map} />
      </div>
      <p className={s.credit}>
        {t.source}{" "}
        <a href={source.url} target="_blank" rel="noreferrer">
          {source.name}
        </a>
      </p>
    </div>
  );
}
