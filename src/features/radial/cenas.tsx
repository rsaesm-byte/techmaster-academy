/* eslint-disable react-refresh/only-export-components -- registro de arte (dados + helpers SVG internos); sem componentes exportados */
import type { ReactNode } from 'react';

/**
 * Direção de arte: uma cena ilustrada ORIGINAL por disciplina, desenhada em SVG (160×90).
 * É um registro de dados de arte, fora do motor: disciplina sem cena aqui cai na arte da escola
 * (arte.tsx) e continua participando do seletor normalmente.
 *
 * Convenção: o foco visual fica entre x≈55 e x≈150 (a coluna de texto ocupa a esquerda no
 * desktop). Classes `r-*` ligam as animações ambiente (ver radial.css).
 */
export interface Cores {
  traco: string;
  destaque: string;
  claro: string;
  /** Cor complementar, para pontos de destaque. */
  pop: string;
}
export type Rng = () => number;
export interface Cena {
  matiz: number;
  desenhar: (c: Cores, r: Rng) => ReactNode;
}

const pts = (p: ReadonlyArray<readonly [number, number]>) => p.map((q) => q.join(',')).join(' ');

function Seta({
  x1,
  y1,
  x2,
  y2,
  cor,
  fluxo = false,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  cor: string;
  fluxo?: boolean;
}) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const t = (k: number, d: number) => `${x2 - Math.cos(a + k) * d},${y2 - Math.sin(a + k) * d}`;
  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={cor}
        strokeWidth="0.8"
        className={fluxo ? 'r-fluxo' : undefined}
      />
      <polygon points={`${x2},${y2} ${t(0.45, 3)} ${t(-0.45, 3)}`} fill={cor} />
    </g>
  );
}

const hexPts = (cx: number, cy: number, rad: number) =>
  Array.from(
    { length: 6 },
    (_, k) =>
      `${(cx + rad * Math.cos((k * Math.PI) / 3 + Math.PI / 6)).toFixed(2)},${(cy + rad * Math.sin((k * Math.PI) / 3 + Math.PI / 6)).toFixed(2)}`,
  ).join(' ');

/* ───────────── Escola A ───────────── */

const fundamentos: Cena = {
  matiz: 215,
  desenhar: (c, r) => (
    <g>
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i} fill={c.claro} fillOpacity="0.55">
          <rect x={74 + i * 5.2} y="13" width="2.4" height="5" />
          <rect x={74 + i * 5.2} y="72" width="2.4" height="5" />
        </g>
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <g key={`l${i}`} fill={c.claro} fillOpacity="0.55">
          <rect x="63" y={22 + i * 6} width="5" height="2.4" />
          <rect x="132" y={22 + i * 6} width="5" height="2.4" />
        </g>
      ))}
      <rect
        x="68"
        y="18"
        width="64"
        height="54"
        rx="4"
        fill={c.traco}
        fillOpacity="0.12"
        stroke={c.claro}
        strokeWidth="0.9"
      />
      <rect
        x="80"
        y="28"
        width="40"
        height="34"
        rx="2"
        fill="none"
        stroke={c.destaque}
        strokeWidth="0.8"
      />
      {Array.from({ length: 12 }, (_, i) => (
        <rect
          key={i}
          x={83 + (i % 4) * 9.2}
          y={31 + Math.floor(i / 4) * 9.6}
          width="7.2"
          height="7.6"
          rx="1"
          fill={i % 5 === 1 ? c.pop : c.traco}
          fillOpacity={0.2 + r() * 0.5}
        />
      ))}
      <circle cx="100" cy="45" r="7" fill={c.pop} fillOpacity="0.35" className="r-pulso" />
      <circle cx="100" cy="45" r="2.6" fill={c.claro} />
      <polyline
        points="68,30 52,30 52,12"
        fill="none"
        stroke={c.traco}
        strokeWidth="0.6"
        className="r-fluxo"
      />
      <polyline
        points="132,60 150,60 150,80"
        fill="none"
        stroke={c.traco}
        strokeWidth="0.6"
        className="r-fluxo"
      />
    </g>
  ),
};

const so: Cena = {
  matiz: 85,
  desenhar: (c, r) => (
    <g>
      {[0, 1, 2, 3].map((row) => {
        let x = 62;
        const blocos: ReactNode[] = [];
        for (let k = 0; k < 5; k++) {
          const w = 7 + r() * 14;
          if (x + w > 150) break;
          blocos.push(
            <rect
              key={k}
              x={x}
              y={18 + row * 14}
              width={w}
              height="9"
              rx="1.6"
              fill={[c.destaque, c.pop, c.traco, c.claro][(row + k) % 4]}
              fillOpacity={0.55 + r() * 0.3}
            />,
          );
          x += w + 2 + r() * 4;
        }
        return (
          <g key={row}>
            <text
              x="54"
              y={25 + row * 14}
              fontSize="4.6"
              fill={c.claro}
              fillOpacity="0.8"
            >{`C${row}`}</text>
            {blocos}
          </g>
        );
      })}
      <line
        x1="60"
        y1="72"
        x2="152"
        y2="72"
        stroke={c.claro}
        strokeOpacity="0.6"
        strokeWidth="0.6"
      />
      {Array.from({ length: 11 }, (_, i) => (
        <line
          key={i}
          x1={62 + i * 8.4}
          y1="72"
          x2={62 + i * 8.4}
          y2="75"
          stroke={c.claro}
          strokeOpacity="0.6"
          strokeWidth="0.5"
        />
      ))}
      <line
        x1="100"
        y1="14"
        x2="100"
        y2="72"
        stroke={c.pop}
        strokeWidth="0.8"
        className="r-varre"
      />
      <circle cx="140" cy="10" r="6" fill="none" stroke={c.traco} strokeWidth="0.6" />
      <circle cx="140" cy="10" r="3" fill="none" stroke={c.destaque} strokeWidth="0.6" />
      <circle cx="140" cy="10" r="1" fill={c.pop} />
    </g>
  ),
};

/* ───────────── Escola B ───────────── */

const logica: Cena = {
  matiz: 262,
  desenhar: (c) => (
    <g fill="none" strokeWidth="0.9">
      <rect
        x="88"
        y="8"
        width="26"
        height="9"
        rx="4.5"
        stroke={c.claro}
        fill={c.traco}
        fillOpacity="0.2"
      />
      <Seta x1={101} y1={17} x2={101} y2={25} cor={c.destaque} fluxo />
      <rect
        x="86"
        y="25"
        width="30"
        height="11"
        rx="2"
        stroke={c.claro}
        fill={c.traco}
        fillOpacity="0.16"
      />
      <Seta x1={101} y1={36} x2={101} y2={43} cor={c.destaque} fluxo />
      <polygon points="101,43 119,54 101,65 83,54" stroke={c.pop} fill={c.pop} fillOpacity="0.12" />
      <Seta x1={83} y1={54} x2={68} y2={54} cor={c.destaque} fluxo />
      <rect
        x="50"
        y="48"
        width="18"
        height="12"
        rx="2"
        stroke={c.claro}
        fill={c.traco}
        fillOpacity="0.16"
      />
      <Seta x1={119} y1={54} x2={134} y2={54} cor={c.destaque} fluxo />
      <rect
        x="134"
        y="48"
        width="18"
        height="12"
        rx="2"
        stroke={c.claro}
        fill={c.traco}
        fillOpacity="0.16"
      />
      <polyline points="143,60 143,75 101,75 101,65" stroke={c.traco} strokeDasharray="2 2" />
      <path d="M150,30 a10,10 0 1 1 -10,-8" stroke={c.pop} className="r-fluxo" />
      <polygon points="136,22 142,19 142,26" fill={c.pop} stroke="none" />
    </g>
  ),
};

const estruturas: Cena = {
  matiz: 120,
  desenhar: (c) => {
    const nos: Array<[number, number]> = [
      [102, 16],
      [84, 32],
      [120, 32],
      [75, 50],
      [93, 50],
      [111, 50],
      [129, 50],
    ];
    const lig: Array<[number, number]> = [
      [0, 1],
      [0, 2],
      [1, 3],
      [1, 4],
      [2, 5],
      [2, 6],
    ];
    return (
      <g>
        {lig.map(([a, b]) => {
          const p = nos[a];
          const q = nos[b];
          return p && q ? (
            <line
              key={`${a}${b}`}
              x1={p[0]}
              y1={p[1]}
              x2={q[0]}
              y2={q[1]}
              stroke={c.traco}
              strokeWidth="0.8"
            />
          ) : null;
        })}
        {nos.map((p, i) => (
          <g key={i}>
            <circle
              cx={p[0]}
              cy={p[1]}
              r="5.6"
              fill="hsl(0 0% 0% / 0.35)"
              stroke={i === 4 ? c.pop : c.claro}
              strokeWidth="0.9"
            />
            {i === 4 && (
              <circle
                cx={p[0]}
                cy={p[1]}
                r="5.6"
                fill={c.pop}
                fillOpacity="0.25"
                className="r-pulso"
              />
            )}
          </g>
        ))}
        {[0, 1, 2, 3].map((i) => (
          <rect
            key={`p${i}`}
            x="136"
            y={20 + (3 - i) * 8}
            width="16"
            height="6.4"
            rx="1.4"
            fill={c.destaque}
            fillOpacity={0.3 + i * 0.15}
            stroke={c.claro}
            strokeWidth="0.5"
          />
        ))}
        <text x="138" y="14" fontSize="4.4" fill={c.claro}>
          pilha
        </text>
        {[0, 1, 2, 3, 4].map((i) => (
          <rect
            key={`f${i}`}
            x={64 + i * 14}
            y="72"
            width="12"
            height="7"
            rx="1.4"
            fill={c.traco}
            fillOpacity={0.25 + i * 0.1}
            stroke={c.claro}
            strokeWidth="0.5"
          />
        ))}
        <Seta x1={60} y1={67} x2={136} y2={67} cor={c.pop} fluxo />
      </g>
    );
  },
};

