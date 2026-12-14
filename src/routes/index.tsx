import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nórdica — Haz crecer tu idea" },
      { name: "description", content: "Nórdica te ayuda a lanzar, medir y hacer crecer tu negocio con herramientas simples." },
      { property: "og:title", content: "Nórdica — Haz crecer tu idea" },
      { property: "og:description", content: "Lanza, mide y crece con herramientas simples." },
    ],
  }),
  component: Index,
});

const features = [
  { n: "01", t: "Lanza rápido", d: "Pasa de la idea a algo real en días, no en meses." },
  { n: "02", t: "Mide lo que importa", d: "Paneles claros que muestran qué funciona y qué no." },
  { n: "03", t: "Crece con confianza", d: "Escala con un equipo que te acompaña en cada paso." },
];

const plans = [
  { name: "Básico", price: "$0", d: "Para empezar a explorar.", items: ["1 proyecto", "Soporte por correo", "Analítica básica"] },
  { name: "Pro", price: "$29", d: "Para equipos en crecimiento.", items: ["Proyectos ilimitados", "Soporte prioritario", "Analítica avanzada"], hl: true },
  { name: "Empresa", price: "A medida", d: "Para organizaciones grandes.", items: ["Todo lo de Pro", "Gestor dedicado", "Acuerdos de servicio"] },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <span className="font-display text-2xl">Nórdica</span>
        <nav className="hidden gap-8 text-sm text-muted-foreground sm:flex">
          <a href="#servicios" className="hover:text-foreground">Servicios</a>
          <a href="#planes" className="hover:text-foreground">Planes</a>
          <a href="#contacto" className="hover:text-foreground">Contacto</a>
        </nav>
        <a href="#contacto" className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground">Empezar</a>
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-24 pt-16 sm:pt-28">
        <p className="mb-6 text-sm uppercase tracking-[0.2em] text-accent-foreground">Prueba de conexión · GitHub</p>
        <h1 className="font-display max-w-4xl text-5xl leading-[1.05] sm:text-7xl">
          Haz crecer tu idea con <em className="text-primary">calma</em> y claridad.
        </h1>
        <p className="mt-8 max-w-xl text-lg text-muted-foreground">
          Herramientas simples para lanzar, medir y escalar tu negocio sin ruido ni complicaciones.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="#planes" className="rounded-full bg-primary px-7 py-3 font-medium text-primary-foreground">Ver planes</a>
          <a href="#servicios" className="rounded-full border border-foreground/20 px-7 py-3 font-medium">Saber más</a>
        </div>
      </section>

      <section id="servicios" className="border-y border-border bg-secondary">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-3">
          {features.map((f) => (
            <div key={f.n}>
              <span className="font-display text-4xl text-primary">{f.n}</span>
              <h3 className="mt-4 text-xl font-semibold">{f.t}</h3>
              <p className="mt-2 text-muted-foreground">{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="planes" className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="font-display text-4xl sm:text-5xl">Planes simples</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {plans.map((p) => (
            <div key={p.name} className={`rounded-2xl border p-8 ${p.hl ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}>
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="font-display mt-4 text-4xl">{p.price}{p.price.startsWith("$") && <span className="text-base opacity-70">/mes</span>}</p>
              <p className="mt-2 opacity-80">{p.d}</p>
              <ul className="mt-6 space-y-2 text-sm">
                {p.items.map((i) => <li key={i}>— {i}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="contacto" className="mx-auto max-w-6xl px-6 pb-24">
        <div className="rounded-3xl bg-foreground px-8 py-16 text-center text-background sm:px-16">
          <h2 className="font-display text-4xl sm:text-5xl">¿Listo para empezar?</h2>
          <p className="mx-auto mt-4 max-w-md opacity-75">Escríbenos y te respondemos en menos de 24 horas.</p>
          <a href="mailto:hola@nordica.com" className="mt-8 inline-block rounded-full bg-primary px-7 py-3 font-medium text-primary-foreground">hola@nordica.com</a>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">© 2026 Nórdica. Todos los derechos reservados.</footer>
    </div>
  );
}
