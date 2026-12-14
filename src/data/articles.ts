// Contenido de EJEMPLO para maquetar el portal. No son noticias reales.
// Cuando haya una fuente real (CMS, base de datos), se reemplaza este archivo.

export type Category = "Astronomía" | "Biología" | "Física" | "Salud" | "Tecnología" | "Clima";

export const categories: Category[] = [
  "Astronomía",
  "Biología",
  "Física",
  "Salud",
  "Tecnología",
  "Clima",
];

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: Category;
  author: string;
  date: string; // ISO
  readMinutes: number;
  body: string[];
  featured?: boolean;
}

export const articles: Article[] = [
  {
    slug: "telescopio-detecta-atmosfera-exoplaneta",
    title: "Un telescopio detecta señales de atmósfera en un exoplaneta rocoso",
    excerpt:
      "El análisis de la luz de una estrella lejana sugiere una capa de gases alrededor de un planeta similar a la Tierra.",
    category: "Astronomía",
    author: "Equipo de ejemplo",
    date: "2026-12-12",
    readMinutes: 5,
    featured: true,
    body: [
      "Este es un texto de ejemplo para maquetar la página de detalle. Aquí iría el primer párrafo de la noticia, con el dato principal y el contexto.",
      "Un segundo párrafo desarrollaría el hallazgo: cómo se midió, qué instrumentos se usaron y qué dicen las personas expertas independientes.",
      "El cierre suele explicar qué viene después y qué preguntas quedan abiertas para futuras investigaciones.",
    ],
  },
  {
    slug: "coral-resistente-calor-oceano",
    title: "Descubren corales que resisten el calentamiento del océano",
    excerpt:
      "Un equipo identifica colonias que sobreviven a temperaturas récord y podrían ayudar a restaurar arrecifes dañados.",
    category: "Biología",
    author: "Equipo de ejemplo",
    date: "2026-12-11",
    readMinutes: 4,
    body: [
      "Texto de ejemplo. Aquí se describiría el estudio, el lugar donde se realizó y el tipo de coral analizado.",
      "Se explicaría por qué algunas colonias toleran mejor el calor y qué significa para la conservación marina.",
    ],
  },
  {
    slug: "experimento-cuantico-nuevo-record",
    title: "Un experimento cuántico bate un nuevo récord de estabilidad",
    excerpt:
      "Los investigadores mantuvieron un sistema cuántico estable durante más tiempo que en intentos anteriores.",
    category: "Física",
    author: "Equipo de ejemplo",
    date: "2026-12-10",
    readMinutes: 6,
    body: [
      "Texto de ejemplo sobre el experimento y su importancia para la computación cuántica.",
      "Aquí se detallaría la metodología y las limitaciones del resultado, sin exagerar su alcance.",
    ],
  },
  {
    slug: "sueno-y-memoria-estudio",
    title: "Dormir bien consolida la memoria: lo que muestra un nuevo estudio",
    excerpt:
      "Un análisis con voluntarios relaciona las fases profundas del sueño con la capacidad de recordar lo aprendido.",
    category: "Salud",
    author: "Equipo de ejemplo",
    date: "2026-12-09",
    readMinutes: 4,
    body: [
      "Texto de ejemplo. Se presentaría el diseño del estudio y el tamaño de la muestra.",
      "Se incluirían recomendaciones prácticas basadas en la evidencia, con la cautela correspondiente.",
    ],
  },
  {
    slug: "ia-ayuda-leer-fosiles",
    title: "La inteligencia artificial ayuda a clasificar fósiles en minutos",
    excerpt:
      "Un sistema entrenado con miles de imágenes acelera un trabajo que antes llevaba semanas.",
    category: "Tecnología",
    author: "Equipo de ejemplo",
    date: "2026-12-08",
    readMinutes: 5,
    body: [
      "Texto de ejemplo sobre cómo funciona la herramienta y qué problemas resuelve.",
      "Se comentarían los errores posibles y por qué la revisión humana sigue siendo necesaria.",
    ],
  },
  {
    slug: "glaciares-perdida-hielo-informe",
    title: "Informe: los glaciares pierden hielo más rápido de lo previsto",
    excerpt:
      "Nuevas mediciones por satélite muestran un ritmo de deshielo mayor al de las proyecciones anteriores.",
    category: "Clima",
    author: "Equipo de ejemplo",
    date: "2026-12-07",
    readMinutes: 6,
    body: [
      "Texto de ejemplo. Se citaría la fuente de los datos y el periodo analizado.",
      "Se explicarían las consecuencias para el nivel del mar y las comunidades cercanas.",
    ],
  },
  {
    slug: "agujero-negro-ritmo-inesperado",
    title: "Un agujero negro 'late' con un ritmo que los modelos no explican",
    excerpt:
      "Observaciones en rayos X muestran pulsos regulares que desafían las teorías actuales.",
    category: "Astronomía",
    author: "Equipo de ejemplo",
    date: "2026-12-05",
    readMinutes: 5,
    body: [
      "Texto de ejemplo sobre la observación y las hipótesis para explicarla.",
      "Se mencionarían las próximas campañas de observación para confirmar el fenómeno.",
    ],
  },
  {
    slug: "bacterias-intestino-defensas",
    title: "Bacterias del intestino y defensas: una relación más estrecha de lo pensado",
    excerpt: "El estudio vincula la diversidad del microbioma con la respuesta del sistema inmune.",
    category: "Biología",
    author: "Equipo de ejemplo",
    date: "2026-12-03",
    readMinutes: 4,
    body: [
      "Texto de ejemplo. Aquí se explicaría qué es el microbioma y cómo se midió su efecto.",
      "Se aclararía qué conclusiones son sólidas y cuáles requieren más investigación.",
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("es", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

// Degradados por categoría: sirven de "portada" sin depender de imágenes externas.
export const categoryGradient: Record<Category, string> = {
  Astronomía: "from-indigo-900 via-blue-800 to-violet-700",
  Biología: "from-emerald-800 via-teal-700 to-lime-600",
  Física: "from-sky-900 via-blue-700 to-cyan-500",
  Salud: "from-rose-800 via-pink-700 to-orange-500",
  Tecnología: "from-slate-900 via-slate-700 to-blue-600",
  Clima: "from-cyan-800 via-sky-600 to-emerald-500",
};