/* ───────────── Escola C ───────────── */

const python: Cena = {
  matiz: 140,
  desenhar: (c, r) => (
    <g>
      {Array.from({ length: 7 }, (_, i) => (
        <rect
          key={i}
          x={50 + (i % 3) * 5}
          y={14 + i * 9}
          width={14 + r() * 30}
          height="2.4"
          rx="1.2"
          fill={c.claro}
          fillOpacity="0.18"
        />
      ))}
      {Array.from({ length: 30 }, (_, t) => (
        <circle
          key={t}
          cx={62 + t * 3}
          cy={46 + Math.sin(t * 0.5) * 17}
          r={1.8 + t * 0.11}
          fill={t % 2 ? c.destaque : c.traco}
          fillOpacity={0.45 + t * 0.017}
          stroke={c.claro}
          strokeOpacity="0.5"
          strokeWidth="0.4"
        />
      ))}
      <circle cx="150" cy={46 + Math.sin(14.5) * 17 - 1} r="1.1" fill="#000" />
      <circle cx="150.4" cy={46 + Math.sin(14.5) * 17 - 1.4} r="0.4" fill={c.claro} />
      <text x="62" y="82" fontSize="5" fill={c.claro} fillOpacity="0.75">
        {'>>> import dados'}
      </text>
    </g>
  ),
};

const javascript: Cena = {
  matiz: 45,
  desenhar: (c) => (
    <g>
      <g className="r-gira">
        <circle
          cx="106"
          cy="46"
          r="26"
          fill="none"
          stroke={c.destaque}
          strokeWidth="1.6"
          strokeDasharray="120 44"
          strokeLinecap="round"
        />
        <polygon points="132,40 136,50 126,48" fill={c.destaque} />
        <circle
          cx="106"
          cy="46"
          r="20"
          fill="none"
          stroke={c.traco}
          strokeWidth="0.5"
          strokeDasharray="2 3"
        />
      </g>
      <path
        d="M100,36 q-6,0 -6,6 v2 q0,3 -3,3 q3,0 3,3 v2 q0,6 6,6"
        fill="none"
        stroke={c.claro}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M112,36 q6,0 6,6 v2 q0,3 3,3 q-3,0 -3,3 v2 q0,6 -6,6"
        fill="none"
        stroke={c.claro}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={56 + i * 0}
          y={26 + i * 8}
          width={18 - i * 2}
          height="6"
          rx="1.4"
          fill={c.traco}
          fillOpacity={0.2 + i * 0.15}
          stroke={c.claro}
          strokeWidth="0.5"
        />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={`q${i}`}
          x={74 + i * 14}
          y="76"
          width="11"
          height="6"
          rx="3"
          fill={i === 0 ? c.pop : c.traco}
          fillOpacity="0.5"
          stroke={c.claro}
          strokeWidth="0.5"
        />
      ))}
      <Seta x1={140} y1={79} x2={150} y2={79} cor={c.pop} />
    </g>
  ),
};

const sql: Cena = {
  matiz: 190,
  desenhar: (c) => (
    <g>
      {Array.from({ length: 6 }, (_, ri) =>
        Array.from({ length: 4 }, (_, ci) => (
          <rect
            key={`${ri}-${ci}`}
            x={54 + ci * 11}
            y={14 + ri * 8}
            width="10"
            height="7"
            fill={ri === 2 ? c.pop : c.traco}
            fillOpacity={ri === 0 ? 0.5 : ri === 2 ? 0.45 : 0.14}
            stroke={c.claro}
            strokeOpacity="0.5"
            strokeWidth="0.4"
          />
        )),
      )}
      <path
        d="M98,22 H132 L120,42 V58 H110 V42 Z"
        fill={c.traco}
        fillOpacity="0.18"
        stroke={c.destaque}
        strokeWidth="0.8"
      />
      <Seta x1={94} y1={20} x2={108} y2={30} cor={c.pop} fluxo />
      {Array.from({ length: 3 }, (_, ri) =>
        Array.from({ length: 2 }, (_, ci) => (
          <rect
            key={`o${ri}-${ci}`}
            x={124 + ci * 12}
            y={58 + ri * 7}
            width="11"
            height="6"
            fill={ri === 0 ? c.destaque : c.pop}
            fillOpacity={ri === 0 ? 0.55 : 0.4}
            stroke={c.claro}
            strokeOpacity="0.6"
            strokeWidth="0.4"
          />
        )),
      )}
      <Seta x1={112} y1={62} x2={122} y2={62} cor={c.destaque} fluxo />
    </g>
  ),
};

function Engrenagem({
  cx,
  cy,
  ro,
  dentes,
  cor,
  interno,
}: {
  cx: number;
  cy: number;
  ro: number;
  dentes: number;
  cor: string;
  interno: number;
}) {
  const p: Array<[number, number]> = [];
  for (let i = 0; i < dentes * 4; i++) {
    const a = (i / (dentes * 4)) * Math.PI * 2;
    const rr = i % 4 < 2 ? ro : ro * 0.8;
    p.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]);
  }
  return (
    <g className="r-gira">
      <polygon points={pts(p)} fill={cor} fillOpacity="0.14" stroke={cor} strokeWidth="0.9" />
      <circle cx={cx} cy={cy} r={interno} fill="none" stroke={cor} strokeWidth="0.8" />
    </g>
  );
}

const java: Cena = {
  matiz: 8,
  desenhar: (c, r) => (
    <g>
      {Array.from({ length: 7 }, (_, col) => (
        <g key={col}>
          {Array.from({ length: 6 }, (_, k) => (
            <rect
              key={k}
              x={56 + col * 7.4}
              y={10 + k * 11 + (col % 2) * 4}
              width="5.4"
              height="2.6"
              rx="0.8"
              fill={c.claro}
              fillOpacity={0.12 + r() * 0.4}
            />
          ))}
        </g>
      ))}
      <Engrenagem cx={118} cy={44} ro={22} dentes={10} cor={c.destaque} interno={8} />
      <Engrenagem cx={146} cy={66} ro={11} dentes={7} cor={c.pop} interno={4} />
      <text x="109" y="46" fontSize="5.6" fill={c.claro} fontWeight="700">
        JVM
      </text>
      <rect
        x="54"
        y="74"
        width="40"
        height="7"
        rx="1.6"
        fill={c.traco}
        fillOpacity="0.2"
        stroke={c.claro}
        strokeWidth="0.5"
      />
      <text x="58" y="79.4" fontSize="4.2" fill={c.claro}>
        .class → bytecode
      </text>
    </g>
  ),
};

const csharp: Cena = {
  matiz: 285,
  desenhar: (c) => (
    <g>
      {Array.from({ length: 5 }, (_, row) =>
        Array.from({ length: 6 }, (_, col) => {
          const cx = 62 + col * 15 + (row % 2) * 7.5;
          const cy = 16 + row * 13;
          const centro = row === 2 && col === 3;
          return (
            <polygon
              key={`${row}-${col}`}
              points={hexPts(cx, cy, 7.4)}
              fill={centro ? c.pop : c.traco}
              fillOpacity={centro ? 0.5 : 0.07 + ((row * 7 + col * 3) % 5) * 0.05}
              stroke={c.claro}
              strokeOpacity="0.55"
              strokeWidth="0.6"
              className={centro ? 'r-pulso' : undefined}
            />
          );
        }),
      )}
      <polyline
        points="86,34 76,46 86,58"
        fill="none"
        stroke={c.claro}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points="118,34 128,46 118,58"
        fill="none"
        stroke={c.claro}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="106"
        y1="32"
        x2="98"
        y2="60"
        stroke={c.pop}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </g>
  ),
};

const cpp: Cena = {
  matiz: 240,
  desenhar: (c, r) => (
    <g>
      {Array.from({ length: 4 }, (_, row) =>
        Array.from({ length: 8 }, (_, col) => {
          const cheio = (row * 8 + col) % 5 === 0 || r() > 0.8;
          return (
            <rect
              key={`${row}-${col}`}
              x={56 + col * 11.4}
              y={18 + row * 13}
              width="10"
              height="11"
              rx="1.6"
              fill={cheio ? c.destaque : c.traco}
              fillOpacity={cheio ? 0.45 : 0.1}
              stroke={c.claro}
              strokeOpacity="0.55"
              strokeWidth="0.5"
            />
          );
        }),
      )}
      <path
        d="M67,29 Q86,2 112,18"
        fill="none"
        stroke={c.pop}
        strokeWidth="1"
        className="r-fluxo"
      />
      <polygon points="112,18 106,18.5 108.5,23.5" fill={c.pop} />
      <path
        d="M135,45 Q110,76 82,60"
        fill="none"
        stroke={c.pop}
        strokeWidth="1"
        className="r-fluxo"
      />
      <polygon points="82,60 87.5,60 85,55" fill={c.pop} />
      {[0, 1, 2, 3].map((i) => (
        <text
          key={i}
          x="40"
          y={26 + i * 13}
          fontSize="4"
          fill={c.claro}
          fillOpacity="0.7"
        >{`0x${(i * 8).toString(16).padStart(2, '0')}`}</text>
      ))}
      <text x="56" y="82" fontSize="4.6" fill={c.claro} fillOpacity="0.8">
        int* p = &amp;x;
      </text>
    </g>
  ),
};

