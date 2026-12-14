import { createFileRoute, Link } from "@tanstack/react-router";

import { PageShell } from "@/components/site";
import { articles, categories, categoryGradient, formatDate, type Category } from "@/data/articles";

type Search = { categoria?: Category | undefined };

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): Search => ({
    categoria: categories.find((c) => c === search["categoria"]),
  }),
  head: () => ({
    meta: [
      { title: "Cienciario — Noticias de ciencia" },
      {
        name: "description",
        content:
          "Noticias de astronomía, biología, física, salud, tecnología y clima, explicadas con claridad.",
      },
      { property: "og:title", content: "Cienciario — Noticias de ciencia" },
      { property: "og:description", content: "Ciencia explicada con claridad." },
    ],
  }),
  component: Index,
});

function Cover({ category, className = "" }: { category: Category; className?: string }) {
  return (
    <div
      className={`bg-gradient-to-br ${categoryGradient[category]} ${className}`}
      aria-hidden="true"
    />
  );
}

function Index() {
  const { categoria } = Route.useSearch();
  const list = categoria ? articles.filter((a) => a.category === categoria) : articles;
  const featured = !categoria ? articles.find((a) => a.featured) : undefined;
  const rest = featured ? list.filter((a) => a.slug !== featured.slug) : list;

  return (
    <PageShell>
      <main className="mx-auto max-w-6xl px-6 pt-10">
        <div className="mb-10 flex flex-wrap gap-2">
          <Link
            to="/"
            search={{}}
            className={`rounded-full border px-4 py-1.5 text-sm ${!categoria ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-secondary"}`}
          >
            Todas
          </Link>
          {categories.map((c) => (
            <Link
              key={c}
              to="/"
              search={{ categoria: c }}
              className={`rounded-full border px-4 py-1.5 text-sm ${categoria === c ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-secondary"}`}
            >
              {c}
            </Link>
          ))}
        </div>

        {featured && (
          <Link
            to="/noticia/$slug"
            params={{ slug: featured.slug }}
            className="group mb-16 grid overflow-hidden rounded-3xl border border-border bg-card md:grid-cols-2"
          >
            <Cover category={featured.category} className="min-h-64 md:min-h-96" />
            <div className="flex flex-col justify-center p-8 sm:p-12">
              <p className="text-xs uppercase tracking-[0.2em] text-accent-foreground">
                Destacada · {featured.category}
              </p>
              <h1 className="font-display mt-4 text-4xl leading-tight group-hover:text-primary sm:text-5xl">
                {featured.title}
              </h1>
              <p className="mt-4 text-muted-foreground">{featured.excerpt}</p>
              <p className="mt-6 text-sm text-muted-foreground">
                {formatDate(featured.date)} · {featured.readMinutes} min de lectura
              </p>
            </div>
          </Link>
        )}

        {categoria && <h1 className="font-display mb-8 text-5xl">{categoria}</h1>}

        {rest.length === 0 ? (
          <p className="py-16 text-center text-muted-foreground">
            Todavía no hay noticias en esta categoría.
          </p>
        ) : (
          <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((a) => (
              <Link key={a.slug} to="/noticia/$slug" params={{ slug: a.slug }} className="group">
                <Cover category={a.category} className="aspect-[16/10] rounded-2xl" />
                <p className="mt-4 text-xs uppercase tracking-[0.2em] text-accent-foreground">
                  {a.category}
                </p>
                <h2 className="font-display mt-2 text-2xl leading-snug group-hover:text-primary">
                  {a.title}
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">{a.excerpt}</p>
                <p className="mt-3 text-xs text-muted-foreground">
                  {formatDate(a.date)} · {a.readMinutes} min
                </p>
              </Link>
            ))}
          </div>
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
