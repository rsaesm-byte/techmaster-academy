import { useMemo, useReducer, useState } from 'react';
import { navReducer } from '../motor/estado';
import {
  executarHttp,
  formatarResposta,
  SERVIDOR_INICIAL,
  TOKEN_ADMIN,
  type Fase,
  type Produto,
  type ResultadoHttp,
  type SnapHttp,
} from './httpModelo';
import {
  DICAS_HTTP,
  META_HTTP,
  PREVISAO_HTTP,
  REQUISICAO_INICIAL,
  esperadoHttp,
  verificarHttp,
} from './labHttp';

interface Rodada {
  resultado: ResultadoHttp;
  antes: Produto[];
}

const EXEMPLOS: { nome: string; texto: string }[] = [
  {
    nome: 'GET lista',
    texto: 'GET /produtos HTTP/1.1\nHost: api.loja.test\nAccept: application/json',
  },
  {
    nome: 'POST criar',
    texto:
      'POST /produtos HTTP/1.1\nHost: api.loja.test\nContent-Type: application/json\n\n{"nome": "Lápis", "preco": 2}',
  },
  {
    nome: 'DELETE (com token)',
    texto: `DELETE /produtos/1 HTTP/1.1\nHost: api.loja.test\nAuthorization: Bearer ${TOKEN_ADMIN}`,
  },
  { nome: 'Sem Host', texto: 'GET /produtos HTTP/1.1' },
];

const FASES: { id: Fase; nome: string }[] = [
  { id: 'cliente', nome: 'Cliente monta' },
  { id: 'rede', nome: 'Rede' },
  { id: 'servidor', nome: 'Servidor decide' },
  { id: 'resposta', nome: 'Resposta volta' },
];