/* ───────────── Escola D / E ───────────── */

const web: Cena = {
  matiz: 330,
  desenhar: (c) => (
    <g>
      <circle
        cx="128"
        cy="40"
        r="30"
        fill="none"
        stroke={c.traco}
        strokeOpacity="0.4"
        strokeWidth="0.5"
      />
      <ellipse
        cx="128"
        cy="40"
        rx="12"
        ry="30"
        fill="none"
        stroke={c.traco}
        strokeOpacity="0.4"
        strokeWidth="0.5"
      />
      <ellipse
        cx="128"
        cy="40"
        rx="30"
        ry="10"
        fill="none"
        stroke={c.traco}
        strokeOpacity="0.4"
        strokeWidth="0.5"
      />
      <g className="r-flutua">
        <rect
          x="56"
          y="16"
          width="70"
          height="46"
          rx="3"
          fill="hsl(0 0% 0% / 0.4)"
          stroke={c.claro}
          strokeWidth="0.8"
        />
        <line
          x1="56"
          y1="24"
          x2="126"
          y2="24"
          stroke={c.claro}
          strokeOpacity="0.6"
          strokeWidth="0.5"
        />
        <circle cx="61" cy="20" r="1.2" fill={c.pop} />
        <circle cx="66" cy="20" r="1.2" fill={c.destaque} />
        <rect x="62" y="29" width="34" height="9" rx="1.6" fill={c.destaque} fillOpacity="0.5" />
        <rect x="62" y="42" width="16" height="14" rx="1.6" fill={c.traco} fillOpacity="0.3" />
        <rect x="81" y="42" width="16" height="14" rx="1.6" fill={c.traco} fillOpacity="0.3" />
        <rect x="100" y="29" width="20" height="27" rx="1.6" fill={c.pop} fillOpacity="0.22" />
        <rect
          x="118"
          y="38"
          width="26"
          height="42"
          rx="4"
          fill="hsl(0 0% 0% / 0.55)"
          stroke={c.pop}
          strokeWidth="0.9"
        />
        <rect x="122" y="44" width="18" height="6" rx="1.2" fill={c.destaque} fillOpacity="0.6" />
        <rect x="122" y="53" width="18" height="10" rx="1.2" fill={c.traco} fillOpacity="0.3" />
        <rect x="122" y="66" width="18" height="10" rx="1.2" fill={c.traco} fillOpacity="0.3" />
      </g>
      <text x="58" y="76" fontSize="5" fill={c.claro}>
        {'</>'}
      </text>
    </g>
  ),
};

const ux: Cena = {
  matiz: 100,
  desenhar: (c) => (
    <g>
      <line
        x1="50"
        y1="30"
        x2="152"
        y2="30"
        stroke={c.pop}
        strokeOpacity="0.45"
        strokeWidth="0.4"
        strokeDasharray="2 2"
      />
      <line
        x1="50"
        y1="62"
        x2="152"
        y2="62"
        stroke={c.pop}
        strokeOpacity="0.45"
        strokeWidth="0.4"
        strokeDasharray="2 2"
      />
      <line
        x1="80"
        y1="8"
        x2="80"
        y2="84"
        stroke={c.pop}
        strokeOpacity="0.45"
        strokeWidth="0.4"
        strokeDasharray="2 2"
      />
      <rect
        x="80"
        y="12"
        width="34"
        height="62"
        rx="5"
        fill="hsl(0 0% 0% / 0.4)"
        stroke={c.claro}
        strokeWidth="0.9"
      />
      <rect x="85" y="18" width="24" height="14" rx="2" fill={c.destaque} fillOpacity="0.5" />
      <rect x="85" y="36" width="24" height="3" rx="1.5" fill={c.claro} fillOpacity="0.6" />
      <rect x="85" y="42" width="17" height="3" rx="1.5" fill={c.claro} fillOpacity="0.4" />
      <rect x="85" y="56" width="24" height="9" rx="4.5" fill={c.pop} fillOpacity="0.7" />
      <path d="M118,70 C128,20 142,84 150,24" fill="none" stroke={c.destaque} strokeWidth="1.2" />
      <line
        x1="118"
        y1="70"
        x2="126"
        y2="52"
        stroke={c.claro}
        strokeOpacity="0.6"
        strokeWidth="0.5"
      />
      <line
        x1="150"
        y1="24"
        x2="142"
        y2="40"
        stroke={c.claro}
        strokeOpacity="0.6"
        strokeWidth="0.5"
      />
      {[
        [118, 70],
        [150, 24],
      ].map(([x, y], i) => (
        <rect key={i} x={(x ?? 0) - 2} y={(y ?? 0) - 2} width="4" height="4" fill={c.claro} />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <circle
          key={i}
          cx={124 + i * 9}
          cy="78"
          r="3.4"
          fill={`hsl(${(i * 70 + 20) % 360} 70% 60%)`}
          stroke={c.claro}
          strokeWidth="0.4"
        />
      ))}
      <path
        d="M100,50 l0,12 l3.4,-2.8 l2.6,6 l2.4,-1 l-2.6,-5.8 l4.4,-0.4 z"
        fill={c.claro}
        stroke="#000"
        strokeWidth="0.4"
        className="r-flutua"
      />
    </g>
  ),
};

/* ───────────── Escola F / G ───────────── */

const engsoft: Cena = {
  matiz: 160,
  desenhar: (c, r) => (
    <g>
      {[0, 1, 2].map((col) => (
        <g key={col}>
          <rect
            x={54 + col * 33}
            y="14"
            width="30"
            height="62"
            rx="2.4"
            fill="hsl(0 0% 0% / 0.3)"
            stroke={c.claro}
            strokeOpacity="0.6"
            strokeWidth="0.6"
          />
          <rect
            x={54 + col * 33}
            y="14"
            width="30"
            height="6"
            rx="2.4"
            fill={[c.traco, c.destaque, c.pop][col]}
            fillOpacity="0.6"
          />
          {Array.from({ length: 3 - col + (col === 2 ? 1 : 0) }, (_, k) => (
            <rect
              key={k}
              x={57 + col * 33}
              y={24 + k * 13}
              width="24"
              height="10"
              rx="1.6"
              fill={c.claro}
              fillOpacity={0.14 + r() * 0.14}
              stroke={c.claro}
              strokeOpacity="0.5"
              strokeWidth="0.4"
            />
          ))}
        </g>
      ))}
      <Seta x1={79} y1={36} x2={92} y2={36} cor={c.pop} fluxo />
      <polyline
        points="56,8 72,6 88,10 104,5 120,9 136,5"
        fill="none"
        stroke={c.pop}
        strokeWidth="0.8"
      />
      <polyline
        points="56,10 150,10"
        fill="none"
        stroke={c.traco}
        strokeOpacity="0.4"
        strokeWidth="0.4"
        strokeDasharray="1 2"
      />
    </g>
  ),
};

const poo: Cena = {
  matiz: 30,
  desenhar: (c) => {
    const caixa = (x: number, y: number, titulo: boolean, dest = false) => (
      <g key={`${x}-${y}`}>
        <rect
          x={x}
          y={y}
          width="22"
          height="13"
          rx="1.6"
          fill="hsl(0 0% 0% / 0.4)"
          stroke={dest ? c.pop : c.claro}
          strokeWidth="0.7"
        />
        {titulo && (
          <line
            x1={x}
            y1={y + 4.6}
            x2={x + 22}
            y2={y + 4.6}
            stroke={dest ? c.pop : c.claro}
            strokeWidth="0.5"
          />
        )}
        <rect
          x={x + 3}
          y={y + 7}
          width="12"
          height="1.8"
          rx="0.9"
          fill={c.claro}
          fillOpacity="0.5"
        />
        <rect
          x={x + 3}
          y={y + 10}
          width="8"
          height="1.8"
          rx="0.9"
          fill={c.claro}
          fillOpacity="0.35"
        />
      </g>
    );
    return (
      <g>
        <path
          d="M101,31 V36 M76,36 H126 M76,36 V40 M101,36 V40 M126,36 V40"
          stroke={c.traco}
          strokeWidth="0.7"
          fill="none"
        />
        <polygon
          points="101,25 97.4,31 104.6,31"
          fill="hsl(0 0% 0% / 0.3)"
          stroke={c.destaque}
          strokeWidth="0.7"
        />
        {caixa(90, 10, true, true)}
        {[65, 90, 115].map((x) => caixa(x, 40, true))}
        <path
          d="M76,53 V60 H65 V66 M76,60 H89 V66 M101,53 V60 H115 V66 M126,53 V60 H141 V66"
          stroke={c.traco}
          strokeWidth="0.7"
          fill="none"
          className="r-fluxo"
        />
        {[54, 80, 106, 132].map((x) => caixa(x, 66, false))}
      </g>
    );
  },
};

