import { useMemo, useReducer, useState } from 'react';
import { useDesafioLab } from '../useDesafioLab';
import { navReducer } from '../motor/estado';
import { passosGit } from '../passos/derivar';
import { FaixaExemplos } from '../passos/FaixaExemplos';
import { PainelPassos } from '../passos/PainelPassos';
import { executarGit, type ResultadoGit, type SnapGit } from './gitModelo';
import {
  CODIGO_INICIAL_GIT,
  DICAS_GIT,
  META_GIT,
  PREVISAO_GIT,
  esperadoGit,
  verificarGit,
} from './labGit';

const VAZIO: SnapGit = {
  passo: 0,
  linha: 0,
  iniciado: false,
  commits: [],
  ramos: [],
  head: 'main',
  novos: [],
  staged: [],
  saida: [],
  explicacao: 'Escreva os comandos e use "Próximo passo" para ver o histórico crescer.',
  criado: null,
};

const DX = 76;
const DY = 54;

function Grafo({ s }: { s: SnapGit }) {
  const lanes = [
    ...new Set(['main', ...s.commits.map((c) => c.ramo), ...s.ramos.map((r) => r.nome)]),
  ];
  const pos = (id: string) => {
    const i = s.commits.findIndex((c) => c.id === id);
    const c = s.commits[i] as SnapGit['commits'][number];
    return { x: 50 + i * DX, y: 36 + lanes.indexOf(c.ramo) * DY };
  };
  const largura = Math.max(320, 100 + s.commits.length * DX);
  const altura = 40 + lanes.length * DY + 20;
  return (
    <svg
      role="img"
      aria-label={`Histórico: ${s.commits.length} commits, ${s.ramos.length} ramos, HEAD em ${s.head}`}
      viewBox={`0 0 ${largura} ${altura}`}
      className="w-full rounded-xl border border-border bg-surface"
      style={{ minHeight: 140, maxHeight: 340 }}
    >
      {s.commits.flatMap((c) =>
        c.pais.map((p) => {
          const a = pos(p);
          const b = pos(c.id);
          return (
            <line
              key={`${p}-${c.id}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke="currentColor"
              className="text-muted"
              strokeWidth={2}
            />
          );
        }),
      )}
      {s.commits.map((c) => {
        const { x, y } = pos(c.id);
        const merge = c.pais.length === 2;
        return (
          <g
            key={c.id}
            className={s.criado === c.id ? 'tm-lab-entra' : undefined}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          >
            <circle
              cx={x}
              cy={y}
              r={14}
              className={merge ? 'fill-accent-soft stroke-accent' : 'fill-bg stroke-primary'}
              strokeWidth={3}
            />
            <text
              x={x}
              y={y + 4}
              textAnchor="middle"
              fontSize={11}
              fontWeight={700}
              fill="currentColor"
            >
              {c.id}
            </text>
            <text
              x={x}
              y={y + 30}
              textAnchor="middle"
              fontSize={10}
              fill="currentColor"
              className="text-muted"
            >
              {c.msg.length > 11 ? `${c.msg.slice(0, 10)}…` : c.msg}
            </text>
          </g>
        );
      })}
      {s.ramos.map((r, i) => {
        if (!r.commit) return null;
        const { x, y } = pos(r.commit);
        const aqui = s.head === r.nome;
        return (
          <g key={r.nome}>
            <rect
              x={x - 30}
              y={y - 42 - i * 0}
              width={60}
              height={18}
              rx={5}
              className={aqui ? 'fill-primary' : 'fill-surface stroke-border'}
            />
            <text
              x={x}
              y={y - 29}
              textAnchor="middle"
              fontSize={10}
              fontWeight={700}
              className={aqui ? 'fill-on-primary' : ''}
              fill={aqui ? undefined : 'currentColor'}
            >
              {aqui ? `HEAD→${r.nome}` : r.nome}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function Caixa({ titulo, itens, vazio }: { titulo: string; itens: string[]; vazio: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-xl border border-border bg-surface p-2">
      <p className="m-0 text-xs font-bold tracking-wide text-muted uppercase">{titulo}</p>
      <ul className="m-0 flex min-h-8 list-none flex-wrap gap-1 p-0 font-mono text-sm">
        {itens.length === 0 ? (
          <li className="text-muted">{vazio}</li>
        ) : (
          itens.map((a) => (
            <li key={a} className="tm-lab-entra rounded border border-border bg-bg px-2 py-0.5">
              {a}
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export function LabGit() {
  const [codigo, setCodigo] = useState(CODIGO_INICIAL_GIT);
  const [previsao, setPrevisao] = useState('');
  const [rodada, setRodada] = useState<ResultadoGit | null>(null);
  const [nav, despachar] = useReducer(navReducer, { indice: 0, total: 1 });
  const [dicas, setDicas] = useState(0);
  const [veredito, setVeredito] = useState<{ ok: boolean; feedback: string } | null>(null);
  const { concluido, marcar: setConcluidoLab } = useDesafioLab('git');

  const snaps = useMemo(() => (rodada?.snapshots.length ? rodada.snapshots : [VAZIO]), [rodada]);
  const atual = snaps[Math.min(nav.indice, snaps.length - 1)] as SnapGit;
  const erro = rodada && !rodada.ok ? rodada.erro : null;
  const terminou = rodada !== null && nav.indice === snaps.length - 1;

  function preparar() {
    const r = executarGit(codigo);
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
    const r = executarGit(codigo);
    if (!r.ok) {
      setVeredito({
        ok: false,
        feedback: `Antes de verificar, corrija o erro da linha ${r.erro.linha}: ${r.erro.mensagem}`,
      });
      return;
    }
    const res = verificarGit(r.snapshots);
    setVeredito(res);
    if (res.ok) setConcluidoLab();
  }

  const esperado = rodada?.ok ? esperadoGit(rodada.snapshots) : null;
  const previu = previsao.trim();

  return (
    <section aria-label="Git" className="flex flex-col gap-4">
      <p className="m-0 rounded-xl border border-border bg-accent-soft px-3 py-2 text-sm font-semibold">
        Simulação didática — não é o Git de verdade. Entende{' '}
        <code>git init, add, commit, branch, switch, merge, status, log</code> e{' '}
        <code>touch arquivo</code> (cria um arquivo novo). Não simula conflitos nem edição de
        arquivos. Até 12 commits.
      </p>
      <ul className="m-0 flex list-none flex-col gap-1 p-0 text-sm text-muted">
        <li>• Ver o caminho do arquivo: pasta → staging → commit.</li>
        <li>• Ver que um ramo é só uma etiqueta apontando para um commit.</li>
        <li>• Diferenciar fast-forward de commit de merge.</li>
      </ul>

      <Grafo s={atual} />
      <div className="grid gap-2 sm:grid-cols-2">
        <Caixa titulo="Pasta (não rastreados)" itens={atual.novos} vazio="nenhum" />
        <Caixa titulo="Staging (próximo commit)" itens={atual.staged} vazio="vazio" />
      </div>

      <PainelPassos
        passos={rodada ? passosGit(snaps) : []}
        indice={nav.indice}
        executado={rodada !== null}
        aoProximo={passo}
        aoAnterior={() => despachar({ tipo: 'anterior' })}
        aoIr={(i) => despachar({ tipo: 'ir', indice: i })}
        aoReiniciar={() => despachar({ tipo: 'reiniciar' })}
        aoExecutarTudo={tudo}
      />

      <FaixaExemplos
        labId="git"
        codigoAtual={codigo}
        aoEscolher={editar}
        passos={rodada ? snaps.length : 0}
      />

      <label className="flex flex-col gap-1 font-semibold" htmlFor="git-codigo">
        Comandos (edite e execute)
      </label>
      <textarea
        id="git-codigo"
        spellCheck={false}
        rows={10}
        maxLength={2000}
        value={codigo}
        onChange={(e) => editar(e.target.value)}
        className="w-full rounded-xl border border-border bg-bg p-3 font-mono text-sm"
      />

      {!rodada && (
        <label className="flex flex-col gap-1">
          <span className="font-semibold">Previsão: {PREVISAO_GIT}</span>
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
          Você previu <strong>{previu}</strong>; o main alcança <strong>{esperado}</strong>.{' '}
          {previu === esperado
            ? 'Sua previsão estava certa.'
            : 'Releia os passos para ver onde o raciocínio divergiu.'}
        </p>
      )}

      <div className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4">
        <p className="m-0 font-bold">
          Desafio {concluido && <span className="text-success">✓ concluído</span>}
        </p>
        <p className="m-0">{META_GIT}</p>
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
            {DICAS_GIT.slice(0, dicas).map((d) => (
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

export default LabGit;
