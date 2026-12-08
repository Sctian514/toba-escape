"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { coverSlides, places } from "@/data/travel";
import { formatDate } from "@/lib/travel";
import { useTravel } from "./travel-context";
import { Icon, IconButton, Photo, SectionHead, TravelLink } from "./ui";

function SearchForm() {
  const router = useRouter();
  const { l, language, today, trip, updateTrip } = useTravel();
  const [dest, setDest] = useState(trip.dest);
  const [guests, setGuests] = useState(trip.guests);
  return (
    <form
      id="searchform"
      className="searchbar"
      onSubmit={(event) => {
        event.preventDefault();
        updateTrip({ dest, guests, duration: "all", sort: "featured" });
        router.push("/packages/paket");
      }}
    >
      <label className="search-field">
        <Icon name="map-pin" />
        <span>{l("Destinasi", "Destination")}</span>
        <select
          name="dest"
          aria-label={l("Pilih destinasi", "Choose destination")}
          value={dest}
          onChange={(e) => setDest(e.target.value)}
        >
          <option value="all">{l("Semua destinasi", "All destinations")}</option>
          {places.map((p) => (
            <option key={p.id} value={p.id}>
              {l(p.name, p.en)}
            </option>
          ))}
        </select>
      </label>
      <label className="search-field">
        <Icon name="calendar-days" />
        <span>{l("Keberangkatan", "Departure")}</span>
        <input
          type="date"
          name="date"
          min={today}
          value={trip.date}
          aria-label={l("Tanggal keberangkatan", "Departure date")}
          onClick={(event) => {
            try {
              event.currentTarget.showPicker?.();
            } catch {
              /* Keep the native date input. */
            }
          }}
          onChange={(e) => updateTrip({ date: e.target.value })}
        />
        <b className="date-hint" aria-hidden="true">
          {formatDate(trip.date, language)}
        </b>
      </label>
      <label className="search-field">
        <Icon name="users" />
        <span>{l("Jumlah tamu", "Guests")}</span>
        <select name="guests" value={guests} onChange={(e) => setGuests(Number(e.target.value))}>
          {Array.from({ length: 8 }, (_, i) => (
            <option key={i} value={i + 1}>
              {i + 1} {l("tamu", i === 0 ? "guest" : "guests")}
            </option>
          ))}
        </select>
      </label>
      <button className="btn" type="submit" aria-label={l("Cari perjalanan", "Search trips")}>
        <Icon name="search" />
        <span className="searchlabel">{l("Cari perjalanan", "Search trips")}</span>
      </button>
    </form>
  );
}

export function Hero() {
  const { l, t, trip, updateTrip } = useTravel();
  const [photo, caption] = coverSlides[trip.hero];
  const move = (dir: number) =>
    updateTrip({ hero: (trip.hero + dir + coverSlides.length) % coverSlides.length });
  return (
    <section className="hero" id="beranda">
      <Photo id={photo} alt={t(caption)} className="hero-photo" eager />
      <div className="shade" />
      <div className="shell hero-body">
        <div className="kicker">{l("Sumatera Utara, Indonesia", "North Sumatra, Indonesia")}</div>
        <h1>
          <span>{l("Temukan Surga", "Find a Paradise")}</span>
          <span>{l("Tersembunyi di Atas", "Hidden Above an")}</span>
          <em>{l("Gunung Api Purba.", "Ancient Volcano.")}</em>
        </h1>
        <p className="hero-sub">
          {l(
            "Seberangi danau, susuri punggung bukit, dan dengarkan cerita Batak dari mereka yang tinggal di sini.",
            "Cross the lake, walk the ridges and hear Batak stories from the people who call these shores home.",
          )}
        </p>
      </div>
      <div className="hero-lower">
        <div className="hero-marker">
          <Icon name="map-pin" />
          <span>{t(caption)}</span>
        </div>
        <div className="hero-index">
          <small>0{trip.hero + 1} / 03</small>
          <IconButton
            action="hero"
            valueId="-1"
            icon="chevron-left"
            label={l("Foto sebelumnya", "Previous photo")}
            onClick={() => move(-1)}
          />
          <IconButton
            action="hero"
            valueId="1"
            icon="chevron-right"
            label={l("Foto berikutnya", "Next photo")}
            onClick={() => move(1)}
          />
        </div>
      </div>
      <SearchForm />
    </section>
  );
}