/* ───────────── Escola H ───────────── */

const bancos: Cena = {
  matiz: 210,
  desenhar: (c) => {
    const tabela = (x: number, y: number, w: number, linhas: number, dest: boolean) => (
      <g key={`${x}${y}`}>
        <rect
          x={x}
          y={y}
          width={w}
          height={6 + linhas * 5.4}
          rx="1.6"
          fill="hsl(0 0% 0% / 0.4)"
          stroke={c.claro}
          strokeWidth="0.7"
        />
        <rect
          x={x}
          y={y}
          width={w}
          height="6"
          rx="1.6"
          fill={dest ? c.pop : c.destaque}
          fillOpacity="0.55"
        />
        {Array.from({ length: linhas }, (_, i) => (
          <g key={i}>
            <rect
              x={x + 2.4}
              y={y + 8.4 + i * 5.4}
              width={w * 0.34}
              height="1.8"
              rx="0.9"
              fill={c.claro}
              fillOpacity="0.6"
            />
            <rect
              x={x + w * 0.5}
              y={y + 8.4 + i * 5.4}
              width={w * 0.3}
              height="1.8"
              rx="0.9"
              fill={c.claro}
              fillOpacity="0.3"
            />
          </g>
        ))}
      </g>
    );
    return (
      <g>
        {tabela(54, 14, 34, 3, false)}
        {tabela(112, 12, 36, 4, true)}
        {tabela(78, 56, 40, 3, false)}
        <path
          d="M88,26 H100 V30 H112"
          fill="none"
          stroke={c.traco}
          strokeWidth="0.8"
          className="r-fluxo"
        />
        <path
          d="M112,28 L106,25 M112,28 L106,31 M112,28 L106,28"
          stroke={c.claro}
          strokeWidth="0.6"
        />
        <path
          d="M130,36 V50 H118 V56 M98,56 V50 H70 V38"
          fill="none"
          stroke={c.traco}
          strokeWidth="0.8"
          className="r-fluxo"
        />
        <ellipse
          cx="142"
          cy="66"
          rx="9"
          ry="3"
          fill={c.traco}
          fillOpacity="0.3"
          stroke={c.claro}
          strokeWidth="0.6"
        />
        <path
          d="M133,66 v10 a9,3 0 0 0 18,0 v-10"
          fill={c.traco}
          fillOpacity="0.16"
          stroke={c.claro}
          strokeWidth="0.6"
        />
      </g>
    );
  },
};

/* ───────────── Escola I ───────────── */

const redes: Cena = {
  matiz: 225,
  desenhar: (c) => (
    <g>
      {Array.from({ length: 7 }, (_, i) => (
        <g key={i}>
          <path
            d={`M78,${64 - i * 7} l26,-8 l30,8 l-26,8 z`}
            fill={`hsl(${225 + i * 14} 60% 60% / ${0.12 + i * 0.03})`}
            stroke={c.claro}
            strokeOpacity="0.7"
            strokeWidth="0.6"
          />
          <text
            x="62"
            y={66 - i * 7}
            fontSize="4.4"
            fill={c.claro}
            fillOpacity="0.85"
          >{`L${i + 1}`}</text>
        </g>
      ))}
      <line
        x1="98"
        y1="12"
        x2="98"
        y2="62"
        stroke={c.pop}
        strokeWidth="0.6"
        strokeDasharray="1.6 2.4"
        className="r-fluxo"
      />
      <g className="r-flutua">
        <rect
          x="140"
          y="22"
          width="14"
          height="10"
          rx="1.4"
          fill="hsl(0 0% 0% / 0.4)"
          stroke={c.pop}
          strokeWidth="0.7"
        />
        <polyline points="140,22 147,28 154,22" fill="none" stroke={c.pop} strokeWidth="0.6" />
      </g>
      <path
        d="M136,72 q10,-20 18,-12"
        fill="none"
        stroke={c.destaque}
        strokeWidth="0.8"
        className="r-fluxo"
      />
    </g>
  ),
};

const redescorp: Cena = {
  matiz: 180,
  desenhar: (c) => {
    const sw = (x: number, y: number, w: number, dest = false) => (
      <g key={`${x}${y}`}>
        <rect
          x={x - w / 2}
          y={y - 3.6}
          width={w}
          height="7.2"
          rx="1.4"
          fill="hsl(0 0% 0% / 0.4)"
          stroke={dest ? c.pop : c.claro}
          strokeWidth="0.7"
        />
        {Array.from({ length: Math.floor(w / 4) }, (_, i) => (
          <rect
            key={i}
            x={x - w / 2 + 2 + i * 4}
            y={y - 1}
            width="2"
            height="2"
            fill={dest ? c.pop : c.destaque}
          />
        ))}
      </g>
    );
    return (
      <g>
        <path
          d="M96,6 a6,4 0 0 1 11,-2 a5,4 0 0 1 9,3 a4,3 0 0 1 -1,5 h-17 a4,3 0 0 1 -2,-6z"
          fill={c.traco}
          fillOpacity="0.22"
          stroke={c.claro}
          strokeWidth="0.5"
        />
        <path d="M106,13 V22" stroke={c.traco} strokeWidth="0.7" className="r-fluxo" />
        {sw(106, 26, 30, true)}
        <path
          d="M96,29 L80,40 M116,29 L132,40"
          stroke={c.traco}
          strokeWidth="0.7"
          className="r-fluxo"
        />
        {sw(80, 44, 22)}
        {sw(132, 44, 22)}
        <path
          d="M72,48 L64,60 M88,48 L96,60 M124,48 L116,60 M140,48 L148,60"
          stroke={c.traco}
          strokeWidth="0.6"
        />
        {[64, 96, 116, 148].map((x) => (
          <g key={x}>
            <rect
              x={x - 5}
              y="60"
              width="10"
              height="7"
              rx="1"
              fill={c.traco}
              fillOpacity="0.25"
              stroke={c.claro}
              strokeWidth="0.5"
            />
            <rect x={x - 2} y="68" width="4" height="1.6" fill={c.claro} fillOpacity="0.6" />
          </g>
        ))}
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            d={`M${148 - 3 - i * 3.4},${54 - i * 1.4} a${4 + i * 3.4},${4 + i * 3.4} 0 0 1 ${6 + i * 6.8},0`}
            fill="none"
            stroke={c.pop}
            strokeWidth="0.6"
            strokeOpacity={0.9 - i * 0.2}
            transform="translate(0,-14)"
          />
        ))}
        <g transform="translate(56,26)">
          {[0, 1, 2].map((r2) => (
            <g key={r2}>
              {[0, 1].map((k) => (
                <rect
                  key={k}
                  x={k * 9 + (r2 % 2) * 4.5}
                  y={r2 * 4.4}
                  width="8"
                  height="3.6"
                  fill={c.pop}
                  fillOpacity="0.4"
                  stroke={c.claro}
                  strokeWidth="0.3"
                />
              ))}
            </g>
          ))}
        </g>
      </g>
    );
  },
};

/* ───────────── Escola J ───────────── */

const infra: Cena = {
  matiz: 255,
  desenhar: (c, r) => (
    <g>
      {Array.from({ length: 9 }, (_, i) => (
        <line
          key={i}
          x1={104 + (i - 4) * 4}
          y1="50"
          x2={104 + (i - 4) * 22}
          y2="88"
          stroke={c.traco}
          strokeOpacity="0.35"
          strokeWidth="0.4"
        />
      ))}
      {[56, 66, 76].map((y) => (
        <line
          key={y}
          x1="40"
          y1={y + 6}
          x2="170"
          y2={y + 6}
          stroke={c.traco}
          strokeOpacity="0.25"
          strokeWidth="0.4"
        />
      ))}
      {[0, 1, 2, 3].map((k) => (
        <g key={k} transform={`translate(${60 + k * 22},${10 + k * 1.5})`}>
          <rect
            width="18"
            height={62 - k * 2}
            rx="1.4"
            fill="hsl(0 0% 0% / 0.5)"
            stroke={c.claro}
            strokeWidth="0.6"
          />
          {Array.from({ length: 9 }, (_, u) => (
            <g key={u}>
              <rect
                x="2"
                y={3 + u * 6}
                width="14"
                height="4.4"
                rx="0.8"
                fill={c.traco}
                fillOpacity="0.22"
                stroke={c.claro}
                strokeOpacity="0.4"
                strokeWidth="0.3"
              />
              <circle
                cx="4.4"
                cy={5.2 + u * 6}
                r="0.8"
                fill={r() > 0.5 ? c.pop : c.destaque}
                className={u % 3 === 0 ? 'r-pisca' : undefined}
              />
            </g>
          ))}
        </g>
      ))}
    </g>
  ),
};

