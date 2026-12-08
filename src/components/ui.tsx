"use client";

import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { icons, photos } from "@/data/assets";
import { activities } from "@/data/travel";
import type { Tour, TourKind } from "@/data/model";
import { durationLabel, rupiah } from "@/lib/travel";
import { useTravel } from "./travel-context";

export function Icon({ name }: { name: string }) {
  // The path markup comes only from the bundled, original icon artwork.
  return (
    <svg
      className="ico"
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      dangerouslySetInnerHTML={{ __html: icons[name] ?? icons.compass }}
    />
  );
}

export function Photo({
  id,
  alt,
  className,
  eager = false,
}: {
  id: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <img
      data-pic={id}
      className={className}
      src={photos[id]}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={eager ? "high" : undefined}
    />
  );
}

export function TravelLink({
  href,
  children,
  className,
  icon,
  onClick,
  ...props
}: Omit<ComponentProps<"a">, "href"> & { href: string; icon?: string }) {
  const { setDialog } = useTravel();
  return (
    <Link
      href={href}
      className={className}
      {...props}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        setDialog(null);
        const [path, anchor] = href.split("#");
        if (path === location.pathname) {
          event.preventDefault();
          const hash = anchor ? "#" + anchor : "";
          if (hash !== location.hash) {
            history.pushState(null, "", path + location.search + hash);
            window.dispatchEvent(new HashChangeEvent("hashchange"));
          }
          if (anchor) document.getElementById(anchor)?.scrollIntoView({ behavior: "instant" });
          else window.scrollTo({ top: 0, behavior: "instant" });
        }
      }}
    >
      {children}
      {icon && <Icon name={icon} />}
    </Link>
  );
}

type ActionProps = ComponentProps<"button"> & { action: string; valueId?: string | number; icon?: string };
export function Action({ action, valueId = "", icon, children, ...props }: ActionProps) {
  return (
    <button type="button" data-act={action} data-val={valueId} {...props}>
      {children}
      {icon && <Icon name={icon} />}
    </button>
  );
}

export function IconButton({ label, className = "round", ...props }: ActionProps & { label: string }) {
  return <Action aria-label={label} title={label} className={className} {...props} />;
}

export function Pills<T extends string | number>({
  options,
  selected,
  action,
  onSelect,
}: {
  options: readonly (readonly [T, string])[];
  selected: T;
  action: string;
  onSelect: (value: T) => void;
}) {
  return (
    <div className="chips">
      {options.map(([value, label]) => (
        <Action
          key={value}
          className={"chip" + (value === selected ? " sel" : "")}
          action={action}
          valueId={value}
          aria-pressed={value === selected}
          onClick={() => onSelect(value)}
        >
          {label}
        </Action>
      ))}
    </div>
  );
}

export function KindPills({
  selected,
  action,
  onSelect,
}: {
  selected: TourKind;
  action: string;
  onSelect: (kind: TourKind) => void;
}) {
  const { l } = useTravel();
  return (
    <Pills<TourKind>
      options={[
        ["paket", l("Paket wisata", "Tour packages")],
        ["inap", l("Penginapan", "Stays")],
      ]}
      selected={selected}
      action={action}
      onSelect={onSelect}
    />
  );
}

export function SectionHead({
  kicker,
  title,
  children,
}: {
  kicker: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="sec-head">
      <div>
        <div className="kicker">{kicker}</div>
        <h2>{title}</h2>
      </div>
      {children}
    </div>
  );
}

export function Crumb({ current, inverse = false }: { current: string; inverse?: boolean }) {
  const { l } = useTravel();
  return (
    <div className={"crumb" + (inverse ? " inverse" : "")}>
      <TravelLink href="/">{l("Beranda", "Home")}</TravelLink>
      <Icon name="chevron-right" />
      <span>{current}</span>
    </div>
  );
}

export function ActivityTile({ id, index }: { id: string; index: number }) {
  const { t, setDialog } = useTravel();
  const activity = activities[id];
  return (
    <Action
      className={"tile" + (index === 0 ? " big" : index === 5 ? " wide" : "")}
      action="activity"
      valueId={id}
      onClick={() => setDialog({ type: "activity", id })}
    >
      <Photo id={activity.pic} alt={t(activity.title)} />
      <div className="card-fade" />
      <span className="float-icon">
        <Icon name={activity.icon} />
      </span>
      <span className="tile-copy">
        <span>
          <span className="micro">{t(activity.place)}</span>
          <h3>{t(activity.title)}</h3>
        </span>
      </span>
    </Action>
  );
}

export function TourCard({ offer }: { offer: Tour }) {
  const { l, t } = useTravel();
  return (
    <article className="tour-card" data-label={t(offer.name)}>
      <div className="thumb">
        <Photo id={offer.pic} alt={t(offer.name)} />
        <span className="image-pill">{offer.days ? durationLabel(offer.days) : l("Penginapan", "Stay")}</span>
      </div>
      <div className="body">
        <div className="meta-line">
          <span className="micro">{t(offer.tag)}</span>
          <span className="rate">
            <Icon name="star" />
            {offer.rate}
          </span>
        </div>
        <h3>{t(offer.name)}</h3>
        <p className="route">{t(offer.route)}</p>
        <div className="price-line">
          <div>
            <strong>{rupiah(offer.price)}</strong>
            <br />
            <small>
              / {offer.kind === "paket" ? l("orang", "person") : l("kamar / malam", "room / night")}
            </small>
          </div>
          <TravelLink href={"/booking/" + offer.id} className="btn" icon="arrow-up-right">
            {l("Pesan", "Book")}
          </TravelLink>
        </div>
      </div>
    </article>
  );
}
