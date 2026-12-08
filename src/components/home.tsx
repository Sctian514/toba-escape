"use client";

import { useEffect } from "react";
import type { PlanDays } from "@/data/model";
import { activities, foods, galleryItems, itineraries, stories, tours } from "@/data/travel";
import { durationLabel } from "@/lib/travel";
import { useTravel } from "./travel-context";
import { Action, ActivityTile, Icon, KindPills, Photo, Pills, SectionHead, TourCard, TravelLink } from "./ui";
import { FeaturedDestinations, Hero, RailControls, Stats } from "./home-hero";
import { DestinationMap } from "./destination-map";

function Activities() {
  const { l } = useTravel();
  return (
    <section id="aktivitas" className="section wash">
      <div className="shell reveal">
        <SectionHead
          kicker={l("Pengalaman & aktivitas", "Experiences & activities")}
          title={l("Di luar tepian danau", "Beyond the shoreline")}
        />
        <div className="bento">
          {Object.keys(activities).map((id, index) => (
            <ActivityTile key={id} id={id} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Culture() {
  const { l, t, setDialog } = useTravel();
  return (
    <section id="budaya" className="section culture">
      <div className="shell culture-grid reveal">
        <div className="culture-art">
          <figure>
            <Photo id="bolon" alt={l("Atap melengkung rumah Bolon", "Curved roof of a Bolon house")} />
          </figure>
          <figure className="weave">
            <Photo id="ulos" alt={l("Penenun dan kain ulos", "Weaver and ulos textile")} />
          </figure>
        </div>
        <div>
          <div className="kicker">{l("Budaya Batak", "Batak culture")}</div>
          <h2>
            {l("Cerita yang hidup", "Stories that live")}
            <br />
            <em>{l("di setiap huta.", "in every huta.")}</em>
          </h2>
          <p className="lede">
            {l(
              "Huta adalah kampung. Di Samosir, cerita keluarga hadir pada ukiran rumah, helai ulos, dan langkah Tor-tor yang diiringi gondang.",
              "Huta means village. On Samosir, families tell their stories through carved houses, woven ulos and Tor-tor steps set to gondang music.",
            )}
          </p>
          <div className="storylinks">
            {stories.map(([title], index) => (
              <Action
                key={index}
                action="story"
                valueId={index}
                icon="arrow-up-right"
                onClick={() => setDialog({ type: "story", index })}
              >
                {t(title)}
              </Action>
            ))}
          </div>
          <div className="ornament" aria-hidden="true">
            {Array.from({ length: 11 }, (_, i) => (
              <i key={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Cuisine() {
  const { l, t, setDialog } = useTravel();
  return (
    <section id="kuliner" className="section shell reveal">
      <SectionHead
        kicker={l("Kuliner khas", "Local food")}
        title={l("Dari dapur Batak", "From the Batak kitchen")}
      >
        <RailControls id="food-rail" label={l("Kuliner", "Food")} />
      </SectionHead>
      <div className="rail" id="food-rail">
        {foods.map(([photo, name, category, description], index) => (
          <Action
            key={index}
            className="food-card"
            action="food"
            valueId={index}
            onClick={() => setDialog({ type: "food", index })}
          >
            {photo ? (
              <Photo id={photo} alt={t(name)} />
            ) : (
              <div className="food-tile">
                <Icon name="fish" />
              </div>
            )}
            <span className="micro">{t(category)}</span>
            <h3>{t(name)}</h3>
            <p>{t(description)}</p>
          </Action>
        ))}
      </div>
    </section>
  );
}

function HomeTours() {
  const { l, trip, updateTrip } = useTravel();
  return (
    <section id="paket" className="section wash">
      <div className="shell reveal">
        <SectionHead
          kicker={l("Menginap & bepergian", "Stays & tours")}
          title={l("Pilihan untuk perjalananmu", "For your trip")}
        />
        <div className="filterbar">
          <KindPills
            selected={trip.homeType}
            action="home-type"
            onSelect={(homeType) => updateTrip({ homeType })}
          />
          <TravelLink href={"/packages/" + trip.homeType} className="text-link" icon="arrow-right">
            {l("Lihat semua", "View all")}
          </TravelLink>
        </div>
        <div className="tour-grid" id="home-tours">
          {tours
            .filter((t) => t.kind === trip.homeType)
            .map((offer) => (
              <TourCard key={offer.id} offer={offer} />
            ))}
        </div>
        <p className="smallnote mt-[14px]!">
          {l("Contoh harga dan rating untuk simulasi.", "Sample prices and ratings for this prototype.")}
        </p>
      </div>
    </section>
  );
}

function Planner() {
  const { l, trip, updateTrip } = useTravel();
  return (
    <section id="itinerary" className="section wash">
      <div className="shell planner-layout reveal">
        <div>
          <div className="kicker">Itinerary planner</div>
          <h2>
            {l("Berapa lama", "How long")}
            <br />
            <em>{l("di Toba?", "in Toba?")}</em>
          </h2>
          <p className="lede mt-[16px]! mb-[22px]!">
            {l(
              "Pilih durasi untuk menyusun hari-harimu di sekitar danau.",
              "Choose your duration to build a day-by-day route around the lake.",
            )}
          </p>
          <div id="plan-pills">
            <Pills<PlanDays>
              options={([2, 3, 4] as const).map((n) => [n, durationLabel(n)])}
              action="plan"
              selected={trip.plan}
              onSelect={(plan) => updateTrip({ plan })}
            />
          </div>
        </div>
        <div className="planbox" aria-live="polite" id="plan-days">
          {itineraries[trip.plan].map(([id, en, textId, textEn], i) => (
            <div className="dayrow" key={id}>
              <span className="daynum">0{i + 1}</span>
              <div>
                <h4>{l(id, en)}</h4>
                <p>{l(textId, textEn)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const reviews = [
  [
    "guest1",
    "Nadia R.",
    "Bandung",
    "“Pagi di Holbung jadi bagian yang paling saya ingat. Dari atas, danau kelihatan seperti laut.”",
    "“I still think about that morning on Holbung. From up there, the lake looked like the sea.”",
  ],
  [
    "guest2",
    "Adrian P.",
    "Medan",
    "“Berjalan di Tomok bersama pemandu membuat ukiran yang saya lihat punya cerita.”",
    "“Walking through Tomok with a guide gave the carvings a story I would have missed.”",
  ],
] as const;

function Testimonials() {
  const { l } = useTravel();
  return (
    <section className="section shell reveal">
      <SectionHead
        kicker={l("Cerita wisatawan", "Traveller stories")}
        title={l("Pulang membawa cerita", "Stories to take home")}
      />
      <div className="quotegrid">
        {reviews.map(([photo, name, city, id, en]) => (
          <article className="quotecard" key={photo}>
            <div className="stars" aria-label={l("5 dari 5 bintang", "5 out of 5 stars")}>
              {Array.from({ length: 5 }, (_, i) => (
                <Icon name="star" key={i} />
              ))}
            </div>
            <blockquote>{l(id, en)}</blockquote>
            <div className="author">
              <Photo id={photo} alt={l("Potret ilustrasi", "Illustrative portrait")} />
              <span>
                {name}
                <small>
                  {city} · {l("Testimoni ilustrasi", "Illustrative review")}
                </small>
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Gallery() {
  const { l, t, setDialog } = useTravel();
  return (
    <section id="galeri" className="section shell reveal" style={{ borderTop: "1px solid var(--line)" }}>
      <SectionHead
        kicker={l("Galeri foto", "Photo gallery")}
        title={l("Toba dalam bingkai", "Toba in frames")}
      />
      <div className="gallery">
        {galleryItems.map(([photo, caption], index) => (
          <Action
            key={photo}
            className="gallery-photo"
            action="gallery"
            valueId={index}
            aria-label={l("Perbesar", "Enlarge") + " · " + t(caption)}
            onClick={() => setDialog({ type: "gallery", index })}
          >
            <Photo id={photo} alt={t(caption)} />
            <span className="photo-action">
              <Icon name="expand" />
            </span>
          </Action>
        ))}
      </div>
    </section>
  );
}

function Weather() {
  const { l } = useTravel();
  return (
    <section className="weather">
      <div className="shell">
        <div className="reading">
          <Icon name="cloud-sun" />
          <div>
            <span className="micro">{l("Cuaca ilustrasi · Tuktuk", "Sample weather · Tuktuk")}</span>
            <br />
            <strong>24°C</strong>
          </div>
        </div>
        <div>
          <strong>{l("Waktu terbaik berkunjung", "Best time to visit")}</strong>
          <p>
            {l(
              "Mei–September biasanya lebih cerah. Siapkan lapisan hangat untuk pagi di bukit.",
              "May–September is generally clearer. Pack a warm layer for early starts on the hills.",
            )}
          </p>
        </div>
      </div>
    </section>
  );
}

export function Home() {
  const { capture } = useTravel();
  useEffect(() => {
    if (capture || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const elements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.remove("waiting");
            observer.unobserve(entry.target);
          }
      },
      { threshold: 0.025 },
    );
    for (const el of elements) {
      if (el.getBoundingClientRect().top > innerHeight + 60) el.classList.add("waiting");
      observer.observe(el);
    }
    return () => {
      observer.disconnect();
      elements.forEach((el) => el.classList.remove("waiting"));
    };
  }, [capture]);
  return (
    <>
      <Hero />
      <Stats />
      <FeaturedDestinations />
      <Activities />
      <Culture />
      <Cuisine />
      <HomeTours />
      <DestinationMap />
      <Planner />
      <Testimonials />
      <Gallery />
      <Weather />
    </>
  );
}