const servcorp: Cena = {
  matiz: 200,
  desenhar: (c) => (
    <g>
      <rect
        x="52"
        y="12"
        width="64"
        height="40"
        rx="2.4"
        fill="hsl(0 0% 0% / 0.6)"
        stroke={c.claro}
        strokeWidth="0.7"
      />
      <rect x="52" y="12" width="64" height="5.4" rx="2.4" fill={c.traco} fillOpacity="0.5" />
      <text x="56" y="28" fontSize="4.4" fill={c.pop} fontFamily="monospace">
        PS&gt; Get-ADUser
      </text>
      <text x="56" y="35" fontSize="4.4" fill={c.claro} fillOpacity="0.8" fontFamily="monospace">
        Name Enabled
      </text>
      <text x="56" y="42" fontSize="4.4" fill={c.claro} fillOpacity="0.6" fontFamily="monospace">
        rsaes True
      </text>
      <rect x="86" y="44" width="2.4" height="4" fill={c.pop} className="r-pisca" />
      <g transform="translate(124,12)">
        <rect
          width="26"
          height="64"
          rx="1.6"
          fill="hsl(0 0% 0% / 0.5)"
          stroke={c.claro}
          strokeWidth="0.6"
        />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <rect
              x="2.4"
              y={3 + i * 11.6}
              width="21"
              height="9"
              rx="1"
              fill={c.traco}
              fillOpacity="0.2"
              stroke={c.claro}
              strokeOpacity="0.5"
              strokeWidth="0.3"
            />
            <circle cx="5.6" cy={7.5 + i * 11.6} r="1" fill={i === 1 ? c.pop : c.destaque} />
          </g>
        ))}
      </g>
      <path
        d="M58,58 V78 M58,64 H66 M58,78 H66 M72,64 V70 M72,70 H80"
        fill="none"
        stroke={c.traco}
        strokeWidth="0.6"
      />
      {[
        [66, 60],
        [66, 74],
        [80, 66],
      ].map(([x, y], i) => (
        <path
          key={i}
          d={`M${x},${(y ?? 0) + 2} h4 l1,-1.6 h7 v8 h-12 z`}
          fill={i === 0 ? c.pop : c.destaque}
          fillOpacity="0.5"
          stroke={c.claro}
          strokeWidth="0.4"
        />
      ))}
      <rect
        x="53"
        y="54"
        width="9"
        height="8"
        rx="1.4"
        fill={c.pop}
        fillOpacity="0.6"
        stroke={c.claro}
        strokeWidth="0.4"
      />
    </g>
  ),
};

const suporte: Cena = {
  matiz: 55,
  desenhar: (c) => (
    <g>
      <path
        d="M62,46 a22,22 0 0 1 44,0"
        fill="none"
        stroke={c.claro}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <rect
        x="57"
        y="42"
        width="8"
        height="16"
        rx="3"
        fill={c.destaque}
        fillOpacity="0.75"
        stroke={c.claro}
        strokeWidth="0.7"
      />
      <rect
        x="103"
        y="42"
        width="8"
        height="16"
        rx="3"
        fill={c.destaque}
        fillOpacity="0.75"
        stroke={c.claro}
        strokeWidth="0.7"
      />
      <path d="M107,58 q0,10 -12,10" fill="none" stroke={c.claro} strokeWidth="1.2" />
      <circle cx="93" cy="68" r="2.6" fill={c.pop} />
      <g className="r-flutua">
        <rect
          x="116"
          y="12"
          width="36"
          height="16"
          rx="2.4"
          fill="hsl(0 0% 0% / 0.45)"
          stroke={c.claro}
          strokeWidth="0.7"
        />
        <rect x="120" y="17" width="20" height="2.2" rx="1.1" fill={c.claro} fillOpacity="0.7" />
        <rect x="120" y="22" width="14" height="2.2" rx="1.1" fill={c.claro} fillOpacity="0.4" />
        <polyline
          points="143,17 145.4,20 149.4,15"
          fill="none"
          stroke={c.pop}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </g>
      <rect
        x="120"
        y="34"
        width="32"
        height="14"
        rx="2.4"
        fill={c.traco}
        fillOpacity="0.2"
        stroke={c.claro}
        strokeOpacity="0.6"
        strokeWidth="0.6"
      />
      <circle cx="136" cy="68" r="9" fill="none" stroke={c.traco} strokeWidth="1.2" />
      <path
        d="M136,59 a9,9 0 0 1 8,13"
        fill="none"
        stroke={c.pop}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <line x1="136" y1="68" x2="136" y2="63" stroke={c.claro} strokeWidth="0.8" />
      <line x1="136" y1="68" x2="140" y2="70" stroke={c.claro} strokeWidth="0.8" />
      <path d="M118,52 h14 l-3,4 h-11 z" fill={c.destaque} fillOpacity="0.4" />
    </g>
  ),
};

const governanca: Cena = {
  matiz: 70,
  desenhar: (c) => (
    <g>
      {Array.from({ length: 5 }, (_, row) =>
        Array.from({ length: 5 }, (_, col) => {
          const n = (5 - row) * (col + 1);
          const cor = n <= 4 ? 130 : n <= 9 ? 55 : n <= 16 ? 25 : 355;
          return (
            <rect
              key={`${row}-${col}`}
              x={96 + col * 11}
              y={14 + row * 11}
              width="10"
              height="10"
              rx="1.4"
              fill={`hsl(${cor} 62% 52% / 0.55)`}
              stroke={c.claro}
              strokeOpacity="0.5"
              strokeWidth="0.4"
            />
          );
        }),
      )}
      <circle
        cx="116"
        cy="36"
        r="3.4"
        fill="none"
        stroke={c.claro}
        strokeWidth="1"
        className="r-pulso"
      />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect
            x="56"
            y={16 + i * 13}
            width="6"
            height="6"
            rx="1.2"
            fill="none"
            stroke={c.claro}
            strokeWidth="0.8"
          />
          {i < 2 && (
            <polyline
              points={`57.2,${19 + i * 13} 59,${21 + i * 13} 62,${16.6 + i * 13}`}
              fill="none"
              stroke={c.pop}
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          )}
          <rect
            x="66"
            y={17.4 + i * 13}
            width={22 - i * 2}
            height="2.4"
            rx="1.2"
            fill={c.claro}
            fillOpacity="0.55"
          />
        </g>
      ))}
      <path
        d="M66,58 l10,3 v8 c0,6 -5,9 -10,11 c-5,-2 -10,-5 -10,-11 v-8 z"
        fill={c.traco}
        fillOpacity="0.25"
        stroke={c.destaque}
        strokeWidth="0.9"
      />
    </g>
  ),
};

/* ───────────── Escola K / L ───────────── */

const ia: Cena = {
  matiz: 275,
  desenhar: (c, r) => {
    const aneis = [12, 22, 33];
    const nos: Array<[number, number]> = [];
    aneis.forEach((raio, k) => {
      const q = 5 + k * 3;
      for (let i = 0; i < q; i++) {
        const a = (i / q) * Math.PI * 2 + k;
        nos.push([105 + raio * Math.cos(a), 45 + raio * 0.9 * Math.sin(a)]);
      }
    });
    return (
      <g>
        {aneis.map((raio) => (
          <ellipse
            key={raio}
            cx="105"
            cy="45"
            rx={raio}
            ry={raio * 0.9}
            fill="none"
            stroke={c.traco}
            strokeOpacity="0.25"
            strokeWidth="0.4"
          />
        ))}
        {nos.map((p, i) => (
          <line
            key={`l${i}`}
            x1="105"
            y1="45"
            x2={p[0]}
            y2={p[1]}
            stroke={c.traco}
            strokeOpacity={0.15 + r() * 0.25}
            strokeWidth="0.4"
            className={i % 6 === 0 ? 'r-fluxo' : undefined}
          />
        ))}
        {nos.map((p, i) => (
          <circle
            key={i}
            cx={p[0]}
            cy={p[1]}
            r={1 + r() * 1.5}
            fill={i % 7 === 0 ? c.pop : c.claro}
            fillOpacity="0.9"
          />
        ))}
        <circle cx="105" cy="45" r="9" fill={c.pop} fillOpacity="0.3" className="r-pulso" />
        <circle cx="105" cy="45" r="4" fill={c.claro} />
        <path
          d="M148,14 l1.6,4 l4,1.6 l-4,1.6 l-1.6,4 l-1.6,-4 l-4,-1.6 l4,-1.6z"
          fill={c.pop}
          className="r-pulso"
        />
      </g>
    );
  },
};

const prompt: Cena = {
  matiz: 310,
  desenhar: (c) => (
    <g>
      <rect
        x="56"
        y="12"
        width="64"
        height="22"
        rx="4"
        fill={c.traco}
        fillOpacity="0.2"
        stroke={c.claro}
        strokeWidth="0.7"
      />
      <rect x="62" y="18" width="46" height="2.4" rx="1.2" fill={c.claro} fillOpacity="0.7" />
      <rect x="62" y="24" width="30" height="2.4" rx="1.2" fill={c.claro} fillOpacity="0.45" />
      <rect x="94" y="23.6" width="2" height="4" fill={c.pop} className="r-pisca" />
      <rect
        x="88"
        y="40"
        width="64"
        height="26"
        rx="4"
        fill="hsl(0 0% 0% / 0.4)"
        stroke={c.pop}
        strokeWidth="0.7"
      />
      {[
        [94, 46, 14],
        [110, 46, 10],
        [122, 46, 18],
        [94, 54, 20],
        [116, 54, 12],
        [130, 54, 16],
      ].map(([x, y, w], i) => (
        <rect
          key={i}
          x={x}
          y={y}
          width={w}
          height="5.4"
          rx="2.7"
          fill={i % 3 === 0 ? c.pop : c.destaque}
          fillOpacity={0.5}
          stroke={c.claro}
          strokeOpacity="0.5"
          strokeWidth="0.3"
        />
      ))}
      <text x="56" y="76" fontSize="4.4" fill={c.claro} fillOpacity="0.8">
        temperatura
      </text>
      <rect x="86" y="73" width="46" height="2.6" rx="1.3" fill={c.claro} fillOpacity="0.25" />
      <rect x="86" y="73" width="30" height="2.6" rx="1.3" fill={c.pop} />
      <circle cx="116" cy="74.3" r="2.6" fill={c.claro} />
    </g>
  ),
};

