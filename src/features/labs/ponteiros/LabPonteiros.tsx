import { useMemo, useReducer, useState } from 'react';
import { navReducer } from '../motor/estado';
import { FaixaExemplos } from '../passos/FaixaExemplos';
import { PainelPassos } from '../passos/PainelPassos';
import { useDesafioLab } from '../useDesafioLab';
import {
  CODIGO_INICIAL_PTR,
  DICAS_PTR,
  META_PTR,
  PREVISAO_PTR,
  esperadoPtr,
  executarPonteiros,
  hex,
  passosPonteiros,
  verificarPtr,
  type ResultadoPtr,
  type SnapPtr,
} from './ponteirosModelo';

const VAZIO: SnapPtr = {
  passo: 0,
  linha: 0,
  casas: [],
  saida: [],
  explicacao: 'Escreva o código e use "Próximo passo" para ver a memória mudar.',
  escrita: null,
  foco: null,
};

function Memoria({ s }: { s: SnapPtr }) {
  if (s.casas.length === 0)
    return (
      <p className="m-0 rounded-xl border border-border bg-surface p-4 text-muted">
        Nenhuma variável criada ainda.
      </p>
    );
  return (
    <ul aria-label="Memória" className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-4">
      {s.casas.map((c) => {
        const apontadoPor = s.casas
          .filter((p) => p.tipo === 'ptr' && p.alvo === c.nome)
          .map((p) => p.nome);
        const foco = s.foco === c.nome;
        const invalido = c.tipo === 'ptr' && (c.alvo === 'nullptr' || c.alvo === '?');
        return (
          <li
            key={c.nome}
            aria-label={`${c.tipo === 'ptr' ? 'Ponteiro' : 'Variável'} ${c.nome}`}
            className={`flex flex-col gap-1 rounded-xl border-2 p-3 ${foco ? 'tm-lab-pulso border-primary bg-primary-soft' : 'border-border bg-surface'} ${invalido ? 'border-dashed' : ''}`}
          >
            <span className="font-mono text-xs text-muted">{hex(c.endereco)}</span>
            <span className="font-mono font-bold">
              {c.tipo === 'ptr' ? 'int*' : 'int'} {c.nome}
            </span>
            {c.tipo === 'int' ? (
              <span className="font-mono text-lg">{c.valor}</span>
            ) : (
              <span className={`font-mono text-sm ${invalido ? 'text-danger' : ''}`}>
                {c.alvo === 'nullptr'
                  ? 'nullptr'
                  : c.alvo === '?'
                    ? '??? (lixo)'
                    : `→ ${hex(s.casas.find((x) => x.nome === c.alvo)?.endereco ?? 0)} (${c.alvo})`}
              </span>
            )}
            {apontadoPor.length > 0 && (
              <span className="text-xs text-muted">◀ apontado por {apontadoPor.join(', ')}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function LabPonteiros() {
  const { concluido, marcar } = useDesafioLab('ponteiros');
  const [codigo, setCodigo] = useState(CODIGO_INICIAL_PTR);
  const [previsao, setPrevisao] = useState('');
  const [rodada, setRodada] = useState<ResultadoPtr | null>(null);
  const [nav, despachar] = useReducer(navReducer, { indice: 0, total: 1 });
  const [dicas, setDicas] = useState(0);
  const [veredito, setVeredito] = useState<{ ok: boolean; feedback: string } | null>(null);

  const snaps = useMemo(() => (rodada?.snapshots.length ? rodada.snapshots : [VAZIO]), [rodada]);
  const atual = snaps[Math.min(nav.indice, snaps.length - 1)] as SnapPtr;
  const erro = rodada && !rodada.ok ? rodada.erro : null;
  const terminou = rodada !== null && nav.indice === snaps.length - 1;

  function preparar() {
    const r = executarPonteiros(codigo);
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
    const r = executarPonteiros(codigo);
    if (!r.ok) {
      setVeredito({
        ok: false,
        feedback: `Antes de verificar, corrija o erro da linha ${r.erro.linha}: ${r.erro.mensagem}`,
      });
      return;
    }
    const res = verificarPtr(r.snapshots);
    setVeredito(res);
    if (res.ok) marcar();
  }

  const esperado = rodada?.ok ? esperadoPtr(rodada.snapshots) : null;
  const previu = previsao.trim().replace(/\s+/g, ' ');

  return (
    <section aria-label="Ponteiros em C++" className="flex flex-col gap-4">
      <p className="m-0 rounded-xl border border-border bg-accent-soft px-3 py-2 text-sm font-semibold">
        Simulação didática — não é um compilador de C++, e os endereços são fictícios. Entende{' '}
        <code>int x = 10;</code>, <code>int* p = &amp;x;</code>, <code>nullptr</code>,{' '}
        <code>*p = 5;</code>, <code>p = &amp;y;</code>, <code>x = ...;</code> e{' '}
        <code>std::cout &lt;&lt; ...;</code>. Até 8 variáveis.
      </p>
      <ul className="m-0 flex list-none flex-col gap-1 p-0 text-sm text-muted">
        <li>• Ver que um ponteiro é uma variável que guarda um endereço.</li>
        <li>• Ver *p ler e escrever na variável apontada (e dois ponteiros para o mesmo alvo).</li>
        <li>• Ver o que acontece com nullptr e ponteiro não inicializado.</li>
      </ul>

      <Memoria s={atual} />

      <PainelPassos
        passos={rodada ? passosPonteiros(snaps) : []}
        indice={nav.indice}
        executado={rodada !== null}
        aoProximo={passo}
        aoAnterior={() => despachar({ tipo: 'anterior' })}
        aoIr={(i) => despachar({ tipo: 'ir', indice: i })}
        aoReiniciar={() => despachar({ tipo: 'reiniciar' })}
        aoExecutarTudo={tudo}
      />

      <FaixaExemplos
        labId="ponteiros"
        codigoAtual={codigo}
        aoEscolher={editar}
        passos={rodada ? snaps.length : 0}
      />

      <label className="flex flex-col gap-1 font-semibold" htmlFor="ptr-codigo">
        Código (edite e execute)
      </label>
      <textarea
        id="ptr-codigo"
        spellCheck={false}
        rows={9}
        maxLength={2000}
        value={codigo}
        onChange={(e) => editar(e.target.value)}
        className="w-full rounded-xl border border-border bg-bg p-3 font-mono text-sm"
      />

      {!rodada && (
        <label className="flex flex-col gap-1">
          <span className="font-semibold">Previsão: {PREVISAO_PTR}</span>
          <input
            value={previsao}
            onChange={(e) => setPrevisao(e.target.value)}
            className="min-h-11 w-40 rounded-lg border border-border bg-bg px-3 font-mono"
          />
        </label>
      )}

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
        <div className="rounded-xl bg-text/90 p-3 font-mono text-sm text-bg" aria-label="Console">
          <div className="text-xs opacity-70">Console</div>
          <div aria-live="polite" className="min-h-6 whitespace-pre-wrap">
            {atual.saida.length === 0 ? '—' : atual.saida.join('\n')}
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
              : erro.tipo === 'segfault'
                ? 'Falha em tempo de execução'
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
        <p className="m-0">{META_PTR}</p>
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
            {DICAS_PTR.slice(0, dicas).map((d) => (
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
        Modelo conceitual: em C++ real há aritmética de ponteiros, arrays, new/delete, referências e
        ponteiros inteligentes (veja a aula).
      </p>
    </section>
  );
}

export default LabPonteiros;
