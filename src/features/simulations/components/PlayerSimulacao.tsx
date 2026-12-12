import { useEffect, useMemo, useReducer, useState } from 'react';
import { navReducer } from '@/features/labs/motor/estado';
import { PainelPassos } from '@/features/labs/passos/PainelPassos';
import { descreverEvento, estadoEm, passosDaSimulacao } from '../engine/engine';
import type { Cena, Evento, Simulacao } from '../engine/schema';

const ICONE: Record<string, string> = {
  navegador: '🖥',
  resolvedor: '📒',
  roteador: '🔀',
  servidor: '🗄',
  terminal: '⌨',
  banco: '🛢',
  tabela: '📋',
};
const SIMBOLO: Record<Evento['tipo'], string> = {
  requisicao: '▶',
  resposta: '◀',
  alerta: '⚠',
  falha: '✖',
};
const ROTULO_TIPO: Record<Evento['tipo'], string> = {
  requisicao: 'requisição',
  resposta: 'resposta',
  alerta: 'alerta',
  falha: 'falha',
};
const LARG = 120;
const ALT = 50;

interface Pt {
  x: number;
  y: number;
}

function ponto(sim: Simulacao, id: string): Pt {
  const e = sim.entidades.find((x) => x.id === id);
  return { x: e?.x ?? 0, y: e?.y ?? 0 };
}

/** Ponto em t (0..1) da conexão; as lógicas são curvas (quadrática) para não cruzar o roteador. */
function naConexao(a: Pt, b: Pt, logica: boolean, t: number): Pt {
  if (!logica) return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
  const c = { x: (a.x + b.x) / 2, y: Math.max(a.y, b.y) + 130 };
  const u = 1 - t;
  return {
    x: u * u * a.x + 2 * u * t * c.x + t * t * b.x,
    y: u * u * a.y + 2 * u * t * c.y + t * t * b.y,
  };
}

function Pacote({
  sim,
  ev,
  indice,
  selecionado,
  aoEscolher,
}: {
  sim: Simulacao;
  ev: Evento;
  indice: number;
  selecionado: boolean;
  aoEscolher: () => void;
}) {
  const con = sim.conexoes.find((c) => c.id === ev.conexao);
  const [chegou, setChegou] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setChegou(true));
    return () => cancelAnimationFrame(id);
  }, []);
  if (!con) return null;
  const a = ponto(sim, con.de);
  const b = ponto(sim, con.para);
  const [t0, t1] = ev.sentido === 'ida' ? [0.2, 0.82] : [0.8, 0.18];
  // Eventos seguidos na mesma conexão ficam escalonados para não se sobrepor.
  const p = naConexao(a, b, con.logica, chegou ? t1 : t0);
  const dy = (indice % 3) * 26 - (con.logica ? 0 : 14);
  const cor =
    ev.tipo === 'falha'
      ? 'stroke-danger fill-danger-soft'
      : ev.tipo === 'alerta'
        ? 'stroke-accent fill-accent-soft'
        : ev.tipo === 'resposta'
          ? 'stroke-success fill-success-soft'
          : 'stroke-primary fill-surface';
  const texto = `${SIMBOLO[ev.tipo]} ${ev.rotulo}`;
  const larg = Math.max(70, texto.length * 6.4 + 14);
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={`Pacote: ${descreverEvento(sim, ev)}`}
      aria-pressed={selecionado}
      onClick={aoEscolher}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          aoEscolher();
        }
      }}
      className="tm-lab-pacote cursor-pointer outline-none focus-visible:[&>rect]:stroke-[3]"
      style={{
        transform: `translate(${p.x}px, ${p.y + dy}px)`,
        transition: `transform 0.9s cubic-bezier(0.45, 0, 0.2, 1) ${indice * 0.35}s`,
      }}
    >
      <rect
        x={-larg / 2}
        y={-11}
        width={larg}
        height={22}
        rx={6}
        strokeWidth={selecionado ? 3 : 1.5}
        strokeDasharray={ev.tipo === 'falha' ? '4 3' : undefined}
        className={cor}
      />
      <text textAnchor="middle" y={4} fontSize={11} fontWeight={700} fill="currentColor">
        {texto}
      </text>
    </g>
  );
}