export function LabHttp() {
  const [texto, setTexto] = useState(REQUISICAO_INICIAL);
  const [servidor, setServidor] = useState<Produto[]>(SERVIDOR_INICIAL);
  const [previsao, setPrevisao] = useState('');
  const [rodada, setRodada] = useState<Rodada | null>(null);
  const [nav, despachar] = useReducer(navReducer, { indice: 0, total: 1 });
  const [dicas, setDicas] = useState(0);
  const [veredito, setVeredito] = useState<{ ok: boolean; feedback: string } | null>(null);
  const [concluido, setConcluido] = useState(false);

  const snaps: SnapHttp[] = useMemo(() => rodada?.resultado.snapshots ?? [], [rodada]);
  const atual: SnapHttp | null = snaps.length
    ? (snaps[Math.min(nav.indice, snaps.length - 1)] as SnapHttp)
    : null;
  const erro = rodada && !rodada.resultado.ok ? rodada.resultado.erro : null;
  const terminou = rodada !== null && nav.indice === snaps.length - 1;
  const produtosVisiveis = atual?.produtos ?? servidor;

  function preparar(): Rodada {
    const resultado = executarHttp(texto, servidor);
    const r = { resultado, antes: servidor };
    setRodada(r);
    setServidor(resultado.servidorDepois);
    despachar({ tipo: 'carregar', total: resultado.snapshots.length });
    return r;
  }
  function editar(v: string) {
    setTexto(v);
    setRodada(null);
    setVeredito(null);
    despachar({ tipo: 'carregar', total: 1 });
  }
  function passo() {
    if (!rodada) {
      const r = preparar();
      if (r.resultado.snapshots.length > 1) despachar({ tipo: 'proximo' });
      return;
    }
    despachar({ tipo: 'proximo' });
  }
  function tudo() {
    if (!rodada) preparar();
    despachar({ tipo: 'fim' });
  }
  function reiniciarServidor() {
    setServidor(SERVIDOR_INICIAL);
    setRodada(null);
    setVeredito(null);
    despachar({ tipo: 'carregar', total: 1 });
  }
  function verificar() {
    let r = rodada;
    if (!r) {
      r = preparar();
      despachar({ tipo: 'fim' });
    }
    if (!r.resultado.ok) {
      setVeredito({
        ok: false,
        feedback: `Antes de verificar, corrija o erro da linha ${r.resultado.erro.linha}: ${r.resultado.erro.mensagem}`,
      });
      return;
    }
    const res = verificarHttp(r.resultado.snapshots, r.antes, r.resultado.servidorDepois);
    setVeredito(res);
    if (res.ok) setConcluido(true);
  }

  const esperado = rodada?.resultado.ok ? esperadoHttp(rodada.resultado.snapshots) : null;
  const previu = previsao.trim();
  const resposta = atual?.resposta ?? null;

  return (
    <section aria-label="Laboratório de HTTP" className="flex flex-col gap-4">
      <p className="m-0 rounded-xl border border-border bg-accent-soft px-3 py-2 text-sm font-semibold">
        Simulação didática — não faz rede de verdade. O "servidor" é uma API fictícia de produtos (
        <code>/produtos</code> e <code>/produtos/id</code>) que vive só na memória desta página.
        Para apagar, o token é <code>Bearer {TOKEN_ADMIN}</code>.
      </p>
      <ul className="m-0 flex list-none flex-col gap-1 p-0 text-sm text-muted">
        <li>• Ler uma requisição: método, caminho, cabeçalhos e corpo.</li>
        <li>• Ver o servidor decidir e responder com um código de status.</li>
        <li>• Diferenciar 2xx (deu certo) de 4xx (erro no pedido).</li>
      </ul>

      <ol aria-label="Fases da conversa" className="m-0 flex list-none flex-wrap gap-2 p-0">
        {FASES.map((f, i) => {
          const ativa = atual?.fase === f.id;
          return (
            <li
              key={f.id}
              aria-current={ativa ? 'step' : undefined}
              className={`rounded-lg border px-3 py-1 text-sm ${ativa ? 'border-primary bg-primary-soft font-bold' : 'border-border bg-surface text-muted'}`}
            >
              {i + 1}. {f.nome}
            </li>
          );
        })}
      </ol>

      <div className="flex flex-wrap gap-2" aria-label="Exemplos">
        {EXEMPLOS.map((e) => (
          <button
            key={e.nome}
            type="button"
            onClick={() => editar(e.texto)}
            className="min-h-11 rounded-lg border border-border bg-surface px-3 text-sm"
          >
            {e.nome}
          </button>
        ))}
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <div className="flex flex-col gap-1">
          <label className="font-semibold" htmlFor="http-requisicao">
            Requisição (edite e envie)
          </label>
          <textarea
            id="http-requisicao"
            spellCheck={false}
            rows={9}
            maxLength={2000}
            value={texto}
            onChange={(e) => editar(e.target.value)}
            className="w-full rounded-xl border border-border bg-bg p-3 font-mono text-sm"
          />
        </div>
        <div className="flex flex-col gap-1">
          <h3 className="m-0 font-semibold">Resposta do servidor</h3>
          <pre
            aria-label="Resposta"
            aria-live="polite"
            className="m-0 min-h-[13.5rem] overflow-auto rounded-xl bg-text/90 p-3 font-mono text-sm whitespace-pre-wrap text-bg"
          >
            {resposta ? formatarResposta(resposta) : 'Ainda sem resposta.'}
          </pre>
        </div>
      </div>

      <section
        aria-label="Produtos no servidor"
        className="rounded-xl border border-border bg-surface p-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="m-0 text-sm font-bold">Banco de dados do servidor</h3>
          <button
            type="button"
            onClick={reiniciarServidor}
            className="min-h-11 rounded-lg border border-border bg-bg px-3 text-sm"
          >
            Reiniciar servidor
          </button>
        </div>
        <ul className="m-0 mt-1 flex list-none flex-wrap gap-2 p-0 font-mono text-xs">
          {produtosVisiveis.length === 0 ? (
            <li className="text-muted">vazio</li>
          ) : (
            produtosVisiveis.map((p) => (
              <li key={p.id} className="rounded border border-border bg-bg px-2 py-1">
                #{p.id} {p.nome} · R$ {p.preco}
              </li>
            ))
          )}
        </ul>
      </section>

      {!rodada && (
        <label className="flex flex-col gap-1">
          <span className="font-semibold">Previsão: {PREVISAO_HTTP}</span>
          <input
            inputMode="numeric"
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
          Reiniciar passos
        </button>
      </div>

      <p aria-live="polite" className="m-0 rounded-xl border border-border bg-primary-soft p-3">
        <strong>
          Passo {nav.indice}
          {nav.total > 1 ? ` de ${nav.total - 1}` : ''}:
        </strong>{' '}
        {atual?.explicacao ?? 'Escreva a requisição (ou escolha um exemplo) e use "Próximo passo".'}
      </p>

      {erro && (
        <p
          role="alert"
          className="m-0 rounded-xl border border-danger bg-danger-soft p-3 text-danger"
        >
          <strong>Erro de escrita na linha {erro.linha}:</strong> {erro.mensagem}
        </p>
      )}

      {terminou && esperado !== null && previu !== '' && (
        <p role="status" className="m-0 rounded-xl border border-border bg-surface p-3">
          Você previu <strong>{previu}</strong>; o servidor respondeu <strong>{esperado}</strong>.{' '}
          {previu === esperado
            ? 'Sua previsão estava certa.'
            : 'Releia a explicação do servidor para ver o que mudou.'}
        </p>
      )}

      <div className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4">
        <p className="m-0 font-bold">
          Desafio {concluido && <span className="text-success">✓ concluído</span>}
        </p>
        <p className="m-0">{META_HTTP}</p>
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
            {DICAS_HTTP.slice(0, dicas).map((d) => (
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
        Modelo conceitual: um servidor real também negocia conexão, cookies, cache e muitos outros
        cabeçalhos.
      </p>
    </section>
  );
}

export default LabHttp;
