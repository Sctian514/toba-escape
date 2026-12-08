"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import type { Tour } from "@/data/model";
import { formatDate, localDate, rupiah } from "@/lib/travel";
import { useTravel } from "./travel-context";
import { Crumb, Icon, Photo, TravelLink } from "./ui";

export function Field({
  name,
  label,
  children,
  error,
  wide,
}: {
  name: string;
  label: string;
  children: ReactNode;
  error?: string;
  wide?: boolean;
}) {
  return (
    <label className={wide ? "field wide" : "field"}>
      <span>{label}</span>
      {children}
      <span className="err" id={"e-" + name}>
        {error}
      </span>
    </label>
  );
}

function BookingSummary({ offer }: { offer: Tour }) {
  const { trip, language, l, t } = useTravel();
  const stay = offer.kind === "inap";
  const rooms = Math.ceil(trip.guests / 2);
  const units = stay ? rooms * trip.nights : trip.guests;
  const total = rupiah(offer.price * units);
  return (
    <aside className="booksum">
      <Photo id={offer.pic} alt={t(offer.name)} eager />
      <div className="sum-body">
        <div className="micro">{l("Ringkasan pemesanan", "Booking summary")}</div>
        <h3>{t(offer.name)}</h3>
        <p className="smallnote">{t(offer.route)}</p>
        <div className="side-row">
          <span>{l("Keberangkatan", "Departure")}</span>
          <b>{formatDate(trip.date, language)}</b>
        </div>
        <div className="side-row">
          <span>{l("Jumlah tamu", "Guests")}</span>
          <b>
            {trip.guests} {l("orang", "guests")}
          </b>
        </div>
        <div className="side-row">
          <span>
            {stay
              ? rooms + " " + l("kamar", "rooms") + " × " + trip.nights + " " + l("malam", "nights")
              : rupiah(offer.price) + " × " + units}
          </span>
          <b>{total}</b>
        </div>
        <div className="side-row">
          <span>{l("Total simulasi", "Demo total")}</span>
          <b className="summary-total">{total}</b>
        </div>
      </div>
    </aside>
  );
}

const requiredFields = ["date", "fullname", "email", "phone"] as const;
type RequiredField = (typeof requiredFields)[number];
function isValid(name: RequiredField, input: HTMLInputElement) {
  switch (name) {
    case "date":
      return !!input.value && input.value >= localDate();
    case "fullname":
      return input.value.trim().length >= 2;
    case "email":
      return input.validity.valid;
    case "phone":
      return /^\+?[\d\s().-]{7,22}$/.test(input.value) && input.value.replace(/\D/g, "").length >= 7;
  }
}

