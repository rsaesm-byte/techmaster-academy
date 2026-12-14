import { useState } from 'react';
import { useDesafioLab } from '../useDesafioLab';
import {
  type Alvo,
  avaliarPipeline,
  carregar,
  DICAS_PIPELINE,
  LOTE,
  META_PIPELINE,
  type Registro,
} from './pipelineModelo';

const NOMES: Record<Alvo, string> = { 'sem-duplicar': 'sem duplicar', duplicou: 'duplicou' };

export function LabPipeline() {
  const { concluido, marcar } = useDesafioLab('pipeline');
  const [destino, setDestino] = useState<Registro[]>([]);
  const [execucoes, setExecucoes] = useState(0);
  const [upsert, setUpsert] = useState(true);
  const [guardados, setGuardados] = useState<Record<Alvo, boolean>>({
    'sem-duplicar': false,
    duplicou: false,
  });
  const [veredito, setVeredito] = useState<{ ok: boolean; feedback: string } | null>(null);
  const [dicas, setDicas] = useState(0);

  function guardar(alvo: Alvo) {
    const res = avaliarPipeline(alvo, destino, execucoes);
    setVeredito(res);
    if (!res.ok) return;
    const novo = { ...guardados, [alvo]: true };
    setGuardados(novo);
    if (novo['sem-duplicar'] && novo.duplicou) marcar();
  }

  return (
    <section aria-label="Carga de dados" className="flex flex-wrap gap-4">
      <div className="flex w-full flex-wrap items-center gap-3">
        <label className="flex min-h-11 items-center gap-2 font-semibold">
          <input
            type="checkbox"
            checked={upsert}
            onChange={(e) => {
              setUpsert(e.target.checked);
              setVeredito(null);
            }}
            className="h-5 w-5"
          />
          Upsert por id
        </label>
        <button
          type="button"
          onClick={() => {
            setDestino((d) => carregar(d, LOTE, upsert));
            setExecucoes((n) => n + 1);
            setVeredito(null);
          }}
          className="min-h-11 rounded-lg bg-primary px-4 font-semibold text-on-primary"
        >
          Rodar carga
        </button>
        <button
          type="button"
          onClick={() => {
            setDestino([]);
            setExecucoes(0);
            setVeredito(null);
          }}
          className="min-h-11 rounded-lg border border-border bg-bg px-4"
        >
          Limpar destino
        </button>
      </div>

      <p className="m-0 w-full">
        Lote de origem (3 registros) · execuções: <strong>{execucoes}</strong> · registros no
        destino: <strong data-testid="total-destino">{destino.length}</strong>
      </p>
      <ul className="m-0 flex w-full list-none flex-col gap-1 p-0" aria-label="Destino">
        {destino.length === 0 && <li className="text-muted">Destino vazio.</li>}
        {destino.map((r, i) => (
          <li key={`${r.id}-${i}`} className="rounded-lg border border-border bg-surface px-3 py-2">
            <span className="font-mono text-sm">id {r.id}</span> · {r.valor}
          </li>
        ))}
      </ul>

      <div className="flex w-full flex-col gap-2 rounded-2xl border border-border bg-surface p-4">
        <p className="m-0 font-bold">
          Desafio {concluido && <span className="text-success">✓ concluído</span>}
        </p>
        <p className="m-0">{META_PIPELINE}</p>
        <p className="m-0 text-sm">
          {(Object.keys(NOMES) as Alvo[])
            .map((a) => `${NOMES[a]}: ${guardados[a] ? '✓' : 'pendente'}`)
            .join(' · ')}
        </p>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(NOMES) as Alvo[]).map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => guardar(a)}
              className="min-h-11 rounded-lg bg-primary px-4 font-semibold text-on-primary"
            >
              Guardar como {NOMES[a]}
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
        {DICAS_PIPELINE.slice(0, dicas).map((d) => (
          <p key={d} className="m-0 text-sm">
            💡 {d}
          </p>
        ))}
      </div>
    </section>
  );
}