const apisMicro: Cena = {
  matiz: 165,
  desenhar: (c) => (
    <g>
      {[
        [80, 22],
        [80, 58],
        [120, 40],
        [140, 22],
        [140, 58],
      ].map(([x, y], i) => (
        <g key={i}>
          <line x1="100" y1="40" x2={x} y2={y} stroke={c.claro} strokeOpacity="0.5" />
          <circle cx={x} cy={y} r="4" fill={c.destaque} className="r-pisca" />
        </g>
      ))}
      <circle cx="100" cy="40" r="6" fill={c.pop} className="r-pulso" />
    </g>
  ),
};

const requisitos: Cena = {
  matiz: 110,
  desenhar: (c) => (
    <g>
      {[20, 34, 48, 62].map((y, i) => (
        <g key={y}>
          <circle cx="78" cy={y} r="2.5" fill={i === 0 ? c.pop : c.destaque} className="r-pisca" />
          <line x1="86" y1={y} x2={150 - i * 14} y2={y} stroke={c.claro} strokeOpacity="0.55" />
        </g>
      ))}
    </g>
  ),
};

const testes: Cena = {
  matiz: 135,
  desenhar: (c) => (
    <g>
      {[22, 40, 58].map((y, i) => (
        <g key={y}>
          <rect x="74" y={y - 5} width="10" height="10" rx="2" fill="none" stroke={c.claro} />
          <path
            d={i === 1 ? 'M76 ' + (y - 3) + 'l6 6m0 -6l-6 6' : 'M76 ' + y + 'l2 3 4 -6'}
            fill="none"
            stroke={i === 1 ? c.pop : c.destaque}
            strokeWidth="1.4"
            className="r-pisca"
          />
          <line x1="92" y1={y} x2={128 + i * 6} y2={y} stroke={c.claro} strokeOpacity="0.5" />
        </g>
      ))}
    </g>
  ),
};

const devops: Cena = {
  matiz: 95,
  desenhar: (c) => (
    <g>
      <path
        d="M80 40c0-14 16-14 26 0s26 14 26 0-16-14-26 0-26 14-26 0z"
        fill="none"
        stroke={c.claro}
        strokeOpacity="0.6"
        strokeWidth="1.6"
      />
      <circle cx="106" cy="40" r="2.6" fill={c.pop} className="r-pisca" />
      <circle cx="132" cy="40" r="2.2" fill={c.destaque} className="r-pisca" />
    </g>
  ),
};

const ctfl: Cena = {
  matiz: 65,
  desenhar: (c) => (
    <g>
      <rect
        x="88"
        y="22"
        width="36"
        height="44"
        rx="4"
        fill="none"
        stroke={c.claro}
        strokeOpacity="0.55"
      />
      <path d="M95 36l4 4 8-9M95 52l4 4 8-9" fill="none" stroke={c.claro} strokeOpacity="0.45" />
      <circle cx="122" cy="24" r="2.6" fill={c.pop} className="r-pisca" />
      <circle cx="90" cy="64" r="2.2" fill={c.destaque} className="r-pisca" />
    </g>
  ),
};

const sociedade: Cena = {
  matiz: 145,
  desenhar: (c) => (
    <g>
      <circle cx="106" cy="40" r="20" fill="none" stroke={c.claro} strokeOpacity="0.55" />
      <path
        d="M86 40h40M106 20c8 10 8 30 0 40M106 20c-8 10-8 30 0 40"
        fill="none"
        stroke={c.claro}
        strokeOpacity="0.4"
      />
      <circle cx="120" cy="28" r="2.6" fill={c.pop} className="r-pisca" />
      <circle cx="94" cy="50" r="2.2" fill={c.destaque} className="r-pisca" />
    </g>
  ),
};

const ciberseguranca: Cena = {
  matiz: 350,
  desenhar: (c, r) => (
    <g>
      {Array.from({ length: 12 }, (_, col) => (
        <g key={col}>
          {Array.from({ length: 7 }, (_, k) => (
            <text
              key={k}
              x={50 + col * 8.6}
              y={12 + k * 11 + (col % 3) * 3}
              fontSize="4.6"
              fill={c.traco}
              fillOpacity={0.12 + r() * 0.3}
              fontFamily="monospace"
            >
              {r() > 0.5 ? '1' : '0'}
            </text>
          ))}
        </g>
      ))}
      <polygon
        points={hexPts(104, 46, 36)}
        fill="none"
        stroke={c.traco}
        strokeOpacity="0.5"
        strokeWidth="0.7"
      />
      <polygon
        points={hexPts(104, 46, 30)}
        fill="hsl(0 0% 0% / 0.35)"
        stroke={c.destaque}
        strokeWidth="0.7"
      />
      <path
        d="M94,44 v-6 a10,10 0 0 1 20,0 v6"
        fill="none"
        stroke={c.claro}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <rect
        x="88"
        y="44"
        width="32"
        height="24"
        rx="3.4"
        fill={c.traco}
        fillOpacity="0.4"
        stroke={c.claro}
        strokeWidth="1"
      />
      <circle cx="104" cy="54" r="3" fill={c.pop} className="r-pulso" />
      <rect x="102.8" y="55" width="2.4" height="7" rx="1.2" fill={c.pop} />
      <line
        x1="62"
        y1="22"
        x2="146"
        y2="22"
        stroke={c.pop}
        strokeWidth="0.8"
        strokeOpacity="0.8"
        className="r-varre"
      />
    </g>
  ),
};

const matematica: Cena = {
  matiz: 20,
  desenhar: (c) => {
    const curva = Array.from({ length: 22 }, (_, i) => {
      const x = -2 + i * 0.2;
      return [92 + x * 13, 70 - x * x * 4.4 - 4] as const;
    });
    const desce = [[-1.8], [-1.0], [-0.4], [-0.1]].map(
      ([x]) => [92 + (x ?? 0) * 13, 70 - (x ?? 0) * (x ?? 0) * 4.4 - 4] as const,
    );
    return (
      <g>
        {Array.from({ length: 8 }, (_, i) => (
          <line
            key={`h${i}`}
            x1="56"
            y1={14 + i * 9}
            x2="150"
            y2={14 + i * 9}
            stroke={c.traco}
            strokeOpacity="0.14"
            strokeWidth="0.4"
          />
        ))}
        <line
          x1="92"
          y1="10"
          x2="92"
          y2="76"
          stroke={c.claro}
          strokeOpacity="0.6"
          strokeWidth="0.6"
        />
        <line
          x1="54"
          y1="70"
          x2="152"
          y2="70"
          stroke={c.claro}
          strokeOpacity="0.6"
          strokeWidth="0.6"
        />
        <polyline points={pts(curva)} fill="none" stroke={c.destaque} strokeWidth="1.4" />
        <polyline
          points={pts(desce)}
          fill="none"
          stroke={c.pop}
          strokeWidth="0.6"
          strokeDasharray="1.6 1.6"
          className="r-fluxo"
        />
        {desce.map((p, i) => (
          <circle key={i} cx={p[0]} cy={p[1]} r={2.4 - i * 0.3} fill={c.pop} />
        ))}
        <Seta x1={92} y1={70} x2={124} y2={50} cor={c.claro} />
        <Seta x1={92} y1={70} x2={112} y2={28} cor={c.traco} />
        <text x="128" y="22" fontSize="11" fill={c.claro} fillOpacity="0.85">
          Σ
        </text>
        <text x="60" y="22" fontSize="5" fill={c.claro} fillOpacity="0.75">
          f(x) = x²
        </text>
      </g>
    );
  },
};

const sio: Cena = {
  matiz: 175,
  desenhar: (c) => (
    <g>
      <g className="r-gira">
        <circle
          cx="104"
          cy="45"
          r="36"
          fill="none"
          stroke={c.traco}
          strokeOpacity="0.45"
          strokeWidth="0.6"
          strokeDasharray="2 3"
        />
      </g>
      {[
        [104, 10, 'CRM'],
        [146, 45, 'BI'],
        [104, 80, 'RH'],
        [62, 45, '$'],
      ].map(([x, y, rot], i) => (
        <g key={i}>
          <line
            x1="104"
            y1="45"
            x2={Number(x)}
            y2={Number(y)}
            stroke={c.destaque}
            strokeWidth="0.8"
            className="r-fluxo"
          />
          <circle
            cx={Number(x)}
            cy={Number(y)}
            r="7.4"
            fill="hsl(0 0% 0% / 0.5)"
            stroke={i === 0 ? c.pop : c.claro}
            strokeWidth="0.9"
          />
          <text x={Number(x)} y={Number(y) + 2} fontSize="5" fill={c.claro} textAnchor="middle">
            {String(rot)}
          </text>
        </g>
      ))}
      <rect
        x="86"
        y="30"
        width="36"
        height="30"
        rx="3"
        fill="hsl(0 0% 0% / 0.45)"
        stroke={c.claro}
        strokeWidth="0.9"
      />
      <text x="104" y="49" fontSize="9" fill={c.claro} textAnchor="middle" fontWeight="700">
        ERP
      </text>
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={124 + i * 6}
          y={70 - i * 4 - 4}
          width="4.4"
          height={4 + i * 4}
          fill={c.pop}
          fillOpacity={0.4 + i * 0.15}
        />
      ))}
      <circle cx="104" cy="45" r="20" fill={c.pop} fillOpacity="0.12" className="r-pulso" />
    </g>
  ),
};

