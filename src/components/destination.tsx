"use client";

import { useRouter } from "next/navigation";
import type { Place } from "@/data/model";
import { durationLabel, offerFor, rupiah } from "@/lib/travel";
import { useTravel } from "./travel-context";
import { Action, ActivityTile, Crumb, Icon, Photo, SectionHead, TravelLink } from "./ui";

export function Destination({ place }: { place: Place }) {
  const { l, t, updateTrip } = useTravel();
  const router = useRouter();
  const name = l(place.name, place.en);
  const offer = offerFor(place);
  return (
    <div className="inner">
      <section className="inner-hero">
        <Photo id={place.id} alt={name} className="cover-fill" eager />
        <div className="shade" />
        <div className="shell">
          <Crumb current={name} inverse />
          <div className="kicker">{t(place.area)}</div>
          <h1>{name}</h1>
          <div className="inline">
            <span className="light-tag">
              <Icon name="map-pin" />
              {place.loc}
            </span>
            <span className="light-tag">
              <Icon name="compass" />
              {l("Sumatera Utara", "North Sumatra")}
            </span>
          </div>
        </div>
      </section>
      <section className="section shell split-layout">
        <div>
          <div className="kicker">{l("Catatan destinasi", "Destination notes")}</div>
          <h2>
            {l("Mengenal ", "Meet ")}
            {name}
          </h2>
          <p className="lede">{t(place.intro)}</p>
          <ul className="facts">
            <li>
              <Icon name="clock" />
              {l("Luangkan setengah hari", "Allow half a day")}
            </li>
            <li>
              <Icon name="camera" />
              {l("Bawa kamera", "Bring a camera")}
            </li>
          </ul>
        </div>
        <aside className="asidecard">
          <div className="micro">{l("Paket terkait", "Related tour")}</div>
          <h3>{t(offer.name)}</h3>
          <div className="side-row">
            <span>{durationLabel(offer.days!)}</span>
            <b>
              {rupiah(offer.price)} / {l("orang", "person")}
            </b>
          </div>
          <TravelLink href={"/booking/" + offer.id} className="btn" icon="arrow-up-right">
            {l("Pesan paket ini", "Book this tour")}
          </TravelLink>
        </aside>
      </section>
      <section className="section wash">
        <div className="shell">
          <SectionHead
            kicker={l("Saat berkunjung", "While you are here")}
            title={l("Yang bisa dilakukan", "Things to do")}
          />
          <div className="detail-acts">
            {place.acts.map((id, i) => (
              <ActivityTile key={id} id={id} index={i + 1} />
            ))}
          </div>
        </div>
      </section>
      <section className="section shell twocol">
        <div>
          <div className="kicker">{l("Akses perjalanan", "Getting there")}</div>
          <h2>
            {l("Menuju ", "Getting to ")}
            {name}
          </h2>
          <p className="lede my-[16px]!">
            {l(
              "Gunakan peta untuk membandingkan jarak dari Bandara Silangit dan Kualanamu. Untuk tujuan di Samosir, periksa jadwal feri atau pilih jalur darat melalui Tele.",
              "Use the map to compare distances from Silangit and Kualanamu airports. For island destinations, check ferry times or take the road via Tele.",
            )}
          </p>
          <Action
            className="text-link"
            action="locate"
            valueId={place.id}
            icon="map-pin"
            onClick={() => {
              updateTrip({ mapCategory: "all", mapPlace: place.id });
              router.push("/#peta");
            }}
          >
            {l("Lihat di peta", "Show on map")}
          </Action>
        </div>
        <div className="asidecard">
          <h3>{l("Sebelum berangkat", "Before you go")}</h3>
          <p>
            {l(
              "Kenakan alas kaki nyaman, isi botol minum, dan bawa kembali sampahmu. Minta izin sebelum memotret orang atau upacara adat.",
              "Wear comfortable shoes, refill your water bottle and take your litter back. Ask before photographing people or ceremonies.",
            )}
          </p>
        </div>
      </section>
    </div>
  );
}
