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

// Degradados por categoría: sirven de "portada" sin copiar imágenes de los medios.
export const categoryGradient: Record<Category, string> = {
  Astronomía: "from-indigo-900 via-blue-800 to-violet-700",
  Biología: "from-emerald-800 via-teal-700 to-lime-600",
  Física: "from-sky-900 via-blue-700 to-cyan-500",
  Salud: "from-rose-800 via-pink-700 to-orange-500",
  Tecnología: "from-slate-900 via-slate-700 to-blue-600",
  Clima: "from-cyan-800 via-sky-600 to-emerald-500",
  Ciencia: "from-blue-950 via-blue-700 to-sky-500",
};