function Topologia({
  sim,
  cena,
  estado,
  selEntidade,
  selEvento,
  aoEntidade,
  aoEvento,
}: {
  sim: Simulacao;
  cena: Cena;
  estado: ReturnType<typeof estadoEm>;
  selEntidade: string | null;
  selEvento: string | null;
  aoEntidade: (id: string) => void;
  aoEvento: (id: string) => void;
}) {
  const falhou = new Set(cena.eventos.filter((e) => e.tipo === 'falha').map((e) => e.conexao));
  return (
    <svg
      viewBox="0 0 640 300"
      role="group"
      aria-label={`Topologia: ${sim.entidades.map((e) => e.nome).join(', ')}`}
      className="w-full rounded-xl border border-border bg-surface"
      style={{ maxHeight: 360 }}
    >
      {sim.conexoes.map((c) => {
        const a = ponto(sim, c.de);
        const b = ponto(sim, c.para);
        const ativa = cena.eventos.some((e) => e.conexao === c.id);
        const classe = falhou.has(c.id)
          ? 'stroke-danger'
          : ativa
            ? 'stroke-primary'
            : 'stroke-border';
        if (c.logica) {
          const ctl = { x: (a.x + b.x) / 2, y: Math.max(a.y, b.y) + 130 };
          return (
            <path
              key={c.id}
              d={`M ${a.x} ${a.y + ALT / 2} Q ${ctl.x} ${ctl.y} ${b.x} ${b.y + ALT / 2}`}
              fill="none"
              strokeWidth={ativa ? 2.5 : 1.5}
              strokeDasharray="6 5"
              className={classe}
            />
          );
        }
        return (
          <line
            key={c.id}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            strokeWidth={ativa ? 3 : 1.5}
            strokeDasharray={falhou.has(c.id) ? '2 6' : undefined}
            className={classe}
          />
        );
      })}
      {sim.entidades.map((e) => {
        const foco = cena.foco.includes(e.id);
        const sel = selEntidade === e.id;
        const resumo = Object.entries(estado[e.id] ?? {})[0];
        return (
          <g
            key={e.id}
            role="button"
            tabIndex={0}
            aria-label={`${e.nome}${foco ? ' (em destaque)' : ''}`}
            aria-pressed={sel}
            onClick={() => aoEntidade(e.id)}
            onKeyDown={(ev) => {
              if (ev.key === 'Enter' || ev.key === ' ') {
                ev.preventDefault();
                aoEntidade(e.id);
              }
            }}
            className="cursor-pointer outline-none focus-visible:[&>rect]:stroke-[4]"
            opacity={foco || cena.foco.length === 0 ? 1 : 0.55}
          >
            <rect
              x={e.x - LARG / 2}
              y={e.y - ALT / 2}
              width={LARG}
              height={ALT}
              rx={10}
              strokeWidth={sel ? 4 : foco ? 3 : 1.5}
              className={`${foco ? 'stroke-accent' : 'stroke-border'} fill-bg`}
            />
            <text x={e.x - LARG / 2 + 8} y={e.y + 5} fontSize={20} aria-hidden="true">
              {ICONE[e.tipo]}
            </text>
            <text
              x={e.x + 8}
              y={e.y - 3}
              textAnchor="middle"
              fontSize={11}
              fontWeight={700}
              fill="currentColor"
            >
              {e.nome}
            </text>
            {resumo && (
              <text
                x={e.x + 8}
                y={e.y + 12}
                textAnchor="middle"
                fontSize={8.5}
                fill="currentColor"
                className="text-muted"
              >
                {`${resumo[0]}: ${resumo[1]}`.slice(0, 26)}
              </text>
            )}
          </g>
        );
      })}
      {cena.eventos.map((ev, i) => (
        <Pacote
          key={`${cena.id}-${ev.id}`}
          sim={sim}
          ev={ev}
          indice={i}
          selecionado={selEvento === ev.id}
          aoEscolher={() => aoEvento(ev.id)}
        />
      ))}
    </svg>
  );
}

function Celula({ v }: { v: string }) {
  return v === 'NULL' ? <i className="text-muted">NULL</i> : <>{v}</>;
}

