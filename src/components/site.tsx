import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { categories } from "@/data/articles";

export function SiteHeader() {
  return (
    <header className="border-b border-border">
      <div className="bg-foreground px-6 py-2 text-center text-xs text-background">
        Contenido de ejemplo para maquetar el portal — no son noticias reales.
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link to="/" className="font-display text-3xl">
          Cienciario
        </Link>
        <span className="hidden text-sm text-muted-foreground sm:block">
          Ciencia explicada con claridad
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
    <footer className="mt-24 border-t border-border py-10 text-center text-sm text-muted-foreground">
      © 2026 Cienciario. Maqueta de ejemplo.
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
