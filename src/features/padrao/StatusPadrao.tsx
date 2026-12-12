import { Link } from 'react-router';
import { catalogo } from '@/content';
import { avaliarPadrao, LABS_POR_DISCIPLINA } from '@/content/padrao';

const todos = avaliarPadrao(catalogo);

/** Quadro de evidências: o que cada disciplina já tem do Padrão TechMaster 2.0. */
export default function StatusPadrao() {
  const ordenados = [...todos].sort(
    (a, b) => b.atendidos - a.atendidos || a.titulo.localeCompare(b.titulo, 'pt-BR'),
  );
  const completas = todos.filter((p) => p.completo).length;
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="m-0 text-3xl font-bold tracking-tight">Padrão TechMaster 2.0</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Cada disciplina é conferida automaticamente contra cinco critérios, lendo o conteúdo real.
          Os números mudam sozinhos quando uma aula nova entra.
        </p>
        <p role="status" className="mt-3 mb-0 font-semibold">
          {completas} de {todos.length} disciplinas atendem aos 5 critérios.
        </p>
      </div>
      <details className="rounded-xl border border-border bg-surface p-3">
        <summary className="cursor-pointer font-semibold">O que cada critério quer dizer</summary>
        <ul className="mt-2 mb-0 pl-5 text-sm">
          <li>
            <strong>Aulas completas:</strong> pelo menos 5 aulas com as 14 etapas, validadas.
          </li>
          <li>
            <strong>Desafio por execução:</strong> em metade das aulas ou mais, o desafio é código
            ou SQL corrigido rodando casos de teste. Em matérias conceituais (UX, IA) esse critério
            tende a ficar de fora.
          </li>
          <li>
            <strong>Aprofundamento:</strong> metade das aulas ou mais tem a explicação extra do
            botão &quot;Ainda não entendi&quot;.
          </li>
          <li>
            <strong>Glossário:</strong> pelo menos um termo por aula.
          </li>
          <li>
            <strong>Laboratório:</strong> pelo menos um laboratório interativo passo a passo. A
            ligação disciplina-laboratório é feita à mão em <code>content/padrao.ts</code>.
          </li>
        </ul>
      </details>
      <ul className="m-0 grid list-none gap-3 p-0 md:grid-cols-2">
        {ordenados.map((p) => (
          <li
            key={p.disciplinaId}
            className={`flex flex-col gap-2 rounded-2xl border-2 bg-surface p-4 ${p.completo ? 'border-success' : 'border-border'}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Link to={`/trilha/${p.disciplinaId}`} className="font-bold">
                {p.titulo}
              </Link>
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-bold ${p.completo ? 'bg-success-soft text-success' : 'bg-surface-2 text-muted'}`}
              >
                {p.completo ? 'Padrão 2.0 completo' : `${p.atendidos} de 5 critérios`}
              </span>
            </div>
            <ul className="m-0 flex list-none flex-col gap-1 p-0 text-sm">
              {p.criterios.map((c) => (
                <li key={c.id} className="flex gap-2">
                  <span aria-hidden="true" className={c.ok ? 'text-success' : 'text-danger'}>
                    {c.ok ? '✓' : '✗'}
                  </span>
                  <span>
                    <span className="sr-only">{c.ok ? 'Atende: ' : 'Falta: '}</span>
                    {c.titulo}: <strong>{c.valor}</strong>
                  </span>
                </li>
              ))}
            </ul>
            {(LABS_POR_DISCIPLINA[p.disciplinaId] ?? []).length > 0 && (
              <p className="m-0 text-xs text-muted">
                Laboratórios:{' '}
                {(LABS_POR_DISCIPLINA[p.disciplinaId] ?? []).map((l, i) => (
                  <span key={l.rota}>
                    {i > 0 && ', '}
                    <Link to={l.rota}>{l.nome}</Link>
                  </span>
                ))}
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
