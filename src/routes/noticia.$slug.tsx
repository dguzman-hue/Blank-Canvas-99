import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { PageShell } from "@/components/site";
import { articles, categoryGradient, formatDate, getArticle } from "@/data/articles";

export const Route = createFileRoute("/noticia/$slug")({
  loader: ({ params }) => {
    const article = getArticle(params.slug);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.article.title} — Cienciario` : "Cienciario" },
      { name: "description", content: loaderData?.article.excerpt ?? "Noticias de ciencia" },
      { property: "og:title", content: loaderData?.article.title ?? "Cienciario" },
      { property: "og:description", content: loaderData?.article.excerpt ?? "Noticias de ciencia" },
    ],
  }),
  component: ArticlePage,
  notFoundComponent: () => (
    <PageShell>
      <main className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="font-display text-5xl">Noticia no encontrada</h1>
        <p className="mt-4 text-muted-foreground">
          Puede que el enlace sea incorrecto o que la noticia ya no esté.
        </p>
        <Link
          to="/"
          search={{}}
          className="mt-8 inline-block rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground"
        >
          Volver a la portada
        </Link>
      </main>
    </PageShell>
  ),
});

function ArticlePage() {
  const { article } = Route.useLoaderData();
  const related = articles
    .filter((a) => a.category === article.category && a.slug !== article.slug)
    .slice(0, 2);

  return (
    <PageShell>
      <article className="mx-auto max-w-3xl px-6 pt-12">
        <Link to="/" search={{}} className="text-sm text-muted-foreground hover:text-foreground">
          ← Volver a la portada
        </Link>
        <p className="mt-8 text-xs uppercase tracking-[0.2em] text-accent-foreground">
          {article.category}
        </p>
        <h1 className="font-display mt-3 text-5xl leading-tight sm:text-6xl">{article.title}</h1>
        <p className="mt-5 text-xl text-muted-foreground">{article.excerpt}</p>
        <p className="mt-6 text-sm text-muted-foreground">
          Por {article.author} · {formatDate(article.date)} · {article.readMinutes} min de lectura
        </p>
        <div
          className={`mt-10 aspect-[16/8] rounded-3xl bg-gradient-to-br ${categoryGradient[article.category]}`}
          aria-hidden="true"
        />
        <div className="mt-10 space-y-6 text-lg leading-relaxed">
          {article.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </article>

      {related.length > 0 && (
        <section className="mx-auto mt-20 max-w-3xl px-6">
          <h2 className="font-display text-3xl">Más de {article.category}</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {related.map((a) => (
              <Link
                key={a.slug}
                to="/noticia/$slug"
                params={{ slug: a.slug }}
                className="group rounded-2xl border border-border p-5 hover:bg-secondary"
              >
                <h3 className="font-display text-xl leading-snug group-hover:text-primary">
                  {a.title}
                </h3>
                <p className="mt-2 text-xs text-muted-foreground">{formatDate(a.date)}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </PageShell>
  );
}
