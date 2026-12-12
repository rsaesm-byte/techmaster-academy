import { useState } from 'react';
import { useDesafioLab } from '../useDesafioLab';
import {
  avaliarAlvo,
  type Alvo,
  cosseno,
  DICAS_COSSENO,
  escalar,
  META_COSSENO,
  vetor,
} from './cossenoModelo';

const f = (n: number) => n.toFixed(2).replace('.', ',');

function Controle({
  rotulo,
  valor,
  min,
  max,
  passo,
  onChange,
}: {
  rotulo: string;
  valor: number;
  min: number;
  max: number;
  passo: number;
  onChange: (n: number) => void;
}) {
  return (
    <label className="flex flex-col gap-1 font-semibold">
      {rotulo}: {valor}
      <input
        type="range"
        min={min}
        max={max}
        step={passo}
        value={valor}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}

const NOMES: Record<Alvo, string> = {
  mesma: 'mesma direção',
  reta: 'ângulo reto',
  oposta: 'direções opostas',
};

export function LabCosseno() {
  const { concluido, marcar } = useDesafioLab('cosseno');
  const [angA, setAngA] = useState(30);
  const [lenA, setLenA] = useState(4);
  const [angB, setAngB] = useState(120);
  const [lenB, setLenB] = useState(2);
  const [guardados, setGuardados] = useState<Record<Alvo, boolean>>({
    mesma: false,
    reta: false,
    oposta: false,
  });
  const [veredito, setVeredito] = useState<{ ok: boolean; feedback: string } | null>(null);
  const [dicas, setDicas] = useState(0);

  const a = vetor(angA, lenA);
  const b = vetor(angB, lenB);
  const c = cosseno(a, b);
  const esc = 40;
  const px = (v: [number, number]) => `${100 + v[0] * esc},${100 - v[1] * esc}`;

  function guardar(alvo: Alvo) {
    const r = avaliarAlvo(alvo, angA, lenA, angB, lenB);
    setVeredito(r);
    if (!r.ok) return;
    const novo = { ...guardados, [alvo]: true };
    setGuardados(novo);
    if (novo.mesma && novo.reta && novo.oposta) marcar();
  }

  return (
    <section aria-label="Cosseno entre vetores" className="flex flex-col gap-4">
      <div className="grid gap-3 rounded-2xl border border-border bg-surface p-4 sm:grid-cols-2">
        <Controle
          rotulo="Ângulo da seta A (graus)"
          valor={angA}
          min={0}
          max={359}
          passo={1}
          onChange={(n) => {
            setAngA(n);
            setVeredito(null);
          }}
        />
        <Controle
          rotulo="Comprimento da seta A"
          valor={lenA}
          min={1}
          max={5}
          passo={1}
          onChange={(n) => {
            setLenA(n);
            setVeredito(null);
          }}
        />
        <Controle
          rotulo="Ângulo da seta B (graus)"
          valor={angB}
          min={0}
          max={359}
          passo={1}
          onChange={(n) => {
            setAngB(n);
            setVeredito(null);
          }}
        />
        <Controle
          rotulo="Comprimento da seta B"
          valor={lenB}
          min={1}
          max={5}
          passo={1}
          onChange={(n) => {
            setLenB(n);
            setVeredito(null);
          }}
        />
      </div>

      <svg
        viewBox="0 0 200 200"
        role="img"
        aria-label={`Seta A em ${angA} graus e seta B em ${angB} graus. Cosseno ${f(c)}.`}
        className="mx-auto w-full max-w-sm rounded-2xl border border-border bg-surface"
      >
        <line x1="0" y1="100" x2="200" y2="100" stroke="currentColor" strokeOpacity="0.2" />
        <line x1="100" y1="0" x2="100" y2="200" stroke="currentColor" strokeOpacity="0.2" />
        <polyline points={`100,100 ${px(a)}`} fill="none" stroke="currentColor" strokeWidth="3" />
        <polyline
          points={`100,100 ${px(b)}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeDasharray="6 3"
        />
        <text x={100 + a[0] * esc + 4} y={100 - a[1] * esc - 4} fontSize="12" fill="currentColor">
          A
        </text>
        <text x={100 + b[0] * esc + 4} y={100 - b[1] * esc - 4} fontSize="12" fill="currentColor">
          B
        </text>
      </svg>

      <div role="status" className="rounded-xl border border-border bg-surface p-3">
        <p className="m-0 font-bold">Cosseno: {f(c)}</p>
        <p className="m-0 text-sm">
          Produto escalar: {f(escalar(a, b))} · A = [{f(a[0])}; {f(a[1])}] · B = [{f(b[0])};{' '}
          {f(b[1])}]
        </p>
        <p className="m-0 text-sm text-muted">
          Mude só o comprimento e veja: o cosseno não se altera, o produto escalar sim.
        </p>
      </div>

      <div className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4">
        <p className="m-0 font-bold">
          Desafio {concluido && <span className="text-success">✓ concluído</span>}
        </p>
        <p className="m-0">{META_COSSENO}</p>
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
            {DICAS_COSSENO.slice(0, dicas).map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

export default LabCosseno;
