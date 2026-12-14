import { lazy, Suspense, useEffect, useRef, useState } from 'react';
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
const POSICAO: Record<Dir, string> = {
  esquerda: 'left-1 top-1/2 -translate-y-1/2',
  direita: 'right-1 top-1/2 -translate-y-1/2',
  cima: 'top-1 left-1/2 -translate-x-1/2',
  baixo: 'bottom-1 left-1/2 -translate-x-1/2',
};
const TRAVA_MS = 1000;
const CURTO: Record<Dir, string> = {
  esquerda: 'Anterior',
  direita: 'Próxima',
  cima: 'Cima',
  baixo: 'Baixo',
};
const SETA: Record<Dir, string> = { esquerda: '←', direita: '→', cima: '↑', baixo: '↓' };

/**
 * Bússola do cubo: quatro setas translúcidas em volta de um mini-cubo.
 * - Mouse: parado sobre uma seta, a roda do mouse gira o cubo (esquerda/direita ou cima/baixo).
 * - Celular: dois dedos deslizando para a esquerda, direita, cima ou baixo.
 * - Toque/clique numa seta, ou deslizar um dedo sobre a bússola, também funcionam.
 * Passar por uma seta mostra o emblema 3D animado do destino.
 */
export function PadNavegacao({ abas }: { abas: readonly Aba[] }) {
  const { pathname } = useLocation();
  const navegar = useNavigate();
  const { prefs } = usePreferencias();
  const [previa, setPrevia] = useState<Dir | null>(null);
  const [ajuda, setAjuda] = useState(false);
  const temporizador = useRef(0);
  const toque = typeof window !== 'undefined' && !!window.matchMedia?.('(hover: none)').matches;
  const [eixo, setEixo] = useState<'h' | 'v' | null>(null);
  const raiz = useRef<HTMLDivElement>(null);
  const inicio = useRef<{ x: number; y: number } | null>(null);
  const arrastou = useRef(false);
  const suprimir = useRef(false);
  const travado = useRef(false);
  const mousePos = useRef<{ x: number; y: number } | null>(null);
  const eixoRef = useRef<'h' | 'v' | null>(null);
  const em3d = carrosselPermitido(prefs.reduzirMovimento);
  const destinos: Record<Dir, Aba | null> = {
    esquerda: destinoDaSeta('esquerda', pathname, abas),
    direita: destinoDaSeta('direita', pathname, abas),
    cima: destinoDaSeta('cima', pathname, abas),
    baixo: destinoDaSeta('baixo', pathname, abas),
  };
  /** `limitar`: roda do mouse e gestos esperam o giro anterior acabar; cliques e toques não. */
  const ir = (dir: Dir, limitar = false) => {
    const d = destinos[dir];
    if (!d) return;
    if (limitar) {
      if (travado.current) return;
      travado.current = true;
      window.setTimeout(() => (travado.current = false), TRAVA_MS);
    }
    setPrevia(null);
    navegarComCubo(navegar, d.para, CUBO[dir]);
  };
  const irRef = useRef(ir);
  const destinosRef = useRef(destinos);
  useEffect(() => {
    irRef.current = ir;
    destinosRef.current = destinos;
  });

  // Com o mouse sobre a bússola, as setas do teclado também giram o cubo.
  useEffect(() => {
    const TECLAS: Record<string, Dir> = {
      ArrowLeft: 'esquerda',
      ArrowRight: 'direita',
      ArrowUp: 'cima',
      ArrowDown: 'baixo',
    };
    // Guarda a última posição do mouse: durante a transição do cubo o navegador pode disparar
    // "pointerleave" mesmo com o mouse parado, então a posição é mais confiável que o evento.
    const aoMover = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') mousePos.current = { x: e.clientX, y: e.clientY };
    };
    const mouseSobreAPad = () => {
      const p = mousePos.current;
      const r = raiz.current?.getBoundingClientRect();
      return !!p && !!r && p.x >= r.left && p.x <= r.right && p.y >= r.top && p.y <= r.bottom;
    };
    const aoTecla = (e: KeyboardEvent) => {
      const dir = TECLAS[e.key];
      if (!dir || e.repeat || !mouseSobreAPad()) return;
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const foco = document.activeElement;
      if (
        foco instanceof HTMLElement &&
        (foco.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(foco.tagName))
      )
        return;
      e.preventDefault();
      if (destinosRef.current[dir]) irRef.current(dir);
    };
    window.addEventListener('pointermove', aoMover, { passive: true });
    window.addEventListener('keydown', aoTecla);
    return () => {
      window.removeEventListener('pointermove', aoMover);
      window.removeEventListener('keydown', aoTecla);
    };
  }, []);

  // Roda do mouse sobre uma seta e dois dedos na tela giram o cubo.
  useEffect(() => {
    const el = raiz.current;
    const aoRodar = (e: WheelEvent) => {
      const eixoAtual = eixoRef.current;
      if (!eixoAtual) return;
      e.preventDefault();
      const d = eixoAtual === 'h' && Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(d) < 4) return;
      const dir: Dir =
        eixoAtual === 'h' ? (d > 0 ? 'direita' : 'esquerda') : d > 0 ? 'baixo' : 'cima';
      if (destinosRef.current[dir]) irRef.current(dir, true);
    };
    el?.addEventListener('wheel', aoRodar, { passive: false });

    let ini: { x: number; y: number; d: number } | null = null;
    let disparou = false;
    const medir = (e: TouchEvent) => {
      const [a, b] = [e.touches[0], e.touches[1]];
      if (!a || !b) return null;
      return {
        x: (a.clientX + b.clientX) / 2,
        y: (a.clientY + b.clientY) / 2,
        d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY),
      };
    };
    const aoTocar = (e: TouchEvent) => {
      ini = e.touches.length === 2 ? medir(e) : null;
      disparou = false;
    };
    const aoMover = (e: TouchEvent) => {
      if (!ini || disparou || e.touches.length !== 2) return;
      const m = medir(e);
      if (!m) return;
      if (Math.abs(m.d - ini.d) > 50) {
        ini = null; // pinça (zoom), não é gesto do cubo
        return;
      }
      const dx = m.x - ini.x;
      const dy = m.y - ini.y;
      if (Math.hypot(dx, dy) < 60) return;
      const dir: Dir =
        Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'direita' : 'esquerda') : dy > 0 ? 'baixo' : 'cima';
      disparou = true;
      if (e.cancelable) e.preventDefault();
      if (destinosRef.current[dir]) irRef.current(dir, true);
    };
    const aoSoltar = (e: TouchEvent) => {
      if (e.touches.length === 0) {
        ini = null;
        disparou = false;
      }
    };
    window.addEventListener('touchstart', aoTocar, { passive: true });
    window.addEventListener('touchmove', aoMover, { passive: false });
    window.addEventListener('touchend', aoSoltar, { passive: true });
    window.addEventListener('touchcancel', aoSoltar, { passive: true });
    return () => {
      el?.removeEventListener('wheel', aoRodar);
      window.removeEventListener('touchstart', aoTocar);
      window.removeEventListener('touchmove', aoMover);
      window.removeEventListener('touchend', aoSoltar);
      window.removeEventListener('touchcancel', aoSoltar);
    };
  }, []);

  const alvoPrevia = previa ? destinos[previa] : null;
  const marcarEixo = (v: 'h' | 'v' | null) => {
    eixoRef.current = v;
    setEixo(v);
  };

  return (
    <div
      ref={raiz}
      data-testid="pad-navegacao"
      role="group"
      aria-label="Girar o cubo entre as telas"
      className="fixed right-3 bottom-3 z-20 select-none"
      style={{ touchAction: 'none' }}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setAjuda(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') setAjuda(false);
      }}
      onFocusCapture={() => setAjuda(true)}
      onBlurCapture={() => setAjuda(false)}
      onPointerDown={(e) => {
        if (e.pointerType !== 'mouse') {
          setAjuda(true);
          window.clearTimeout(temporizador.current);
          temporizador.current = window.setTimeout(() => setAjuda(false), 4000);
        }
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
      {(ajuda || alvoPrevia) && (
        <div
          aria-hidden="true"
          data-testid="ajuda-cubo"
          className="pointer-events-none absolute right-0 bottom-full mb-2 flex w-72 flex-col gap-2 rounded-2xl border border-border bg-surface/70 p-3 text-sm shadow-lg backdrop-blur-md"
        >
          {alvoPrevia && (
            <div className="flex items-center gap-3 border-b border-border pb-2">
              {em3d && (
                <Suspense fallback={<div style={{ width: 96, height: 96 }} />}>
                  <PreviaEmblema chave={alvoPrevia.para} />
                </Suspense>
              )}
              <span className="font-semibold">{alvoPrevia.rotulo}</span>
            </div>
          )}
          <p className="m-0 font-semibold">Girar o cubo</p>
          <ul className="m-0 flex list-none flex-col gap-1 p-0">
            {(Object.keys(CUBO) as Dir[]).map((dir) => (
              <li
                key={dir}
                className={`flex items-center gap-2 rounded-lg px-2 py-1 ${previa === dir ? 'bg-primary-soft' : ''} ${destinos[dir] ? '' : 'opacity-40'}`}
              >
                <span className="w-5 text-center font-bold">{SETA[dir]}</span>
                <span className="w-16 shrink-0 text-muted">{CURTO[dir]}</span>
                <span className="font-medium">{destinos[dir]?.rotulo ?? '—'}</span>
              </li>
            ))}
          </ul>
          <p className="m-0 text-muted">
            {toque
              ? 'Deslize com dois dedos para o lado, para cima ou para baixo, ou toque numa seta.'
              : 'Com o mouse aqui, use as setas do teclado; ou pare sobre uma seta e role a roda, ou clique nela.'}
          </p>
        </div>
      )}
      <div
        data-eixo={eixo ?? undefined}
        title="Passe o mouse numa seta e use a roda; no celular, deslize com dois dedos"
        className="tm-bussola relative h-36 w-36 rounded-full border border-border bg-surface/40 opacity-60 shadow-lg backdrop-blur transition-opacity hover:opacity-100 focus-within:opacity-100"
      >
        <div className="tm-minicubo-cena" aria-hidden="true">
          <div className="tm-minicubo">
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
        {(Object.keys(CUBO) as Dir[]).map((dir) => {
          const d = destinos[dir];
          const horizontal = dir === 'esquerda' || dir === 'direita';
          return (
            <button
              key={dir}
              type="button"
              disabled={!d}
              aria-label={d ? `${NOMES[dir]}: ${d.rotulo}` : `${NOMES[dir]} (indisponível aqui)`}
              onClick={() => ir(dir)}
              onPointerEnter={(e) => {
                if (e.pointerType !== 'mouse' || !d) return;
                setPrevia(dir);
                marcarEixo(horizontal ? 'h' : 'v');
              }}
              onPointerLeave={(e) => {
                if (e.pointerType !== 'mouse') return;
                marcarEixo(null);
                if (!inicio.current) setPrevia(null);
              }}
              onFocus={() => d && setPrevia(dir)}
              onBlur={() => setPrevia(null)}
              className={`${POSICAO[dir]} absolute flex h-11 w-11 items-center justify-center rounded-full text-text transition hover:bg-primary-soft focus-visible:bg-primary-soft disabled:opacity-20 disabled:hover:bg-transparent ${previa === dir ? 'bg-primary-soft' : ''}`}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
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
