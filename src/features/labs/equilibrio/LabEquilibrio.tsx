import { useState } from 'react';
import { useDesafioLab } from '../useDesafioLab';
import {
  type Alvo,
  avaliarEquilibrio,
  calcular,
  DICAS_EQUILIBRIO,
  type Entrada,
  INICIAL,
  limitar,
  META_EQUILIBRIO,
  VENDAS,
} from './equilibrioModelo';

const NOMES: Record<Alvo, string> = {
  cinquenta: 'equilíbrio em 50',
  lucro: 'lucro de 500',
  inviavel: 'negócio inviável',
};

const CAMPOS: { chave: keyof Entrada; rotulo: string }[] = [
  { chave: 'preco', rotulo: 'Preço de venda (R$)' },
  { chave: 'variavel', rotulo: 'Custo variável por unidade (R$)' },
  { chave: 'fixo', rotulo: 'Custo fixo do mês (R$)' },
];

const brl = (x: number) => x.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export function LabEquilibrio() {
  const { concluido, marcar } = useDesafioLab('equilibrio');
  const [e, setE] = useState<Entrada>({ ...INICIAL });
  const [guardados, setGuardados] = useState<Record<Alvo, boolean>>({
    cinquenta: false,
    lucro: false,
    inviavel: false,
  });
  const [veredito, setVeredito] = useState<{ ok: boolean; feedback: string } | null>(null);
  const [dicas, setDicas] = useState(0);
  const r = calcular(e);

  function mudar(chave: keyof Entrada, valor: string) {
    setE((a) => ({ ...a, [chave]: limitar(Number(valor)) }));
    setVeredito(null);
  }
  function guardar(alvo: Alvo) {
    const res = avaliarEquilibrio(alvo, e);
    setVeredito(res);
    if (!res.ok) return;
    const novo = { ...guardados, [alvo]: true };
    setGuardados(novo);
    if (novo.cinquenta && novo.lucro && novo.inviavel) marcar();
  }

  return (
    <section aria-label="Ponto de equilíbrio" className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-3">
        {CAMPOS.map((c) => (
          <label key={c.chave} className="flex flex-col gap-1 font-bold">
            {c.rotulo}
            <input
              type="number"
              min={0}
              max={9999}
              value={e[c.chave]}
              onChange={(ev) => mudar(c.chave, ev.target.value)}
              className="min-h-11 w-44 rounded-lg border border-border bg-bg px-3 font-normal"
            />
          </label>
        ))}
      </div>

      <div role="status" className="rounded-xl border border-border bg-surface p-3">
        <p className="m-0 font-bold">Margem por unidade: {brl(r.margem)}</p>
        <p className="m-0">
          {r.equilibrio === null
            ? 'Sem ponto de equilíbrio: cada venda aumenta o prejuízo.'
            : `Ponto de equilíbrio: ${Number(r.equilibrio.toFixed(1))} unidades.`}
        </p>
        <p className="m-0 text-sm">
          Vendendo {VENDAS} unidades: {r.lucro >= 0 ? 'lucro' : 'prejuízo'} de{' '}
          {brl(Math.abs(r.lucro))}.
        </p>
      </div>

      <div className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4">
        <p className="m-0 font-bold">
          Desafio {concluido && <span className="text-success">✓ concluído</span>}
        </p>
        <p className="m-0">{META_EQUILIBRIO}</p>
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
            {DICAS_EQUILIBRIO.slice(0, dicas).map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

export default LabEquilibrio;
