import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { Ruler } from "@/components/ornaments";
import { formatDate, generatedAt, news, spectrum, spectrumCategories } from "@/data/news";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <svg width="34" height="34" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path
          d="M25 9A11 11 0 1 0 25 23"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="25" cy="9" r="3.4" fill="var(--primary)" />
      </svg>
      <span className="font-display text-[26px] font-extrabold tracking-[-0.03em]">Cienciario</span>
    </span>
  );
}

function Ticker() {
  const items = news.slice(0, 4);
  const row = items.map((n) => (
    <span key={n.url}>
      ● {n.source} · {n.title}
    </span>
  ));
  return (
    <div className="overflow-hidden bg-primary py-2 font-mono text-xs uppercase tracking-[0.04em] text-primary-foreground">
      <div className="ticker" aria-label={`Última señal: ${items[0]?.title ?? ""}`}>
        <span className="inline-flex gap-12">{row}</span>
        <span className="inline-flex gap-12" aria-hidden="true">
          {row}
        </span>
      </div>
    </div>
  );
}

export function SiteHeader() {
  return (
    <header className="relative z-10">
      <Ticker />
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5 px-6 py-5">
        <Link to="/" search={{}} aria-label="Cienciario, inicio">
          <Logo />
        </Link>
        <nav className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs uppercase tracking-[0.06em] text-muted-foreground">
          {spectrumCategories.map((c) => (
            <Link
              key={c}
              to="/"
              search={{ categoria: c }}
              hash="ultimas"
              className="flex items-center gap-2 hover:text-foreground"
            >
              <i className="size-2 rounded-full" style={{ background: spectrum[c].color }} />
              {c}
            </Link>
          ))}
        </nav>
        <a
          href="#boletin"
          className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
        >
          Recibir el boletín
        </a>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mx-auto max-w-6xl px-6 pb-12">
      <Ruler className="mb-5" />
      <div className="flex flex-wrap justify-between gap-3 font-mono text-xs uppercase tracking-[0.06em] text-muted-foreground">
        <span>© 2026 Cienciario · Los titulares pertenecen a sus medios</span>
        <span>
          Fuentes: BioBioChile · La Tercera · Emol · Actualizado{" "}
          {formatDate(generatedAt.slice(0, 10))}
        </span>
      </div>
    </footer>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div
        className="bg-dots pointer-events-none absolute inset-x-0 top-9 h-[820px]"
        aria-hidden="true"
      />
      <SiteHeader />
      <div className="relative z-10">{children}</div>
      <SiteFooter />
    </div>
  );
}
