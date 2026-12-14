import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { categories, formatDate, generatedAt } from "@/data/news";

export function SiteHeader() {
  return (
    <header className="border-b border-border">
      <div className="bg-foreground px-6 py-2 text-center text-xs text-background">
        Índice de titulares de BioBioChile, La Tercera y Emol. Cada noticia te lleva al sitio
        original · Actualizado el {formatDate(generatedAt.slice(0, 10))}
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link to="/" search={{}} className="font-display text-3xl">
          Cienciario
        </Link>
        <span className="hidden text-sm text-muted-foreground sm:block">
          Lo último en ciencia desde Chile
        </span>
        <a
          href="#boletin"
          className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground"
        >
          Suscribirme
        </a>
      </div>
      <nav className="mx-auto flex max-w-6xl gap-6 overflow-x-auto px-6 pb-3 text-sm text-muted-foreground">
        {categories.map((c) => (
          <Link
            key={c}
            to="/"
            search={{ categoria: c }}
            className="whitespace-nowrap hover:text-foreground"
          >
            {c}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border px-6 py-10 text-center text-sm text-muted-foreground">
      <p>© 2026 Cienciario. Los titulares y enlaces pertenecen a sus medios de origen.</p>
      <p className="mt-1">Fuentes: BioBioChile · La Tercera · Emol.</p>
    </footer>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  );
}