const metrics = [
  ["#1", "Danau vulkanik terbesar di dunia", "Largest volcanic lake in the world"],
  ["505 m", "Kedalaman maksimum", "Maximum depth"],
  ["1.130 km²", "Luas permukaan danau", "Lake surface area"],
  ["8", "Destinasi dalam panduan", "Destinations in this guide"],
] as const;

function Metric({ label }: { label: string }) {
  const { capture } = useTravel();
  const ref = useRef<HTMLDivElement>(null);
  const [text, setText] = useState(label);
  useEffect(() => {
    const element = ref.current;
    if (!element || capture || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(label);
      return;
    }
    const digits = label.match(/[\d.]+/)![0];
    const total = Number(digits.replaceAll(".", ""));
    const formatter = new Intl.NumberFormat("id-ID");
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const animate = (now: number) => {
          const ratio = Math.min(1, (now - start) / 730);
          setText(label.replace(digits, formatter.format(Math.round(total * (1 - (1 - ratio) ** 3)))));
          if (ratio < 1) frame = requestAnimationFrame(animate);
        };
        frame = requestAnimationFrame(animate);
      },
      { threshold: 0.025 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [label, capture]);
  return (
    <div ref={ref} className="metric" data-count={label}>
      {text}
    </div>
  );
}

export function Stats() {
  const { l } = useTravel();
  return (
    <section className="stats">
      <div className="shell stats-grid">
        {metrics.map(([value, id, en]) => (
          <div className="stat" key={value}>
            <Metric label={value} />
            <p>{l(id, en)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function RailControls({ id, label }: { id: string; label: string }) {
  const { l } = useTravel();
  function move(direction: number) {
    const rail = document.getElementById(id),
      card = rail?.firstElementChild;
    if (!rail || !(card instanceof HTMLElement)) return;
    rail.scrollBy({
      left: direction * (card.offsetWidth + parseFloat(getComputedStyle(rail).gap)),
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }
  return (
    <div className="controls">
      {[-1, 1].map((dir) => (
        <IconButton
          key={dir}
          action="rail"
          valueId={id + "|" + dir}
          icon={dir < 0 ? "chevron-left" : "chevron-right"}
          label={(dir < 0 ? l("Sebelumnya", "Previous") : l("Berikutnya", "Next")) + " · " + label}
          onClick={() => move(dir)}
        />
      ))}
    </div>
  );
}

export function FeaturedDestinations() {
  const { l, t } = useTravel();
  const [first, setFirst] = useState(1);
  const [progress, setProgress] = useState<number>();
  return (
    <section id="destinasi" className="section shell reveal">
      <SectionHead
        kicker={l("Atlas destinasi", "Destination atlas")}
        title={l("Destinasi unggulan", "Featured destinations")}
      >
        <RailControls id="dest-rail" label={l("Destinasi", "Destinations")} />
      </SectionHead>
      <div
        className="rail"
        id="dest-rail"
        aria-label={l("Delapan destinasi", "Eight destinations")}
        onScroll={(event) => {
          const rail = event.currentTarget,
            card = rail.firstElementChild as HTMLElement;
          setFirst(
            Math.min(
              places.length,
              1 + Math.round(rail.scrollLeft / (card.offsetWidth + parseFloat(getComputedStyle(rail).gap))),
            ),
          );
          setProgress(26 + (74 * rail.scrollLeft) / Math.max(1, rail.scrollWidth - rail.clientWidth));
        }}
      >
        {places.map((p) => (
          <TravelLink key={p.id} className="dest-card" href={"/detail/" + p.id} data-label={l(p.name, p.en)}>
            <Photo id={p.id} alt={l(p.name, p.en)} />
            <div className="card-fade" />
            <div className="dest-copy">
              <div>
                <span className="micro">{t(p.area)}</span>
                <h3>{l(p.name, p.en)}</h3>
              </div>
              <span className="go">
                <Icon name="arrow-up-right" />
              </span>
            </div>
          </TravelLink>
        ))}
      </div>
      <div className="rail-progress">
        <div className="track">
          <b id="railbar" style={{ width: progress === undefined ? undefined : progress + "%" }} />
        </div>
        <span id="railpos">{String(first).padStart(2, "0")} / 08</span>
      </div>
    </section>
  );
}
