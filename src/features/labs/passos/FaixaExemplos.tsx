import { useState } from 'react';
import { EXEMPLOS } from '../exemplos';
import { Chips } from './Chips';

/** Faixa de exemplos selecionáveis (como a faixa de lições do Electronics 101). */
export function FaixaExemplos({
  labId,
  codigoAtual,
  aoEscolher,
  passos,
}: {
  labId: string;
  codigoAtual: string;
  aoEscolher: (codigo: string) => void;
  passos?: number | undefined;
}) {
  const lista = EXEMPLOS[labId] ?? [];
  const [vistos, setVistos] = useState<Set<string>>(
    () => new Set(lista.slice(0, 1).map((e) => e.nome)),
  );
  if (lista.length < 2) return null;
  return (
    <section aria-label="Exemplos" className="flex flex-col gap-1">
      <Chips exemplos={lista.length} passos={passos} />
      <p className="m-0 text-xs font-bold tracking-wide text-muted uppercase">
        Exemplos · {Math.min(vistos.size, lista.length)}/{lista.length} vistos
      </p>
      <ol className="m-0 flex list-none gap-2 overflow-x-auto p-0 pb-1">
        {lista.map((e, i) => {
          const ativo = e.codigo === codigoAtual;
          const visto = vistos.has(e.nome);
          return (
            <li key={e.nome} className="shrink-0">
              <button
                type="button"
                aria-pressed={ativo}
                onClick={() => {
                  setVistos((v) => new Set(v).add(e.nome));
                  aoEscolher(e.codigo);
                }}
                className={`flex min-h-16 w-52 flex-col items-start gap-0.5 rounded-xl border-2 p-2 text-left transition-colors ${ativo ? 'border-primary bg-primary-soft' : 'border-border bg-surface hover:bg-accent-soft'}`}
              >
                <span className="text-sm font-bold">
                  {i + 1}. {e.nome} {visto && <span aria-label="já visto">✓</span>}
                </span>
                <span className="text-xs text-muted">{e.descricao}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
