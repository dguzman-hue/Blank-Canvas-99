import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { PageShell } from "@/components/site";
import {
  categories,
  categoryGradient,
  formatDate,
  news,
  sources,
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
          "Índice de las últimas noticias de ciencia y tecnología de BioBioChile, La Tercera y Emol.",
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
  return `rounded-full border px-4 py-1.5 text-sm ${active ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-secondary"}`;
}

function Index() {
  const { categoria, fuente } = Route.useSearch();
  const list = news.filter(
    (n) => (!categoria || n.category === categoria) && (!fuente || n.source === fuente),
  );
  const featured = list[0];
  const rest = list.slice(1);

  return (
    <PageShell>
      <main className="mx-auto max-w-6xl px-6 pt-10">
        <div className="flex flex-wrap gap-2">
          <Link to="/" search={{ fuente }} className={chip(!categoria)}>
            Todas
          </Link>
          {categories.map((c) => (
            <Link
              key={c}
              to="/"
              search={{ categoria: c, fuente }}
              className={chip(categoria === c)}
            >
              {c}
            </Link>
          ))}
        </div>
        <div className="mb-10 mt-3 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-sm text-muted-foreground">Fuente:</span>
          <Link to="/" search={{ categoria }} className={chip(!fuente)}>
            Todas
          </Link>
          {sources.map((s) => (
            <Link key={s} to="/" search={{ categoria, fuente: s }} className={chip(fuente === s)}>
              {s}
            </Link>
          ))}
        </div>

        {!featured ? (
          <p className="py-16 text-center text-muted-foreground">
            No hay noticias con ese filtro por ahora.
          </p>
        ) : (
          <>
            <ExternalLink
              item={featured}
              className="group mb-16 grid overflow-hidden rounded-3xl border border-border bg-card md:grid-cols-2"
            >
              <div
                className={`min-h-64 bg-gradient-to-br md:min-h-80 ${categoryGradient[featured.category]}`}
                aria-hidden="true"
              />
              <div className="flex flex-col justify-center p-8 sm:p-12">
                <p className="text-xs uppercase tracking-[0.2em] text-accent-foreground">
                  Lo más reciente · {featured.category}
                </p>
                <h1 className="font-display mt-4 text-4xl leading-tight group-hover:text-primary sm:text-5xl">
                  {featured.title}
                </h1>
                {featured.summary && (
                  <p className="mt-4 text-muted-foreground">{featured.summary}</p>
                )}
                <p className="mt-6 text-sm text-muted-foreground">
                  {featured.source} · {formatDate(featured.date)}
                </p>
                <p className="mt-2 text-sm font-medium text-primary">Leer en {featured.source} ↗</p>
              </div>
            </ExternalLink>

            <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((n) => (
                <ExternalLink key={n.url} item={n} className="group block">
                  <div
                    className={`h-2 rounded-full bg-gradient-to-r ${categoryGradient[n.category]}`}
                    aria-hidden="true"
                  />
                  <p className="mt-4 text-xs uppercase tracking-[0.2em] text-accent-foreground">
                    {n.category}
                  </p>
                  <h2 className="font-display mt-2 text-2xl leading-snug group-hover:text-primary">
                    {n.title}
                  </h2>
                  {n.summary && <p className="mt-2 text-sm text-muted-foreground">{n.summary}</p>}
                  <p className="mt-3 text-xs text-muted-foreground">
                    {n.source} · {formatDate(n.date)} · <span className="text-primary">Leer ↗</span>
                  </p>
                </ExternalLink>
              ))}
            </div>
          </>
        )}

        <section
          id="boletin"
          className="mt-24 rounded-3xl bg-foreground px-8 py-14 text-center text-background sm:px-16"
        >
          <h2 className="font-display text-4xl">El boletín semanal de ciencia</h2>
          <p className="mx-auto mt-3 max-w-md opacity-75">
            Una selección de las noticias más importantes, cada viernes.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              placeholder="tu@correo.com"
              className="flex-1 rounded-full bg-background px-5 py-3 text-foreground outline-none"
            />
            <button className="rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground">
              Suscribirme
            </button>
          </form>
          <p className="mt-3 text-xs opacity-60">Formulario de ejemplo: todavía no envía datos.</p>
        </section>
      </main>
    </PageShell>
  );
}
