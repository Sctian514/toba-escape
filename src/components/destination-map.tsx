"use client";

import { useEffect, useRef, useState } from "react";
import { LAKE_PATH, places } from "@/data/travel";
import type { Category, Place } from "@/data/model";
import { getPlace } from "@/lib/travel";
import { useTravel } from "./travel-context";
import { Action, Icon, Pills, SectionHead, TravelLink } from "./ui";

function distance([x, y]: number[], [airportX, airportY]: number[]) {
  const dx = (x - airportX) * Math.cos((((y + airportY) / 2) * Math.PI) / 180);
  return Math.round(Math.hypot(dx, y - airportY) * 111.2);
}

const position = (place: Place) => ({
  x: ((place.coords[0] - 98.42) * 665 + 24) / 560,
  y: ((2.98 - place.coords[1]) * 567 + 7) / 400,
});

const contours = Array.from(
  { length: 12 },
  (_, k) =>
    `M ${-140 + 9 * k} ${-14 + 18 * k} Q ${9 + 6 * k} ${60 + 11 * k} ${60 + 6 * k} ${158 + 11 * k} T ${130 + 6 * k} ${430 + 9 * k} M ${285 + 13 * k} -30 Q ${340 + 13 * k} ${90 + 2 * k} ${449 + 11 * k} ${114 + 5 * k} T 690 ${260 + 7 * k}`,
);

// Share only the overlapping part of adjacent 44px hit areas. The visible markers
// stay at their original coordinates and every marker's center can receive a tap.
function hitArea(place: Place, shown: Place[], width: number, height: number) {
  const center = position(place);
  const edges = { top: 0, right: 0, bottom: 0, left: 0 };
  if (!width || !height) return edges;
  for (const other of shown) {
    if (place.id === other.id) continue;
    const next = position(other);
    const dx = (next.x - center.x) * width;
    const dy = (next.y - center.y) * height;
    if (Math.abs(dx) >= 44 || Math.abs(dy) >= 44) continue;
    const horizontal = Math.abs(dx) > Math.abs(dy);
    const edge = horizontal ? (dx < 0 ? "left" : "right") : dy < 0 ? "top" : "bottom";
    edges[edge] = Math.max(edges[edge], 22 - Math.abs(horizontal ? dx : dy) / 2);
  }
  return edges;
}

export function DestinationMap() {
  const { l, trip, updateTrip } = useTravel();
  const map = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    if (!map.current) return;
    const observer = new ResizeObserver(([entry]) => {
      setSize({ width: entry.contentRect.width, height: entry.contentRect.height });
    });
    observer.observe(map.current);
    return () => observer.disconnect();
  }, []);
  const category = trip.mapCategory;
  const shown = places.filter((place) => category === "all" || category === place.cat);
  const place = getPlace(trip.mapPlace);
  function filter(category: Category | "all") {
    const matches = places.filter((item) => category === "all" || item.cat === category);
    updateTrip({ mapCategory: category, mapPlace: matches.includes(place) ? place.id : matches[0].id });
  }
  return (
    <section className="section shell reveal" id="peta">
      <SectionHead
        kicker={l("Peta destinasi", "Destination map")}
        title={l("Orientasi di kaldera", "Get your bearings")}
      />
      <div id="map-content">
        <Pills<Category | "all">
          options={[
            ["all", l("Semua", "All")],
            ["alam", l("Alam", "Nature")],
            ["budaya", l("Budaya", "Culture")],
            ["danau", l("Tepi danau", "Lakeside")],
          ]}
          selected={category}
          action="map-filter"
          onSelect={filter}
        />
        <div className="map-layout mt-[16px]">
          <div
            ref={map}
            className="map-graphic"
            role="group"
            aria-label={l("Peta delapan destinasi Danau Toba", "Map of eight Lake Toba destinations")}
          >
            <svg
              className="map-base"
              data-vector="peta"
              viewBox="0 0 560 400"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <rect width="560" height="400" fill="#E7EBDF" />
              <g fill="none" stroke="#C6D4BF" strokeWidth="1">
                {contours.map((d, i) => (
                  <path key={i} d={d} />
                ))}
              </g>
              <path fill="#A8CACE" stroke="#719FA0" strokeWidth="1.6" d={LAKE_PATH} />
            </svg>
            <span className="map-north">
              <Icon name="navigation" /> N
            </span>
            <span className="map-lbl left-[51%] top-[72%]">Danau Toba</span>
            <span className="map-lbl left-[27%] top-[42%] text-[14px]!">Samosir</span>
            {shown.map((item) => {
              const p = position(item);
              return (
                <Action
                  key={item.id}
                  action="pin"
                  valueId={item.id}
                  className={"map-dot pointer-events-none" + (place.id === item.id ? " selected" : "")}
                  style={{ left: p.x * 100 + "%", top: p.y * 100 + "%" }}
                  aria-label={l(item.name, item.en)}
                  aria-pressed={item.id === place.id}
                  onClick={() => updateTrip({ mapPlace: item.id })}
                >
                  <i>{places.indexOf(item) + 1}</i>
                  <span
                    aria-hidden="true"
                    className="absolute pointer-events-auto"
                    style={hitArea(item, shown, size.width, size.height)}
                  />
                </Action>
              );
            })}
          </div>
          <div className="map-panel">
            <label className="field">
              <span>{l("Destinasi terpilih", "Selected destination")}</span>
              <select
                className="place-select"
                id="map-select"
                value={place.id}
                onChange={(e) => updateTrip({ mapPlace: e.target.value })}
              >
                {shown.map((p) => (
                  <option key={p.id} value={p.id}>
                    {l(p.name, p.en)}
                  </option>
                ))}
              </select>
            </label>
            <h3>{l(place.name, place.en)}</h3>
            <p className="smallnote">
              {place.id === "parapat"
                ? l("Perkiraan jarak jalan menuju Parapat.", "Approximate road distance to Parapat.")
                : l(
                    "Jarak garis lurus ke destinasi. Rute darat dan feri lebih panjang.",
                    "Straight-line distance. Road and ferry routes are longer.",
                  )}
            </p>
            <div className="side-row">
              <span>Silangit (DTB)</span>
              <b>± {place.id === "parapat" ? 77 : distance(place.coords, [98.991, 2.259])} km</b>
            </div>
            <div className="side-row">
              <span>Kualanamu (KNO)</span>
              <b>± {place.id === "parapat" ? 157 : distance(place.coords, [98.885, 3.642])} km</b>
            </div>
            <TravelLink href={"/detail/" + place.id} className="text-link" icon="arrow-up-right">
              {l("Detail destinasi", "Destination details")}
            </TravelLink>
          </div>
        </div>
      </div>
    </section>
  );
}
