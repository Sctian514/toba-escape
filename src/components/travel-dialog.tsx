"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { credits } from "@/data/assets";
import { activities, foods, galleryItems, stories } from "@/data/travel";
import { navigation } from "@/lib/travel";
import { type DialogContent, useTravel } from "./travel-context";
import { IconButton, Photo, TravelLink } from "./ui";

const uniqueCredits = Object.entries(credits).filter(
  ([, credit], index, all) => all.findIndex(([, other]) => other[1] === credit[1]) === index,
);

function External({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener">
      {children}
    </a>
  );
}

function Credits() {
  const { l } = useTravel();
  return (
    <>
      <p>
        {l(
          "Foto dipotong mengikuti bingkai. Foto aktivitas, penginapan dan potret wisatawan bersifat ilustratif.",
          "Photographs are cropped to fit. Activity, lodging and traveller portraits are illustrative.",
        )}
      </p>
      <ul className="srclist">
        {uniqueCredits.map(([id, [author, source, license]]) => (
          <li key={id}>
            <b>{author}</b> · <External href={source}>{id}</External> ·{" "}
            <External href={license}>{l("Sumber/lisensi", "Source/licence")}</External>
          </li>
        ))}
        <li>
          Lucide · ISC · <External href="https://lucide.dev/license">lucide.dev</External>
        </li>
        <li>
          Natural Earth · <External href="https://www.naturalearthdata.com/">Peta 1:10m</External>
        </li>
        <li>
          Data danau ·{" "}
          <External href="https://documents1.worldbank.org/curated/en/899651564470684307/pdf/Improving-the-Water-Quality-of-Lake-Toba-Indonesia.pdf">
            World Bank
          </External>{" "}
          ·{" "}
          <External href="https://www.indonesia.travel/gb/en/destination/sumatra/north-sumatra/lake-toba-the-wonder-of-the-lake-in-north-sumatra0">
            Indonesia Travel
          </External>
        </li>
        <li>
          Musim ·{" "}
          <External href="https://www.indonesia.travel/gb/en/travel-ideas/adventure/pertama-ke-danau-toba-5-wisata-danau-toba-yang-menarik-ini-wajib-kamu-kunjungi">
            Indonesia Travel
          </External>
        </li>
        <li>
          Jarak ke Parapat ·{" "}
          <External href="https://bpodt.kemenpar.go.id/storage/2025/07/1.LAPORAN_RSBA_BPODT_2021-2025_FINALv3.pdf">
            BPODT
          </External>{" "}
          ·{" "}
          <External href="https://www.rome2rio.com/s/Kualanamu-International-Airport-Station/Parapat">
            Rome2Rio
          </External>
        </li>
      </ul>
    </>
  );
}

function Figure({ photo, title, description }: { photo: string | null; title: string; description: string }) {
  return (
    <>
      {photo && (
        <figure>
          <Photo id={photo} alt={title} eager />
        </figure>
      )}
      <p className="lede">{description}</p>
    </>
  );
}

function DialogBody({ content, move }: { content: DialogContent; move: (direction: number) => void }) {
  const { l, t, setDialog } = useTravel();
  let title: string, body: ReactNode;
  switch (content.type) {
    case "activity": {
      const activity = activities[content.id];
      title = t(activity.title);
      body = (
        <>
          <Figure photo={activity.pic} title={title} description={t(activity.story)} />
          <TravelLink className="btn" href="/packages/paket" icon="arrow-right">
            {l("Lihat paket wisata", "Explore tours")}
          </TravelLink>
        </>
      );
      break;
    }
    case "story": {
      const [label, photo, description] = stories[content.index];
      title = t(label);
      body = <Figure photo={photo} title={title} description={t(description)} />;
      break;
    }
    case "food": {
      const [photo, label, , description] = foods[content.index];
      title = t(label);
      body = <Figure photo={photo} title={title} description={t(description)} />;
      break;
    }
    case "gallery": {
      const [photo, caption] = galleryItems[content.index];
      title = t(caption);
      body = (
        <>
          <figure>
            <Photo id={photo} alt={title} eager />
          </figure>
          <div className="dlgnav">
            <IconButton
              action="gal-move"
              valueId="-1"
              icon="chevron-left"
              label={l("Foto sebelumnya", "Previous photo")}
              onClick={() => move(-1)}
            />
            <span>
              {content.index + 1} / {galleryItems.length}
            </span>
            <IconButton
              action="gal-move"
              valueId="1"
              icon="chevron-right"
              label={l("Foto berikutnya", "Next photo")}
              onClick={() => move(1)}
            />
          </div>
        </>
      );
      break;
    }
    case "credits":
      title = l("Kredit & sumber", "Credits & sources");
      body = <Credits />;
      break;
    case "menu":
      title = l("Menu perjalanan", "Travel menu");
      body = (
        <nav>
          {navigation.map(([id, en, href]) => (
            <TravelLink key={href} href={href}>
              {l(id, en)}
            </TravelLink>
          ))}
          <TravelLink href="/#itinerary">Itinerary</TravelLink>
          <TravelLink href="/system">{l("Sistem desain", "Design system")}</TravelLink>
        </nav>
      );
      break;
    case "contact":
      title = l("Kontak Toba Escape", "Contact Toba Escape");
      body = (
        <p className="lede">
          {l(
            "Alamat kontak dalam rancangan ini adalah halo@tobaescape.example.",
            "The contact address in this prototype is halo@tobaescape.example.",
          )}
        </p>
      );
      break;
    case "social":
      title = content.id;
      body = (
        <p className="lede">
          {l(
            "Kanal " + title + " Toba Escape akan ditautkan ketika situs diluncurkan.",
            "The Toba Escape " + title + " channel will be linked at launch.",
          )}
        </p>
      );
      break;
  }
  return (
    <div className="dlgbody">
      <div className="dlghead">
        <h2 id="dialogtitle">{title}</h2>
        <IconButton action="close" icon="x" label={l("Tutup", "Close")} onClick={() => setDialog(null)} />
      </div>
      {body}
    </div>
  );
}

export function TravelDialog() {
  const { dialog, setDialog } = useTravel();
  const ref = useRef<HTMLDialogElement>(null);
  const open = !!dialog;
  useEffect(() => {
    const element = ref.current;
    if (open && element && !element.open) {
      element.showModal();
      element.querySelector<HTMLElement>("[data-act=close]")?.focus({ preventScroll: true });
    } else if (!open && element?.open) element.close();
  }, [open]);
  function move(direction: number) {
    setDialog((current) =>
      current?.type === "gallery"
        ? { type: "gallery", index: (current.index + direction + galleryItems.length) % galleryItems.length }
        : current,
    );
  }
  return (
    <dialog
      id="sheets"
      ref={ref}
      aria-labelledby="dialogtitle"
      onClose={() => {
        if (!ref.current?.open) setDialog(null);
      }}
      onKeyDown={(event) => {
        if (dialog?.type !== "gallery") return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        )
          setDialog(null);
      }}
    >
      {dialog && <DialogBody content={dialog} move={move} />}
    </dialog>
  );
}
