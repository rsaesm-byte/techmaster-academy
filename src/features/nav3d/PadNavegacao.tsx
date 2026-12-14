import { lazy, Suspense, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { usePreferencias } from '@/app/preferencias';
import { type DirecaoCubo, navegarComCubo, ultimaAba } from './cubo';
import { carrosselPermitido } from './permitido';

const PreviaEmblema = lazy(() => import('./PreviaEmblema'));

export interface Aba {
  para: string;
  rotulo: string;
}
type Dir = 'esquerda' | 'direita' | 'cima' | 'baixo';

const CUBO: Record<Dir, DirecaoCubo> = {
  esquerda: 'voltar',
  direita: 'avancar',
  cima: 'topo',
  baixo: 'base',
};
const CONFIG: Aba = { para: '/configuracoes', rotulo: 'Configurações' };
const ONDE: Aba = { para: '/onde-parei', rotulo: 'Onde parei' };
const ICONES: Record<Dir, string> = {
  esquerda: 'M14 5l-7 7 7 7',
  direita: 'M10 5l7 7-7 7',
  cima: 'M5 14l7-7 7 7',
  baixo: 'M5 10l7 7 7-7',
};
const LUGAR: Record<Dir, string> = {
  esquerda: 'col-start-1 row-start-2',
  direita: 'col-start-3 row-start-2',
  cima: 'col-start-2 row-start-1',
  baixo: 'col-start-2 row-start-3',
};

/** Para onde cada seta leva a partir da rota atual (null: sem destino nessa direção). */
function destinoDaSeta(dir: Dir, pathname: string, abas: readonly Aba[]): Aba | null {
  const naConfig = pathname.startsWith(CONFIG.para);
  const naOnde = pathname.startsWith(ONDE.para);
  const ultima = abas.find((a) => a.para === ultimaAba.para) ?? abas[0] ?? null;
  const n = abas.length;
  if (dir === 'cima') return naConfig ? null : naOnde ? ultima : CONFIG;
  if (dir === 'baixo') return naOnde ? null : naConfig ? ultima : ONDE;
  if (naConfig || naOnde || n === 0) return null;
  const i = abas.findIndex((a) =>
    a.para === '/' ? pathname === '/' : pathname.startsWith(a.para),
  );
  if (i < 0) return (dir === 'direita' ? abas[0] : abas[n - 1]) ?? null;
  return abas[(i + (dir === 'direita' ? 1 : -1) + n) % n] ?? null;
}

const NOMES: Record<Dir, string> = {
  esquerda: 'Aba anterior',
  direita: 'Próxima aba',
  cima: 'Face de cima',
  baixo: 'Face de baixo',
};

/**
 * Quatro setas translúcidas (esquerda, direita, cima, baixo). Passar o mouse ou deslizar o dedo
 * numa direção mostra o emblema 3D animado do destino; soltar faz o cubo girar até lá.
 */
export function PadNavegacao({ abas }: { abas: readonly Aba[] }) {
  const { pathname } = useLocation();
  const navegar = useNavigate();
  const { prefs } = usePreferencias();
  const [previa, setPrevia] = useState<Dir | null>(null);
  const inicio = useRef<{ x: number; y: number } | null>(null);
  const arrastou = useRef(false);
  const suprimir = useRef(false);
  const em3d = carrosselPermitido(prefs.reduzirMovimento);
  const destinos: Record<Dir, Aba | null> = {
    esquerda: destinoDaSeta('esquerda', pathname, abas),
    direita: destinoDaSeta('direita', pathname, abas),
    cima: destinoDaSeta('cima', pathname, abas),
    baixo: destinoDaSeta('baixo', pathname, abas),
  };
  const ir = (dir: Dir) => {
    const d = destinos[dir];
    if (!d) return;
    setPrevia(null);
    navegarComCubo(navegar, d.para, CUBO[dir]);
  };
  const alvoPrevia = previa ? destinos[previa] : null;

  return (
    <div
      data-testid="pad-navegacao"
      className="fixed right-3 bottom-3 z-20 select-none"
      style={{ touchAction: 'none' }}
      onPointerDown={(e) => {
        inicio.current = { x: e.clientX, y: e.clientY };
        arrastou.current = false;
      }}
      onPointerMove={(e) => {
        const o = inicio.current;
        if (!o) return;
        const dx = e.clientX - o.x;
        const dy = e.clientY - o.y;
        if (Math.hypot(dx, dy) < 16) return;
        arrastou.current = true;
        const dir: Dir =
          Math.abs(dx) > Math.abs(dy)
            ? dx > 0
              ? 'direita'
              : 'esquerda'
            : dy > 0
              ? 'baixo'
              : 'cima';
        setPrevia(destinos[dir] ? dir : null);
      }}
      onPointerUp={() => {
        if (arrastou.current && previa) {
          suprimir.current = true;
          window.setTimeout(() => (suprimir.current = false), 80);
          ir(previa);
        }
        inicio.current = null;
        arrastou.current = false;
        setPrevia(null);
      }}
      onPointerCancel={() => {
        inicio.current = null;
        arrastou.current = false;
        setPrevia(null);
      }}
      onClickCapture={(e) => {
        if (suprimir.current) {
          e.stopPropagation();
          e.preventDefault();
        }
      }}
    >
      {alvoPrevia && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-full mb-2 flex w-36 flex-col items-center gap-1 rounded-2xl border border-border bg-surface/80 p-2 shadow-lg backdrop-blur"
        >
          {em3d && (
            <Suspense fallback={<div style={{ width: 96, height: 96 }} />}>
              <PreviaEmblema chave={alvoPrevia.para} />
            </Suspense>
          )}
          <span className="text-center text-sm font-semibold">{alvoPrevia.rotulo}</span>
        </div>
      )}
      <div className="grid grid-cols-3 grid-rows-3 gap-0.5">
        {(Object.keys(CUBO) as Dir[]).map((dir) => {
          const d = destinos[dir];
          return (
            <button
              key={dir}
              type="button"
              disabled={!d}
              aria-label={d ? `${NOMES[dir]}: ${d.rotulo}` : `${NOMES[dir]} (indisponível aqui)`}
              onClick={() => ir(dir)}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse' && d) setPrevia(dir);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === 'mouse' && !inicio.current) setPrevia(null);
              }}
              onFocus={() => d && setPrevia(dir)}
              onBlur={() => setPrevia(null)}
              className={`${LUGAR[dir]} flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface/50 text-text opacity-40 backdrop-blur transition-opacity hover:opacity-100 focus-visible:opacity-100 disabled:opacity-15 ${previa === dir ? 'opacity-100' : ''}`}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d={ICONES[dir]} />
              </svg>
            </button>
          );
        })}
      </div>
    </div>
  );
}
