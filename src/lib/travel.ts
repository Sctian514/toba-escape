import type { Language, Place } from "@/data/model";
import { places, tours } from "@/data/travel";

export const getPlace = (id: string) => places.find((place) => place.id === id) ?? places[0];
export const getTour = (id: string) => tours.find((tour) => tour.id === id) ?? tours[0];
export const offerFor = (place: Place) =>
  tours.find((tour) => tour.kind === "paket" && tour.places.includes(place.id))!;
export const rupiah = (amount: number) => "Rp " + new Intl.NumberFormat("id-ID").format(amount);
export const durationLabel = (days: number) => days + "D" + (days - 1) + "N";

export function localDate() {
  const date = new Date();
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

export function formatDate(value: string, language: Language) {
  if (!value) return language === "id" ? "Pilih tanggal" : "Select a date";
  return new Intl.DateTimeFormat(language === "id" ? "id-ID" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(value + "T12:00:00"));
}

export const navigation = [
  ["Beranda", "Home", "/"],
  ["Destinasi", "Destinations", "/#destinasi"],
  ["Budaya", "Culture", "/#budaya"],
  ["Kuliner", "Food", "/#kuliner"],
  ["Penginapan", "Stays", "/packages/inap"],
  ["Paket Wisata", "Tours", "/packages/paket"],
  ["Peta", "Map", "/#peta"],
  ["Kontak", "Contact", "/#kontak"],
] as const;

export function oldRoute(hash: string) {
  const [page, sub] = hash.slice(1).split("/");
  if (page === "home") return sub ? "/#" + encodeURIComponent(sub) : "/";
  if (page === "detail") return "/detail/" + getPlace(sub).id;
  if (page === "booking") return "/booking/" + getTour(sub).id;
  if (page === "packages") return "/packages/" + (sub === "inap" ? "inap" : "paket");
  if (page === "system") return "/system";
  return null;
}
