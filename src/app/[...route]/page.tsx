import { notFound } from "next/navigation";
import { Booking } from "@/components/booking";
import { Catalogue } from "@/components/catalogue";
import { DesignSystem } from "@/components/design-system";
import { Destination } from "@/components/destination";
import { places, tours } from "@/data/travel";

type Props = { params: Promise<{ route: string[] }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { route: ["system"] },
    ...places.map((p) => ({ route: ["detail", p.id] })),
    ...["paket", "inap"].map((kind) => ({ route: ["packages", kind] })),
    ...tours.map((offer) => ({ route: ["booking", offer.id] })),
  ];
}

export default async function TravelPage({ params }: Props) {
  const {
    route: [page, id],
  } = await params;
  switch (page) {
    case "detail": {
      const place = places.find((item) => item.id === id);
      if (place) return <Destination place={place} />;
      break;
    }
    case "booking": {
      const offer = tours.find((item) => item.id === id);
      if (offer) return <Booking key={offer.id} offer={offer} />;
      break;
    }
    case "packages":
      if (id === "inap" || id === "paket") return <Catalogue kind={id} />;
      break;
    case "system":
      return <DesignSystem />;
  }
  notFound();
}
