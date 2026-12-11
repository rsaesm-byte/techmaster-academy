import { useMemo, useReducer, useState } from 'react';
import { navReducer } from '../motor/estado';
import {
  executarEstruturas,
  type EstruturaEstado,
  type ResultadoEstr,
  type SnapEstr,
} from './estruturasModelo';
import {
  CODIGO_INICIAL_EST,
  DICAS_EST,
  META_EST,
  PREVISAO_EST,
  esperadoEst,
  verificarEst,
} from './labEstruturas';

const VAZIO: SnapEstr = {
  passo: 0,
  linha: 0,
  estruturas: [],
  saida: [],
  explicacao: 'Escreva o código e use "Próximo passo" para ver pilhas e filas mudarem.',
};

const COR_MARCA = {
  entrou: 'border-success bg-success-soft',
  saiu: 'border-danger bg-danger-soft',
  olhou: 'border-accent bg-accent-soft',
} as const;

function Estrutura({ e }: { e: EstruturaEstado }) {
  const pilha = e.tipo === 'pilha';
  const itens = pilha ? [...e.itens].reverse() : e.itens;
  return (
    <section
      aria-label={`${pilha ? 'Pilha' : 'Fila'} ${e.nome}`}
      className="flex flex-col gap-2 rounded-xl border border-border bg-surface p-3"
    >
      <h3 className="m-0 text-sm font-bold">
        {pilha ? 'Pilha (LIFO)' : 'Fila (FIFO)'} · {e.nome}
      </h3>
      <p className="m-0 text-xs text-muted">
        {pilha ? 'Entra e sai pelo TOPO.' : 'Entra pelo FIM e sai pela FRENTE.'}
        {e.marca && e.valor !== null
          ? ` Agora: ${e.marca === 'entrou' ? 'entrou' : e.marca === 'saiu' ? 'saiu' : 'espiou'} ${e.valor}.`
          : ''}
      </p>
      <ul
        className={`m-0 flex list-none gap-1 p-0 font-mono text-sm ${pilha ? 'min-h-24 flex-col items-center justify-end' : 'min-h-12 flex-row items-center'}`}
      >
        {itens.length === 0 && <li className="text-muted">vazia</li>}
        {itens.map((n, i) => {
          const destaque =
            e.marca === 'entrou'
              ? pilha
                ? i === 0
                : i === itens.length - 1
              : e.marca === 'olhou'
                ? pilha
                  ? i === 0
                  : i === 0
                : false;
          return (
            <li
              key={`${i}-${n}`}
              className={`min-w-14 rounded border-2 px-3 py-1 text-center ${destaque ? COR_MARCA[e.marca as 'entrou' | 'olhou'] : 'border-border bg-bg'}`}
            >
              {n}
              {pilha && i === 0 && <span className="ml-1 text-xs text-muted">topo</span>}
              {!pilha && i === 0 && <span className="ml-1 text-xs text-muted">frente</span>}
            </li>
          );
        })}
      </ul>
      {e.marca === 'saiu' && e.valor !== null && (
        <p className="m-0 rounded border-2 border-danger bg-danger-soft px-2 py-1 text-center font-mono text-sm">
          saiu: {e.valor}
        </p>
      )}
    </section>
  );
}