const projetos: Cena = {
  matiz: 125,
  desenhar: (c) => (
    <g>
      {[0, 1, 2, 3, 4].map((i) => (
        <line
          key={i}
          x1={62 + i * 20}
          y1="12"
          x2={62 + i * 20}
          y2="76"
          stroke={c.traco}
          strokeOpacity="0.25"
          strokeWidth="0.4"
        />
      ))}
      {[
        [62, 14, 36, false],
        [86, 28, 40, true],
        [112, 42, 34, true],
        [62, 56, 50, false],
        [118, 68, 28, false],
      ].map(([x, y, w, crit], i) => (
        <g key={i}>
          <rect
            x={Number(x)}
            y={Number(y)}
            width={Number(w)}
            height="9"
            rx="2"
            fill={crit ? c.pop : c.traco}
            fillOpacity={crit ? 0.7 : 0.35}
            stroke={c.claro}
            strokeOpacity="0.6"
            strokeWidth="0.5"
          />
          <rect
            x={Number(x)}
            y={Number(y)}
            width={Number(w) * 0.55}
            height="9"
            rx="2"
            fill={c.claro}
            fillOpacity="0.22"
          />
        </g>
      ))}
      <path
        d="M98,23 q4,0 4,5 M126,37 q4,0 4,5"
        fill="none"
        stroke={c.pop}
        strokeWidth="0.8"
        className="r-fluxo"
      />
      <line
        x1="112"
        y1="8"
        x2="112"
        y2="80"
        stroke={c.destaque}
        strokeWidth="0.8"
        className="r-flutua"
      />
      <polygon points="108,5 116,5 112,11" fill={c.destaque} />
      <polygon points="146,16 152,16 152,22 149,20 146,22" fill={c.claro} fillOpacity="0.8" />
    </g>
  ),
};

const carreira: Cena = {
  matiz: 35,
  desenhar: (c) => (
    <g>
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x={58 + i * 16}
          y={68 - i * 11}
          width="16"
          height={14 + i * 11}
          fill={c.traco}
          fillOpacity={0.18 + i * 0.07}
          stroke={c.claro}
          strokeOpacity="0.6"
          strokeWidth="0.6"
        />
      ))}
      <polyline
        points="64,62 80,54 96,43 112,32 128,21"
        fill="none"
        stroke={c.pop}
        strokeWidth="1"
        strokeDasharray="2 2"
        className="r-fluxo"
      />
      <line x1="136" y1="13" x2="136" y2="26" stroke={c.claro} strokeWidth="0.8" />
      <polygon points="136,13 148,17 136,21" fill={c.pop} />
      <g className="r-flutua">
        <circle
          cx="100"
          cy="14"
          r="6"
          fill={c.destaque}
          fillOpacity="0.35"
          stroke={c.claro}
          strokeWidth="0.7"
        />
        <path d="M98,19 h4 M98.6,21 h2.8" stroke={c.claro} strokeWidth="0.7" />
        <path d="M100,10.5 v3.5 M97.5,12.5 h5" stroke={c.claro} strokeWidth="0.5" />
      </g>
      {[0, 1, 2].map((i) => (
        <g key={i} className={i === 1 ? 'r-pulso' : undefined}>
          <circle
            cx={60 + i * 7}
            cy={30 - i * 4}
            r="3.4"
            fill={c.pop}
            fillOpacity="0.55"
            stroke={c.claro}
            strokeWidth="0.5"
          />
          <text
            x={60 + i * 7}
            y={31.4 - i * 4}
            fontSize="3.6"
            fill="#000"
            textAnchor="middle"
            fontWeight="700"
          >
            $
          </text>
        </g>
      ))}
    </g>
  ),
};

const integrador: Cena = {
  matiz: 265,
  desenhar: (c) => (
    <g>
      <rect
        x="56"
        y="14"
        width="92"
        height="62"
        rx="5"
        fill={c.traco}
        fillOpacity="0.14"
        stroke={c.claro}
        strokeOpacity="0.7"
        strokeWidth="0.8"
      />
      <line
        x1="56"
        y1="24"
        x2="148"
        y2="24"
        stroke={c.claro}
        strokeOpacity="0.5"
        strokeWidth="0.6"
      />
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          cx={62 + i * 6}
          cy="19"
          r="1.6"
          fill={i === 2 ? c.pop : c.claro}
          fillOpacity="0.8"
        />
      ))}
      <g className="r-flutua">
        <polygon
          points="84,33 102,40 84,47 66,40"
          fill={c.destaque}
          fillOpacity="0.4"
          stroke={c.claro}
          strokeWidth="0.7"
        />
        <polyline
          points="66,46 84,54 102,46"
          fill="none"
          stroke={c.claro}
          strokeOpacity="0.8"
          strokeWidth="0.7"
        />
        <polyline
          points="66,53 84,61 102,53"
          fill="none"
          stroke={c.pop}
          strokeOpacity="0.8"
          strokeWidth="0.7"
        />
        <circle cx="84" cy="40" r="2.4" fill={c.pop} className="r-pulso" />
      </g>
      <rect x="110" y="31" width="28" height="4" rx="1" fill={c.claro} fillOpacity="0.8" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect
            x="110"
            y={41 + i * 8}
            width={i % 2 ? 22 : 26}
            height="2.4"
            rx="1"
            fill={c.claro}
            fillOpacity="0.4"
          />
          <path
            d={`M105,${42 + i * 8} l1.6,1.8 l3,-3.4`}
            fill="none"
            stroke={c.pop}
            strokeWidth="0.9"
            className={i === 3 ? 'r-pisca' : undefined}
          />
        </g>
      ))}
      <polygon points="134,6 146,6 140,12" fill={c.destaque} fillOpacity="0.8" />
    </g>
  ),
};

const analiseDados: Cena = {
  matiz: 190,
  desenhar: (c) => (
    <g>
      <line
        x1="60"
        y1="70"
        x2="150"
        y2="70"
        stroke={c.claro}
        strokeOpacity="0.6"
        strokeWidth="0.8"
      />
      <line
        x1="60"
        y1="14"
        x2="60"
        y2="70"
        stroke={c.claro}
        strokeOpacity="0.6"
        strokeWidth="0.8"
      />
      {[18, 30, 22, 40, 34].map((h, i) => (
        <rect
          key={i}
          x={68 + i * 15}
          y={64 - h}
          width="9"
          height={h}
          rx="1.5"
          fill={i === 3 ? c.pop : c.traco}
          fillOpacity={i === 3 ? 0.9 : 0.45}
          stroke={c.claro}
          strokeOpacity="0.6"
          strokeWidth="0.6"
          className={i === 3 ? 'r-pulso' : undefined}
        />
      ))}
      <polyline
        points="72,50 87,38 102,44 117,22 132,28"
        fill="none"
        stroke={c.destaque}
        strokeWidth="1.1"
        strokeLinejoin="round"
        className="r-flutua"
      />
      {[
        [72, 50],
        [87, 38],
        [102, 44],
        [117, 22],
        [132, 28],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.8" fill={c.claro} />
      ))}
    </g>
  ),
};

const pythonDados: Cena = {
  matiz: 175,
  desenhar: (c) => (
    <g>
      <rect
        x="62"
        y="16"
        width="86"
        height="52"
        rx="3"
        fill="none"
        stroke={c.claro}
        strokeOpacity="0.6"
        strokeWidth="0.9"
      />
      {[0, 1, 2].map((i) => (
        <line
          key={`h${i}`}
          x1="62"
          y1={29 + i * 13}
          x2="148"
          y2={29 + i * 13}
          stroke={c.claro}
          strokeOpacity="0.45"
          strokeWidth="0.6"
        />
      ))}
      {[0, 1].map((i) => (
        <line
          key={`v${i}`}
          x1={90 + i * 29}
          y1="16"
          x2={90 + i * 29}
          y2="68"
          stroke={c.claro}
          strokeOpacity="0.45"
          strokeWidth="0.6"
        />
      ))}
      <rect x="62" y="16" width="86" height="13" rx="3" fill={c.traco} fillOpacity="0.35" />
      {[0, 1, 2, 3].map((i) => (
        <circle
          key={i}
          cx={76 + (i % 2) * 29}
          cy={48 + Math.floor(i / 2) * 13 - 6}
          r="2.2"
          fill={i === 2 ? c.pop : c.destaque}
          fillOpacity="0.85"
          className={i === 2 ? 'r-pulso' : 'r-pisca'}
        />
      ))}
    </g>
  ),
};

