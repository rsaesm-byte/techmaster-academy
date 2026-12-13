import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import './radial.css';
import { usePrefereMenosMovimento } from '@/ui/usePrefereMenosMovimento';
import type { SubjectPresentation } from './apresentacao';
import { PASSO, reconciliar, wrap } from './motor';
import { TEMPOS } from './tempos';
import { RadialImageWheel } from './RadialImageWheel';
import { SubjectBackground } from './SubjectBackground';
import { SubjectNavigationControls } from './SubjectNavigationControls';
import { SubjectTextBlock, SubjectTextTransition } from './SubjectTextTransition';

const CURVA = 'cubic-bezier(0.65, 0, 0.35, 1)';
const CHAVE = 'tm:radial:ativo';

interface Transicao {
  dir: 1 | -1;
  para: number;
}

function lerSalvo(): string | undefined {
  try {
    return sessionStorage.getItem(CHAVE) ?? undefined;
  } catch {
    return undefined;
  }
}

interface Props {
  itens: readonly SubjectPresentation[];
  /** Matéria inicial (por id); sem ela, usa a última selecionada na sessão. */
  idInicial?: string;
}

export function RadialSubjectNavigator({ itens, idInicial }: Props) {
  const n = itens.length;
  const menosMovimento = usePrefereMenosMovimento();
  const [logico, setLogico] = useState(() => {
    const i = itens.findIndex((p) => p.id === (idInicial ?? lerSalvo()));
    return i >= 0 ? i : 0;
  });
  const [angulo, setAngulo] = useState(() => -logico * PASSO);
  const [trans, setTrans] = useState<Transicao | null>(null);
  const [anuncio, setAnuncio] = useState('');
  const fila = useRef<1 | -1 | null>(null);
  const idAtivo = useRef<string | undefined>(undefined);

  const raiz = useRef<HTMLElement>(null);
  const roda = useRef<HTMLDivElement>(null);
  const fundoNovo = useRef<HTMLDivElement>(null);
  const textoVelho = useRef<HTMLDivElement>(null);
  const textoNovo = useRef<HTMLDivElement>(null);
  const toque = useRef<{ x: number; y: number } | null>(null);
  const [foraDaTela, setForaDaTela] = useState(false);

  // Pausa as animações ambiente quando o seletor sai da tela.
  useEffect(() => {
    const el = raiz.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(([e]) => setForaDaTela(e ? !e.isIntersecting : false));
    obs.observe(el);
    return () => obs.disconnect();
  }, [n]);

  const ativo = n > 0 ? itens[wrap(logico, n)] : undefined;
  const alvo = trans && n > 0 ? itens[wrap(trans.para, n)] : undefined;

  // A lista mudou (matéria criada, removida ou reordenada): mantém a ativa pelo id.
  const assinatura = itens.map((p) => p.id).join('|');
  const assinaturaAnterior = useRef(assinatura);
  useEffect(() => {
    if (assinaturaAnterior.current === assinatura) return;
    assinaturaAnterior.current = assinatura;
    const novo = reconciliar(
      itens.map((p) => p.id),
      idAtivo.current,
      logico,
    );
    setTrans(null);
    setLogico(novo);
    setAngulo(-novo * PASSO);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [assinatura]);

  // Atualiza depois do efeito acima, que ainda precisa ver o id anterior.
  useEffect(() => {
    idAtivo.current = ativo?.id;
  });

  const ir = useCallback(
    (dir: 1 | -1) => {
      if (n < 2) return;
      if (trans) {
        fila.current = dir; // no máximo um comando pendente
        return;
      }
      setTrans({ dir, para: logico + dir });
    },
    [n, trans, logico],
  );

  // Roda do mouse / trackpad com o cursor sobre o seletor troca de matéria.
  // Listener nativo não passivo: precisa de preventDefault para a página não rolar junto.
  const irRef = useRef(ir);
  useEffect(() => {
    irRef.current = ir;
  });
  useEffect(() => {
    const el = raiz.current;
    if (!el || n < 2) return;
    let acumulado = 0;
    let travadoAte = 0;
    const aoRolar = (e: WheelEvent) => {
      if (e.ctrlKey) return; // pinça/zoom
      const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (d === 0) return;
      e.preventDefault();
      const agora = performance.now();
      if (agora < travadoAte) {
        // Inércia do trackpad: um gesto longo vira uma única troca.
        travadoAte = Math.max(travadoAte, agora + 160);
        return;
      }
      acumulado += e.deltaMode === 1 ? d * 16 : d;
      if (Math.abs(acumulado) < 40) return;
      irRef.current(acumulado > 0 ? 1 : -1);
      acumulado = 0;
      travadoAte = agora + 900;
    };
    el.addEventListener('wheel', aoRolar, { passive: false });
    return () => el.removeEventListener('wheel', aoRolar);
  }, [n]);

  // Timeline única: giro, máscara de revelação e textos partem do mesmo instante.
  useLayoutEffect(() => {
    if (!trans) return;
    const anims: Animation[] = [];
    let encerrado = false;
    const { dir } = trans;
    const raizEl = raiz.current;
    const pode = typeof roda.current?.animate === 'function';
    const aplicar = () => {
      setLogico(trans.para);
      setAngulo((a) => a - dir * PASSO);
      setTrans(null);
    };
    const concluir = () => {
      if (encerrado) return;
      encerrado = true;
      flushSync(aplicar);
      anims.forEach((a) => a.cancel());
    };
    if (!pode || !raizEl) {
      // Sem animação disponível: troca direta (dentro do efeito não se usa flushSync).
      aplicar();
      return;
    }
    const caixa = raizEl.getBoundingClientRect();
    const raio = Math.hypot(caixa.width * 1.1, caixa.height) * 1.1;
    const centro = '108% 50%';
    const sobe = dir === 1 ? '-48px' : '48px';
    const desce = dir === 1 ? '48px' : '-48px';
    const opcoes = (inicio: number, fim: number): KeyframeAnimationOptions => ({
      delay: menosMovimento ? 0 : inicio,
      duration: menosMovimento ? 160 : fim - inicio,
      easing: CURVA,
      fill: 'both',
    });
    if (menosMovimento) {
      if (fundoNovo.current)
        anims.push(
          fundoNovo.current.animate(
            [
              { clipPath: 'none', opacity: 0 },
              { clipPath: 'none', opacity: 1 },
            ],
            opcoes(0, 160),
          ),
        );
      if (textoVelho.current)
        anims.push(textoVelho.current.animate([{ opacity: 1 }, { opacity: 0 }], opcoes(0, 160)));
      if (textoNovo.current)
        anims.push(textoNovo.current.animate([{ opacity: 0 }, { opacity: 1 }], opcoes(0, 160)));
    } else {
      if (roda.current)
        anims.push(
          roda.current.animate(
            [
              { transform: `rotate(${angulo}deg)` },
              { transform: `rotate(${angulo - dir * PASSO}deg)` },
            ],
            opcoes(TEMPOS.giroInicio, TEMPOS.giroFim),
          ),
        );
      if (fundoNovo.current)
        anims.push(
          fundoNovo.current.animate(
            [
              { clipPath: `circle(0px at ${centro})` },
              { clipPath: `circle(${raio}px at ${centro})` },
            ],
            opcoes(TEMPOS.revelaInicio, TEMPOS.revelaFim),
          ),
        );
      if (textoVelho.current)
        anims.push(
          textoVelho.current.animate(
            [
              { transform: 'translateY(0)', opacity: 1 },
              { transform: `translateY(${sobe})`, opacity: 0 },
            ],
            opcoes(0, TEMPOS.saiTexto),
          ),
        );
      if (textoNovo.current)
        anims.push(
          textoNovo.current.animate(
            [
              { transform: `translateY(${desce})`, opacity: 0 },
              { transform: 'translateY(0)', opacity: 1 },
            ],
            opcoes(TEMPOS.entraTextoInicio, TEMPOS.entraTextoFim),
          ),
        );
    }
    const fim = menosMovimento ? 160 : TEMPOS.total;
    // O giro termina em 1000 ms; esperamos a janela total (1100 ms) para estabilizar.
    const espera = window.setTimeout(concluir, fim);
    return () => {
      window.clearTimeout(espera);
      encerrado = true;
      anims.forEach((a) => a.cancel());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trans]);

  // Depois de estabilizar: anúncio acessível, memória da seleção e comando pendente.
  const concluidos = useRef(logico);
  useEffect(() => {
    if (trans || !ativo) return;
    try {
      sessionStorage.setItem(CHAVE, ativo.id);
    } catch {
      /* sem armazenamento: segue sem lembrar */
    }
    if (concluidos.current !== logico) {
      concluidos.current = logico;
      setAnuncio(`Matéria ${wrap(logico, n) + 1} de ${n}: ${ativo.title}`);
    }
    const pendente = fila.current;
    if (pendente) {
      fila.current = null;
      setTrans({ dir: pendente, para: logico + pendente });
    }
  }, [trans, logico, ativo, n]);

  const aoTeclar = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      ir(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      ir(-1);
    }
  };

  if (n === 0 || !ativo) {
    return (
      <section
        aria-label="Seletor de matérias"
        className="rounded-3xl border border-border bg-surface p-8"
      >
        <p className="m-0">Nenhuma matéria disponível ainda.</p>
      </section>
    );
  }

  const logicoDaRoda = trans ? trans.para : logico;
  const posicao = wrap(logico, n) + 1;

  return (
    // Setas do teclado valem com o foco em qualquer controle dentro do seletor.
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <section
      ref={raiz}
      aria-label="Seletor de matérias"
      aria-roledescription="seletor rotativo"
      data-fora-da-tela={foraDaTela}
      tabIndex={-1}
      onKeyDown={aoTeclar}
      onPointerDown={(e) => {
        if (e.pointerType === 'mouse') return;
        toque.current = { x: e.clientX, y: e.clientY };
      }}
      onPointerMove={(e) => {
        // Troca assim que o gesto passa do limite, sem esperar o dedo soltar.
        const ini = toque.current;
        if (!ini) return;
        const dx = e.clientX - ini.x;
        const dy = e.clientY - ini.y;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          toque.current = null;
          ir(dx < 0 ? 1 : -1);
        }
      }}
      onPointerUp={() => {
        toque.current = null;
      }}
      onPointerCancel={() => {
        toque.current = null;
      }}
      className="relative isolate h-[36rem] touch-pan-y overflow-hidden rounded-3xl bg-slate-950 text-white select-none sm:aspect-video sm:h-auto"
    >
      <SubjectBackground key={ativo.id} item={ativo} />
      {trans && alvo && <SubjectBackground key={alvo.id} ref={fundoNovo} item={alvo} revelar />}

      <div
        aria-hidden="true"
        className="absolute inset-0 z-[2] bg-gradient-to-t from-black/90 via-black/60 to-black/10 sm:bg-gradient-to-r sm:from-black/80 sm:via-black/45 sm:to-transparent"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute z-[3] aspect-square max-sm:top-[-12%] max-sm:right-[-48%] max-sm:h-[62%] sm:top-[-25%] sm:right-[-50%] sm:h-[150%]"
      >
        <div ref={roda} className="size-full" style={{ transform: `rotate(${angulo}deg)` }}>
          <RadialImageWheel itens={itens} logico={logicoDaRoda} />
        </div>
      </div>

      <div className="absolute inset-x-5 bottom-28 z-[4] sm:inset-y-0 sm:right-auto sm:bottom-auto sm:left-10 sm:flex sm:w-[46%] sm:flex-col sm:justify-center">
        <SubjectTextTransition>
          <SubjectTextBlock key={ativo.id} ref={textoVelho} item={ativo} inerte={Boolean(trans)} />
          {trans && alvo && <SubjectTextBlock key={alvo.id} ref={textoNovo} item={alvo} inerte />}
        </SubjectTextTransition>
      </div>

      <div className="absolute inset-x-5 bottom-5 z-[5] sm:right-auto sm:left-10">
        <SubjectNavigationControls
          posicao={posicao}
          total={n}
          ocupado={Boolean(trans)}
          onAnterior={() => ir(-1)}
          onProxima={() => ir(1)}
        />
      </div>

      <p role="status" aria-live="polite" className="sr-only">
        {anuncio}
      </p>
    </section>
  );
}
