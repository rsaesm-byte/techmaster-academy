import type { ReactNode } from 'react';
import type { Motivo } from './apresentacao';
import { CENAS, type Cores } from './cenas';
import { gerador } from './gerador';

const W = 160;
const H = 90;

function motivoCircuito(r: () => number, c: Cores, n: number): ReactNode[] {
  const el: ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const x = 10 + r() * 140;
    const y = 8 + r() * 74;
    const x2 = x + (r() < 0.5 ? -1 : 1) * (10 + r() * 40);
    const y2 = y + (r() < 0.5 ? -1 : 1) * (8 + r() * 24);
    el.push(
      <polyline
        key={`t${i}`}
        points={`${x},${y} ${x2},${y} ${x2},${y2}`}
        fill="none"
        stroke={c.traco}
        strokeWidth="0.7"
      />,
      <circle
        key={`n${i}`}
        cx={x2}
        cy={y2}
        r={1.6 + r() * 1.4}
        fill="none"
        stroke={c.destaque}
        strokeWidth="0.8"
      />,
    );
  }
  el.push(
    <rect
      key="chip"
      x="62"
      y="32"
      width="36"
      height="26"
      rx="3"
      fill={c.traco}
      fillOpacity="0.18"
      stroke={c.claro}
      strokeWidth="0.8"
    />,
  );
  return el;
}

function motivoRede(r: () => number, c: Cores, n: number): ReactNode[] {
  const pts = Array.from({ length: n }, () => [8 + r() * 144, 6 + r() * 78] as const);
  const el: ReactNode[] = [];
  pts.forEach((p, i) => {
    const prox = pts
      .map((q, j) => ({ j, d: Math.hypot(p[0] - q[0], p[1] - q[1]) }))
      .filter((o) => o.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2);
    prox.forEach((o) => {
      const q = pts[o.j];
      if (!q) return;
      el.push(
        <line
          key={`l${i}-${o.j}`}
          x1={p[0]}
          y1={p[1]}
          x2={q[0]}
          y2={q[1]}
          stroke={c.traco}
          strokeWidth="0.6"
        />,
      );
    });
  });
  pts.forEach((p, i) =>
    el.push(
      <circle
        key={`p${i}`}
        cx={p[0]}
        cy={p[1]}
        r={i % 4 === 0 ? 3.2 : 1.8}
        fill={i % 4 === 0 ? c.destaque : c.claro}
        fillOpacity="0.85"
      />,
    ),
  );
  return el;
}

function motivoCamadas(r: () => number, c: Cores): ReactNode[] {
  const el: ReactNode[] = [];
  for (let i = 0; i < 5; i++) {
    const y = 20 + i * 11;
    const x = 40 + r() * 8;
    el.push(
      <path
        key={i}
        d={`M${x},${y} l36,-9 l44,9 l-36,9 z`}
        fill={c.traco}
        fillOpacity={0.12 + i * 0.05}
        stroke={i === 2 ? c.destaque : c.claro}
        strokeWidth="0.8"
      />,
      <circle key={`d${i}`} cx={x + 38} cy={y + 1} r="0.9" fill={c.destaque} />,
    );
  }
  return el;
}

function motivoCodigo(r: () => number, c: Cores, n: number): ReactNode[] {
  const el: ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const recuo = Math.floor(r() * 3) * 7;
    el.push(
      <rect
        key={i}
        x={46 + recuo}
        y={8 + i * 6.2}
        width={10 + r() * 46}
        height="2.2"
        rx="1.1"
        fill={i % 3 === 0 ? c.destaque : c.claro}
        fillOpacity={0.55}
      />,
    );
  }
  return el;
}

function motivoDados(r: () => number, c: Cores): ReactNode[] {
  const el: ReactNode[] = [];
  for (let i = 0; i < 3; i++) {
    const x = 70 + i * 28;
    const alt = 22 + r() * 18;
    const y = 62 - alt;
    el.push(
      <g key={i} fill={c.traco} fillOpacity="0.16" stroke={c.claro} strokeWidth="0.8">
        <rect x={x} y={y} width="20" height={alt} />
        <ellipse cx={x + 10} cy={y} rx="10" ry="3.4" />
        <ellipse cx={x + 10} cy={y + alt} rx="10" ry="3.4" />
      </g>,
    );
  }
  for (let i = 0; i < 5; i++)
    el.push(
      <line
        key={`g${i}`}
        x1="40"
        y1={18 + i * 6}
        x2="150"
        y2={18 + i * 6}
        stroke={c.traco}
        strokeWidth="0.4"
      />,
    );
  return el;
}