export function Booking({ offer }: { offer: Tour }) {
  const { l, t, trip, updateTrip, today, language, contact, setContact } = useTravel();
  const [invalid, setInvalid] = useState<RequiredField[]>([]);
  const [confirmed, setConfirmed] = useState(false);
  const errors = {
    date: l("Pilih tanggal hari ini atau setelahnya.", "Choose today or a later date."),
    fullname: l("Masukkan nama lengkap.", "Enter your full name."),
    email: l("Masukkan alamat email yang valid.", "Enter a valid email address."),
    phone: l("Periksa nomor WhatsApp.", "Check your WhatsApp number."),
  };
  const errorFor = (name: RequiredField) => (invalid.includes(name) ? errors[name] : undefined);

  function edit(name: RequiredField, input: HTMLInputElement) {
    if (name === "date") updateTrip({ date: input.value });
    else {
      const value = input.value;
      setContact((previous) => ({ ...previous, [name]: value }));
    }
    if (invalid.includes(name) && isValid(name, input))
      setInvalid((current) => current.filter((field) => field !== name));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = event.currentTarget.elements;
    const failed = requiredFields.filter((name) => !isValid(name, fields.namedItem(name) as HTMLInputElement));
    setInvalid(failed);
    if (failed.length) (fields.namedItem(failed[0]) as HTMLInputElement).focus();
    else setConfirmed(true);
  }

  useEffect(() => {
    if (confirmed) {
      window.scrollTo({ top: 0, behavior: "instant" });
      document.getElementById("main")?.focus({ preventScroll: true });
    }
  }, [confirmed]);
  if (confirmed)
    return (
      <div className="inner shell">
        <div className="formcard success">
          <Icon name="circle-check" />
          <h1>{l("Simulasi selesai.", "Demo complete.")}</h1>
          <p>
            {t(offer.name)} · {formatDate(trip.date, language)} · {trip.guests} {l("tamu", "guests")}
          </p>
          <p>
            {l(
              "Detail perjalananmu sudah dirangkum. Tidak ada pembayaran atau reservasi yang dikirim.",
              "Your trip details are ready. No payment or reservation has been sent.",
            )}
          </p>
          <TravelLink href="/" className="btn" icon="arrow-right">
            {l("Kembali ke beranda", "Back to home")}
          </TravelLink>
        </div>
      </div>
    );
  return (
    <div className="inner shell">
      <Crumb current="Booking" />
      <div className="bookhead">
        <div className="kicker">{l("Reservasi perjalanan", "Travel booking")}</div>
        <h1 className="page-title">
          {l("Pesan ", "Book ")}
          <em>{l("perjalananmu.", "your trip.")}</em>
        </h1>
        <p className="lede">
          {l(
            "Pilih tanggal dan isi kontak untuk melihat ringkasan reservasi.",
            "Choose your dates and add a contact to review your reservation.",
          )}
        </p>
      </div>
      <div className="bookinggrid pb-[60px]">
        <form id="bookform" className="formcard" noValidate onSubmit={submit}>
          <h3>{l("Detail perjalanan", "Trip details")}</h3>
          <div className="fields">
            <Field name="date" label={l("Tanggal berangkat", "Departure date")} error={errorFor("date")}>
              <input
                type="date"
                name="date"
                min={today}
                value={trip.date}
                required
                aria-describedby="e-date"
                aria-invalid={invalid.includes("date")}
                onChange={(e) => edit("date", e.currentTarget)}
              />
            </Field>
            <Field name="guests" label={l("Jumlah tamu", "Guests")}>
              <select
                name="guests"
                aria-describedby="e-guests"
                value={trip.guests}
                onChange={(e) => updateTrip({ guests: Number(e.target.value) })}
              >
                {Array.from({ length: 8 }, (_, i) => (
                  <option key={i} value={i + 1}>
                    {i + 1}
                  </option>
                ))}
              </select>
            </Field>
            {offer.kind === "inap" && (
              <Field name="units" label={l("Jumlah malam", "Nights")}>
                <select
                  name="units"
                  aria-describedby="e-units"
                  value={trip.nights}
                  onChange={(e) => updateTrip({ nights: Number(e.target.value) })}
                >
                  {Array.from({ length: 7 }, (_, i) => (
                    <option key={i} value={i + 1}>
                      {i + 1}
                    </option>
                  ))}
                </select>
              </Field>
            )}
          </div>
          <h3 className="subform">{l("Kontak pemesan", "Booking contact")}</h3>
          <div className="fields">
            <Field name="fullname" label={l("Nama lengkap", "Full name")} wide error={errorFor("fullname")}>
              <input
                name="fullname"
                autoComplete="name"
                placeholder={l("Nama pemesan", "Contact name")}
                required
                aria-describedby="e-fullname"
                aria-invalid={invalid.includes("fullname")}
                value={contact.fullname}
                onChange={(e) => edit("fullname", e.currentTarget)}
              />
            </Field>
            <Field name="email" label="Email" error={errorFor("email")}>
              <input
                type="email"
                name="email"
                autoComplete="email"
                placeholder="nama@contoh.com"
                required
                aria-describedby="e-email"
                aria-invalid={invalid.includes("email")}
                value={contact.email}
                onChange={(e) => edit("email", e.currentTarget)}
              />
            </Field>
            <Field name="phone" label={l("Nomor WhatsApp", "WhatsApp number")} error={errorFor("phone")}>
              <input
                type="tel"
                name="phone"
                autoComplete="tel"
                placeholder="+62…"
                required
                aria-describedby="e-phone"
                aria-invalid={invalid.includes("phone")}
                value={contact.phone}
                onChange={(e) => edit("phone", e.currentTarget)}
              />
            </Field>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn">
              {l("Konfirmasi simulasi", "Confirm demo booking")}
              <Icon name="arrow-right" />
            </button>
          </div>
          <p className="demo-tag">
            <Icon name="shield-check" />
            {l("Simulasi pemesanan tanpa pembayaran.", "Booking simulation without payment.")}
          </p>
        </form>
        <div id="summary">
          <BookingSummary offer={offer} />
        </div>
      </div>
    </div>
  );
}
