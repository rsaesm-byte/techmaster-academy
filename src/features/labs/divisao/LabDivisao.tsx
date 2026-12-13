import { useId, useState } from 'react';
import { useDesafioLab } from '../useDesafioLab';
import {
  type Alvo,
  avaliarDivisao,
  DICAS_DIVISAO,
  limitarInt,
  META_DIVISAO,
  operar,
} from './divisaoModelo';

const NOMES: Record<Alvo, string> = {
  exata: 'divisão exata',
  negativo: 'quociente negativo',
  excecao: 'divisão por zero',
};

export function LabDivisao() {
  const { concluido, marcar } = useDesafioLab('divisao');
  const id = useId();
  const [a, setA] = useState(17);
  const [b, setB] = useState(5);
  const [guardados, setGuardados] = useState<Record<Alvo, boolean>>({
    exata: false,
    negativo: false,
    excecao: false,
  });
  const [veredito, setVeredito] = useState<{ ok: boolean; feedback: string } | null>(null);
  const [dicas, setDicas] = useState(0);
  const o = operar(a, b);

  function guardar(alvo: Alvo) {
    const res = avaliarDivisao(alvo, a, b);
    setVeredito(res);
    if (!res.ok) return;
    const novo = { ...guardados, [alvo]: true };
    setGuardados(novo);
    if (novo.exata && novo.negativo && novo.excecao) marcar();
  }

  return (
    <section aria-label="Divisão e resto em C#" className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-3">
        <div className="flex flex-col gap-1">
          <label htmlFor={`${id}-a`} className="font-bold">
            a (dividendo)
          </label>
          <input
            id={`${id}-a`}
            type="number"
            min={-99}
            max={99}
            value={a}
            onChange={(e) => {
              setA(limitarInt(Number(e.target.value)));
              setVeredito(null);
            }}
            className="min-h-11 w-28 rounded-lg border border-border bg-bg px-3"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor={`${id}-b`} className="font-bold">
            b (divisor)
          </label>
          <input
            id={`${id}-b`}
            type="number"
            min={-99}
            max={99}
            value={b}
            onChange={(e) => {
              setB(limitarInt(Number(e.target.value)));
              setVeredito(null);
            }}
            className="min-h-11 w-28 rounded-lg border border-border bg-bg px-3"
          />
        </div>
      </div>

      <div
        role="status"
        className="flex flex-col gap-1 rounded-xl border border-border bg-surface p-3"
      >
        <p className="m-0 font-mono">
          int q = {a} / {b}; →{' '}
          {o.excecao ? (
            <strong className="text-danger">DivideByZeroException</strong>
          ) : (
            <strong>{o.quociente}</strong>
          )}
        </p>
        <p className="m-0 font-mono">
          int r = {a} % {b}; →{' '}
          {o.excecao ? (
            <strong className="text-danger">DivideByZeroException</strong>
          ) : (
            <strong>{o.resto}</strong>
          )}
        </p>
        <p className="m-0 font-mono">
          double d = (double){a} / {b}; → <strong>{o.real}</strong>
        </p>
      </div>

      <div className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4">
        <p className="m-0 font-bold">
          Desafio {concluido && <span className="text-success">✓ concluído</span>}
        </p>
        <p className="m-0">{META_DIVISAO}</p>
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
            {DICAS_DIVISAO.slice(0, dicas).map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

export default LabDivisao;
