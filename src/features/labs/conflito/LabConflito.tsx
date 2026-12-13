import { useState } from 'react';
import { useDesafioLab } from '../useDesafioLab';
import {
  type Alvo,
  avaliarConflito,
  BASE,
  comMarcadores,
  DELES,
  DICAS_CONFLITO,
  type Escolha,
  mesclar,
  META_CONFLITO,
  NOSSA,
  resolver,
} from './conflitoModelo';

const NOMES: Record<Alvo, string> = { nossa: 'manteve a nossa', deles: 'aceitou a deles' };
const OPCOES: { valor: Escolha; rotulo: string }[] = [
  { valor: 'nossa', rotulo: 'Manter a nossa' },
  { valor: 'deles', rotulo: 'Aceitar a deles' },
  { valor: 'ambas', rotulo: 'Manter as duas' },
];
const trechos = mesclar(BASE, NOSSA, DELES);

function Arquivo({ titulo, linhas }: { titulo: string; linhas: readonly string[] }) {
  return (
    <figure className="m-0 flex-1 rounded-xl border border-border bg-surface p-3">
      <figcaption className="mb-1 text-sm font-bold">{titulo}</figcaption>
      <pre className="m-0 overflow-x-auto font-mono text-sm">{linhas.join('\n')}</pre>
    </figure>
  );
}

export function LabConflito() {
  const { concluido, marcar } = useDesafioLab('conflito');
  const [escolhas, setEscolhas] = useState<Record<number, Escolha>>({});
  const [guardados, setGuardados] = useState<Record<Alvo, boolean>>({ nossa: false, deles: false });
  const [veredito, setVeredito] = useState<{ ok: boolean; feedback: string } | null>(null);
  const [dicas, setDicas] = useState(0);
  const resultado = resolver(trechos, escolhas);

  function guardar(alvo: Alvo) {
    const res = avaliarConflito(alvo, trechos, escolhas);
    setVeredito(res);
    if (!res.ok) return;
    const novo = { ...guardados, [alvo]: true };
    setGuardados(novo);
    if (novo.nossa && novo.deles) marcar();
  }

  return (
    <section aria-label="Conflito de merge" className="flex flex-col gap-4">
      <div className="flex flex-col gap-2 md:flex-row">
        <Arquivo titulo="Base (ancestral comum)" linhas={BASE} />
        <Arquivo titulo="main (nossa)" linhas={NOSSA} />
        <Arquivo titulo="feature (deles)" linhas={DELES} />
      </div>

      <Arquivo titulo="Arquivo no disco após o merge" linhas={comMarcadores(trechos)} />

      {trechos.map((t, i) =>
        t.tipo === 'conflito' ? (
          <fieldset key={i} className="flex flex-col gap-2 rounded-xl border border-border p-3">
            <legend className="px-1 font-bold">Resolver o conflito da linha {i + 1}</legend>
            <div className="flex flex-wrap gap-2">
              {OPCOES.map((o) => (
                <button
                  key={o.valor}
                  type="button"
                  aria-pressed={escolhas[i] === o.valor}
                  onClick={() => {
                    setEscolhas((e) => ({ ...e, [i]: o.valor }));
                    setVeredito(null);
                  }}
                  className={`min-h-11 rounded-lg border px-4 ${escolhas[i] === o.valor ? 'border-primary bg-primary text-on-primary' : 'border-border bg-bg'}`}
                >
                  {o.rotulo}
                </button>
              ))}
            </div>
          </fieldset>
        ) : null,
      )}

      <div role="status" className="rounded-xl border border-border bg-surface p-3">
        <p className="m-0 font-bold">Resultado do commit de merge</p>
        {resultado ? (
          <pre className="m-0 overflow-x-auto font-mono text-sm">{resultado.join('\n')}</pre>
        ) : (
          <p className="m-0 text-muted">Resolva o conflito para criar o commit de merge.</p>
        )}
      </div>

      <div className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4">
        <p className="m-0 font-bold">
          Desafio {concluido && <span className="text-success">✓ concluído</span>}
        </p>
        <p className="m-0">{META_CONFLITO}</p>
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
        {DICAS_CONFLITO.slice(0, dicas).map((d) => (
          <p key={d} className="m-0 text-sm">
            💡 {d}
          </p>
        ))}
      </div>
    </section>
  );
}
