"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getPlace, getTour, navigation, offerFor, oldRoute, rupiah } from "@/lib/travel";
import { useTravel } from "./travel-context";
import { Action, Icon, IconButton, TravelLink } from "./ui";
import { TravelDialog } from "./travel-dialog";

function Brand() {
  const { l } = useTravel();
  return (
    <TravelLink href="/" className="brand" aria-label={"Toba Escape — " + l("Beranda", "Home")}>
      <span className="emblem">
        <Icon name="mountain-snow" />
      </span>
      <span className="word">
        Toba <em>Escape</em>
      </span>
    </TravelLink>
  );
}

function Header({ page, bookingHref }: { page: string; bookingHref: string }) {
  const { l, language, theme, capture, toggleTheme, toggleLanguage, setDialog } = useTravel();
  const [nearTop, setNearTop] = useState(true);
  useEffect(() => {
    let frame = 0;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const refresh = () => {
      frame = 0;
      setNearTop(scrollY < 48);
      if (page === "home" && scrollY < innerHeight) {
        const photo = document.querySelector<HTMLElement>(".hero-photo");
        if (photo)
          photo.style.transform =
            capture || motion.matches ? "" : "translateY(" + Math.min(36, scrollY * 0.07) + "px) scale(1.03)";
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(refresh);
    };
    refresh();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [page, capture]);
  const overlay = page === "home" && nearTop;
  return (
    <header id="topnav" className={"header" + (overlay ? " overlay" : "")}>
      <div className="shell">
        <Brand />
        <nav className="navlinks" aria-label={l("Navigasi utama", "Main navigation")}>
          {navigation.map(([id, en, href], i) => (
            <TravelLink
              key={href}
              href={href}
              className={(page === "home" && i === 0) || (page === "packages" && i === 5) ? "active" : ""}
            >
              {l(id, en)}
            </TravelLink>
          ))}
        </nav>
        <div className="navtools">
          <IconButton
            action="theme"
            icon={theme === "dark" ? "sun" : "moon"}
            label={l("Ganti tema", "Toggle theme")}
            className="ib"
            onClick={toggleTheme}
          />
          <Action
            action="language"
            className="lang"
            aria-label={l("Ganti bahasa ke Inggris", "Switch to Indonesian")}
            onClick={toggleLanguage}
          >
            {language === "id" ? "ID / EN" : "EN / ID"}
          </Action>
          <TravelLink href={bookingHref} className={overlay ? "btn light" : "btn"} icon="arrow-up-right">
            {l("Pesan Sekarang", "Book now")}
          </TravelLink>
          <IconButton
            action="menu"
            icon="menu"
            label={l("Buka menu", "Open menu")}
            className="ib menu-toggle"
            onClick={() => setDialog({ type: "menu" })}
          />
        </div>
      </div>
    </header>
  );
}

function BottomNav({ page, hash, bookingHref }: { page: string; hash: string; bookingHref: string }) {
  const { l } = useTravel();
  const items = [
    [l("Beranda", "Home"), "/", "house", page === "home" && hash !== "#peta"],
    [l("Peta", "Map"), "/#peta", "map", page === "home" && hash === "#peta"],
    [l("Paket", "Tours"), "/packages/paket", "backpack", page === "packages"],
    [l("Pesan", "Book"), bookingHref, "ticket", page === "booking"],
  ] as const;
  return (
    <nav className="bottomnav" aria-label={l("Navigasi ponsel", "Mobile navigation")}>
      {items.map(([name, href, icon, selected]) => (
        <TravelLink
          key={icon}
          href={href}
          className={(selected ? "active " : "") + (icon === "ticket" ? "booking-nav" : "")}
        >
          <Icon name={icon} />
          <span>{name}</span>
        </TravelLink>
      ))}
    </nav>
  );
}

function Newsletter() {
  const { l } = useTravel();
  const [status, setStatus] = useState<"empty" | "error" | "success">("empty");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = event.currentTarget.elements.namedItem("email") as HTMLInputElement;
    if (email.validity.valid) {
      setStatus("success");
      event.currentTarget.reset();
    } else {
      setStatus("error");
      email.focus();
    }
  }
  return (
    <section className="newsletter" id="newsletter">
      <div className="shell">
        <div>
          <h2>{l("Surat dari Toba", "Letters from Toba")}</h2>
          <p>
            {l(
              "Catatan perjalanan, cerita warga, dan ide rute musiman.",
              "Field notes, local stories and seasonal routes.",
            )}
          </p>
        </div>
        <div>
          <form className="newsform" id="newsform" noValidate onSubmit={submit}>
            <input
              type="email"
              name="email"
              aria-label={l("Alamat email", "Email address")}
              placeholder={l("Alamat email kamu", "Your email address")}
              required
              aria-invalid={status === "error"}
            />
            <button className="btn" type="submit">
              {l("Daftar", "Subscribe")}
              <Icon name="arrow-right" />
            </button>
          </form>
          <div id="news-status" className="form-status" role="status">
            {status === "success" &&
              l(
                "Terima kasih! Pendaftaran newsletter berhasil disimulasikan.",
                "Thank you! Your newsletter signup has been simulated.",
              )}
            {status === "error" && l("Masukkan alamat email yang valid.", "Enter a valid email address.")}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const { l, setDialog } = useTravel();
  return (
    <footer id="kontak" className="footer">
      <div className="shell">
        <div className="footer-grid">
          <div>
            <Brand />
            <p>
              {l("Panduan perjalanan Danau Toba,", "A travel guide to Lake Toba,")}
              <br />
              {l("Sumatera Utara, Indonesia.", "North Sumatra, Indonesia.")}
            </p>
          </div>
          <div>
            <h4>{l("Jelajahi", "Explore")}</h4>
            {navigation.slice(1, 4).map(([id, en, href]) => (
              <TravelLink key={href} href={href}>
                {l(id, en)}
              </TravelLink>
            ))}
          </div>
          <div>
            <h4>{l("Rencanakan", "Plan")}</h4>
            <TravelLink href="/packages/paket">{l("Paket wisata", "Tours")}</TravelLink>
            <TravelLink href="/packages/inap">{l("Penginapan", "Stays")}</TravelLink>
            <TravelLink href="/#itinerary">Itinerary</TravelLink>
          </div>
          <div>
            <h4>{l("Kontak & sosial", "Contact & social")}</h4>
            <Action className="menulink" action="contact" onClick={() => setDialog({ type: "contact" })}>
              halo@tobaescape.example
            </Action>
            {["Instagram", "YouTube"].map((id) => (
              <Action
                key={id}
                className="menulink"
                action="social"
                valueId={id}
                onClick={() => setDialog({ type: "social", id })}
              >
                {id}
              </Action>
            ))}
          </div>
        </div>
        <div className="legal">
          <span>© Toba Escape · {l("Konsep pariwisata", "Travel design concept")}</span>
          <div className="inline">
            <Action className="menulink" action="menu" onClick={() => setDialog({ type: "menu" })}>
              {l("Peta situs", "Site map")}
            </Action>
            <Action className="menulink" action="credits" onClick={() => setDialog({ type: "credits" })}>
              {l("Kredit foto", "Photo credits")}
            </Action>
            <TravelLink href="/system">{l("Sistem desain", "Design system")}</TravelLink>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { l, language, trip, updateTrip, setDialog } = useTravel();
  const [, segment, id] = pathname.split("/");
  const page = segment || "home";
  const [hash, setHash] = useState("");
  const bookingHref = "/booking/" + (page === "booking" ? id : trip.lastTour);
  const related = page === "detail" ? offerFor(getPlace(id)) : null;
  useEffect(() => {
    const sync = () => {
      setHash(location.hash);
      setDialog(null);
      const legacy = oldRoute(location.hash);
      if (legacy) {
        const [path, section] = legacy.split("#");
        router.replace(path + location.search + (section ? "#" + section : ""));
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, [pathname, router, setDialog]);
  useEffect(() => {
    document.body.classList.toggle("with-sticky", page === "detail");
    if (page === "booking") updateTrip({ lastTour: getTour(id).id });
  }, [id, page, updateTrip]);
  const place = getPlace(id);
  const titles: Record<string, string> = {
    home: l("Panduan Danau Toba", "A guide to Lake Toba"),
    packages: l("Koleksi perjalanan", "Trip collection"),
    booking: "Booking",
    system: l("Sistem desain", "Design system"),
    detail: l(place.name, place.en),
  };

  return (
    <>
      <title>{(titles[page] ?? "Toba Escape") + " · Toba Escape"}</title>
      <a
        className="skip"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          const main = document.getElementById("main");
          main?.focus({ preventScroll: true });
          main?.scrollIntoView({ behavior: "instant" });
        }}
      >
        Lewati ke konten / Skip to content
      </a>
      <div id="app">
        <Header page={page} bookingHref={bookingHref} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Newsletter key={pathname} />
        <Footer />
        {related && (
          <div className="stickybook">
            <div>
              <small>{language === "id" ? "Mulai dari" : "From"}</small>
              <strong>{rupiah(related.price)}</strong>
            </div>
            <TravelLink href={"/booking/" + related.id} className="btn" icon="arrow-right">
              {language === "id" ? "Pesan paket" : "Book tour"}
            </TravelLink>
          </div>
        )}
        <BottomNav page={page} hash={hash} bookingHref={bookingHref} />
      </div>
      <TravelDialog />
    </>
  );
}
