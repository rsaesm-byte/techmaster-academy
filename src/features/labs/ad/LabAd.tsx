import { useMemo, useReducer, useState } from 'react';
import { EditorCodigo } from '@/features/labs/passos/EditorCodigo';
import { useDesafioLab } from '../useDesafioLab';
import { navReducer } from '../motor/estado';
import { FaixaExemplos } from '../passos/FaixaExemplos';
import { PainelPassos } from '../passos/PainelPassos';
import {
  CODIGO_INICIAL_AD,
  DICAS_AD,
  esperadoAd,
  executarAd,
  gposEfetivas,
  MAQUINAS_INICIAIS,
  META_AD,
  OUS,
  passosAd,
  PREVISAO_AD,
  verificarAd,
  type ResultadoAd,
  type SnapAd,
} from './adModelo';

const VAZIO: SnapAd = {
  passo: 0,
  linha: 0,
  maquinas: MAQUINAS_INICIAIS,
  saida: [],
  explicacao: 'Escreva os comandos e use "Próximo passo" para ver as máquinas mudarem de OU.',
  foco: null,
  moveu: false,
};

/** A árvore de OUs: cada caixa mostra as políticas da OU e as máquinas que estão nela. */
function Arvore({ s }: { s: SnapAd }) {
  const filhos = (pai: string | null) => OUS.filter((o) => o.pai === pai);
  const no = (nome: string, nivel: number) => {
    const ou = OUS.find((o) => o.nome === nome);
    if (!ou) return null;
    const aqui = s.maquinas.filter((m) => m.ou === nome);
    return (
      <li key={nome} className="list-none" style={{ marginLeft: nivel * 16 }}>
        <div className="flex flex-col gap-1 rounded-xl border border-border bg-surface p-2">
          <p className="m-0 font-mono text-sm font-bold">📁 {nome}</p>
          <ul className="m-0 flex list-none flex-wrap gap-1 p-0 text-xs">
            {ou.gpos.length === 0 ? (
              <li className="text-muted">sem políticas próprias</li>
            ) : (
              ou.gpos.map((g) => (
                <li key={g} className="rounded-full border border-border bg-bg px-2 py-0.5">
                  🛡 {g}
                </li>
              ))
            )}
          </ul>
          <ul
            aria-label={`Máquinas em ${nome}`}
            className="m-0 flex min-h-7 list-none flex-wrap gap-1 p-0 font-mono text-sm"
          >
            {aqui.map((m) => (
              <li
                key={m.nome}
                className={`rounded border px-2 py-0.5 ${s.foco === m.nome ? 'border-accent bg-accent-soft font-bold' : 'border-border bg-bg'} ${s.foco === m.nome && s.moveu ? 'tm-lab-entra' : ''}`}
              >
                💻 {m.nome}
              </li>
            ))}
          </ul>
        </div>
        {filhos(nome).length > 0 && (
          <ul className="m-0 mt-1 flex list-none flex-col gap-1 p-0">
            {filhos(nome).map((f) => no(f.nome, 1))}
          </ul>
        )}
      </li>
    );
  };
  return (
    <ul
      aria-label="Árvore de OUs de empresa.local"
      className="m-0 flex list-none flex-col gap-1 p-0"
    >
      {no('Computadores', 0)}
    </ul>
  );
}

