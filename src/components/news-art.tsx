import type { ReactNode } from "react";

import { news, spectrum, type Category, type NewsItem } from "@/data/news";

/*
 * Ilustración esquemática por noticia.
 *
 * 1. El TEMA se decide por palabras del titular (Meta → red, IA → red neuronal, abejas →
 *    panal, galaxia → espiral…). Si no hay coincidencia se usa la disciplina.
 * 2. Los PARÁMETROS (cantidad, posiciones, tamaños, giro, espejo) salen de un generador
 *    pseudoaleatorio sembrado con la URL de la nota: la misma noticia siempre se dibuja
 *    igual, y dos noticias distintas casi nunca coinciden, aunque compartan tema.
 * 3. Entre notas con el mismo tema se rota la variante según su posición en el índice.
 */

type Rng = () => number;
type Motif = (rng: Rng) => ReactNode;

const hash = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

const mulberry32 = (seed: number): Rng => {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const r1 = (n: number) => Math.round(n * 10) / 10;
const range = (rng: Rng, a: number, b: number) => r1(a + rng() * (b - a));
const int = (rng: Rng, a: number, b: number) => Math.floor(a + rng() * (b - a + 1));
const many = <T,>(n: number, f: (i: number) => T) => Array.from({ length: n }, (_, i) => f(i));

/** Retardo negativo: la animación arranca a mitad de ciclo y cada elemento va desfasado. */
const lag = (i: number, mod = 4, step = 0.7) => ({ animationDelay: `-${r1((i * step) % mod)}s` });

const W = 400;
const H = 220;

/** Red de nodos conectados con su vecino más cercano (redes sociales, internet). */
const network: Motif = (rng) => {
  const pts = many(int(rng, 8, 12), () => ({
    x: range(rng, 36, 364),
    y: range(rng, 28, 192),
    r: range(rng, 3, 7),
  }));
  const edges = new Map<string, [number, number, number, number]>();
  pts.forEach((p, i) => {
    pts
      .map((q, j) => ({ j, q, d: Math.hypot(p.x - q.x, p.y - q.y) }))
      .filter((o) => o.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2)
      .forEach((o) =>
        edges.set([Math.min(i, o.j), Math.max(i, o.j)].join("-"), [p.x, p.y, o.q.x, o.q.y]),
      );
  });
  const hub = pts[int(rng, 0, pts.length - 1)];
  return (
    <>
      <g stroke="currentColor" opacity=".5">
        {[...edges.entries()].map(([k, e]) => (
          <line key={k} x1={e[0]} y1={e[1]} x2={e[2]} y2={e[3]} />
        ))}
      </g>
      <g fill="currentColor">
        {pts.map((p, i) => (
          <circle
            key={i}
            className="blink"
            style={lag(i, 3.4)}
            cx={p.x}
            cy={p.y}
            r={p === hub ? p.r + 4 : p.r}
          />
        ))}
      </g>
      {hub && (
        <circle
          className="ripple"
          cx={hub.x}
          cy={hub.y}
          r={hub.r + 14}
          fill="none"
          stroke="currentColor"
        />
      )}
    </>
  );
};

/** Capas de neuronas totalmente conectadas (inteligencia artificial). */
const neural: Motif = (rng) => {
  const layers = many(int(rng, 3, 4), () => int(rng, 2, 5));
  const xs = layers.map((_, i) => r1(64 + (i * 272) / (layers.length - 1)));
  const nodes = layers.map((n, li) =>
    many(n, (k) => ({ x: xs[li] ?? 0, y: r1(36 + ((k + 0.5) * 148) / n + range(rng, -6, 6)) })),
  );
  const lit = int(rng, 0, (nodes[1]?.length ?? 1) - 1);
  return (
    <>
      <g stroke="currentColor" opacity=".25">
        {nodes
          .slice(0, -1)
          .flatMap((layer, li) =>
            layer.flatMap((a, ai) =>
              (nodes[li + 1] ?? []).map((b, bi) => (
                <line key={`${li}-${ai}-${bi}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
              )),
            ),
          )}
      </g>
      <g fill="currentColor">
        {nodes.flatMap((layer, li) =>
          layer.map((p, k) => (
            <circle
              key={`${li}-${k}`}
              className="blink"
              style={lag(li * 2 + k, 4, 0.55)}
              cx={p.x}
              cy={p.y}
              r={li === 1 && k === lit ? 9 : 5}
            />
          )),
        )}
      </g>
    </>
  );
};

/** Panal de hexágonos concentrado alrededor de un punto (abejas, insectos). */
const hex: Motif = (rng) => {
  const R = range(rng, 15, 22);
  const fx = range(rng, 100, 300);
  const fy = range(rng, 70, 150);
  const cells: ReactNode[] = [];
  for (let c = -1; c < 14; c++) {
    for (let r = -1; r < 8; r++) {
      const cx = c * 1.5 * R + 10;
      const cy = r * Math.sqrt(3) * R + (c % 2 ? (Math.sqrt(3) * R) / 2 : 0) + 6;
      const d = Math.hypot(cx - fx, cy - fy);
      if (rng() < 1.05 - d / 190) {
        const pts = many(6, (i) => {
          const a = (Math.PI / 3) * i;
          return `${r1(cx + R * Math.cos(a))},${r1(cy + R * Math.sin(a))}`;
        }).join(" ");
        const solid = rng() < 0.14;
        cells.push(
          <polygon
            key={`${c}-${r}`}
            points={pts}
            fill={solid ? "currentColor" : "none"}
            fillOpacity={solid ? 0.8 : 0}
            stroke="currentColor"
            opacity={r1(Math.max(0.3, 1 - d / 260))}
            className="blink"
            style={lag(c * 3 + r, 5, 0.9)}
          />,
        );
      }
    }
  }
  return <>{cells}</>;
};

/** Galaxia espiral con 2 o 3 brazos. */
const spiral: Motif = (rng) => {
  const arms = int(rng, 2, 3);
  const turns = range(rng, 2.2, 3.6);
  const cx = range(rng, 170, 230);
  const cy = range(rng, 95, 125);
  const spin = range(rng, 0, 360);
  const dots = many(arms, (a) =>
    many(40, (i) => {
      const t = (i + 1) / 40;
      const th = t * turns + (a * 2 * Math.PI) / arms;
      const rad = t * 108;
      return {
        k: `${a}-${i}`,
        x: r1(cx + rad * Math.cos(th)),
        y: r1(cy + rad * 0.62 * Math.sin(th)),
        r: r1(0.8 + (1 - t) * 2.6),
        o: r1(0.35 + (1 - t) * 0.6),
      };
    }),
  ).flat();
  return (
    <g transform={`rotate(${spin} ${cx} ${cy})`}>
      <g className="spin" style={{ transformOrigin: `${cx}px ${cy}px`, animationDuration: "70s" }}>
        {dots.map((d) => (
          <circle key={d.k} cx={d.x} cy={d.y} r={d.r} fill="currentColor" opacity={d.o} />
        ))}
        <circle cx={cx} cy={cy} r="11" fill="currentColor" />
        <circle cx={cx} cy={cy} r="22" fill="none" stroke="currentColor" opacity=".5" />
      </g>
    </g>
  );
};

/** Anillos concéntricos con cuerpos en órbita (planetas, satélites). */
const orbit: Motif = (rng) => {
  const cx = range(rng, 130, 270);
  const cy = range(rng, 90, 130);
  const step = range(rng, 26, 38);
  const rings = many(int(rng, 2, 4), (i) => ({
    r: r1(28 + i * step),
    a: range(rng, 0, 6.28),
    s: int(rng, 3, 8),
  }));
  const tilt = range(rng, -40, 40);
  const squash = range(rng, 0.3, 0.5);
  const last = rings[rings.length - 1]?.r ?? 60;
  return (
    <>
      <g fill="none" stroke="currentColor" opacity=".55">
        {rings.map((g) => (
          <circle key={g.r} cx={cx} cy={cy} r={g.r} />
        ))}
        <ellipse
          cx={cx}
          cy={cy}
          rx={last + 20}
          ry={r1((last + 20) * squash)}
          transform={`rotate(${tilt} ${cx} ${cy})`}
        />
      </g>
      <circle cx={cx} cy={cy} r={range(rng, 8, 14)} fill="currentColor" />
      {rings.map((g, i) => (
        <g
          key={`p${g.r}`}
          className={`spin ${i % 2 ? "orb-rev" : ""}`}
          style={{ transformOrigin: `${cx}px ${cy}px`, animationDuration: `${14 + i * 11}s` }}
        >
          <circle
            cx={r1(cx + g.r * Math.cos(g.a))}
            cy={r1(cy + g.r * Math.sin(g.a))}
            r={g.s}
            fill="currentColor"
          />
        </g>
      ))}
    </>
  );
};

/** Curvas de nivel onduladas (clima, océanos, temperatura). */
const contours: Motif = (rng) => {
  const k = int(rng, 4, 7);
  const amp = range(rng, 10, 30);
  const freq = range(rng, 1.1, 3);
  const phase = range(rng, 0, 6.28);
  const drift = range(rng, 0.1, 0.9);
  return (
    <g fill="none" stroke="currentColor">
      {many(k, (i) => {
        const y = 26 + (i * 170) / k;
        const pts = many(61, (j) => {
          const x = (j * W) / 60;
          return `${r1(x)},${r1(y + amp * Math.sin((x / W) * freq * 6.28 + phase + i * drift))}`;
        }).join(" ");
        return (
          <polyline
            key={i}
            className="float"
            style={{ animationDuration: `${5 + (i % 3) * 1.6}s`, ...lag(i, 6, 1.1) }}
            points={pts}
            opacity={r1(0.95 - i * (0.6 / k))}
          />
        );
      })}
    </g>
  );
};

/** Barras de un gráfico con una resaltada (energía, batería, datos). */
const bars: Motif = (rng) => {
  const n = int(rng, 7, 12);
  const w = 330 / n;
  const hi = int(rng, 0, n - 1);
  const trend = range(rng, -0.6, 0.9);
  return (
    <>
      <path d="M30 192H370" stroke="currentColor" opacity=".5" />
      {many(n, (i) => {
        const h = r1(Math.min(150, Math.max(24, 70 + trend * i * 8 + range(rng, -34, 52))));
        return (
          <rect
            key={i}
            x={r1(35 + i * w)}
            y={r1(192 - h)}
            width={r1(w * 0.62)}
            height={h}
            rx="3"
            fill={i === hi ? "currentColor" : "none"}
            stroke="currentColor"
            opacity={i === hi ? 1 : 0.7}
            className="grow"
            style={{ animationDuration: `${3 + (i % 4) * 0.7}s`, ...lag(i, 4, 0.5) }}
          />
        );
      })}
    </>
  );
};

/** Células con núcleo, en distintos tamaños (biología, microbios). */
const cells: Motif = (rng) => (
  <>
    {many(int(rng, 5, 8), (i) => {
      const r = range(rng, 14, 46);
      const x = range(rng, 50, 350);
      const y = range(rng, 50, 170);
      return (
        <g
          key={i}
          className="float"
          style={{ animationDuration: `${6 + (i % 4) * 1.5}s`, ...lag(i, 6, 1.3) }}
          fill="none"
          stroke="currentColor"
          opacity={r1(0.45 + rng() * 0.5)}
        >
          <circle cx={x} cy={y} r={r} />
          {rng() < 0.65 && (
            <circle
              cx={r1(x + range(rng, -r / 4, r / 4))}
              cy={r1(y + range(rng, -r / 4, r / 4))}
              r={r1(r * 0.35)}
              fill="currentColor"
              stroke="none"
            />
          )}
        </g>
      );
    })}
  </>
);

/** Estratos de roca con fósiles incrustados (paleontología). */
const strata: Motif = (rng) => {
  const k = int(rng, 4, 6);
  const amp = range(rng, 3, 9);
  const phase = range(rng, 0, 6.28);
  const gap = 168 / k;
  return (
    <>
      <g fill="none" stroke="currentColor" opacity=".65">
        {many(k, (i) => {
          const pts = many(41, (j) => {
            const x = (j * W) / 40;
            return `${r1(x)},${r1(34 + i * gap + amp * Math.sin((x / W) * 5 + phase + i))}`;
          }).join(" ");
          return (
            <polyline
              key={i}
              className="float"
              style={{ animationDuration: `${7 + (i % 3)}s`, ...lag(i, 7, 1.4) }}
              points={pts}
            />
          );
        })}
      </g>
      <g fill="currentColor">
        {many(int(rng, 7, 13), (i) => (
          <circle
            key={i}
            className="blink"
            style={lag(i, 3.4, 0.6)}
            cx={range(rng, 24, 376)}
            cy={range(rng, 40, 190)}
            r={range(rng, 1.4, 3.4)}
            opacity=".85"
          />
        ))}
      </g>
      <circle
        cx={range(rng, 90, 310)}
        cy={range(rng, 80, 150)}
        r={range(rng, 10, 16)}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
    </>
  );
};

/** Pulso cardíaco con 2 a 4 latidos (salud, cerebro, sueño). */
const pulse: Motif = (rng) => {
  const beats = int(rng, 2, 4);
  const seg = 360 / beats;
  const pts: string[] = ["0,112"];
  let peak = { x: 0, y: 112 };
  for (let b = 0; b < beats; b++) {
    const x0 = 24 + b * seg + range(rng, -6, 6);
    const up = range(rng, 40, 84);
    const down = range(rng, 28, 60);
    pts.push(
      `${r1(x0 + seg * 0.28)},112`,
      `${r1(x0 + seg * 0.34)},${r1(112 - 12)}`,
      `${r1(x0 + seg * 0.42)},${r1(112 - up)}`,
      `${r1(x0 + seg * 0.5)},${r1(112 + down)}`,
      `${r1(x0 + seg * 0.58)},112`,
    );
    peak = { x: r1(x0 + seg * 0.42), y: r1(112 - up) };
  }
  pts.push("400,112");
  return (
    <>
      <path d="M0 150H400M0 74H400" stroke="currentColor" opacity=".18" />
      <polyline
        points={pts.join(" ")}
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
        opacity=".35"
      />
      <polyline
        points={pts.join(" ")}
        fill="none"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinejoin="round"
        strokeLinecap="round"
        pathLength="100"
        strokeDasharray="16 84"
        className="flow"
      />
      <circle className="breathe" cx={peak.x} cy={peak.y} r="6" fill="currentColor" />
    </>
  );
};

/** Dos fuentes de ondas que se interfieren (física). */
const interference: Motif = (rng) => {
  const cy = range(rng, 90, 130);
  const c1 = range(rng, 80, 170);
  const c2 = range(rng, 230, 320);
  const step = range(rng, 16, 26);
  const n = int(rng, 3, 5);
  return (
    <g fill="none" stroke="currentColor">
      {[c1, c2].flatMap((c) =>
        many(n, (i) => (
          <circle
            key={`${c}-${i}`}
            className="ripple"
            style={{ animationDuration: `${n * 1.1}s`, animationDelay: `-${r1(i * 1.1)}s` }}
            cx={c}
            cy={cy}
            r={r1(14 + i * step)}
          />
        )),
      )}
    </g>
  );
};

/** Pantallas de dispositivos superpuestas (móviles, gadgets). */
const device: Motif = (rng) => (
  <>
    {many(int(rng, 2, 4), (i) => {
      const w = range(rng, 64, 92);
      const h = r1(w * range(rng, 1.7, 2.1));
      const x = range(rng, 40, 300);
      const y = r1(Math.min(200 - h, range(rng, 14, 70)));
      return (
        <g
          key={i}
          className="float"
          style={{ animationDuration: `${5 + i * 1.3}s`, ...lag(i, 5, 1.2) }}
          transform={`rotate(${range(rng, -14, 14)} ${x + w / 2} ${y + h / 2})`}
          opacity={r1(0.55 + i * 0.15)}
        >
          <rect
            x={x}
            y={y}
            width={w}
            height={h}
            rx="12"
            fill="currentColor"
            fillOpacity={i === 0 ? 0.18 : 0}
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle cx={r1(x + w / 2)} cy={r1(y + 9)} r="2.4" fill="currentColor" />
          <path
            d={`M${r1(x + w * 0.3)} ${r1(y + h - 9)}H${r1(x + w * 0.7)}`}
            stroke="currentColor"
            strokeLinecap="round"
          />
        </g>
      );
    })}
  </>
);

/** Pistas de circuito con giros en ángulo recto (tecnología). */
const circuit: Motif = (rng) => (
  <>
    {many(int(rng, 2, 3), (t) => {
      let x = 20;
      let y = range(rng, 30, 190);
      const pts = [`${x},${y}`];
      const nodes = [{ x, y }];
      for (let s = 0; s < int(rng, 4, 6); s++) {
        x = r1(Math.min(380, x + range(rng, 40, 100)));
        pts.push(`${x},${y}`);
        nodes.push({ x, y });
        y = r1(Math.min(200, Math.max(20, y + (rng() < 0.5 ? -1 : 1) * range(rng, 24, 70))));
        pts.push(`${x},${y}`);
        nodes.push({ x, y });
      }
      return (
        <g key={t} opacity={r1(1 - t * 0.22)}>
          <polyline
            points={pts.join(" ")}
            fill="none"
            stroke="currentColor"
            strokeLinejoin="round"
            opacity=".5"
          />
          <polyline
            points={pts.join(" ")}
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength="100"
            strokeDasharray="7 93"
            className="flow"
            style={{ animationDuration: `${4 + t * 1.5}s`, ...lag(t, 4, 1.7) }}
          />
          {nodes.map((n, i) => (
            <circle
              key={i}
              className="blink"
              style={lag(i, 3.4, 0.5)}
              cx={n.x}
              cy={n.y}
              r={i === nodes.length - 1 ? 8 : range(rng, 3, 6)}
              fill="currentColor"
            />
          ))}
        </g>
      );
    })}
  </>
);

/** Doble hélice con peldaños (genética, ADN). */
const helix: Motif = (rng) => {
  const amp = range(rng, 38, 56);
  const wl = range(rng, 70, 120);
  const ph = range(rng, 0, 6.28);
  const y = (x: number, s: number) => r1(110 + s * amp * Math.sin((x / wl) * 6.28 + ph));
  const xs = many(81, (i) => (i * W) / 80);
  return (
    <>
      <g fill="none" stroke="currentColor">
        <polyline points={xs.map((x) => `${r1(x)},${y(x, 1)}`).join(" ")} />
        <polyline points={xs.map((x) => `${r1(x)},${y(x, -1)}`).join(" ")} opacity=".6" />
      </g>
      <g stroke="currentColor" opacity=".45">
        {many(Math.floor(W / 16), (i) => {
          const x = r1(14 + i * 16);
          return (
            <line
              key={i}
              className="blink"
              style={lag(i, 3.4, 0.18)}
              x1={x}
              y1={y(x, 1)}
              x2={x}
              y2={y(x, -1)}
            />
          );
        })}
      </g>
    </>
  );
};

const motifs = {
  network,
  neural,
  hex,
  spiral,
  orbit,
  contours,
  bars,
  cells,
  strata,
  pulse,
  interference,
  device,
  circuit,
  helix,
};
type MotifKey = keyof typeof motifs;

/** Palabras del titular → tema. El primero que coincida gana. */
const topics: [RegExp, MotifKey[]][] = [
  [/meta\b|whatsapp|instagram|facebook|redes? sociales?|internet|ca[ií]da mundial/i, ["network"]],
  [
    /inteligencia artificial|\bia\b|modelos? de (ia|lenguaje)|anthropic|openai|chatgpt|algoritmo/i,
    ["neural"],
  ],
  [/robot|iphone|apple|celular|smartphone|lentes|dispositivo|gadget/i, ["device", "circuit"]],
  [/bater[ií]a|energ[ií]a|el[eé]ctric|solar|litio/i, ["bars"]],
  [/abeja|colmena|insecto|mosquito|zancudo|polinizador/i, ["hex"]],
  [/galaxia|v[ií]a l[aá]ctea|nebulosa|agujero negro/i, ["spiral"]],
  [/planeta|\bluna\b|nasa|telescopio|cohete|sat[eé]lite|sistema solar|eclipse/i, ["orbit"]],
  [/dinosaurio|velociraptor|f[oó]sil|paleont|extinci/i, ["strata"]],
  [/\badn\b|gen[eé]tic|genoma|cromosoma/i, ["helix"]],
  [/c[eé]lula|bacteria|virus|c[aá]ncer|microb/i, ["cells"]],
  [/coraz[oó]n|cerebro|sue[ñn]o|salud mental|pulso/i, ["pulse"]],
  [/calor|temperatura|clima|el ni[ñn]o|glaciar|oc[eé]ano|lluvia|sequ[ií]a|especies/i, ["contours"]],
  [/cu[aá]ntic|part[ií]cula|\bonda|f[ií]sica/i, ["interference"]],
];

const byCategory: Record<Category, MotifKey[]> = {
  Astronomía: ["spiral", "orbit"],
  Biología: ["cells", "hex", "helix"],
  Física: ["interference", "orbit", "bars"],
  Clima: ["contours", "bars"],
  Salud: ["pulse", "helix", "cells"],
  Tecnología: ["circuit", "neural", "device", "network"],
  Ciencia: ["network", "strata", "orbit", "contours"],
};

/** Candidatos de una noticia, de más a menos afín: tema del titular, disciplina, el resto. */
const candidates = (item: NewsItem): MotifKey[] => {
  const text = `${item.title} ${item.summary ?? ""}`;
  const topic = topics.find(([re]) => re.test(text));
  const all = Object.keys(motifs) as MotifKey[];
  return [...new Set([...(topic ? topic[1] : []), ...byCategory[item.category], ...all])];
};

/**
 * Reparte los tipos entre todas las noticias: cada una toma el más afín que nadie haya usado.
 * Con más noticias que tipos, se repite primero el menos usado entre los afines al tema.
 */
const assignments = (() => {
  const used = new Map<MotifKey, number>();
  const out = new Map<string, MotifKey>();
  for (const item of news) {
    const list = candidates(item);
    const fresh = list.find((k) => !used.has(k));
    const near = list.slice(0, 3);
    const pick =
      fresh ??
      near.reduce(
        (best, k) => ((used.get(k) ?? 0) < (used.get(best) ?? 0) ? k : best),
        near[0] ?? "network",
      );
    used.set(pick, (used.get(pick) ?? 0) + 1);
    out.set(item.url, pick);
  }
  return out;
})();

export function motifFor(item: NewsItem): MotifKey {
  return assignments.get(item.url) ?? candidates(item)[0] ?? "network";
}

export function NewsArt({ item, className = "" }: { item: NewsItem; className?: string }) {
  const index = Math.max(
    0,
    news.findIndex((n) => n.url === item.url),
  );
  const seed = hash(item.url);
  const rng = mulberry32(seed);
  const color = spectrum[item.category].color;
  const flip = rng() < 0.5;
  const angle = int(rng, 100, 260);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={className}
      style={{
        color,
        background: `linear-gradient(${angle}deg, color-mix(in oklab, ${color} 16%, var(--background)), color-mix(in oklab, ${color} 5%, var(--background)))`,
      }}
      data-motif={motifFor(item)}
    >
      <g transform={flip ? `translate(${W} 0) scale(-1 1)` : undefined}>
        {motifs[motifFor(item)](rng)}
      </g>
    </svg>
  );
}
