export type Translation = readonly [string, string];
export type Language = "id" | "en";
export type TourKind = "paket" | "inap";
export type Category = "alam" | "budaya" | "danau";
export type PlanDays = 2 | 3 | 4;

export interface Place {
  id: string;
  name: string;
  en: string;
  area: Translation;
  cat: Category;
  loc: string;
  coords: [number, number];
  intro: Translation;
  acts: string[];
}

export interface Activity {
  pic: string;
  icon: string;
  title: Translation;
  place: Translation;
  story: Translation;
}

export interface Tour {
  id: string;
  kind: TourKind;
  pic: string;
  name: Translation;
  tag: Translation;
  days?: number;
  price: number;
  rate: string;
  route: Translation;
  places: string[];
}

export type Food = [photo: string | null, name: Translation, category: Translation, description: Translation];
export type CaptionedPhoto = [photo: string, caption: Translation];
export type Story = [title: Translation, photo: string, description: Translation];
export type ItineraryDay = [titleId: string, titleEn: string, descriptionId: string, descriptionEn: string];
