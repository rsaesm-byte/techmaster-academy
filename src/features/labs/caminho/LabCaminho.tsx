import { useState } from 'react';
import { useDesafioLab } from '../useDesafioLab';
import {
  type Alvo,
  avaliarCaminho,
  calcular,
  clampDias,
  DICAS_CAMINHO,
  DURACAO_INICIAL,
  META_CAMINHO,
  TAREFAS,
} from './caminhoModelo';

const NOMES: Record<Alvo, string> = {
  reduzir: 'prazo até 9 dias',
  novo: 'B crítica',
  atraso: 'prazo de 14 dias ou mais',
};

export function LabCaminho() {
  const { concluido, marcar } = useDesafioLab('caminho');
  const [dur, setDur] = useState<Record<string, number>>({ ...DURACAO_INICIAL });
  const [guardados, setGuardados] = useState<Record<Alvo, boolean>>({
    reduzir: false,
    novo: false,
    atraso: false,
  });
  const [veredito, setVeredito] = useState<{ ok: boolean; feedback: string } | null>(null);
  const [dicas, setDicas] = useState(0);
  const { linhas, total } = calcular(dur);

  function mudar(id: string, valor: string) {
    setDur((d) => ({ ...d, [id]: clampDias(Number(valor)) }));
    setVeredito(null);
  }
  function guardar(alvo: Alvo) {
    const r = avaliarCaminho(alvo, dur);
    setVeredito(r);
    if (!r.ok) return;
    const novo = { ...guardados, [alvo]: true };
    setGuardados(novo);
    if (novo.reduzir && novo.novo && novo.atraso) marcar();
  }

  return (
    <section aria-label="Caminho crítico" className="flex flex-col gap-4">
      <ul className="m-0 flex list-none flex-col gap-2 p-0">
        {TAREFAS.map((t) => {
          const l = linhas.find((x) => x.id === t.id);
          return (
            <li
              key={t.id}
              className={`flex flex-wrap items-center gap-3 rounded-lg border p-2 ${l?.critica ? 'border-danger bg-danger-soft' : 'border-border bg-surface'}`}
            >
              <label className="flex flex-1 items-center gap-2" htmlFor={`dur-${t.id}`}>
                <strong>{t.id}</strong> {t.nome}
                <span className="text-xs text-muted">
                  {t.dep.length ? `depois de ${t.dep.join(' e ')}` : 'início'}
                </span>
              </label>
              <input
                id={`dur-${t.id}`}
                type="number"
                min={1}
                max={9}
                value={dur[t.id]}
                onChange={(e) => mudar(t.id, e.target.value)}
                aria-label={`Duração de ${t.id} em dias`}
                className="min-h-11 w-20 rounded-lg border border-border bg-bg px-2"
              />
              <span className="w-56 text-sm">
                dia {l?.inicio} a {l?.fim} ·{' '}
                {l?.critica ? <strong>crítica</strong> : `folga ${l?.folga}`}
              </span>
            </li>
          );
        })}
      </ul>

      <div role="status" className="rounded-xl border border-border bg-surface p-3">
        <p className="m-0 font-bold">
          Prazo total: {total} dias · crítico:{' '}
          {linhas
            .filter((l) => l.critica)
            .map((l) => l.id)
            .join(' → ')}
        </p>
      </div>

      <div className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4">
        <p className="m-0 font-bold">
          Desafio {concluido && <span className="text-success">✓ concluído</span>}
        </p>
        <p className="m-0">{META_CAMINHO}</p>
        <p className="m-0 text-sm">
          {(Object.keys(NOMES) as Alvo[])
            .map((k) => `${NOMES[k]}: ${guardados[k] ? '✓' : 'pendente'}`)
            .join(' · ')}
        </p>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(NOMES) as Alvo[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => guardar(k)}
              className="min-h-11 rounded-lg bg-primary px-4 font-semibold text-on-primary"
            >
              Guardar como {NOMES[k]}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setDicas((d) => Math.min(3, d + 1))}
            disabled={dicas >= 3}
            className="min-h-11 rounded-lg border border-border bg-bg px-4 disabled:opacity-50"
          >
            Pedir dica {dicas < 3 ? `(${dicas + 1} de 3)` : ''}
          </button>
        </div>
        {veredito && (
          <p
            role="status"
            className={`m-0 rounded-lg border p-2 ${veredito.ok ? 'border-success bg-success-soft' : 'border-danger bg-danger-soft'}`}
          >
            {veredito.ok ? '✓ ' : '✗ '}
            {veredito.feedback}
          </p>
        )}
        {dicas > 0 && (
          <ol className="m-0 pl-5">
            {DICAS_CAMINHO.slice(0, dicas).map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

export default LabCaminho;
