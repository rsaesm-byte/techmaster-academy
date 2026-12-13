import { useId, useState } from 'react';
import { useDesafioLab } from '../useDesafioLab';
import {
  type Alvo,
  avaliarIntegracao,
  DICAS_INTEGRACAO,
  ESTOQUE_INICIAL,
  ESTOQUE_MINIMO,
  limitarQtd,
  META_INTEGRACAO,
  simular,
} from './integracaoModelo';

const NOMES: Record<Alvo, string> = {
  reposicao: 'alerta de reposição',
  recusa: 'venda recusada',
  divergencia: 'divergência',
};

const brl = (x: number) => x.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export function LabIntegracao() {
  const { concluido, marcar } = useDesafioLab('integracao');
  const id = useId();
  const [qtd, setQtd] = useState(10);
  const [integrado, setIntegrado] = useState(true);
  const [guardados, setGuardados] = useState<Record<Alvo, boolean>>({
    reposicao: false,
    recusa: false,
    divergencia: false,
  });
  const [veredito, setVeredito] = useState<{ ok: boolean; feedback: string } | null>(null);
  const [dicas, setDicas] = useState(0);
  const r = simular(qtd, integrado);

  function guardar(alvo: Alvo) {
    const res = avaliarIntegracao(alvo, qtd, integrado);
    setVeredito(res);
    if (!res.ok) return;
    const novo = { ...guardados, [alvo]: true };
    setGuardados(novo);
    if (novo.reposicao && novo.recusa && novo.divergencia) marcar();
  }

  return (
    <section aria-label="ERP integrado contra planilhas" className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor={`${id}-qtd`} className="font-bold">
            Unidades vendidas (0 a 80)
          </label>
          <input
            id={`${id}-qtd`}
            type="number"
            min={0}
            max={80}
            value={qtd}
            onChange={(e) => {
              setQtd(limitarQtd(Number(e.target.value)));
              setVeredito(null);
            }}
            className="min-h-11 w-32 rounded-lg border border-border bg-bg px-3"
          />
        </div>
        <label className="flex min-h-11 items-center gap-2 font-bold">
          <input
            type="checkbox"
            checked={integrado}
            onChange={(e) => {
              setIntegrado(e.target.checked);
              setVeredito(null);
            }}
            className="size-5"
          />
          Sistema integrado (ERP)
        </label>
      </div>

      <div
        role="status"
        className="flex flex-col gap-1 rounded-xl border border-border bg-surface p-3"
      >
        <p className="m-0 font-bold">
          Estoque inicial {ESTOQUE_INICIAL} · mínimo {ESTOQUE_MINIMO}
        </p>
        <p className="m-0">Estoque real depois da venda: {r.estoqueReal}</p>
        <p className="m-0">Estoque que o sistema mostra: {r.estoqueSistema}</p>
        <p className="m-0">Contas a receber geradas: {brl(r.receber)}</p>
        {r.recusada && (
          <p className="m-0 font-bold text-danger">Venda recusada: estoque insuficiente.</p>
        )}
        {r.alerta && !r.recusada && (
          <p className="m-0 font-bold">Alerta: estoque no mínimo, gerar pedido de reposição.</p>
        )}
        {r.divergencia > 0 && (
          <p className="m-0 font-bold text-danger">
            Divergência de {r.divergencia} unidades entre o sistema e a prateleira.
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4">
        <p className="m-0 font-bold">
          Desafio {concluido && <span className="text-success">✓ concluído</span>}
        </p>
        <p className="m-0">{META_INTEGRACAO}</p>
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
            {DICAS_INTEGRACAO.slice(0, dicas).map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

export default LabIntegracao;
