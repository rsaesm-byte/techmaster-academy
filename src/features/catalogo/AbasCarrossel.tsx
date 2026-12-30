import { useEffect, useRef, type KeyboardEvent, type ReactNode } from 'react';

export interface AbaCarrossel {
  id: string;
  rotulo: string;
  /** Linha pequena sob o rótulo (ex.: "7 matérias"). */
  detalhe?: string;
}

/**
 * Abas em carrossel: faixa que rola de lado (com setas e encaixe), navegação por teclado
 * (← → Home End) e, no celular, deslizar o conteúdo para trocar de aba.
 */
export function AbasCarrossel({
  abas,
  ativa,
  onMudar,
  rotulo,
  children,
}: {
  abas: readonly AbaCarrossel[];
  ativa: string;
  onMudar: (id: string) => void;
  rotulo: string;
  children: ReactNode;
}) {
  const faixa = useRef<HTMLDivElement>(null);
  const toque = useRef<{ x: number; y: number } | null>(null);
  const indice = Math.max(
    0,
    abas.findIndex((a) => a.id === ativa),
  );

  // Mantém a aba ativa à vista (centralizada) ao trocar.
  useEffect(() => {
    const el = faixa.current?.querySelector<HTMLElement>('[aria-selected="true"]');
    const reduzido = document.documentElement.classList.contains('reduzir-movimento');
    el?.scrollIntoView?.({
      inline: 'center',
      block: 'nearest',
      behavior: reduzido ? 'auto' : 'smooth',
    });
  }, [ativa]);

  function ir(i: number) {
    const alvo = abas[(i + abas.length) % abas.length];
    if (alvo) onMudar(alvo.id);
  }
  function aoTeclar(e: KeyboardEvent) {
    const mapa: Record<string, number> = {
      ArrowRight: indice + 1,
      ArrowLeft: indice - 1,
      Home: 0,
      End: abas.length - 1,
    };
    const alvo = mapa[e.key];
    if (alvo === undefined) return;
    e.preventDefault();
    ir(alvo);
    requestAnimationFrame(() =>
      faixa.current?.querySelector<HTMLElement>('[aria-selected="true"]')?.focus(),
    );
  }
  function rolar(direcao: 1 | -1) {
    const f = faixa.current;
    f?.scrollBy({ left: direcao * f.clientWidth * 0.7, behavior: 'smooth' });
  }

  const seta =
    'hidden size-10 shrink-0 place-items-center rounded-full border border-border bg-surface text-text hover:bg-surface-2 sm:grid';

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <button
          type="button"
          className={seta}
          aria-label="Abas anteriores"
          onClick={() => rolar(-1)}
        >
          <span aria-hidden="true">‹</span>
        </button>
        <div
          ref={faixa}
          role="tablist"
          tabIndex={-1}
          aria-label={rotulo}
          onKeyDown={aoTeclar}
          className="flex min-w-0 flex-1 snap-x snap-mandatory gap-2 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {abas.map((a) => {
            const on = a.id === ativa;
            return (
              <button
                key={a.id}
                type="button"
                role="tab"
                id={`aba-${a.id}`}
                aria-selected={on}
                aria-controls={`painel-${a.id}`}
                tabIndex={on ? 0 : -1}
                onClick={() => onMudar(a.id)}
                className={`flex min-h-12 shrink-0 snap-center flex-col items-start justify-center rounded-xl border px-4 py-1.5 text-left transition-colors ${on ? 'border-primary bg-primary text-on-primary shadow-md' : 'border-border bg-surface text-text hover:bg-surface-2'}`}
              >
                <span className="text-sm font-semibold whitespace-nowrap">{a.rotulo}</span>
                {a.detalhe && (
                  <span
                    className={`text-xs whitespace-nowrap ${on ? 'text-on-primary/80' : 'text-muted'}`}
                  >
                    {a.detalhe}
                  </span>
                )}
              </button>
            );
          })}
        </div>
        <button type="button" className={seta} aria-label="Próximas abas" onClick={() => rolar(1)}>
          <span aria-hidden="true">›</span>
        </button>
      </div>
      <div
        role="tabpanel"
        id={`painel-${ativa}`}
        aria-labelledby={`aba-${ativa}`}
        tabIndex={0}
        className="min-w-0 outline-offset-4"
        onTouchStart={(e) => {
          const t = e.touches[0];
          toque.current = t ? { x: t.clientX, y: t.clientY } : null;
        }}
        onTouchEnd={(e) => {
          const ini = toque.current;
          const t = e.changedTouches[0];
          toque.current = null;
          if (!ini || !t) return;
          const dx = t.clientX - ini.x;
          const dy = t.clientY - ini.y;
          // Deslize horizontal claro (não é rolagem vertical): troca de aba sem dar a volta.
          if (Math.abs(dx) > 70 && Math.abs(dy) < 40 && Math.abs(dx) > Math.abs(dy) * 2) {
            const prox = indice + (dx < 0 ? 1 : -1);
            if (prox >= 0 && prox < abas.length) ir(prox);
          }
        }}
      >
        {children}
      </div>
    </div>
  );
}
