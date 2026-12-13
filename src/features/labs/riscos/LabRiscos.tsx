import { useState } from 'react';
import { useDesafioLab } from '../useDesafioLab';
import {
  type Alvo,
  avaliarRisco,
  DICAS_RISCOS,
  META_RISCOS,
  nivelRisco,
  ROTULO,
  TRATAMENTO,
} from './riscosModelo';

const FUNDO = {
  baixo: 'bg-success-soft',
  medio: 'bg-accent-soft',
  alto: 'bg-danger-soft',
  critico: 'bg-danger-soft font-bold underline',
} as const;
const NOMES: Record<Alvo, string> = { baixo: 'baixo', alto: 'alto', critico: 'crítico' };
const NUMS = [1, 2, 3, 4, 5];

export function LabRiscos() {
  const { concluido, marcar } = useDesafioLab('riscos');
  const [prob, setProb] = useState(3);
  const [imp, setImp] = useState(3);
  const [guardados, setGuardados] = useState<Record<Alvo, boolean>>({
    baixo: false,
    alto: false,
    critico: false,
  });
  const [veredito, setVeredito] = useState<{ ok: boolean; feedback: string } | null>(null);
  const [dicas, setDicas] = useState(0);
  const nivel = nivelRisco(prob, imp);

  function escolher(p: number, i: number) {
    setProb(p);
    setImp(i);
    setVeredito(null);
  }
  function guardar(alvo: Alvo) {
    const r = avaliarRisco(alvo, prob, imp);
    setVeredito(r);
    if (!r.ok) return;
    const novo = { ...guardados, [alvo]: true };
    setGuardados(novo);
    if (novo.baixo && novo.alto && novo.critico) marcar();
  }

  return (
    <section aria-label="Matriz de riscos" className="flex flex-col gap-4">
      <div className="overflow-x-auto">
        <table
          className="border-collapse text-center"
          aria-label="Matriz 5 por 5: linhas de probabilidade e colunas de impacto"
        >
          <caption className="pb-2 text-left text-sm text-muted">
            Linhas: probabilidade (5 no topo). Colunas: impacto. Toque numa célula para escolher.
          </caption>
          <tbody>
            {[...NUMS].reverse().map((p) => (
              <tr key={p}>
                <th scope="row" className="px-2 text-sm">
                  P{p}
                </th>
                {NUMS.map((i) => {
                  const n = nivelRisco(p, i);
                  const atual = p === prob && i === imp;
                  return (
                    <td key={i} className="p-0.5">
                      <button
                        type="button"
                        onClick={() => escolher(p, i)}
                        aria-pressed={atual}
                        aria-label={`Probabilidade ${p}, impacto ${i}: ${p * i}, ${ROTULO[n]}`}
                        className={`min-h-11 min-w-11 rounded-lg border ${atual ? 'border-primary border-4' : 'border-border'} ${FUNDO[n]}`}
                      >
                        {p * i}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
            <tr>
              <td />
              {NUMS.map((i) => (
                <th key={i} scope="col" className="text-sm">
                  I{i}
                </th>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <div role="status" className="rounded-xl border border-border bg-surface p-3">
        <p className="m-0 font-bold">
          {prob} × {imp} = {prob * imp} → nível {ROTULO[nivel]}
        </p>
        <p className="m-0 text-sm">Tratamento sugerido: {TRATAMENTO[nivel]}</p>
      </div>

      <div className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4">
        <p className="m-0 font-bold">
          Desafio {concluido && <span className="text-success">✓ concluído</span>}
        </p>
        <p className="m-0">{META_RISCOS}</p>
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
              Guardar como risco {NOMES[k]}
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
            {DICAS_RISCOS.slice(0, dicas).map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

export default LabRiscos;