const mlPython: Cena = {
  matiz: 300,
  desenhar: (c) => (
    <g>
      <line
        x1="64"
        y1="62"
        x2="150"
        y2="62"
        stroke={c.claro}
        strokeOpacity="0.5"
        strokeWidth="0.8"
      />
      <line
        x1="64"
        y1="62"
        x2="64"
        y2="14"
        stroke={c.claro}
        strokeOpacity="0.5"
        strokeWidth="0.8"
      />
      <line x1="68" y1="56" x2="146" y2="22" stroke={c.pop} strokeWidth="1.2" className="r-pulso" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle
          key={i}
          cx={74 + i * 13}
          cy={52 - i * 5.6 + (i % 2 === 0 ? 5 : -5)}
          r="2.4"
          fill={c.destaque}
          fillOpacity="0.85"
          className="r-pisca"
        />
      ))}
    </g>
  ),
};

const fastapiApi: Cena = {
  matiz: 150,
  desenhar: (c) => (
    <g>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect
            x="70"
            y={16 + i * 17}
            width="70"
            height="12"
            rx="3"
            fill="none"
            stroke={c.claro}
            strokeOpacity="0.6"
            strokeWidth="0.9"
          />
          <circle
            cx="78"
            cy={22 + i * 17}
            r="2"
            fill={i === 1 ? c.pop : c.destaque}
            className={i === 1 ? 'r-pulso' : 'r-pisca'}
          />
          <line
            x1="86"
            y1={22 + i * 17}
            x2="132"
            y2={22 + i * 17}
            stroke={c.claro}
            strokeOpacity="0.45"
            strokeWidth="0.8"
          />
        </g>
      ))}
    </g>
  ),
};

const github: Cena = {
  matiz: 255,
  desenhar: (c) => (
    <g>
      <line x1="70" y1="40" x2="140" y2="40" stroke={c.claro} strokeOpacity="0.6" strokeWidth="1" />
      <path
        d="M92 40 Q102 20 118 20 L140 20"
        fill="none"
        stroke={c.claro}
        strokeOpacity="0.6"
        strokeWidth="1"
      />
      <path
        d="M92 40 Q102 60 118 60 L132 60 Q136 50 140 40"
        fill="none"
        stroke={c.destaque}
        strokeOpacity="0.8"
        strokeWidth="1"
      />
      {[70, 92, 118, 140].map((x, i) => (
        <circle
          key={x}
          cx={x}
          cy={40}
          r="3"
          fill={i === 3 ? c.pop : c.destaque}
          className={i === 3 ? 'r-pulso' : 'r-pisca'}
        />
      ))}
      <circle cx="118" cy="20" r="3" fill={c.destaque} className="r-pisca" />
      <circle cx="118" cy="60" r="3" fill={c.destaque} className="r-pisca" />
    </g>
  ),
};

const llmRag: Cena = {
  matiz: 330,
  desenhar: (c) => (
    <g>
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={46 + i * 22}
          y={50 - i * 9}
          width="38"
          height="14"
          rx="3"
          fill="none"
          stroke={c.claro}
          strokeOpacity="0.7"
          strokeWidth="1"
        />
      ))}
      <line
        x1="112"
        y1="43"
        x2="140"
        y2="28"
        stroke={c.destaque}
        strokeOpacity="0.8"
        strokeWidth="1"
      />
      <line
        x1="112"
        y1="43"
        x2="140"
        y2="58"
        stroke={c.destaque}
        strokeOpacity="0.5"
        strokeWidth="1"
      />
      <circle cx="112" cy="43" r="4" fill={c.pop} className="r-pulso" />
      <circle cx="140" cy="28" r="3" fill={c.destaque} className="r-pisca" />
      <circle cx="140" cy="58" r="3" fill={c.destaque} className="r-pisca" />
    </g>
  ),
};

const engenhariaDados: Cena = {
  matiz: 190,
  desenhar: (c) => (
    <g>
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={34 + i * 40}
          y={34}
          width="26"
          height="18"
          rx="3"
          fill="none"
          stroke={c.claro}
          strokeOpacity="0.75"
          strokeWidth="1"
        />
      ))}
      <line
        x1="60"
        y1="43"
        x2="74"
        y2="43"
        stroke={c.destaque}
        strokeOpacity="0.8"
        strokeWidth="1"
      />
      <line
        x1="100"
        y1="43"
        x2="114"
        y2="43"
        stroke={c.destaque}
        strokeOpacity="0.8"
        strokeWidth="1"
      />
      <circle cx="47" cy="43" r="3" fill={c.pop} className="r-pulso" />
      <circle cx="87" cy="43" r="3" fill={c.destaque} className="r-pisca" />
      <circle cx="127" cy="43" r="3" fill={c.destaque} className="r-pisca" />
    </g>
  ),
};

const vueCena: Cena = {
  matiz: 150,
  desenhar: (c) => (
    <g>
      <path
        d="M34 30 L80 30 L107 76 L134 30 L180 30 L107 106 Z"
        fill="none"
        stroke={c.claro}
        strokeOpacity="0.7"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M62 30 L107 76 L152 30"
        fill="none"
        stroke={c.destaque}
        strokeOpacity="0.85"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="107" cy="76" r="4" fill={c.pop} className="r-pulso" />
    </g>
  ),
};

const sqlServerCena: Cena = {
  matiz: 12,
  desenhar: (c) => (
    <g>
      <ellipse
        cx="107"
        cy="42"
        rx="48"
        ry="14"
        fill="none"
        stroke={c.claro}
        strokeOpacity="0.75"
        strokeWidth="1.4"
      />
      <path
        d="M59 42 V100 C59 108 80 114 107 114 C134 114 155 108 155 100 V42"
        fill="none"
        stroke={c.claro}
        strokeOpacity="0.7"
        strokeWidth="1.4"
      />
      <path
        d="M59 71 C59 79 80 85 107 85 C134 85 155 79 155 71"
        fill="none"
        stroke={c.destaque}
        strokeOpacity="0.8"
        strokeWidth="1.2"
      />
      <circle cx="107" cy="42" r="4" fill={c.pop} className="r-pulso" />
    </g>
  ),
};

const claudeCena: Cena = {
  matiz: 25,
  desenhar: (c) => (
    <g>
      <path
        d="M107 36 L113 84 L160 88 L116 104 L134 150 L107 118 L80 150 L98 104 L54 88 L101 84 Z"
        fill="none"
        stroke={c.claro}
        strokeOpacity="0.8"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="107" cy="94" r="5" fill={c.pop} className="r-pulso" />
    </g>
  ),
};

const flutterCena: Cena = {
  matiz: 200,
  desenhar: (c) => (
    <g>
      <rect
        x="78"
        y="32"
        width="60"
        height="112"
        rx="10"
        fill="none"
        stroke={c.claro}
        strokeOpacity="0.75"
        strokeWidth="1.4"
      />
      <path
        d="M90 56 H126 M90 76 H116 M90 96 H126"
        stroke={c.destaque}
        strokeOpacity="0.85"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="108" cy="124" r="4" fill={c.pop} className="r-pulso" />
    </g>
  ),
};

const nodejsCena: Cena = {
  matiz: 140,
  desenhar: (c) => (
    <g>
      <path
        d="M107 30 L158 59 V117 L107 146 L56 117 V59 Z"
        fill="none"
        stroke={c.claro}
        strokeOpacity="0.75"
        strokeWidth="1.4"
      />
      <path
        d="M82 100 V76 L107 100 V76"
        fill="none"
        stroke={c.destaque}
        strokeOpacity="0.85"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="132" cy="88" r="4" fill={c.pop} className="r-pulso" />
    </g>
  ),
};

const aspnetLegadoCena: Cena = {
  matiz: 255,
  desenhar: (c) => (
    <g>
      <rect
        x="44"
        y="34"
        width="126"
        height="84"
        rx="8"
        fill="none"
        stroke={c.claro}
        strokeOpacity="0.75"
        strokeWidth="1.4"
      />
      <path d="M44 54 H170" stroke={c.claro} strokeOpacity="0.6" strokeWidth="1.2" />
      <path
        d="M60 76 H110 M60 92 H140 M60 108 H96"
        stroke={c.destaque}
        strokeOpacity="0.8"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="56" cy="44" r="3" fill={c.pop} className="r-pulso" />
    </g>
  ),
};

/** Registro de cenas por id de disciplina. Disciplina nova sem cena usa a arte da escola. */
export const CENAS: Readonly<Record<string, Cena>> = {
  fundamentos,
  so,
  logica,
  estruturas,
  python,
  javascript,
  sql,
  java,
  csharp,
  cpp,
  web,
  ux,
  engsoft,
  poo,
  bancos,
  redes,
  redescorp,
  infra,
  servcorp,
  suporte,
  governanca,
  ia,
  prompt,
  ciberseguranca,
  testes,
  'apis-micro': apisMicro,
  requisitos,
  devops,
  sociedade,
  ctfl,
  matematica,
  sio,
  projetos,
  carreira,
  integrador,
  'analise-dados': analiseDados,
  'python-dados': pythonDados,
  'ml-python': mlPython,
  'llm-rag': llmRag,
  'engenharia-dados': engenhariaDados,
  vue: vueCena,
  'sql-server': sqlServerCena,
  'aspnet-legado': aspnetLegadoCena,
  nodejs: nodejsCena,
  flutter: flutterCena,
  claude: claudeCena,
  'fastapi-api': fastapiApi,
  github,
};