function Tabela({
  titulo,
  colunas,
  linhas,
  destaque,
  animar,
}: {
  titulo: string;
  colunas: string[];
  linhas: string[][];
  destaque?: number[] | undefined;
  animar?: boolean;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left font-mono text-xs">
        <caption className="pb-1 text-left font-sans text-sm font-bold">{titulo}</caption>
        <thead>
          <tr className="text-muted">
            {destaque && <th className="w-5" aria-label="Em jogo" />}
            {colunas.map((c) => (
              <th key={c} className="pr-3">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {linhas.map((l, n) => {
            const em = destaque?.includes(n) ?? false;
            return (
              <tr
                key={n}
                className={`${em ? 'bg-accent-soft font-bold' : ''} ${animar ? 'tm-lab-entra' : ''}`}
              >
                {destaque && <td aria-label={em ? 'em jogo' : undefined}>{em ? '✓' : ''}</td>}
                {l.map((v, k) => (
                  <td key={k} className="pr-3">
                    <Celula v={v} />
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function PainelDados({ sim, cena }: { sim: Simulacao; cena: Cena }) {
  const tabelas = sim.entidades.filter((e) => e.tabela);
  if (!cena.consulta && tabelas.length === 0 && !cena.resultado) return null;
  const c = cena.consulta;
  const ini = c?.parte ? c.sql.indexOf(c.parte) : -1;
  return (
    <section
      aria-label="Consulta e dados"
      className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-3"
    >
      {c && (
        <div>
          <p className="m-0 mb-1 text-sm font-bold">Consulta SQL</p>
          <pre className="m-0 overflow-x-auto rounded-lg bg-bg p-2 font-mono text-xs whitespace-pre-wrap">
            {ini >= 0 && c.parte ? (
              <>
                {c.sql.slice(0, ini)}
                <mark className="rounded bg-accent-soft px-0.5 font-bold text-text underline decoration-2">
                  {c.parte}
                </mark>
                {c.sql.slice(ini + c.parte.length)}
              </>
            ) : (
              c.sql
            )}
          </pre>
          {c.parte && (
            <p className="m-0 mt-1 text-xs text-muted">
              Trecho em execução (sublinhado): {c.parte}
            </p>
          )}
        </div>
      )}
      {tabelas.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2">
          {tabelas.map((e) =>
            e.tabela ? (
              <Tabela
                key={e.id}
                titulo={`Tabela ${e.nomeTabela ?? e.nome}`}
                colunas={e.tabela.colunas}
                linhas={e.tabela.linhas}
                destaque={cena.destaques[e.id] ?? []}
              />
            ) : null,
          )}
        </div>
      )}
      {cena.resultado && (
        <Tabela
          key={cena.id}
          titulo={cena.resultado.titulo}
          colunas={cena.resultado.colunas}
          linhas={cena.resultado.linhas}
          animar
        />
      )}
    </section>
  );
}

function CartaoPrevisao({
  cena,
  resposta,
  aoResponder,
}: {
  cena: Cena;
  resposta: number | undefined;
  aoResponder: (i: number) => void;
}) {
  const p = cena.previsao;
  if (!p) return null;
  const respondeu = resposta !== undefined;
  return (
    <fieldset className="m-0 flex flex-col gap-2 rounded-xl border border-border bg-surface p-3">
      <legend className="px-1 font-bold">Previsão: {p.pergunta}</legend>
      {p.opcoes.map((o, i) => (
        <label key={o} className="flex min-h-11 items-center gap-2">
          <input
            type="radio"
            name={`prev-${cena.id}`}
            checked={resposta === i}
            onChange={() => aoResponder(i)}
          />
          {o}
        </label>
      ))}
      {respondeu && (
        <p
          role="status"
          className={`m-0 rounded-lg border p-2 ${resposta === p.correta ? 'border-success bg-success-soft' : 'border-danger bg-danger-soft'}`}
        >
          {resposta === p.correta ? '✓ Certo. ' : '✗ Ainda não. '}
          {p.explicacao}
        </p>
      )}
    </fieldset>
  );
}

export function PlayerSimulacao({
  sim,
  aoAcertarTodas,
}: {
  sim: Simulacao;
  /** Chamado quando todas as previsões da simulação foram respondidas corretamente. */
  aoAcertarTodas?: () => void;
}) {
  const passos = useMemo(() => passosDaSimulacao(sim), [sim]);
  const [nav, despachar] = useReducer(navReducer, { indice: 0, total: sim.cenas.length });
  const [respostas, setRespostas] = useState<Record<string, number>>({});
  const [selEntidade, setSelEntidade] = useState<string | null>(null);
  const [selEvento, setSelEvento] = useState<string | null>(null);

  const i = Math.min(nav.indice, sim.cenas.length - 1);
  const cena = sim.cenas[i] as Cena;
  const estado = useMemo(() => estadoEm(sim, i), [sim, i]);
  const entidadeAtiva = selEntidade ?? cena.foco[0] ?? sim.entidades[0]?.id ?? '';
  const evento = selEvento ? cena.eventos.find((e) => e.id === selEvento) : undefined;
  const ent = sim.entidades.find((e) => e.id === entidadeAtiva);
  const comPrevisao = sim.cenas.filter((c) => c.previsao);
  const acertos = comPrevisao.filter((c) => respostas[c.id] === c.previsao?.correta).length;
  const respondidas = comPrevisao.filter((c) => respostas[c.id] !== undefined).length;

  const todasCertas = comPrevisao.length > 0 && acertos === comPrevisao.length;
  useEffect(() => {
    if (todasCertas) aoAcertarTodas?.();
  }, [todasCertas, aoAcertarTodas]);

  function irPara(acao: Parameters<typeof despachar>[0]) {
    setSelEvento(null);
    setSelEntidade(null);
    despachar(acao);
  }

  return (
    <section aria-label={sim.titulo} className="flex flex-col gap-4">
      <p className="m-0 rounded-xl border border-border bg-accent-soft px-3 py-2 text-sm font-semibold">
        Simulação didática: dados e endereços fictícios, nada de rede ou banco real.
      </p>
      <details className="rounded-xl border border-border bg-surface p-3 text-sm">
        <summary className="cursor-pointer font-semibold">
          Objetivos e o que foi simplificado
        </summary>
        <p className="mt-2 mb-1 font-bold">Ao final você consegue:</p>
        <ul className="m-0 pl-5">
          {sim.objetivos.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
        <p className="mt-2 mb-1 font-bold">Simplificações em relação ao mundo real:</p>
        <ul className="m-0 pl-5">
          {sim.simplificacoes.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
      </details>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <Topologia
          sim={sim}
          cena={cena}
          estado={estado}
          selEntidade={entidadeAtiva}
          selEvento={selEvento}
          aoEntidade={(id) => {
            setSelEntidade(id);
            setSelEvento(null);
          }}
          aoEvento={(id) => setSelEvento(id)}
        />
        <aside
          aria-label="Inspector"
          className="flex flex-col gap-2 rounded-xl border border-border bg-surface p-3 text-sm"
        >
          {evento ? (
            <>
              <p className="m-0 font-bold">
                {SIMBOLO[evento.tipo]} {evento.rotulo}{' '}
                <span className="font-normal text-muted">({ROTULO_TIPO[evento.tipo]})</span>
              </p>
              <p className="m-0 text-muted">{descreverEvento(sim, evento)}</p>
              <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 font-mono text-xs">
                {Object.entries(evento.campos).map(([k, v]) => (
                  <div key={k} className="contents">
                    <dt className="text-muted">{k}</dt>
                    <dd className="m-0 break-all">{v}</dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            ent && (
              <>
                <p className="m-0 font-bold">
                  {ICONE[ent.tipo]} {ent.nome}
                </p>
                <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 font-mono text-xs">
                  {Object.entries(estado[ent.id] ?? {}).map(([k, v]) => (
                    <div key={k} className="contents">
                      <dt className="text-muted">{k}</dt>
                      <dd className="m-0 break-all">{v}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )
          )}
          <p className="m-0 text-xs text-muted">
            Clique (ou use Tab e Enter) em um equipamento ou pacote para inspecionar.
          </p>
        </aside>
      </div>

      <PainelDados sim={sim} cena={cena} />

      <PainelPassos
        passos={passos}
        indice={i}
        executado
        aoProximo={() => irPara({ tipo: 'proximo' })}
        aoAnterior={() => irPara({ tipo: 'anterior' })}
        aoIr={(k) => irPara({ tipo: 'ir', indice: k })}
        aoReiniciar={() => irPara({ tipo: 'reiniciar' })}
        aoExecutarTudo={() => irPara({ tipo: 'fim' })}
      />

      <CartaoPrevisao
        key={cena.id}
        cena={cena}
        resposta={respostas[cena.id]}
        aoResponder={(k) => setRespostas((r) => ({ ...r, [cena.id]: k }))}
      />
      {comPrevisao.length > 0 && (
        <p className="m-0 text-sm text-muted">
          Previsões certas: {acertos} de {comPrevisao.length} ({respondidas} respondidas).
        </p>
      )}

      <section aria-label="Eventos desta cena" className="flex flex-col gap-1 text-sm">
        <p className="m-0 font-bold">Mensagens desta cena (descrição em texto)</p>
        {cena.eventos.length === 0 ? (
          <p className="m-0 text-muted">Nenhuma mensagem trafega nesta cena.</p>
        ) : (
          <ol className="m-0 flex list-none flex-col gap-1 p-0">
            {cena.eventos.map((ev) => (
              <li key={ev.id}>
                <button
                  type="button"
                  onClick={() => setSelEvento(ev.id)}
                  aria-pressed={selEvento === ev.id}
                  className={`min-h-11 w-full rounded-lg border px-3 text-left ${selEvento === ev.id ? 'border-accent bg-accent-soft' : 'border-border bg-surface'}`}
                >
                  {SIMBOLO[ev.tipo]} {descreverEvento(sim, ev)}
                </button>
              </li>
            ))}
          </ol>
        )}
      </section>
    </section>
  );
}
