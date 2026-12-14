import { useId, useState } from 'react';
import { useDesafioLab } from '../useDesafioLab';
import {
  type Alvo,
  avaliarChunking,
  DICAS_CHUNKING,
  dividir,
  FATO,
  META_CHUNKING,
  SOBREPOSICOES,
  TAMANHOS,
  TEXTO,
} from './chunkingModelo';

const NOMES: Record<Alvo, string> = { inteiro: 'fato inteiro', cortado: 'fato cortado' };

export function LabChunking() {
  const { concluido, marcar } = useDesafioLab('chunking');
  const id = useId();
  const [tam, setTam] = useState<number>(10);
  const [sob, setSob] = useState<number>(0);
  const [guardados, setGuardados] = useState<Record<Alvo, boolean>>({
    inteiro: false,
    cortado: false,
  });
  const [veredito, setVeredito] = useState<{ ok: boolean; feedback: string } | null>(null);
  const [dicas, setDicas] = useState(0);
  const pedacos = dividir(TEXTO, tam, Math.min(sob, tam - 1));
  const inteiro = pedacos.some((c) => c.includes(FATO));

  function guardar(alvo: Alvo) {
    const res = avaliarChunking(alvo, tam, Math.min(sob, tam - 1));
    setVeredito(res);
    if (!res.ok) return;
    const novo = { ...guardados, [alvo]: true };
    setGuardados(novo);
    if (novo.inteiro && novo.cortado) marcar();
  }

  const seletor = (
    rotulo: string,
    sufixo: string,
    valor: number,
    opcoes: readonly number[],
    set: (n: number) => void,
  ) => (
    <div className="flex flex-col gap-1">
      <label htmlFor={`${id}-${sufixo}`} className="font-bold">
        {rotulo}
      </label>
      <select
        id={`${id}-${sufixo}`}
        value={valor}
        onChange={(e) => {
          set(Number(e.target.value));
          setVeredito(null);
        }}
        className="min-h-11 w-40 rounded-lg border border-border bg-bg px-3"
      >
        {opcoes.map((v) => (
          <option key={v} value={v}>
            {v}
          </option>
        ))}
      </select>
    </div>
  );

  return (
    <section aria-label="Divisão em pedaços" className="flex flex-wrap gap-4">
      <div className="flex w-full flex-wrap gap-4">
        {seletor('Tamanho do pedaço (palavras)', 't', tam, TAMANHOS, setTam)}
        {seletor('Sobreposição (palavras)', 's', sob, SOBREPOSICOES, setSob)}
      </div>
      <p className="m-0 w-full">
        Fato que precisa ficar junto: <strong>{FATO}</strong>
      </p>
      <ol className="m-0 flex w-full list-none flex-col gap-2 p-0" aria-label="Pedaços">
        {pedacos.map((c, i) => (
          <li
            key={`${i}-${c}`}
            className={`rounded-xl border p-3 ${c.includes(FATO) ? 'border-primary bg-primary-soft' : 'border-border bg-surface'}`}
          >
            <span className="font-mono text-sm">pedaço {i + 1}: </span>
            {c}
          </li>
        ))}
      </ol>
      <p role="status" className="m-0 w-full rounded-xl border border-border bg-surface p-3">
        {inteiro
          ? 'O fato cabe inteiro em um pedaço: a busca pode devolvê-lo completo.'
          : 'O fato foi cortado entre pedaços: nenhum deles responde sozinho.'}
      </p>
      <div className="flex w-full flex-col gap-2 rounded-2xl border border-border bg-surface p-4">
        <p className="m-0 font-bold">
          Desafio {concluido && <span className="text-success">✓ concluído</span>}
        </p>
        <p className="m-0">{META_CHUNKING}</p>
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
        {DICAS_CHUNKING.slice(0, dicas).map((d) => (
          <p key={d} className="m-0 text-sm">
            💡 {d}
          </p>
        ))}
      </div>
    </section>
  );
}
