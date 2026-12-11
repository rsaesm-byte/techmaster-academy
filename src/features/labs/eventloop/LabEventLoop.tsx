import { useMemo, useReducer, useState } from 'react';
import { navReducer } from '../motor/estado';
import {
  CODIGO_INICIAL_LOOP,
  DICAS_LOOP,
  META_LOOP,
  PREVISAO_LOOP,
  esperadoLoop,
  verificarLoop,
} from './labEventLoop';
import { executarLoop, type ResultadoLoop, type SnapLoop } from './loopModelo';

const VAZIO: SnapLoop = {
  passo: 0,
  linha: 0,
  pilha: [],
  apis: [],
  micro: [],
  tarefas: [],
  saida: [],
  tempo: 0,
  explicacao: 'Escreva o código e use "Próximo passo" para acompanhar o event loop.',
  destaque: null,
};

function Caixa({
  titulo,
  dica,
  itens,
  ativa,
  vazio,
}: {
  titulo: string;
  dica: string;
  itens: string[];
  ativa: boolean;
  vazio: string;
}) {
  return (
    <section
      aria-label={titulo}
      className={`flex min-h-28 flex-col gap-1 rounded-xl border p-2 ${ativa ? 'border-primary bg-primary-soft' : 'border-border bg-surface'}`}
    >
      <h3 className="m-0 text-sm font-bold">{titulo}</h3>
      <p className="m-0 text-xs text-muted">{dica}</p>
      <ul className="m-0 flex list-none flex-col gap-1 p-0 font-mono text-xs">
        {itens.length === 0 ? (
          <li className="text-muted">{vazio}</li>
        ) : (
          itens.map((t, i) => (
            <li key={`${i}-${t}`} className="rounded border border-border bg-bg px-2 py-1">
              {t}
            </li>
          ))
        )}
      </ul>
    </section>
  );
}

export function LabEventLoop() {
  const [codigo, setCodigo] = useState(CODIGO_INICIAL_LOOP);
  const [previsao, setPrevisao] = useState('');
  const [rodada, setRodada] = useState<ResultadoLoop | null>(null);
  const [nav, despachar] = useReducer(navReducer, { indice: 0, total: 1 });
  const [dicas, setDicas] = useState(0);
  const [veredito, setVeredito] = useState<{ ok: boolean; feedback: string } | null>(null);
  const [concluido, setConcluido] = useState(false);

  const snaps = useMemo(() => (rodada?.snapshots.length ? rodada.snapshots : [VAZIO]), [rodada]);
  const atual = snaps[Math.min(nav.indice, snaps.length - 1)] as SnapLoop;
  const erro = rodada && !rodada.ok ? rodada.erro : null;
  const terminou = rodada !== null && nav.indice === snaps.length - 1;

  function preparar() {
    const r = executarLoop(codigo);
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
    const r = executarLoop(codigo);
    if (!r.ok) {
      setVeredito({
        ok: false,
        feedback: `Antes de verificar, corrija o erro da linha ${r.erro.linha}: ${r.erro.mensagem}`,
      });
      return;
    }
    const res = verificarLoop(r.snapshots);
    setVeredito(res);
    if (res.ok) setConcluido(true);
  }

  const esperado = rodada?.ok ? esperadoLoop(rodada.snapshots) : null;
  const previu = previsao.trim().replace(/\s+/g, ' ');

  return (
    <section aria-label="Event loop do JavaScript" className="flex flex-col gap-4">
      <p className="m-0 rounded-xl border border-border bg-accent-soft px-3 py-2 text-sm font-semibold">
        Simulação didática — não é um motor JavaScript. Entende <code>console.log("x")</code>,{' '}
        <code>setTimeout(() =&gt; ..., ms)</code>, <code>queueMicrotask(() =&gt; ...)</code> e{' '}
        <code>Promise.resolve().then(() =&gt; ...)</code>. Sem variáveis nem async/await. O tempo é
        virtual.
      </p>
      <ul className="m-0 flex list-none flex-col gap-1 p-0 text-sm text-muted">
        <li>• Ver por que o código síncrono sempre roda antes dos callbacks.</li>
        <li>• Entender a diferença entre microtarefas (promises) e tarefas (timers).</li>
        <li>• Prever a ordem de saída de um programa assíncrono.</li>
      </ul>

      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        <Caixa
          titulo="Pilha de chamadas"
          dica="O que está executando agora."
          itens={[...atual.pilha].reverse()}
          ativa={atual.destaque === 'pilha'}
          vazio="vazia"
        />
        <Caixa
          titulo="Web APIs (navegador)"
          dica="Timers esperando o tempo passar."
          itens={atual.apis.map((a) => `${a.rotulo}  ⏱ vence em ${a.vence} ms`)}
          ativa={atual.destaque === 'apis'}
          vazio="nenhum timer"
        />
        <Caixa
          titulo="Fila de microtarefas"
          dica="Promises: prioridade máxima."
          itens={atual.micro.map((m) => m.rotulo)}
          ativa={atual.destaque === 'micro'}
          vazio="vazia"
        />
        <Caixa
          titulo="Fila de tarefas"
          dica="Timers vencidos: uma por vez."
          itens={atual.tarefas.map((m) => m.rotulo)}
          ativa={atual.destaque === 'tarefas'}
          vazio="vazia"
        />
      </div>
      <p className="m-0 text-sm text-muted">Relógio virtual: {atual.tempo} ms</p>

      <label className="flex flex-col gap-1 font-semibold" htmlFor="loop-codigo">
        Código (edite e execute)
      </label>
      <textarea
        id="loop-codigo"
        spellCheck={false}
        rows={7}
        maxLength={2000}
        value={codigo}
        onChange={(e) => editar(e.target.value)}
        className="w-full rounded-xl border border-border bg-bg p-3 font-mono text-sm"
      />

      {!rodada && (
        <label className="flex flex-col gap-1">
          <span className="font-semibold">Previsão: {PREVISAO_LOOP}</span>
          <input
            value={previsao}
            onChange={(e) => setPrevisao(e.target.value)}
            className="min-h-11 w-48 rounded-lg border border-border bg-bg px-3 font-mono"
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
            {erro.tipo === 'sintaxe' ? 'Erro de escrita' : 'Fora do que a simulação entende'} na
            linha {erro.linha}:
          </strong>{' '}
          {erro.mensagem}
        </p>
      )}

      {terminou && esperado !== null && previu !== '' && (
        <p role="status" className="m-0 rounded-xl border border-border bg-surface p-3">
          Você previu <strong>{previu}</strong>; o programa mostrou <strong>{esperado}</strong>.{' '}
          {previu.toLowerCase() === esperado.toLowerCase()
            ? 'Sua previsão estava certa.'
            : 'Releia os passos para ver onde o raciocínio divergiu.'}
        </p>
      )}

      <div className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4">
        <p className="m-0 font-bold">
          Desafio {concluido && <span className="text-success">✓ concluído</span>}
        </p>
        <p className="m-0">{META_LOOP}</p>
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
            {DICAS_LOOP.slice(0, dicas).map((d) => (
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
        Modelo conceitual: o navegador real tem mais filas e regras (renderização, prioridades). O
        tempo mostrado é virtual.
      </p>
    </section>
  );
}

export default LabEventLoop;
