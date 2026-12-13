import { useId, useState } from 'react';
import { useDesafioLab } from '../useDesafioLab';
import {
  type Alvo,
  avaliarRegressao,
  DICAS_REGRESSAO,
  type Estado,
  INICIAL,
  META_REGRESSAO,
  passos,
  perda,
  PONTOS,
  retaExata,
  TAXAS,
} from './regressaoModelo';

const NOMES: Record<Alvo, string> = { convergiu: 'treino convergiu', divergiu: 'treino divergiu' };
const LARG = 320;
const ALT = 180;
const sx = (x: number) => 20 + (x / 7) * 280;
const sy = (y: number) => ALT - 15 - (y / 16) * (ALT - 30);

export function LabRegressao() {
  const { concluido, marcar } = useDesafioLab('regressao');
  const id = useId();
  const [taxa, setTaxa] = useState<number>(0.05);
  const [estado, setEstado] = useState<Estado>(INICIAL);
  const [total, setTotal] = useState(0);
  const [guardados, setGuardados] = useState<Record<Alvo, boolean>>({
    convergiu: false,
    divergiu: false,
  });
  const [veredito, setVeredito] = useState<{ ok: boolean; feedback: string } | null>(null);
  const [dicas, setDicas] = useState(0);
  const p = perda(estado);
  const exata = retaExata();
  const finito = Number.isFinite(p) && Number.isFinite(estado.w) && Number.isFinite(estado.b);
  const y0 = estado.w * 0 + estado.b;
  const y7 = estado.w * 7 + estado.b;

  function dar(n: number) {
    setEstado((e) => passos(e, taxa, n));
    setTotal((t) => t + n);
    setVeredito(null);
  }
  function reiniciar() {
    setEstado(INICIAL);
    setTotal(0);
    setVeredito(null);
  }
  function guardar(alvo: Alvo) {
    const res = avaliarRegressao(alvo, estado);
    setVeredito(res);
    if (!res.ok) return;
    const novo = { ...guardados, [alvo]: true };
    setGuardados(novo);
    if (novo.convergiu && novo.divergiu) marcar();
  }

  return (
    <section aria-label="Regressão por gradiente descendente" className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label htmlFor={`${id}-taxa`} className="font-bold">
          Taxa de aprendizagem
        </label>
        <select
          id={`${id}-taxa`}
          value={taxa}
          onChange={(e) => setTaxa(Number(e.target.value))}
          className="min-h-11 w-40 rounded-lg border border-border bg-bg px-3"
        >
          {TAXAS.map((t) => (
            <option key={t} value={t}>
              {String(t).replace('.', ',')}
            </option>
          ))}
        </select>
      </div>

      <svg
        viewBox={`0 0 ${LARG} ${ALT}`}
        role="img"
        aria-label="Pontos e a reta ajustada pelo treino"
        className="w-full max-w-xl rounded-xl border border-border bg-surface"
      >
        <line x1="20" y1={ALT - 15} x2="305" y2={ALT - 15} stroke="currentColor" opacity="0.3" />
        <line x1="20" y1="10" x2="20" y2={ALT - 15} stroke="currentColor" opacity="0.3" />
        <line
          x1={sx(0)}
          y1={sy(exata.b)}
          x2={sx(7)}
          y2={sy(exata.w * 7 + exata.b)}
          stroke="currentColor"
          strokeDasharray="4 3"
          opacity="0.35"
        />
        {finito && (
          <line
            x1={sx(0)}
            y1={Math.max(-400, Math.min(600, sy(y0)))}
            x2={sx(7)}
            y2={Math.max(-400, Math.min(600, sy(y7)))}
            stroke="var(--color-primary, #4f46e5)"
            strokeWidth="2.5"
          />
        )}
        {PONTOS.map(([x, y]) => (
          <circle key={x} cx={sx(x)} cy={sy(y)} r="4" fill="currentColor" />
        ))}
      </svg>

      <div
        role="status"
        className="flex flex-col gap-1 rounded-xl border border-border bg-surface p-3"
      >
        <p className="m-0 font-mono">passos dados: {total}</p>
        <p className="m-0 font-mono">
          reta: y = {finito ? estado.w.toFixed(2) : '∞'}·x + {finito ? estado.b.toFixed(2) : '∞'}
        </p>
        <p className="m-0 font-mono">
          perda (erro quadrático médio):{' '}
          <strong>
            {Number.isFinite(p) ? (p > 1e6 ? p.toExponential(2) : p.toFixed(3)) : 'infinita'}
          </strong>
        </p>
        <p className="m-0 text-sm text-muted">
          Reta exata (tracejada): y = {exata.w.toFixed(2)}·x + {exata.b.toFixed(2)}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => dar(1)}
          className="min-h-11 rounded-lg border border-border bg-bg px-4"
        >
          Dar 1 passo
        </button>
        <button
          type="button"
          onClick={() => dar(10)}
          className="min-h-11 rounded-lg border border-border bg-bg px-4"
        >
          Dar 10 passos
        </button>
        <button
          type="button"
          onClick={() => dar(100)}
          className="min-h-11 rounded-lg border border-border bg-bg px-4"
        >
          Dar 100 passos
        </button>
        <button
          type="button"
          onClick={reiniciar}
          className="min-h-11 rounded-lg border border-border bg-bg px-4"
        >
          Reiniciar
        </button>
      </div>

      <div className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4">
        <p className="m-0 font-bold">
          Desafio {concluido && <span className="text-success">✓ concluído</span>}
        </p>
        <p className="m-0">{META_REGRESSAO}</p>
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
            {DICAS_REGRESSAO.slice(0, dicas).map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

export default LabRegressao;
