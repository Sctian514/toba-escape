"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { Category, Language, PlanDays, TourKind, Translation } from "@/data/model";
import { localDate } from "@/lib/travel";

export type DialogContent =
  | { type: "activity" | "social"; id: string }
  | { type: "story" | "food" | "gallery"; index: number }
  | { type: "menu" | "credits" | "contact" };

interface TripState {
  dest: string;
  date: string;
  guests: number;
  nights: number;
  lastTour: string;
  homeType: TourKind;
  duration: string;
  sort: string;
  plan: PlanDays;
  hero: number;
  mapCategory: Category | "all";
  mapPlace: string;
}

const initialTrip: TripState = {
  dest: "all",
  date: "",
  guests: 2,
  nights: 1,
  lastTour: "slow",
  homeType: "paket",
  duration: "all",
  sort: "featured",
  plan: 3,
  hero: 0,
  mapCategory: "all",
  mapPlace: "parapat",
};

function useTravelState() {
  const [language, setLanguage] = useState<Language>("id");
  const [theme, setTheme] = useState<"dark" | "light">("light");
  const [capture, setCapture] = useState(false);
  const [today, setToday] = useState("");
  const [trip, setTrip] = useState(initialTrip);
  const [contact, setContact] = useState({ fullname: "", email: "", phone: "" });
  const [dialog, setDialog] = useState<DialogContent | null>(null);
  const updateTrip = useCallback((changes: Partial<TripState>) => {
    setTrip((previous) => ({ ...previous, ...changes }));
  }, []);

  useEffect(() => {
    const query = new URLSearchParams(location.search);
    let lang = query.get("lang"),
      mode = query.get("theme");
    try {
      lang ??= localStorage.getItem("toba.lang");
      mode ??= localStorage.getItem("toba.theme");
    } catch {
      /* Preferences remain available for this visit. */
    }
    setLanguage(lang === "en" ? "en" : "id");
    setTheme(mode === "dark" ? "dark" : "light");
    setCapture(query.has("capture"));
    const refreshDate = () => setToday(localDate());
    refreshDate();
    window.addEventListener("focus", refreshDate);
    return () => window.removeEventListener("focus", refreshDate);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dataset.theme = theme;
    document.body.classList.toggle("capture", capture);
    document.body.classList.add("js-ready");
  }, [language, theme, capture]);

  function toggleLanguage() {
    const next = language === "id" ? "en" : "id";
    setLanguage(next);
    try {
      localStorage.setItem("toba.lang", next);
    } catch {
      /* Storage is optional. */
    }
  }

  function toggleTheme() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    try {
      localStorage.setItem("toba.theme", next);
    } catch {
      /* Storage is optional. */
    }
  }

  const l = (id: string, en: string) => (language === "id" ? id : en);
  const t = ([id, en]: Translation) => l(id, en);
  return {
    trip,
    updateTrip,
    language,
    theme,
    capture,
    today,
    toggleLanguage,
    toggleTheme,
    l,
    t,
    contact,
    setContact,
    dialog,
    setDialog,
  };
}

const TravelContext = createContext<ReturnType<typeof useTravelState> | null>(null);

export function TravelProvider({ children }: { children: ReactNode }) {
  const value = useTravelState();
  return <TravelContext.Provider value={value}>{children}</TravelContext.Provider>;
}

export function useTravel() {
  const travel = useContext(TravelContext);
  if (!travel) throw new Error("TravelProvider is required");
  return travel;
}
