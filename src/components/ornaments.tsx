import type { Category } from "@/data/news";
import { spectrum } from "@/data/news";

/** Marcas de registro en las cuatro esquinas de un contenedor positioned. */
export function RegistrationMarks({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={`pointer-events-none absolute inset-2 h-[calc(100%-1rem)] w-[calc(100%-1rem)] ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden="true"
    >
      <path d="M0 5V0h5M95 0h5v5M100 95v5h-5M5 100H0v-5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Asterisco fino que acompaña los títulos de sección. */
export function Asterisk({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M7 0v14M0 7h14M2 2l10 10M12 2L2 12" />
    </svg>
  );
}

/** Etiqueta de sección: asterisco + texto + línea fina. */
export function SectionLabel({ children }: { children: string }) {
  return (
    <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
      <span className="text-primary">
        <Asterisk />
      </span>
      <span>{children}</span>
      <i className="h-px flex-1 bg-border" />
    </p>
  );
}

/** Corchetes de esquina (tarjeta destacada). */
export function Brackets() {
  return (
    <>
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="absolute right-2 top-2 text-primary"
        aria-hidden="true"
      >
        <path d="M0 1h13v13" />
      </svg>
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="absolute bottom-2 left-2 text-primary"
        aria-hidden="true"
      >
        <path d="M14 13H1V0" />
      </svg>
    </>
  );
}

/** Regla de ticks. */
export function Ruler({ className = "" }: { className?: string }) {
  return <div className={`ruler ${className}`} aria-hidden="true" />;
}

/** Ilustración orbital del hero, animada: cada cuerpo gira a su propio ritmo. */
export function HeroOrbit() {
  // Cada planeta vive en un anillo (radio r) y gira alrededor del centro (280, 280).
  const planets = [
    { r: 130, size: 7, color: "var(--spec-fisica)", secs: 22, rev: false, start: 200 },
    { r: 190, size: 6, color: "var(--spec-salud)", secs: 38, rev: true, start: 70 },
    { r: 190, size: 5, color: "var(--spec-biologia)", secs: 38, rev: true, start: 250 },
    {
      r: 250,
      size: 9,
      color: "var(--spec-astronomia)",
      secs: 64,
      rev: false,
      start: 330,
      cross: true,
    },
    { r: 250, size: 8, color: "var(--spec-tecnologia)", secs: 90, rev: true, start: 150 },
  ];
  const stars = [
    { x: 60, y: 120, r: 1.6, d: 0 },
    { x: 150, y: 60, r: 1.2, d: 1.2 },
    { x: 520, y: 320, r: 1.6, d: 0.6 },
    { x: 410, y: 520, r: 1.2, d: 2 },
    { x: 40, y: 260, r: 1.2, d: 1.7 },
    { x: 300, y: 530, r: 1.6, d: 0.3 },
  ];

  return (
    <svg viewBox="0 0 560 560" className="absolute inset-0 h-full w-full" aria-hidden="true">
      {/* Anillos fijos */}
      <g fill="none" stroke="oklch(1 0 0 / 14%)">
        <circle cx="280" cy="280" r="250" />
        <circle cx="280" cy="280" r="190" />
        <circle cx="280" cy="280" r="130" />
      </g>

      {/* Órbitas elípticas que giran muy despacio */}
      <g className="orb" style={{ animationDuration: "140s" }}>
        <ellipse
          cx="280"
          cy="280"
          rx="250"
          ry="92"
          transform="rotate(-24 280 280)"
          fill="none"
          stroke="oklch(1 0 0 / 14%)"
        />
      </g>
      <g className="orb orb-rev" style={{ animationDuration: "100s" }}>
        <ellipse
          cx="280"
          cy="280"
          rx="190"
          ry="60"
          transform="rotate(38 280 280)"
          fill="none"
          stroke="oklch(0.703 0.164 287 / 55%)"
        />
      </g>
      <g className="orb orb-rev" style={{ animationDuration: "70s" }}>
        <ellipse
          cx="280"
          cy="280"
          rx="250"
          ry="92"
          transform="rotate(-24 280 280)"
          fill="none"
          stroke="var(--primary)"
          strokeDasharray="3 7"
          opacity=".55"
        />
      </g>

      {/* Marcas de registro, fijas */}
      <g stroke="oklch(1 0 0 / 35%)" strokeWidth="1.2" fill="none">
        <path d="M8 24V8h16M536 8h16v16M552 536v16h-16M24 552H8v-16" />
      </g>

      {/* Pulso que sale del núcleo */}
      <circle
        className="ping"
        cx="280"
        cy="280"
        r="58"
        fill="none"
        stroke="var(--primary)"
        strokeWidth="1.5"
      />
      <circle cx="280" cy="280" r="58" fill="var(--card)" stroke="oklch(1 0 0 / 20%)" />
      <circle className="breathe" cx="280" cy="280" r="20" fill="var(--primary)" />

      {/* Planetas: cada uno con su velocidad */}
      {planets.map((p) => (
        <g
          key={`${p.r}-${p.start}`}
          className={`orb ${p.rev ? "orb-rev" : ""}`}
          style={{ animationDuration: `${p.secs}s` }}
        >
          <g transform={`rotate(${p.start} 280 280)`}>
            <circle cx={280 + p.r} cy="280" r={p.size} fill={p.color} />
            {p.cross && (
              <path
                d={`M${280 + p.r} ${280 - 20}v40M${280 + p.r - 20} 280h40`}
                stroke={p.color}
                strokeWidth="1.2"
                fill="none"
              />
            )}
          </g>
        </g>
      ))}

      {/* Estrellas que titilan, y una de cuatro puntas */}
      <g fill="var(--foreground)">
        {stars.map((st) => (
          <circle
            key={`${st.x}-${st.y}`}
            className="twinkle"
            cx={st.x}
            cy={st.y}
            r={st.r}
            style={{ animationDelay: `${st.d}s` }}
          />
        ))}
        <path
          className="twinkle"
          style={{ animationDelay: "0.9s", animationDuration: "4.5s" }}
          d="M420 96l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"
        />
      </g>
    </svg>
  );
}

/** Portada generativa por disciplina: no copia imágenes de los medios. */
export function CategoryArt({
  category,
  className = "",
}: {
  category: Category;
  className?: string;
}) {
  const color = spectrum[category].color;
  const common = {
    viewBox: "0 0 400 220",
    preserveAspectRatio: "xMidYMid slice" as const,
    "aria-hidden": true,
    className,
    style: { color, background: `color-mix(in oklab, ${color} 14%, var(--background))` },
  };

  switch (category) {
    case "Astronomía":
      return (
        <svg {...common}>
          <g fill="none" stroke="currentColor">
            <circle cx="200" cy="110" r="78" opacity=".4" />
            <ellipse
              cx="200"
              cy="110"
              rx="150"
              ry="46"
              transform="rotate(-24 200 110)"
              opacity=".75"
            />
          </g>
          <circle cx="200" cy="110" r="14" fill="currentColor" />
          <circle cx="330" cy="60" r="5" fill="var(--foreground)" />
        </svg>
      );
    case "Biología":
      return (
        <svg {...common}>
          <g fill="none" stroke="currentColor">
            <circle cx="90" cy="100" r="64" opacity=".5" />
            <circle cx="90" cy="100" r="30" opacity=".85" />
            <circle cx="230" cy="60" r="40" opacity=".4" />
            <circle cx="230" cy="60" r="12" fill="currentColor" stroke="none" opacity=".9" />
            <circle cx="320" cy="150" r="62" opacity=".35" />
            <circle cx="320" cy="150" r="22" opacity=".7" />
          </g>
        </svg>
      );
    case "Física":
      return (
        <svg {...common}>
          <g fill="none" stroke="currentColor">
            {[24, 52, 80, 108].map((r, i) => (
              <g key={r} opacity={0.9 - i * 0.18}>
                <circle cx="140" cy="110" r={r} />
                <circle cx="260" cy="110" r={r} />
              </g>
            ))}
          </g>
        </svg>
      );
    case "Clima":
      return (
        <svg {...common}>
          <g fill="none" stroke="currentColor">
            <path d="M-10 60C90 20 160 120 260 70S380 40 420 80" opacity=".9" />
            <path d="M-10 100C90 60 160 160 260 110S380 80 420 120" opacity=".65" />
            <path d="M-10 140C90 100 160 200 260 150S380 120 420 160" opacity=".45" />
            <path d="M-10 180C90 140 160 240 260 190S380 160 420 200" opacity=".25" />
          </g>
        </svg>
      );
    case "Salud":
      return (
        <svg {...common}>
          <path
            d="M0 120L90 120L110 60L140 180L170 100L190 120L400 120"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M0 150H400" stroke="currentColor" opacity=".25" />
          <circle cx="140" cy="180" r="6" fill="currentColor" />
        </svg>
      );
    case "Tecnología":
      return (
        <svg {...common}>
          <g stroke="currentColor" fill="none" opacity=".75">
            <path d="M60 50H200V110H340M200 110V170H120M340 110V50" />
          </g>
          <g fill="currentColor">
            <circle cx="60" cy="50" r="7" />
            <circle cx="200" cy="110" r="9" />
            <circle cx="340" cy="110" r="7" />
            <circle cx="340" cy="50" r="5" />
            <circle cx="120" cy="170" r="5" />
          </g>
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <g fill="none" stroke="currentColor" opacity=".6">
            <circle cx="200" cy="110" r="90" />
            <circle cx="200" cy="110" r="55" />
            <circle cx="200" cy="110" r="20" />
          </g>
        </svg>
      );
  }
}
