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
