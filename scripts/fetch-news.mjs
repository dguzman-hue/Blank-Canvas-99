// Indexa titulares de ciencia de BioBioChile, La Tercera y Emol.
// Uso:  node scripts/fetch-news.mjs      (necesita Node 18+)
// Resultado: src/data/news.json
//
// Solo guarda titular, enlace, fuente, fecha y (si el medio la publica en su RSS) una
// bajada corta. NO copia el texto completo ni las imágenes: el lector siempre va al
// sitio original. Respeta robots.txt de los tres medios (rutas públicas, sin login).

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = resolve(dirname(fileURLToPath(import.meta.url)), "../src/data/news.json");
const UA = "Cienciario-NewsIndexer/1.0 (indice de titulares con enlace a la fuente)";
const MAX_AGE_DAYS = 45;
const MAX_PER_SOURCE = 20;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const get = async (url) => {
  const res = await fetch(url, {
    headers: { "user-agent": UA, accept: "text/html,application/xml" },
  });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.text();
};

const decode = (s) =>
  s
    .replace(/<!\[CDATA\[|\]\]>/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/\s+/g, " ")
    .trim();

// Clasifica por palabras clave. Devuelve una de las categorías del portal.
const RULES = [
  [
    "Astronomía",
    /astr[oó]n|gala[xc]|planeta|telescopio|nasa|espacial|cohete|eclipse|\bluna\b|estrella|agujero negro|cosmos|james webb/i,
  ],
  [
    "Clima",
    /clima|glaciar|calentamiento|el ni[ñn]o|sequ[ií]a|ambiental|ecosistema|incendio forestal|oc[eé]ano|contaminaci/i,
  ],
  [
    "Salud",
    /salud|enfermedad|c[aá]ncer|alzheimer|vacuna|m[eé]dic|tratamiento|dieta|cerebro|sue[ñn]o|virus|gripe|diabetes/i,
  ],
  [
    "Biología",
    /biolog|especie|fósil|fosil|dinosaurio|animal|gen[eé]tic|bacteria|abeja|insecto|mosquito|plantas?\b|evoluci/i,
  ],
  ["Física", /f[ií]sica|cu[aá]ntic|part[ií]cula|energ[ií]a|nuclear|laser|láser|materia oscura/i],
  [
    "Tecnología",
    /tecnolog|inteligencia artificial|\bia\b|robot|chip|software|digital|ciberseg|smartphone|iphone|apple|android/i,
  ],
];
const SCIENCE_HINT =
  /cient[ií]fic|investigadores?|estudio|descubr|hallazgo|universidad|astr[oó]n|nasa|paleont|gen[eé]tic|laboratorio|experimento|ciencia/i;
const classify = (text) => (RULES.find(([, re]) => re.test(text)) ?? [null])[0];

const BB_SECTION = {
  astronomia: "Astronomía",
  "medio-ambiente-cyt": "Clima",
  tecnologia: "Tecnología",
  salud: "Salud",
};

async function biobio() {
  const html = await get("https://www.biobiochile.cl/lista/categorias/ciencia-y-tecnologia");
  const re =
    /<a href="(https:\/\/www\.biobiochile\.cl\/noticias\/ciencia-y-tecnologia\/([^/]+)\/(\d{4})\/(\d{2})\/(\d{2})\/[^"]+\.shtml)">\s*<h2[^>]*>([\s\S]*?)<\/h2>/g;
  const out = [];
  for (const m of html.matchAll(re)) {
    const title = decode(m[6]);
    out.push({
      title,
      url: m[1],
      source: "BioBioChile",
      date: `${m[3]}-${m[4]}-${m[5]}`,
      category: BB_SECTION[m[2]] ?? classify(title) ?? "Ciencia",
    });
  }
  return out;
}

async function laTercera() {
  const xml = await get("https://www.latercera.com/arc/outboundfeeds/rss/?outputType=xml");
  const out = [];
  for (const m of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const item = m[1];
    const pick = (tag) =>
      decode((item.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`)) ?? [, ""])[1]);
    const section = pick("category");
    const title = pick("title");
    const summary = pick("description");
    const isTech = section === "Tecnología" || section === "Radar IA";
    const isScience =
      ["Tendencias", "Mundo", "Nacional", "Pulso"].includes(section) &&
      SCIENCE_HINT.test(`${title} ${summary}`);
    if (!isTech && !isScience) continue;
    const pub = new Date(pick("pubDate"));
    if (Number.isNaN(pub.getTime())) continue;
    out.push({
      title,
      url: pick("link"),
      source: "La Tercera",
      date: pub.toISOString().slice(0, 10),
      summary,
      category: classify(`${title} ${summary}`) ?? (isTech ? "Tecnología" : "Ciencia"),
    });
  }
  return out;
}

async function emol() {
  // Emol no publica RSS de ciencia. Leemos su sección Tecnología (y la portada, por si
  // enlaza notas de esa sección). OJO: hoy esa sección trae notas antiguas, por eso
  // el filtro de antigüedad puede dejar 0 resultados.
  const pages = ["https://www.emol.com/tecnologia/", "https://www.emol.com/"];
  const re =
    /<a[^>]*href="(?:https:\/\/www\.emol\.com)?(\/noticias\/([A-Za-z]+)\/(\d{4})\/(\d{2})\/(\d{2})\/\d+\/[^"#]+\.html)"[^>]*>([\s\S]*?)<\/a>/g;
  const out = [];
  for (const page of pages) {
    const html = await get(page);
    for (const m of html.matchAll(re)) {
      const title = decode(m[6]);
      if (title.length < 20) continue; // enlaces de imagen o "comentarios"
      const isTech = m[2] === "Tecnologia";
      if (!isTech) continue; // solo la sección Tecnología: filtrar la portada por palabras trae falsos positivos
      out.push({
        title,
        url: `https://www.emol.com${m[1]}`,
        source: "Emol",
        date: `${m[3]}-${m[4]}-${m[5]}`,
        category: classify(title) ?? (isTech ? "Tecnología" : "Ciencia"),
      });
    }
    await sleep(1000);
  }
  return out;
}

const sources = [
  ["BioBioChile", biobio],
  ["La Tercera", laTercera],
  ["Emol", emol],
];

const cutoff = Date.now() - MAX_AGE_DAYS * 86_400_000;
const seen = new Set();
const items = [];
const report = [];

for (const [name, fn] of sources) {
  try {
    const raw = await fn();
    const fresh = raw
      .filter((i) => new Date(i.date).getTime() >= cutoff && !seen.has(i.url))
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, MAX_PER_SOURCE);
    fresh.forEach((i) => seen.add(i.url));
    items.push(...fresh);
    report.push(`${name}: ${fresh.length} noticias (de ${raw.length} encontradas)`);
  } catch (err) {
    report.push(`${name}: ERROR ${err.message}`);
  }
  await sleep(1000);
}

items.sort((a, b) => b.date.localeCompare(a.date));
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(
  OUT,
  JSON.stringify({ generatedAt: new Date().toISOString(), items }, null, 2) + "\n",
);
console.log(report.join("\n"));
console.log(`Total: ${items.length} → ${OUT}`);