function motivoSeguranca(r: () => number, c: Cores, n: number): ReactNode[] {
  const el: ReactNode[] = [];
  const hex = (cx: number, cy: number, rad: number) =>
    Array.from(
      { length: 6 },
      (_, k) =>
        `${cx + rad * Math.cos((k * Math.PI) / 3)},${cy + rad * Math.sin((k * Math.PI) / 3)}`,
    ).join(' ');
  for (let i = 0; i < n; i++)
    el.push(
      <polygon
        key={i}
        points={hex(
          20 + (i % 8) * 18 + (Math.floor(i / 8) % 2) * 9,
          14 + Math.floor(i / 8) * 15.6,
          9,
        )}
        fill="none"
        stroke={c.traco}
        strokeWidth="0.5"
        strokeOpacity={0.3 + r() * 0.5}
      />,
    );
  el.push(
    <path
      key="escudo"
      d="M96,22 l22,7 v18 c0,14 -10,21 -22,26 c-12,-5 -22,-12 -22,-26 v-18 z"
      fill={c.traco}
      fillOpacity="0.16"
      stroke={c.destaque}
      strokeWidth="1"
    />,
    <path
      key="ok"
      d="M86,48 l7,7 l13,-15"
      fill="none"
      stroke={c.claro}
      strokeWidth="1.6"
      strokeLinecap="round"
    />,
  );
  return el;
}

function motivoIa(r: () => number, c: Cores): ReactNode[] {
  const cols = [
    { x: 48, q: 4 },
    { x: 78, q: 6 },
    { x: 108, q: 6 },
    { x: 138, q: 3 },
  ];
  const pos = cols.map(({ x, q }) =>
    Array.from({ length: q }, (_, k) => [x, 45 + (k - (q - 1) / 2) * 11] as const),
  );
  const el: ReactNode[] = [];
  pos.forEach((coluna, ci) => {
    const proxima = pos[ci + 1];
    if (!proxima) return;
    coluna.forEach((a, i) =>
      proxima.forEach((b, j) =>
        el.push(
          <line
            key={`${ci}-${i}-${j}`}
            x1={a[0]}
            y1={a[1]}
            x2={b[0]}
            y2={b[1]}
            stroke={c.traco}
            strokeOpacity={0.15 + r() * 0.35}
            strokeWidth="0.4"
          />,
        ),
      ),
    );
  });
  pos
    .flat()
    .forEach((p, i) =>
      el.push(
        <circle
          key={`n${i}`}
          cx={p[0]}
          cy={p[1]}
          r="2.2"
          fill={i % 5 === 0 ? c.destaque : c.claro}
          fillOpacity="0.9"
        />,
      ),
    );
  return el;
}

function motivoUx(r: () => number, c: Cores): ReactNode[] {
  const el: ReactNode[] = [];
  for (let i = 0; i < 3; i++)
    el.push(
      <g
        key={i}
        transform={`translate(${46 + i * 30},${14 + i * 6})`}
        fill={c.traco}
        fillOpacity="0.14"
        stroke={c.claro}
        strokeWidth="0.7"
      >
        <rect width="34" height="52" rx="3" />
        <rect x="4" y="5" width="26" height="12" rx="1.5" fillOpacity={0.25} />
        <line x1="4" y1="24" x2={4 + 14 + r() * 12} y2="24" />
        <line x1="4" y1="30" x2="24" y2="30" />
        <rect x="4" y="40" width="16" height="6" rx="3" stroke={c.destaque} />
      </g>,
    );
  el.push(<path key="cursor" d="M118,46 l0,14 l4,-3 l3,7 l3,-1 l-3,-7 l5,0 z" fill={c.destaque} />);
  return el;
}

