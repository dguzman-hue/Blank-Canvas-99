import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { Brackets, HeroOrbit, RegistrationMarks, SectionLabel } from "@/components/ornaments";
import { NewsArt } from "@/components/news-art";
import { PageShell } from "@/components/site";
import {
  categories,
  formatDate,
  news,
  sources,
  spectrum,
  spectrumCategories,
  type Category,
  type NewsItem,
  type Source,
} from "@/data/news";

type Search = { categoria?: Category | undefined; fuente?: Source | undefined };

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): Search => ({
    categoria: categories.find((c) => c === search["categoria"]),
    fuente: sources.find((s) => s === search["fuente"]),
  }),
  head: () => ({
    meta: [
      { title: "Cienciario — Noticias de ciencia desde Chile" },
      {
        name: "description",
        content:
          "Índice de las últimas noticias de ciencia y tecnología de BioBioChile, La Tercera y Emol, ordenadas por disciplina.",
      },
      { property: "og:title", content: "Cienciario — Noticias de ciencia desde Chile" },
      {
        property: "og:description",
        content: "Lo último en ciencia desde Chile, con enlace a cada fuente.",
      },
    ],
  }),
  component: Index,
});

function ExternalLink({
  item,
  className,
  children,
}: {
  item: NewsItem;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a href={item.url} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

function chip(active: boolean) {
  return `rounded-full border px-4 py-1.5 text-sm transition-colors ${
    active
      ? "border-primary bg-primary text-primary-foreground"
      : "border-border hover:border-foreground/40"
  }`;
}

const steps = [
  {
    n: "01",
    t: "Indexamos titulares",
    d: "Leemos las secciones de ciencia y tecnología de BioBioChile, La Tercera y Emol. Solo guardamos titular, fecha y enlace.",
  },
  {
    n: "02",
    t: "Los ordenamos por espectro",
    d: "Cada nota recibe una disciplina y un color, para que encuentres lo tuyo de un vistazo.",
  },
  {
    n: "03",
    t: "Te llevamos a la fuente",
    d: "Nunca copiamos el contenido: cada tarjeta abre la nota original en el medio que la publicó.",
  },
];

function Index() {
  const { categoria, fuente } = Route.useSearch();
  const latest = news[0];
  const list = news.filter(
    (n) => (!categoria || n.category === categoria) && (!fuente || n.source === fuente),
  );

  return (
    <PageShell>
      {/* Hero */}
      <section className="mx-auto flex max-w-6xl flex-wrap items-center gap-12 px-6 pb-20 pt-10">
        <div className="min-w-0 flex-[1_1_520px]">
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.14em] text-primary">
            {"// Índice de ciencia desde Chile"}
          </p>
          <h1 className="font-display text-[clamp(46px,7.2vw,96px)] font-extrabold leading-[0.94] tracking-[-0.04em]">
            Lo que la ciencia descubrió <span className="text-primary">esta semana</span>, sin
            ruido.
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-muted-foreground">
            Titulares de BioBioChile, La Tercera y Emol en un solo lugar, ordenados por disciplina.
            Cada nota te lleva a la fuente original.
          </p>
          <div className="mt-9 flex flex-wrap gap-3.5">
            <a
              href="#ultimas"
              className="rounded-full bg-primary px-7 py-4 font-semibold text-primary-foreground"
            >
              Explorar noticias
            </a>
            <a
              href="#como"
              className="rounded-full border border-foreground/25 px-7 py-4 font-medium"
            >
              Cómo funciona
            </a>
          </div>
        </div>

        <div className="relative aspect-square min-w-0 max-w-[560px] flex-[1_1_420px]">
          <HeroOrbit />
          <span className="absolute right-[2%] top-[2%] font-mono text-[10px] tracking-[0.14em] text-muted-foreground">
            FIG. 01 — ÓRBITAS
          </span>
          {latest && (
            <ExternalLink
              item={latest}
              className="group absolute bottom-[4%] left-0 right-[8%] rounded-2xl border border-foreground/20 bg-card/85 p-5 backdrop-blur-md transition-transform duration-200 hover:-translate-y-1"
            >
              <Brackets />
              <span
                className="font-mono text-[11px] uppercase tracking-[0.12em]"
                style={{ color: spectrum[latest.category].color }}
              >
                ● {latest.category} · Lo más reciente
              </span>
              <span className="font-display mt-2.5 block text-[22px] font-bold leading-tight tracking-[-0.02em] group-hover:text-primary">
                {latest.title}
              </span>
              <span className="mt-3.5 block font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
                {latest.source} · {formatDate(latest.date)} · Leer ↗
              </span>
            </ExternalLink>
          )}
        </div>
      </section>

      {/* Barra de espectro con regla */}
      <div aria-hidden="true">
        <div
          className="h-1"
          style={{
            background: `linear-gradient(90deg, ${spectrumCategories.map((c) => spectrum[c].color).join(", ")})`,
          }}
        />
        <div className="ruler mx-auto max-w-6xl opacity-70" />
        <div className="mx-auto mt-1 flex max-w-6xl justify-between px-6 font-mono text-[10px] tracking-[0.1em] text-muted-foreground">
          {spectrumCategories.map((c) => (
            <span key={c}>{spectrum[c].nm.toUpperCase()}</span>
          ))}
        </div>
      </div>

      {/* 01 Espectro */}
      <section id="espectro" className="mx-auto max-w-6xl px-6 pb-6 pt-24">
        <SectionLabel>01 — Espectro</SectionLabel>
        <h2 className="font-display mb-10 mt-3 text-[clamp(34px,4.6vw,56px)] font-extrabold leading-none tracking-[-0.035em]">
          Cada disciplina, <br />
          una longitud de onda.
        </h2>
        <div className="flex flex-wrap gap-4">
          {spectrumCategories.map((c) => (
            <Link
              key={c}
              to="/"
              search={{ categoria: c, fuente }}
              hash="ultimas"
              className="min-w-[170px] flex-[1_1_170px] rounded-2xl border border-border border-t-[3px] bg-card p-5 transition-transform duration-200 hover:-translate-y-1"
              style={{ borderTopColor: spectrum[c].color }}
            >
              <span className="font-mono text-[11px]" style={{ color: spectrum[c].color }}>
                {spectrum[c].nm}
              </span>
              <span className="font-display mt-8 block text-2xl font-bold tracking-[-0.02em]">
                {c}
              </span>
              <span className="mt-1.5 block text-sm text-muted-foreground">
                {spectrum[c].blurb}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 02 Últimas señales */}
      <section id="ultimas" className="mx-auto max-w-6xl px-6 pb-6 pt-24">
        <SectionLabel>02 — Últimas señales</SectionLabel>
        <h2 className="font-display mb-8 mt-3 text-[clamp(34px,4.6vw,56px)] font-extrabold leading-none tracking-[-0.035em]">
          Lo más reciente, <br />
          con su fuente a la vista.
        </h2>

        <div className="flex flex-wrap gap-2">
          <Link to="/" search={{ fuente }} hash="ultimas" className={chip(!categoria)}>
            Todas
          </Link>
          {categories.map((c) => (
            <Link
              key={c}
              to="/"
              search={{ categoria: c, fuente }}
              hash="ultimas"
              className={chip(categoria === c)}
            >
              {c}
            </Link>
          ))}
        </div>
        <div className="mb-10 mt-3 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-sm text-muted-foreground">Fuente:</span>
          <Link to="/" search={{ categoria }} hash="ultimas" className={chip(!fuente)}>
            Todas
          </Link>
          {sources.map((s) => (
            <Link
              key={s}
              to="/"
              search={{ categoria, fuente: s }}
              hash="ultimas"
              className={chip(fuente === s)}
            >
              {s}
            </Link>
          ))}
        </div>

        {list.length === 0 ? (
          <p className="py-16 text-center text-muted-foreground">
            No hay noticias con ese filtro por ahora.
          </p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((n, i) => {
              const color = spectrum[n.category].color;
              const big = i === 0;
              return (
                <ExternalLink
                  key={n.url}
                  item={n}
                  className={`group flex flex-col overflow-hidden rounded-3xl border border-border bg-card transition duration-200 hover:-translate-y-1 hover:border-foreground/35 ${big ? "sm:col-span-2" : ""}`}
                >
                  <NewsArt item={n} className="h-44 w-full" />
                  <div className="flex flex-1 flex-col p-6">
                    <span
                      className="font-mono text-[11px] uppercase tracking-[0.12em]"
                      style={{ color }}
                    >
                      ● {n.category}
                    </span>
                    <h3
                      className={`font-display mt-3 font-bold leading-[1.1] tracking-[-0.025em] group-hover:text-primary ${big ? "text-3xl sm:text-4xl" : "text-2xl"}`}
                    >
                      {n.title}
                    </h3>
                    {n.summary && <p className="mt-3 text-sm text-muted-foreground">{n.summary}</p>}
                    <span className="mt-auto pt-5 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
                      {n.source} · {formatDate(n.date)} · Leer ↗
                    </span>
                  </div>
                </ExternalLink>
              );
            })}
          </div>
        )}
      </section>

      {/* 03 Cómo funciona */}
      <section id="como" className="mx-auto max-w-6xl px-6 pb-6 pt-24">
        <SectionLabel>03 — Cómo funciona</SectionLabel>
        <div className="mt-8 flex flex-wrap border-t border-border">
          {steps.map((s) => (
            <div
              key={s.n}
              className="min-w-[260px] flex-[1_1_300px] border-b border-border py-8 pr-8"
            >
              <span className="font-mono text-xs text-primary">{s.n}</span>
              <h3 className="font-display mb-2 mt-3 text-[28px] font-bold tracking-[-0.025em]">
                {s.t}
              </h3>
              <p className="leading-relaxed text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Boletín */}
      <section id="boletin" className="mx-auto max-w-6xl px-6 py-24">
        <div className="relative flex flex-wrap items-end justify-between gap-8 rounded-[32px] bg-primary p-[clamp(32px,6vw,72px)] text-primary-foreground">
          <RegistrationMarks className="text-primary-foreground/50" />
          <h2 className="font-display min-w-0 flex-[1_1_380px] text-[clamp(40px,6vw,80px)] font-extrabold leading-[0.95] tracking-[-0.04em]">
            Una señal <br />
            por semana.
          </h2>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-[1_1_320px] flex-col gap-3"
          >
            <label htmlFor="correo" className="font-mono text-xs uppercase tracking-widest">
              Tu correo
            </label>
            <input
              id="correo"
              type="email"
              required
              placeholder="tu@correo.com"
              className="rounded-full border-2 border-primary-foreground bg-transparent px-6 py-4 text-base text-primary-foreground placeholder:text-primary-foreground/60"
            />
            <button className="rounded-full bg-primary-foreground px-6 py-4 text-base font-semibold text-foreground">
              Suscribirme
            </button>
            <p className="text-xs opacity-70">Formulario de ejemplo: todavía no envía datos.</p>
          </form>
        </div>
      </section>
    </PageShell>
  );
}
