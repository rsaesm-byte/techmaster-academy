import { useCallback, useEffect, useState } from 'react';
import { rotuloCurto, type PassoInfo } from './tipos';
import { useAutoplay } from './useAutoplay';

const VELOCIDADES = [
  { nome: 'Lento', ms: 2600 },
  { nome: 'Normal', ms: 1600 },
  { nome: 'Rápido', ms: 800 },
] as const;

interface Props {
  /** Passos (o passo 0 é o estado inicial). Vazio = ainda não executou. */
  passos: PassoInfo[];
  indice: number;
  /** Já executou o programa (mesmo que tenha dado erro)? */
  executado: boolean;
  aoProximo: () => void;
  aoAnterior: () => void;
  aoIr: (i: number) => void;
  aoReiniciar: () => void;
  aoExecutarTudo: () => void;
  /** Texto exibido enquanto não há passos. */
  vazio?: string;
}

/**
 * Painel de passos no estilo das lições animadas: trilha numerada e clicável,
 * cartão do passo (etiqueta, título, narração, "o que mudou"), voltar/próximo
 * com o nome do próximo passo e reprodução automática.
 */
export function PainelPassos({
  passos,
  indice,
  executado,
  aoProximo,
  aoAnterior,
  aoIr,
  aoReiniciar,
  aoExecutarTudo,
  vazio = 'Escreva o código e use "Próximo passo" para começar.',
}: Props) {
  const [tocando, setTocando] = useState(false);
  const [vel, setVel] = useState(1);
  const total = passos.length;
  const fim = total > 0 && indice >= total - 1;
  const atual = passos[Math.min(indice, total - 1)];
  const proximo = passos[indice + 1];

  const avancar = useCallback(() => aoProximo(), [aoProximo]);
  const parar = useCallback(() => setTocando(false), []);
  useAutoplay(tocando, indice, total, avancar, parar, (VELOCIDADES[vel] ?? VELOCIDADES[1]).ms);

  function alternarTocar() {
    if (tocando) {
      setTocando(false);
      return;
    }
    if (!executado) aoProximo();
    else if (fim) aoReiniciar();
    setTocando(true);
  }

  // Atalhos: ← → passo, P reproduzir, R reiniciar (ignorados ao digitar em campos).
  useEffect(() => {
    function tecla(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const alvo = e.target as HTMLElement | null;
      if (alvo && (alvo.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(alvo.tagName)))
        return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setTocando(false);
        aoProximo();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setTocando(false);
        aoAnterior();
      } else if (e.key === 'r' || e.key === 'R') {
        setTocando(false);
        aoReiniciar();
      } else if (e.key === 'p' || e.key === 'P') {
        alternarTocar();
      }
    }
    document.addEventListener('keydown', tecla);
    return () => document.removeEventListener('keydown', tecla);
  });

  return (
    <section aria-label="Passos da lição" className="flex flex-col gap-3">
      {total > 1 && (
        <nav aria-label="Trilha de passos">
          <ol className="m-0 flex list-none gap-1 overflow-x-auto p-0 pb-1">
            {passos.map((p, i) => {
              const ativo = i === indice;
              const feito = i < indice;
              return (
                <li key={i} className="shrink-0">
                  <button
                    type="button"
                    title={`${i}. ${p.titulo}`}
                    aria-label={`Ir ao passo ${i}`}
                    aria-current={ativo ? 'step' : undefined}
                    onClick={() => {
                      setTocando(false);
                      aoIr(i);
                    }}
                    className={`flex h-9 min-w-9 items-center justify-center rounded-full border-2 px-2 font-mono text-xs transition-colors ${ativo ? 'border-primary bg-primary text-on-primary' : feito ? 'border-primary bg-primary-soft' : 'border-border bg-surface text-muted'}`}
                  >
                    {i}
                  </button>
                </li>
              );
            })}
          </ol>
          <p className="m-0 mt-1 text-xs text-muted" aria-hidden="true">
            Passo {indice} de {total - 1}
          </p>
        </nav>
      )}

      <article
        aria-live="polite"
        className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4"
      >
        {atual ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs text-muted">
                PASSO {indice}/{Math.max(total - 1, 0)}
              </span>
              <span className="rounded-full border border-border bg-accent-soft px-2 py-0.5 text-xs font-bold uppercase">
                {atual.etiqueta}
              </span>
            </div>
            <h3 className="m-0 text-lg font-bold">{atual.titulo}</h3>
            <p className="m-0">{atual.texto}</p>
            {atual.mudou.length > 0 && (
              <div className="rounded-xl border border-border bg-bg p-2">
                <p className="m-0 text-xs font-bold tracking-wide text-muted uppercase">
                  O que mudou
                </p>
                <ul className="m-0 list-disc pl-5 text-sm">
                  {atual.mudou.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
            )}
          </>
        ) : (
          <p className="m-0 text-muted">{vazio}</p>
        )}
      </article>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => {
            setTocando(false);
            aoAnterior();
          }}
          disabled={indice === 0}
          className="min-h-11 rounded-lg border border-border bg-surface px-4 disabled:opacity-50"
        >
          Voltar um passo
        </button>
        <button
          type="button"
          onClick={() => {
            setTocando(false);
            aoProximo();
          }}
          disabled={executado && fim}
          className="min-h-11 rounded-lg bg-primary px-4 font-semibold text-on-primary disabled:opacity-50"
        >
          Próximo passo{proximo ? `: ${rotuloCurto(proximo.titulo, 28)}` : ''}
        </button>
        <button
          type="button"
          aria-pressed={tocando}
          onClick={alternarTocar}
          className="min-h-11 rounded-lg border border-border bg-surface px-4"
        >
          {tocando ? '⏸ Pausar' : fim && executado ? '↻ Reproduzir de novo' : '▶ Reproduzir'}
        </button>
        <label className="flex items-center gap-1 text-sm">
          <span className="text-muted">Velocidade</span>
          <select
            value={vel}
            onChange={(e) => setVel(Number(e.target.value))}
            className="min-h-11 rounded-lg border border-border bg-bg px-2"
          >
            {VELOCIDADES.map((v, i) => (
              <option key={v.nome} value={i}>
                {v.nome}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          onClick={() => {
            setTocando(false);
            aoExecutarTudo();
          }}
          disabled={executado && fim}
          className="min-h-11 rounded-lg border border-border bg-surface px-4 disabled:opacity-50"
        >
          Executar tudo
        </button>
        <button
          type="button"
          onClick={() => {
            setTocando(false);
            aoReiniciar();
          }}
          disabled={indice === 0}
          className="min-h-11 rounded-lg border border-border bg-surface px-4 disabled:opacity-50"
        >
          Reiniciar
        </button>
      </div>
      <p className="m-0 text-xs text-muted">
        Atalhos: <kbd>←</kbd> <kbd>→</kbd> passo a passo · <kbd>P</kbd> reproduzir · <kbd>R</kbd>{' '}
        reiniciar
      </p>
    </section>
  );
}
