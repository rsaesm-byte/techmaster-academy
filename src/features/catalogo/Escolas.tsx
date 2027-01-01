import { Link, useSearchParams } from 'react-router';
import { catalogo } from '@/content';
import { avaliarPadrao } from '@/content/padrao';
import { ESCOLAS } from '@/content/escolas';
import { GRUPOS } from '@content/grupos/dados';
import { GRADUACAO_TITULO, SEMESTRES } from '@content/graduacao/semestres';
import { JORNADA } from '@/content/jornada';
import { AbasCarrossel, type AbaCarrossel } from './AbasCarrossel';
import { EtapaDaJornada, VisaoGeral } from './Jornada';

const PADRAO = new Map(avaliarPadrao(catalogo).map((p) => [p.disciplinaId, p]));

const NIVEIS = ['iniciante', 'intermediario', 'avancado'] as const;
const ABAS: readonly AbaCarrossel[] = [
  { id: 'jornada', rotulo: 'Jornada', detalhe: 'visão geral' },
  ...JORNADA.map((e) => ({
    id: e.nivel,
    rotulo:
      e.nivel === 'iniciante'
        ? 'Iniciante'
        : e.nivel === 'intermediario'
          ? 'Intermediário'
          : 'Avançado',
    detalhe: `${e.disciplinas.length} matérias`,
  })),
  {
    id: 'grupos',
    rotulo: 'Grupos de estudo',
    detalhe: `${GRUPOS.length} grupo${GRUPOS.length === 1 ? '' : 's'}`,
  },
  { id: 'escolas', rotulo: 'Por escola', detalhe: `${ESCOLAS.length} escolas` },
];

function Grupos() {
  return (
    <section aria-label="Grupos de estudo" className="flex flex-col gap-3">
      <h2 className="m-0 text-2xl font-bold tracking-tight">Grupos de estudo</h2>
      <p className="m-0 max-w-[70ch] text-sm text-muted">
        Conjuntos de matérias de escolas diferentes, reunidos em volta de um objetivo.
      </p>
      <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
        {GRUPOS.map((g) => (
          <li key={g.id}>
            <Link
              to={`/grupo/${g.id}`}
              className="flex h-full flex-col gap-2 rounded-2xl border-2 border-primary bg-surface p-5 no-underline"
            >
              <span className="text-xs font-semibold text-muted">
                GRUPO · {g.itens.length} DISCIPLINAS
              </span>
              <span className="font-semibold text-text">{g.titulo}</span>
              <span className="text-sm text-muted">{g.resumo}</span>
              <span className="mt-auto text-sm font-semibold text-primary">Abrir o grupo →</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Graduacao() {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border-2 border-primary bg-surface p-5">
      <span className="font-semibold">{GRADUACAO_TITULO}</span>
      {SEMESTRES.map((s) => (
        <ul key={s.numero} className="m-0 flex list-none flex-wrap gap-2 p-0">
          {s.disciplinas.map((d) => (
            <li
              key={d.nome}
              className="rounded-lg border border-primary px-3 py-1.5 text-sm font-semibold text-primary"
            >
              {d.planejada ? (
                `${s.numero}º · ${d.nome} (em breve)`
              ) : (
                <Link to={`/trilha/${d.disciplina}`} className="no-underline">
                  {s.numero}º · {d.nome}
                </Link>
              )}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

function PorEscola() {
  return (
    <section aria-label="Por escola" className="flex flex-col gap-3">
      <h2 className="m-0 text-2xl font-bold tracking-tight">Por escola</h2>
      <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {ESCOLAS.map((e) => {
          if (e.letra === 'M')
            return (
              <li key={e.letra} className="sm:col-span-2 lg:col-span-3">
                <Graduacao />
              </li>
            );
          const doEscola = catalogo.disciplinas.filter((d) => d.escola === e.letra);
          const disciplina = doEscola[0];
          const varias = doEscola.length > 1;
          const conteudo = (
            <>
              <span className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className={`grid size-11 shrink-0 place-items-center rounded-xl ${disciplina ? 'bg-primary-soft text-primary' : 'bg-surface-2 text-muted'}`}
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={e.icone} />
                  </svg>
                </span>
                <span className="flex flex-col">
                  <span className="text-xs font-semibold text-muted">ESCOLA {e.letra}</span>
                  <span className="font-semibold text-text">{e.nome}</span>
                </span>
              </span>
              <span className="text-sm text-muted">{e.resumo}</span>
              <span
                className={`mt-auto text-sm font-semibold ${disciplina ? 'text-primary' : 'text-muted'}`}
              >
                {disciplina
                  ? varias
                    ? `Disponível · ${doEscola.length} disciplinas`
                    : `Disponível · entrar →${PADRAO.get(disciplina.id)?.completo ? ' · Padrão 2.0 ✓' : ''}`
                  : 'No roadmap'}
              </span>
            </>
          );
          return (
            <li key={e.letra}>
              {varias ? (
                <div className="flex h-full min-h-40 flex-col gap-3 rounded-2xl border-2 border-primary bg-surface p-5">
                  {conteudo}
                  <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                    {doEscola.map((d) => (
                      <li key={d.id}>
                        <Link
                          to={`/trilha/${d.id}`}
                          className="inline-block rounded-lg border border-primary px-3 py-1.5 text-sm font-semibold text-primary no-underline"
                        >
                          {d.titulo}
                          {PADRAO.get(d.id)?.completo && (
                            <span className="ml-1.5 text-xs text-success">
                              <span aria-hidden="true">✓</span>
                              <span className="sr-only"> Padrão 2.0 completo</span>
                            </span>
                          )}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : disciplina ? (
                <Link
                  to={`/trilha/${disciplina.id}`}
                  className="flex h-full min-h-40 flex-col gap-3 rounded-2xl border-2 border-primary bg-surface p-5 no-underline"
                >
                  {conteudo}
                </Link>
              ) : (
                <div className="flex h-full min-h-40 flex-col gap-3 rounded-2xl border border-dashed border-border p-5 opacity-80">
                  {conteudo}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Catálogo: abas em carrossel (jornada, etapas, grupos, escolas) para não rolar a página toda. */
export default function Escolas() {
  const [params, setParams] = useSearchParams();
  const pedida = params.get('aba') ?? 'jornada';
  const ativa = ABAS.some((a) => a.id === pedida) ? pedida : 'jornada';
  const mudar = (id: string) => setParams(id === 'jornada' ? {} : { aba: id }, { replace: true });
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="m-0 text-3xl font-bold tracking-tight">Escolas</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          O currículo completo tem {ESCOLAS.length} escolas. As primeiras já estão abertas; as
          outras entram uma de cada vez, sempre com aulas completas — nada de página vazia.
        </p>
        <p className="mt-2 mb-0">
          <Link to="/padrao" className="font-semibold">
            Ver quais disciplinas já estão no Padrão 2.0 →
          </Link>
        </p>
      </div>
      <AbasCarrossel abas={ABAS} ativa={ativa} onMudar={mudar} rotulo="Seções do catálogo">
        {ativa === 'jornada' && <VisaoGeral abrirAba={mudar} />}
        {NIVEIS.map((n) => ativa === n && <EtapaDaJornada key={n} nivel={n} />)}
        {ativa === 'grupos' && <Grupos />}
        {ativa === 'escolas' && <PorEscola />}
      </AbasCarrossel>
    </div>
  );
}