export function LabEstruturas() {
  const [codigo, setCodigo] = useState(CODIGO_INICIAL_EST);
  const [previsao, setPrevisao] = useState('');
  const [rodada, setRodada] = useState<ResultadoEstr | null>(null);
  const [nav, despachar] = useReducer(navReducer, { indice: 0, total: 1 });
  const [dicas, setDicas] = useState(0);
  const [veredito, setVeredito] = useState<{ ok: boolean; feedback: string } | null>(null);
  const [concluido, setConcluido] = useState(false);

  const snaps = useMemo(() => (rodada?.snapshots.length ? rodada.snapshots : [VAZIO]), [rodada]);
  const atual = snaps[Math.min(nav.indice, snaps.length - 1)] as SnapEstr;
  const erro = rodada && !rodada.ok ? rodada.erro : null;
  const terminou = rodada !== null && nav.indice === snaps.length - 1;

  function preparar() {
    const r = executarEstruturas(codigo);
    setRodada(r);
    despachar({ tipo: 'carregar', total: Math.max(1, r.snapshots.length) });
    return r;
  }
  function editar(v: string) {
    setCodigo(v);
    setRodada(null);
    setVeredito(null);
    despachar({ tipo: 'carregar', total: 1 });
  }
  function passo() {
    if (!rodada) {
      const r = preparar();
      if (r.snapshots.length > 1) despachar({ tipo: 'proximo' });
      return;
    }
    despachar({ tipo: 'proximo' });
  }
  function tudo() {
    if (!rodada) preparar();
    despachar({ tipo: 'fim' });
  }
  function verificar() {
    const r = executarEstruturas(codigo);
    if (!r.ok) {
      setVeredito({
        ok: false,
        feedback: `Antes de verificar, corrija o erro da linha ${r.erro.linha}: ${r.erro.mensagem}`,
      });
      return;
    }
    const res = verificarEst(r.snapshots);
    setVeredito(res);
    if (res.ok) setConcluido(true);
  }

  const esperado = rodada?.ok ? esperadoEst(rodada.snapshots) : null;
  const previu = previsao.trim().replace(/\s+/g, ' ');

  return (
    <section aria-label="Pilhas e filas" className="flex flex-col gap-4">
      <p className="m-0 rounded-xl border border-border bg-accent-soft px-3 py-2 text-sm font-semibold">
        Simulação didática — não é uma JVM. Entende <code>Stack&lt;Integer&gt;</code> e{' '}
        <code>Queue&lt;Integer&gt;</code> (com <code>new LinkedList&lt;&gt;()</code>), as operações{' '}
        <code>push, pop, add, poll, peek, size, isEmpty</code> e{' '}
        <code>System.out.println(...)</code> com essas chamadas. Até {8} itens por estrutura.
      </p>
      <ul className="m-0 flex list-none flex-col gap-1 p-0 text-sm text-muted">
        <li>• Ver a pilha entregar o último item que entrou (LIFO).</li>
        <li>• Ver a fila entregar o primeiro item que entrou (FIFO).</li>
        <li>• Saber o que acontece ao tirar de uma estrutura vazia.</li>
      </ul>

      <div className="grid gap-2 sm:grid-cols-2">
        {atual.estruturas.length === 0 ? (
          <p className="m-0 rounded-xl border border-border bg-surface p-4 text-muted sm:col-span-2">
            Nenhuma estrutura criada ainda.
          </p>
        ) : (
          atual.estruturas.map((e) => <Estrutura key={e.nome} e={e} />)
        )}
      </div>

      <label className="flex flex-col gap-1 font-semibold" htmlFor="est-codigo">
        Código (edite e execute)
      </label>
      <textarea
        id="est-codigo"
        spellCheck={false}
        rows={9}
        maxLength={2000}
        value={codigo}
        onChange={(e) => editar(e.target.value)}
        className="w-full rounded-xl border border-border bg-bg p-3 font-mono text-sm"
      />

      {!rodada && (
        <label className="flex flex-col gap-1">
          <span className="font-semibold">Previsão: {PREVISAO_EST}</span>
          <input
            value={previsao}
            onChange={(e) => setPrevisao(e.target.value)}
            className="min-h-11 w-40 rounded-lg border border-border bg-bg px-3 font-mono"
          />
        </label>
      )}

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={passo}
          disabled={rodada !== null && (terminou || nav.total <= 1)}
          className="min-h-11 rounded-lg bg-primary px-4 font-semibold text-on-primary disabled:opacity-50"
        >
          Próximo passo
        </button>
        <button
          type="button"
          onClick={() => despachar({ tipo: 'anterior' })}
          disabled={nav.indice === 0}
          className="min-h-11 rounded-lg border border-border bg-surface px-4 disabled:opacity-50"
        >
          Voltar um passo
        </button>
        <button
          type="button"
          onClick={tudo}
          disabled={rodada !== null && terminou}
          className="min-h-11 rounded-lg border border-border bg-surface px-4 disabled:opacity-50"
        >
          Executar tudo
        </button>
        <button
          type="button"
          onClick={() => despachar({ tipo: 'reiniciar' })}
          disabled={nav.indice === 0}
          className="min-h-11 rounded-lg border border-border bg-surface px-4 disabled:opacity-50"
        >
          Reiniciar
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <ol
          aria-label="Linhas do programa"
          className="m-0 list-none rounded-xl border border-border bg-surface p-2 font-mono text-sm"
        >
          {codigo.split('\n').map((l, i) => {
            const ativa = atual.linha === i + 1;
            return (
              <li
                key={i}
                aria-current={ativa ? 'step' : undefined}
                className={`flex gap-2 rounded px-2 py-0.5 ${ativa ? 'bg-accent-soft font-bold' : ''}`}
              >
                <span className="w-5 text-right text-muted">{i + 1}</span>
                <span className="whitespace-pre-wrap break-all">{l || ' '}</span>
                {ativa && <span aria-hidden="true">◀</span>}
              </li>
            );
          })}
        </ol>
        <div className="flex flex-col gap-2">
          <p aria-live="polite" className="m-0 rounded-xl border border-border bg-primary-soft p-3">
            <strong>
              Passo {nav.indice}
              {nav.total > 1 ? ` de ${nav.total - 1}` : ''}:
            </strong>{' '}
            {atual.explicacao}
          </p>
          <div className="rounded-xl bg-text/90 p-3 font-mono text-sm text-bg" aria-label="Console">
            <div className="text-xs opacity-70">Console</div>
            <div aria-live="polite" className="min-h-6 whitespace-pre-wrap">
              {atual.saida.length === 0 ? '—' : atual.saida.join('\n')}
            </div>
          </div>
        </div>
      </div>

      {erro && nav.indice === snaps.length - 1 && (
        <p
          role="alert"
          className="m-0 rounded-xl border border-danger bg-danger-soft p-3 text-danger"
        >
          <strong>
            {erro.tipo === 'sintaxe'
              ? 'Erro de escrita'
              : erro.tipo === 'semantico'
                ? 'Erro de lógica'
                : 'Fora do que a simulação entende'}{' '}
            na linha {erro.linha}:
          </strong>{' '}
          {erro.mensagem}
        </p>
      )}

      {terminou && esperado !== null && previu !== '' && (
        <p role="status" className="m-0 rounded-xl border border-border bg-surface p-3">
          Você previu <strong>{previu}</strong>; o programa mostrou <strong>{esperado}</strong>.{' '}
          {previu === esperado
            ? 'Sua previsão estava certa.'
            : 'Releia os passos para ver onde o raciocínio divergiu.'}
        </p>
      )}

      <div className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4">
        <p className="m-0 font-bold">
          Desafio {concluido && <span className="text-success">✓ concluído</span>}
        </p>
        <p className="m-0">{META_EST}</p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={verificar}
            className="min-h-11 rounded-lg bg-primary px-4 font-semibold text-on-primary"
          >
            Verificar desafio
          </button>
          <button
            type="button"
            onClick={() => setDicas((d) => Math.min(3, d + 1))}
            disabled={dicas >= 3}
            className="min-h-11 rounded-lg border border-border bg-bg px-4 disabled:opacity-50"
          >
            Pedir dica {dicas < 3 ? `(${dicas + 1} de 3)` : ''}
          </button>
        </div>
        {dicas > 0 && (
          <ol className="m-0 pl-5">
            {DICAS_EST.slice(0, dicas).map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ol>
        )}
        {veredito && (
          <p
            role="status"
            className={`m-0 rounded-lg border p-2 ${veredito.ok ? 'border-success bg-success-soft' : 'border-danger bg-danger-soft'}`}
          >
            {veredito.ok ? '✓ ' : '✗ '}
            {veredito.feedback}
          </p>
        )}
      </div>
      <p className="m-0 text-sm text-muted">
        Modelo conceitual: as estruturas reais da biblioteca Java têm mais métodos e crescem sem
        limite.
      </p>
    </section>
  );
}

export default LabEstruturas;
