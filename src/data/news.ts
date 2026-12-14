import raw from "./news.json";

// Las noticias se generan con `node scripts/fetch-news.mjs` (ver scripts/fetch-news.mjs).
// Guardamos solo titular, enlace, fuente y fecha: el lector siempre va al sitio original.

export const categories = [
  "Astronomía",
  "Biología",
  "Física",
  "Salud",
  "Tecnología",
  "Clima",
  "Ciencia",
] as const;
export type Category = (typeof categories)[number];

export const sources = ["BioBioChile", "La Tercera", "Emol"] as const;
export type Source = (typeof sources)[number];

export interface NewsItem {
  title: string;
  url: string;
  source: Source;
  date: string; // YYYY-MM-DD
  category: Category;
  summary?: string;
}

export const news = raw.items as NewsItem[];
export const generatedAt = raw.generatedAt;

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("es", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

// Espectro: cada disciplina tiene un color (variable CSS) y una "longitud de onda" decorativa.
export const spectrum: Record<Category, { color: string; nm: string; blurb: string }> = {
  Astronomía: {
    color: "var(--spec-astronomia)",
    nm: "400 nm",
    blurb: "Galaxias, planetas y misiones",
  },
  Física: { color: "var(--spec-fisica)", nm: "470 nm", blurb: "Materia, energía y lo cuántico" },
  Clima: { color: "var(--spec-clima)", nm: "500 nm", blurb: "Océanos, hielo y ecosistemas" },
  Biología: { color: "var(--spec-biologia)", nm: "530 nm", blurb: "Especies, genes y evolución" },
  Tecnología: { color: "var(--spec-tecnologia)", nm: "590 nm", blurb: "IA, robots y dispositivos" },
  Salud: { color: "var(--spec-salud)", nm: "650 nm", blurb: "Cuerpo, mente y medicina" },
  Ciencia: { color: "var(--spec-ciencia)", nm: "—", blurb: "Ciencia en general" },
};

/** Categorías con tarjeta propia, en orden de longitud de onda (de violeta a rojo). */
export const spectrumCategories: Category[] = [
  "Astronomía",
  "Física",
  "Clima",
  "Biología",
  "Tecnología",
  "Salud",
];