export function LabAd() {
  const [codigo, setCodigo] = useState(CODIGO_INICIAL_AD);
  const [previsao, setPrevisao] = useState('');
  const [rodada, setRodada] = useState<ResultadoAd | null>(null);
  const [nav, despachar] = useReducer(navReducer, { indice: 0, total: 1 });
  const [dicas, setDicas] = useState(0);
  const [veredito, setVeredito] = useState<{ ok: boolean; feedback: string } | null>(null);
  const { concluido, marcar: setConcluidoLab } = useDesafioLab('ad');

  const snaps = useMemo(() => (rodada?.snapshots.length ? rodada.snapshots : [VAZIO]), [rodada]);
  const atual = snaps[Math.min(nav.indice, snaps.length - 1)] as SnapAd;
  const erro = rodada && !rodada.ok ? rodada.erro : null;
  const terminou = rodada !== null && nav.indice === snaps.length - 1;

  function preparar() {
    const r = executarAd(codigo);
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
    const r = executarAd(codigo);
    if (!r.ok) {
      setVeredito({
        ok: false,
        feedback: `Antes de verificar, corrija o erro da linha ${r.erro.linha}: ${r.erro.mensagem}`,
      });
      return;
    }
    const res = verificarAd(r.snapshots);
    setVeredito(res);
    if (res.ok) setConcluidoLab();
  }

  const esperado = rodada?.ok ? esperadoAd(rodada.snapshots) : null;
  const previu = previsao.trim();

  return (
    <section aria-label="Active Directory" className="flex flex-col gap-4">
      <p className="m-0 rounded-xl border border-border bg-accent-soft px-3 py-2 text-sm font-semibold">
        Simulação didática — não é um Active Directory de verdade. Domínio e máquinas são fictícios.
        Entende <code>mover PC OU</code> (papel: Suporte), <code>unidade mover PC OU</code> (papel:
        TI da unidade), <code>gpo PC</code> e <code>listar</code>.
      </p>
      <ul className="m-0 flex list-none flex-col gap-1 p-0 text-sm text-muted">
        <li>• Ver que as políticas (GPOs) descem da OU de cima para as de baixo.</li>
        <li>• Ver que mudar a máquina de OU muda o que ela recebe.</li>
        <li>
          • Seguir o processo real: Bloqueio → Realocação → OU da unidade, cada passo por um papel.
        </li>
      </ul>

      <Arvore s={atual} />
      {atual.foco && (
        <div className="rounded-xl border border-border bg-surface p-3 text-sm">
          <p className="m-0 font-bold">Políticas que valem para {atual.foco}</p>
          <ul className="m-0 mt-1 list-none p-0">
            {gposEfetivas(atual.maquinas.find((m) => m.nome === atual.foco)?.ou ?? '').map((g) => (
              <li key={g.gpo}>
                🛡 {g.gpo} <span className="text-muted">← {g.origem}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <PainelPassos
        passos={rodada ? passosAd(snaps) : []}
        indice={nav.indice}
        executado={rodada !== null}
        aoProximo={passo}
        aoAnterior={() => despachar({ tipo: 'anterior' })}
        aoIr={(i) => despachar({ tipo: 'ir', indice: i })}
        aoReiniciar={() => despachar({ tipo: 'reiniciar' })}
        aoExecutarTudo={tudo}
      />

      <FaixaExemplos
        labId="ad"
        codigoAtual={codigo}
        aoEscolher={editar}
        passos={rodada ? snaps.length : 0}
      />

      <label className="flex flex-col gap-1 font-semibold" htmlFor="ad-codigo">
        Comandos (edite e execute)
      </label>
      <EditorCodigo id="ad-codigo" rows={6} value={codigo} onChange={editar} linha={atual.linha} />

      {!rodada && (
        <label className="flex flex-col gap-1">
          <span className="font-semibold">Previsão: {PREVISAO_AD}</span>
          <input
            value={previsao}
            onChange={(e) => setPrevisao(e.target.value)}
            inputMode="numeric"
            className="min-h-11 w-28 rounded-lg border border-border bg-bg px-3 font-mono"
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
          Você previu <strong>{previu}</strong>; o PC-0231 recebe <strong>{esperado}</strong>{' '}
          políticas.{' '}
          {previu === esperado
            ? 'Sua previsão estava certa.'
            : 'Releia os passos para ver onde o raciocínio divergiu.'}
        </p>
      )}

      <div className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4">
        <p className="m-0 font-bold">
          Desafio {concluido && <span className="text-success">✓ concluído</span>}
        </p>
        <p className="m-0">{META_AD}</p>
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
            {DICAS_AD.slice(0, dicas).map((d) => (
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
        Modelo conceitual: o Git real guarda arquivos por conteúdo (hash), tem conflitos, remotos
        (push/pull) e muito mais.
      </p>
    </section>
  );
}

export default LabAd;
