import { useState } from 'react';
import { useDesafioLab } from '../useDesafioLab';
import {
  type Alvo,
  avaliarMarcos,
  DICAS_MARCOS,
  MARCOS,
  META_MARCOS,
  progresso,
} from './marcosModelo';

const NOMES: Record<Alvo, string> = {
  metade: '50%',
  poucos: '60% com poucos marcos',
  tudo: '100%',
};

export function LabMarcos() {
  const { concluido, marcar } = useDesafioLab('marcos');
  const [feitos, setFeitos] = useState<ReadonlySet<string>>(new Set());
  const [guardados, setGuardados] = useState<Record<Alvo, boolean>>({
    metade: false,
    poucos: false,
    tudo: false,
  });
  const [veredito, setVeredito] = useState<{ ok: boolean; feedback: string } | null>(null);
  const [dicas, setDicas] = useState(0);
  const p = progresso(feitos);

  function alternar(id: string) {
    const novo = new Set(feitos);
    if (novo.has(id)) novo.delete(id);
    else novo.add(id);
    setFeitos(novo);
    setVeredito(null);
  }
  function guardar(alvo: Alvo) {
    const r = avaliarMarcos(alvo, feitos);
    setVeredito(r);
    if (!r.ok) return;
    const novo = { ...guardados, [alvo]: true };
    setGuardados(novo);
    if (novo.metade && novo.poucos && novo.tudo) marcar();
  }

  return (
    <section aria-label="Progresso ponderado" className="flex flex-col gap-4">
      <ul className="m-0 flex list-none flex-col gap-2 p-0">
        {MARCOS.map((m) => (
          <li key={m.id}>
            <label className="flex min-h-11 items-center gap-3 rounded-lg border border-border bg-surface px-3">
              <input
                type="checkbox"
                checked={feitos.has(m.id)}
                onChange={() => alternar(m.id)}
                className="size-5"
              />
              <span className="flex-1">{m.nome}</span>
              <span className="text-sm text-muted">peso {m.peso}</span>
            </label>
          </li>
        ))}
      </ul>

      <div
        role="progressbar"
        aria-label="Progresso ponderado"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={p.percentual}
        className="h-4 w-full overflow-hidden rounded-full border border-border bg-bg"
      >
        <div className="h-full bg-primary" style={{ width: `${p.percentual}%` }} />
      </div>

      <div role="status" className="rounded-xl border border-border bg-surface p-3">
        <p className="m-0 font-bold">
          Ponderado: {p.percentual}% ({p.pronto} de {p.total} pontos)
        </p>
        <p className="m-0 text-sm">
          Contando tarefas: {p.simples}% ({p.contados} de {MARCOS.length} marcos)
        </p>
      </div>

      <div className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4">
        <p className="m-0 font-bold">
          Desafio {concluido && <span className="text-success">✓ concluído</span>}
        </p>
        <p className="m-0">{META_MARCOS}</p>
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
            {DICAS_MARCOS.slice(0, dicas).map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

export default LabMarcos;
