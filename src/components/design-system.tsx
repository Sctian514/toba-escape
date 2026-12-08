"use client";

import { useEffect, useRef, useState } from "react";
import { useTravel } from "./travel-context";
import { Action, Crumb } from "./ui";
import { Field } from "./booking";

const palette = [
  ["Biru danau", "#0B3C5D"],
  ["Teal", "#1D7A8C"],
  ["Hijau pegunungan", "#2E6F40"],
  ["Putih tulang", "#F7F5F0"],
  ["Merah ulos", "#A4161A"],
  ["Hitam ulos", "#1A1A1A"],
  ["Emas", "#D4A017"],
  ["Malam", "#101F22"],
];

export function DesignSystem() {
  const { l } = useTravel();
  const [sample, setSample] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  function showSample() {
    clearTimeout(timer.current);
    setSample(true);
    timer.current = setTimeout(() => setSample(false), 3000);
  }
  return (
    <div className="inner shell">
      <Crumb current={l("Sistem desain", "Design system")} />
      <section className="bookhead">
        <div className="kicker">Toba Escape</div>
        <h1 className="page-title">
          {l("Sistem ", "Design ")}
          <em>{l("desain.", "system.")}</em>
        </h1>
        <p className="lede">
          {l(
            "Fondasi visual dan perilaku komponen untuk panduan perjalanan Danau Toba.",
            "Visual foundations and component behaviour for the Lake Toba travel guide.",
          )}
        </p>
      </section>
      <section className="ds-row">
        <h3>{l("Palet warna", "Colour palette")}</h3>
        <div className="dsgrid my-[18px]!">
          {palette.map(([name, color]) => (
            <div className="swatch" key={color}>
              <i style={{ background: color }} />
              <div>
                {name}
                <code>{color}</code>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="ds-row">
        <div className="twocol">
          <div>
            <div className="kicker">{l("Tipografi", "Typography")}</div>
            <h2>
              Cormorant <em>Garamond</em>
            </h2>
            <p>
              {l(
                "Judul sampul 96/90 · judul bagian 60/64 · judul kartu 34/38.",
                "Cover 96/90 · section title 60/64 · card title 34/38.",
              )}
            </p>
          </div>
          <div>
            <div className="kicker">{l("Teks antarmuka", "Interface type")}</div>
            <p style={{ font: "600 36px var(--sans)", color: "var(--ink)" }}>Inter</p>
            <p>{l("Isi 16/26 · tombol 14/20 · label 11/16.", "Body 16/26 · buttons 14/20 · labels 11/16.")}</p>
          </div>
        </div>
      </section>
      <section className="ds-row">
        <h3>{l("Komponen & state", "Components & states")}</h3>
        <div className="chips my-[18px]!">
          <Action action="sample" className="btn" icon="arrow-up-right" onClick={showSample}>
            {l("Pesan Sekarang", "Book now")}
          </Action>
          <Action action="sample" className="btn samplehover" icon="arrow-right" onClick={showSample}>
            Hover
          </Action>
          <Action action="sample" className="btn outline samplefocus" onClick={showSample}>
            Focus
          </Action>
          <button disabled className="btn">
            Disabled
          </button>
          <Action action="sample" className="chip sel" aria-pressed="true" onClick={showSample}>
            3D2N
          </Action>
        </div>
        <div className="twocol">
          <div>
            <Field name="sample" label={l("Email · contoh error", "Email · error example")}>
              <input aria-invalid="true" aria-describedby="e-sample" name="sample" defaultValue="samuel@" />
            </Field>
            <small className="text-red">
              {l("Masukkan alamat email yang valid.", "Enter a valid email address.")}
            </small>
          </div>
          <div>
            <p className="micro">Loading skeleton</p>
            <div className="skeleton w-[84%] my-[12px]!" />
            <div className="skeleton w-[56%]" />
          </div>
        </div>
      </section>
      <section className="ds-row">
        <h3>{l("Grid, jarak & gerak", "Grid, space & motion")}</h3>
        <p className="my-[12px]!">
          {l(
            "Desktop 1440 px · 12 kolom. Tablet 768 px · 8 kolom. Ponsel 375 px · 4 kolom.",
            "Desktop 1440 px · 12 columns. Tablet 768 px · 8 columns. Mobile 375 px · 4 columns.",
          )}
        </p>
        <div className="chips">
          {[4, 8, 12, 16, 24, 32, 48, 64, 80].map((n) => (
            <span key={n} className="light-tag">
              {n} px
            </span>
          ))}
        </div>
        <p className="my-[14px]!">
          {l(
            "Radius kartu 16–24 px. Target sentuh 44 px. Fokus 3 px. Transisi 200 ms, reveal 550 ms. Preferensi pengurangan gerak menonaktifkan animasi.",
            "Card radii 16–24 px. Tap targets 44 px. Focus ring 3 px. Transitions 200 ms, reveal 550 ms. Reduced-motion preferences disable animation.",
          )}
        </p>
      </section>
      <section className="ds-row">
        <h3>{l("Alur booking", "Booking flow")}</h3>
        <p className="mt-[12px]! mb-[22px]!">
          {l(
            "Beranda → Paket wisata → Pesan → Formulir booking. CTA utama membuka formulir dalam satu klik. Data cuaca, harga, rating, dan testimoni digunakan sebagai contoh.",
            "Home → Tour packages → Book → Booking form. The primary CTA opens the form in one click. Weather, prices, ratings and reviews are sample data.",
          )}
        </p>
      </section>
      <div id="toast" className="toast" role="status">
        {sample ? l("Contoh komponen", "Component example") : ""}
      </div>
    </div>
  );
}
