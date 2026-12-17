import type { Locale } from "./i18n";

export type SeriesId = "windows" | "studio";

export type Painting = {
  slug: string;
  year: number;
  widthCm: number;
  heightCm: number;
  priceEur: number;
  status: "available" | "sold";
  series: SeriesId;
  image: string;
  sample: true;
  title: Record<Locale, string>;
  note: Record<Locale, string>;
};

export const paintings: Painting[] = [
  {
    slug: "exemple-fenetre-ocre",
    year: 2024,
    widthCm: 80,
    heightCm: 100,
    priceEur: 1800,
    status: "available",
    series: "windows",
    image: "/paintings/fenetre-ocre.svg",
    sample: true,
    title: {
      fr: "Fenêtre ocre",
      en: "Ochre window",
      ar: "نافذة مُغرّة",
    },
    note: {
      fr: "Exemple. Une ouverture chaude, posée en couches épaisses.",
      en: "Sample. A warm opening, laid in thick layers.",
      ar: "نموذج. فتحة دافئة، موضوعة بطبقات كثيفة.",
    },
  },
  {
    slug: "exemple-nuit-bleue",
    year: 2023,
    widthCm: 60,
    heightCm: 80,
    priceEur: 1400,
    status: "sold",
    series: "windows",
    image: "/paintings/nuit-bleue.svg",
    sample: true,
    title: { fr: "Nuit bleue", en: "Blue night", ar: "ليل أزرق" },
    note: {
      fr: "Exemple. Un bleu profond, déjà vendu.",
      en: "Sample. A deep blue, already sold.",
      ar: "نموذج. أزرق عميق، مُباع.",
    },
  },
  {
    slug: "exemple-jardin",
    year: 2024,
    widthCm: 50,
    heightCm: 70,
    priceEur: 980,
    status: "available",
    series: "studio",
    image: "/paintings/jardin.svg",
    sample: true,
    title: { fr: "Jardin", en: "Garden", ar: "حديقة" },
    note: {
      fr: "Exemple. Verts et ocre, vus depuis l’atelier.",
      en: "Sample. Greens and ochre, seen from the studio.",
      ar: "نموذج. خضار ومُغرة، من المرسم.",
    },
  },
  {
    slug: "exemple-silence",
    year: 2022,
    widthCm: 100,
    heightCm: 80,
    priceEur: 2200,
    status: "available",
    series: "studio",
    image: "/paintings/silence.svg",
    sample: true,
    title: { fr: "Silence", en: "Silence", ar: "صمت" },
    note: {
      fr: "Exemple. Une grande toile claire, presque vide.",
      en: "Sample. A large pale canvas, almost empty.",
      ar: "نموذج. لوحة كبيرة فاتحة، شبه فارغة.",
    },
  },
  {
    slug: "exemple-rivage",
    year: 2023,
    widthCm: 40,
    heightCm: 50,
    priceEur: 720,
    status: "sold",
    series: "windows",
    image: "/paintings/rivage.svg",
    sample: true,
    title: { fr: "Rivage", en: "Shore", ar: "شاطئ" },
    note: {
      fr: "Exemple. Une bande d’horizon, vendue.",
      en: "Sample. A strip of horizon, sold.",
      ar: "نموذج. شريط أفق، مُباع.",
    },
  },
  {
    slug: "exemple-lumiere",
    year: 2025,
    widthCm: 70,
    heightCm: 90,
    priceEur: 1600,
    status: "available",
    series: "studio",
    image: "/paintings/lumiere.svg",
    sample: true,
    title: { fr: "Lumière", en: "Light", ar: "ضوء" },
    note: {
      fr: "Exemple. Une lumière jaune posée sur un fond sourd.",
      en: "Sample. A yellow light set on a muted ground.",
      ar: "نموذج. ضوء أصفر على أرضية هادئة.",
    },
  },
];

export function getPainting(slug: string): Painting | undefined {
  return paintings.find((painting) => painting.slug === slug);
}

export function formatPrice(euros: number, locale: Locale): string {
  const tag = locale === "ar" ? "ar" : locale === "en" ? "en" : "fr";
  return new Intl.NumberFormat(tag, {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(euros);
}

export function formatSize(painting: Painting): string {
  return `${painting.widthCm} × ${painting.heightCm} cm`;
}
