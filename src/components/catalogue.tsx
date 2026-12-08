"use client";

import { useRouter } from "next/navigation";
import type { TourKind } from "@/data/model";
import { tours } from "@/data/travel";
import { formatDate, getPlace } from "@/lib/travel";
import { useTravel } from "./travel-context";
import { Action, Crumb, KindPills, Photo, Pills, TourCard } from "./ui";

export function Catalogue({ kind }: { kind: TourKind }) {
  const { l, language, trip, updateTrip } = useTravel();
  const router = useRouter();
  const stay = kind === "inap";
  const options = tours.filter(
    (offer) =>
      offer.kind === kind &&
      (trip.dest === "all" || offer.places.includes(trip.dest)) &&
      (stay || trip.duration === "all" || offer.days === Number(trip.duration)),
  );
  if (trip.sort !== "featured")
    options.sort((a, b) => (trip.sort === "low" ? a.price - b.price : b.price - a.price));
  const place = getPlace(trip.dest);
  const summary = [trip.date && formatDate(trip.date, language), trip.guests + " " + l("tamu", "guests")]
    .filter(Boolean)
    .join(" · ");
  return (
    <div className="inner">
      <div className="shell">
        <Crumb current={stay ? l("Penginapan", "Stays") : l("Paket wisata", "Tours")} />
      </div>
      <section className="page-cover">
        <div>
          <div className="kicker">{l("Koleksi perjalanan", "Trip collection")}</div>
          <h1 className="page-title">
            {stay ? l("Menginap", "Stay") : l("Paket", "Lake Toba")}
            <br />
            <em>{stay ? l("di Toba.", "by the lake.") : l("wisata Toba.", "journeys.")}</em>
          </h1>
          <p className="lede">
            {stay
              ? l(
                  "Pilih tempat singgah di tepian air atau di antara pepohonan.",
                  "Choose a lakeside room or a quiet cottage among the trees.",
                )
              : l(
                  "Dua hingga empat hari menyusuri danau, kampung Batak, dan jalur pegunungan.",
                  "Two to four days exploring the lake, Batak villages and highland trails.",
                )}
          </p>
        </div>
        <Photo
          id={stay ? "stay" : "bay"}
          alt={
            stay
              ? l("Kamar di penginapan", "Guesthouse room")
              : l("Bukit di tepi Danau Toba", "Hills along Lake Toba")
          }
          eager
        />
      </section>
      <section className="section shell listing">
        <div className="filterbar">
          <KindPills
            selected={kind}
            action="catalog-type"
            onSelect={(next) => {
              updateTrip({ dest: "all", duration: "all" });
              if (kind !== next) router.push("/packages/" + next);
            }}
          />
          <label className="filter-extra">
            {l("Urutkan", "Sort by")}{" "}
            <select id="sort" value={trip.sort} onChange={(e) => updateTrip({ sort: e.target.value })}>
              <option value="featured">{l("Pilihan editor", "Editor’s picks")}</option>
              <option value="low">{l("Harga terendah", "Lowest price")}</option>
              <option value="high">{l("Harga tertinggi", "Highest price")}</option>
            </select>
          </label>
        </div>
        <div className="filterbar">
          {!stay && (
            <Pills
              action="duration"
              selected={trip.duration}
              onSelect={(duration) => updateTrip({ duration })}
              options={[
                ["all", l("Semua durasi", "All durations")],
                ["2", "2D1N"],
                ["3", "3D2N"],
                ["4", "4D3N"],
              ]}
            />
          )}
          {trip.dest !== "all" && (
            <Action className="chip sel" action="reset-dest" onClick={() => updateTrip({ dest: "all" })}>
              {l(place.name, place.en)} ×
            </Action>
          )}
        </div>
        <div id="catalog-results" aria-live="polite">
          <p className="filter-note mb-[15px]!">
            {options.length} {l("pilihan", "options")} · {summary} ·{" "}
            {l("Harga dan rating simulasi", "Sample prices and ratings")}
          </p>
          {options.length ? (
            <div className="tour-grid">
              {options.map((offer) => (
                <TourCard key={offer.id} offer={offer} />
              ))}
            </div>
          ) : (
            <div className="empty">
              <h3>{l("Belum ada pilihan", "No matches yet")}</h3>
              <p>{l("Coba durasi atau destinasi lain.", "Try a different duration or destination.")}</p>
              <Action
                className="text-link"
                action="reset-all"
                onClick={() => updateTrip({ dest: "all", duration: "all", sort: "featured" })}
              >
                {l("Hapus filter", "Clear filters")}
              </Action>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
