import { useId, useState } from 'react';
import { useDesafioLab } from '../useDesafioLab';
import {
  type Alvo,
  avaliarRag,
  DICAS_RAG,
  DOCS,
  KS,
  META_RAG,
  montarPrompt,
  notas,
  PERGUNTAS,
  recuperar,
} from './ragModelo';

const NOMES: Record<Alvo, string> = {
  acertou: 'trecho certo recuperado',
  perdeu: 'trecho certo de fora',
};

export function LabRag() {
  const { concluido, marcar } = useDesafioLab('rag');
  const id = useId();
  const [p, setP] = useState(0);
  const [k, setK] = useState(2);
  const [guardados, setGuardados] = useState<Record<Alvo, boolean>>({
    acertou: false,
    perdeu: false,
  });
  const [veredito, setVeredito] = useState<{ ok: boolean; feedback: string } | null>(null);
  const [dicas, setDicas] = useState(0);
  const pergunta = PERGUNTAS[p] ?? { texto: '', certo: 0 };
  const pontos = notas(pergunta.texto);
  const escolhidos = recuperar(pergunta.texto, k);

  function guardar(alvo: Alvo) {
    const res = avaliarRag(alvo, pergunta, k);
    setVeredito(res);
    if (!res.ok) return;
    const novo = { ...guardados, [alvo]: true };
    setGuardados(novo);
    if (novo.acertou && novo.perdeu) marcar();
  }

  return (
    <section aria-label="Recuperação de trechos" className="flex flex-wrap gap-4">
      <div className="flex w-full flex-wrap gap-4">
        <div className="flex min-w-64 flex-1 flex-col gap-1">
          <label htmlFor={`${id}-p`} className="font-bold">
            Pergunta
          </label>
          <select
            id={`${id}-p`}
            value={p}
            onChange={(e) => {
              setP(Number(e.target.value));
              setVeredito(null);
            }}
            className="min-h-11 rounded-lg border border-border bg-bg px-3"
          >
            {PERGUNTAS.map((q, i) => (
              <option key={q.texto} value={i}>
                {q.texto}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor={`${id}-k`} className="font-bold">
            Trechos enviados (k)
          </label>
          <select
            id={`${id}-k`}
            value={k}
            onChange={(e) => {
              setK(Number(e.target.value));
              setVeredito(null);
            }}
            className="min-h-11 w-32 rounded-lg border border-border bg-bg px-3"
          >
            {KS.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </div>
      </div>

      <ul className="m-0 flex w-full list-none flex-col gap-2 p-0" aria-label="Notas dos trechos">
        {DOCS.map((d, i) => {
          const dentro = escolhidos.includes(i);
          return (
            <li
              key={d}
              data-dentro={dentro ? '1' : '0'}
              className={`flex items-center gap-3 rounded-xl border p-3 ${dentro ? 'border-primary bg-primary-soft' : 'border-border bg-surface opacity-70'}`}
            >
              <span className="w-16 shrink-0 font-mono text-sm">nota {pontos[i]}</span>
              <span className="flex-1">{d}</span>
              {i === pergunta.certo && (
                <span className="text-sm font-semibold">resposta certa</span>
              )}
              {dentro && <span className="text-sm">✓ no prompt</span>}
            </li>
          );
        })}
      </ul>

      <div role="status" className="w-full rounded-xl border border-border bg-surface p-3">
        <p className="m-0 font-bold">Prompt enviado ao modelo</p>
        <pre className="m-0 overflow-x-auto font-mono text-sm whitespace-pre-wrap">
          {montarPrompt(pergunta.texto, escolhidos)}
        </pre>
        <p className="m-0 mt-2 text-sm">
          {escolhidos.includes(pergunta.certo)
            ? 'O trecho certo está no contexto: o modelo pode responder com base nele.'
            : 'O trecho certo ficou de fora: o modelo responderia sem a informação (ou inventaria).'}
        </p>
      </div>

      <div className="flex w-full flex-col gap-2 rounded-2xl border border-border bg-surface p-4">
        <p className="m-0 font-bold">
          Desafio {concluido && <span className="text-success">✓ concluído</span>}
        </p>
        <p className="m-0">{META_RAG}</p>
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
        {DICAS_RAG.slice(0, dicas).map((d) => (
          <p key={d} className="m-0 text-sm">
            💡 {d}
          </p>
        ))}
      </div>
    </section>
  );
}