function motivoWeb(r: () => number, c: Cores): ReactNode[] {
  const el: ReactNode[] = [];
  for (let i = 0; i < 2; i++)
    el.push(
      <g
        key={i}
        transform={`translate(${50 + i * 22},${14 + i * 14})`}
        fill={c.traco}
        fillOpacity="0.14"
        stroke={c.claro}
        strokeWidth="0.7"
      >
        <rect width="70" height="46" rx="3" />
        <line x1="0" y1="8" x2="70" y2="8" />
        <circle cx="5" cy="4" r="1.2" fill={c.destaque} stroke="none" />
        <circle cx="10" cy="4" r="1.2" fill={c.claro} stroke="none" />
        <rect
          x="6"
          y="13"
          width={24 + r() * 20}
          height="3"
          rx="1.5"
          fill={c.destaque}
          stroke="none"
        />
        <rect
          x="6"
          y="20"
          width="50"
          height="2"
          rx="1"
          fill={c.claro}
          stroke="none"
          fillOpacity="0.5"
        />
        <rect
          x="6"
          y="26"
          width="38"
          height="2"
          rx="1"
          fill={c.claro}
          stroke="none"
          fillOpacity="0.5"
        />
      </g>,
    );
  return el;
}

function motivoInstitucional(_r: () => number, c: Cores): ReactNode[] {
  return [34, 50, 66, 82].map((rad, i) => (
    <circle
      key={i}
      cx="112"
      cy="45"
      r={rad * 0.6}
      fill="none"
      stroke={i % 2 ? c.traco : c.destaque}
      strokeOpacity={0.5 - i * 0.08}
      strokeWidth="0.7"
    />
  ));
}

interface Props {
  motivo: Motivo;
  semente: string;
  matiz: number;
  /** Versão com menos elementos, para os segmentos da roda. */
  mini?: boolean;
  /** Liga as animações ambiente (fundo principal; os segmentos da roda ficam estáticos). */
  viva?: boolean;
  className?: string;
  posicao?: string;
}

/** Arte temática original, gerada por semente. Serve de fundo e de fallback quando não há imagem. */
export function ArteTema({
  motivo,
  semente,
  matiz,
  mini = false,
  viva = false,
  className,
  posicao,
}: Props) {
  const r = gerador(`${motivo}:${semente}`);
  const c: Cores = {
    traco: `hsl(${matiz} 55% 62%)`,
    destaque: `hsl(${(matiz + 28) % 360} 65% 68%)`,
    claro: `hsl(${matiz} 40% 86%)`,
    pop: `hsl(${(matiz + 165) % 360} 80% 66%)`,
  };
  const cena = CENAS[semente];
  const id = `g-${semente.replace(/[^a-z0-9]/gi, '')}${mini ? 'm' : ''}`;
  let desenho: ReactNode;
  if (cena) desenho = cena.desenhar(c, r);
  else
    switch (motivo) {
      case 'circuito':
        desenho = motivoCircuito(r, c, mini ? 5 : 11);
        break;
      case 'rede':
        desenho = motivoRede(r, c, mini ? 8 : 16);
        break;
      case 'camadas':
        desenho = motivoCamadas(r, c);
        break;
      case 'codigo':
        desenho = motivoCodigo(r, c, mini ? 7 : 13);
        break;
      case 'dados':
        desenho = motivoDados(r, c);
        break;
      case 'seguranca':
        desenho = motivoSeguranca(r, c, mini ? 16 : 40);
        break;
      case 'ia':
        desenho = motivoIa(r, c);
        break;
      case 'ux':
        desenho = motivoUx(r, c);
        break;
      case 'web':
        desenho = motivoWeb(r, c);
        break;
      default:
        desenho = motivoInstitucional(r, c);
    }
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio={`${posicao ?? 'xMidYMid'} slice`}
      className={[className, viva ? 'r-vivo' : ''].filter(Boolean).join(' ')}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={`hsl(${matiz} 48% 13%)`} />
          <stop offset="0.6" stopColor={`hsl(${matiz} 46% 20%)`} />
          <stop offset="1" stopColor={`hsl(${(matiz + 24) % 360} 50% 28%)`} />
        </linearGradient>
        <radialGradient id={`${id}r`} cx="0.75" cy="0.5" r="0.6">
          <stop offset="0" stopColor={`hsl(${matiz} 60% 55%)`} stopOpacity="0.28" />
          <stop offset="1" stopColor={`hsl(${matiz} 60% 55%)`} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${id})`} />
      <rect width={W} height={H} fill={`url(#${id}r)`} />
      <g>{desenho}</g>
    </svg>
  );
}
