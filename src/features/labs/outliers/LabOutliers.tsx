import { useId, useState } from 'react';
import { useDesafioLab } from '../useDesafioLab';
import {
  type Alvo,
  avaliarLista,
  DICAS_OUTLIERS,
  META_OUTLIERS,
  parseLista,
  resumir,
} from './outliersModelo';

const NOMES: Record<Alvo, string> = {
  sem: 'sem atípicos',
  um: 'um atípico',
  engana: 'média engana',
};

const fmt = (x: number) => (Number.isInteger(x) ? String(x) : x.toFixed(2));

export function LabOutliers() {
  const { concluido, marcar } = useDesafioLab('outliers');
  const idCampo = useId();
  const [texto, setTexto] = useState('10, 12, 11, 13, 12, 95');
  const [guardados, setGuardados] = useState<Record<Alvo, boolean>>({
    sem: false,
    um: false,
    engana: false,
  });
  const [veredito, setVeredito] = useState<{ ok: boolean; feedback: string } | null>(null);
  const [dicas, setDicas] = useState(0);
  const valores = parseLista(texto);
  const r = resumir(valores);
  const ordenados = [...valores].sort((a, b) => a - b);
  const maximo = Math.max(1, ...valores.map((v) => Math.abs(v)));

  function guardar(alvo: Alvo) {
    const res = avaliarLista(alvo, valores);
    setVeredito(res);
    if (!res.ok) return;
    const novo = { ...guardados, [alvo]: true };
    setGuardados(novo);
    if (novo.sem && novo.um && novo.engana) marcar();
  }

  return (
    <section aria-label="Média, mediana e outliers" className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label htmlFor={idCampo} className="font-bold">
          Valores (separe por vírgula ou espaço, até 40; decimal com ponto)
        </label>
        <input
          id={idCampo}
          value={texto}
          onChange={(e) => {
            setTexto(e.target.value);
            setVeredito(null);
          }}
          inputMode="decimal"
          className="min-h-11 rounded-lg border border-border bg-bg px-3"
        />
      </div>

      <ul
        aria-label="Valores ordenados"
        className="m-0 flex list-none flex-wrap items-end gap-1 p-0"
      >
        {ordenados.map((v, i) => {
          const fora = r.atipicos.includes(v);
          return (
            <li
              key={`${i}-${v}`}
              className="flex w-9 flex-col items-center text-xs"
              aria-label={`${v}${fora ? ', atípico' : ''}`}
            >
              <span
                aria-hidden="true"
                className={`w-full rounded-t ${fora ? 'bg-danger' : 'bg-primary'}`}
                style={{ height: `${Math.max(4, (Math.abs(v) / maximo) * 96)}px` }}
              />
              <span>{v}</span>
            </li>
          );
        })}
      </ul>

      <div role="status" className="rounded-xl border border-border bg-surface p-3">
        <p className="m-0 font-bold">
          {r.n} valores · média {fmt(r.media)} · mediana {fmt(r.mediana)}
        </p>
        <p className="m-0 text-sm">
          Q1 {fmt(r.q1)} · Q3 {fmt(r.q3)} · IQR {fmt(r.iqr)} · limites de {fmt(r.inferior)} a{' '}
          {fmt(r.superior)}
        </p>
        <p className="m-0 text-sm">
          {r.atipicos.length === 0
            ? 'Nenhum valor atípico.'
            : `Atípicos: ${r.atipicos.join(', ')}.`}
        </p>
      </div>

      <div className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4">
        <p className="m-0 font-bold">
          Desafio {concluido && <span className="text-success">✓ concluído</span>}
        </p>
        <p className="m-0">{META_OUTLIERS}</p>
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
            {DICAS_OUTLIERS.slice(0, dicas).map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

export default LabOutliers;
