import { useState } from 'react';
import { ROTULO_TAG, novidadesDe, type TagNovidade } from '@/content/novidades';

const dataLonga = (d: string) => {
  const [a, m, dia] = d.split('-');
  return `${dia}/${m}/${a}`;
};

/** Aba "Atualizações" de uma disciplina: novidades datadas, com filtro por tema e passos de uso. */
export function Atualizacoes({ disciplinaId }: { disciplinaId: string }) {
  const todas = novidadesDe(disciplinaId);
  const [filtro, setFiltro] = useState<TagNovidade | 'todas'>('todas');
  const tags = Array.from(new Set(todas.map((n) => n.tag)));
  const lista = filtro === 'todas' ? todas : todas.filter((n) => n.tag === filtro);
  return (
    <section aria-labelledby="atualizacoes-titulo" className="flex flex-col gap-4">
      <div>
        <p className="m-0 text-sm font-semibold text-muted">NOVIDADES</p>
        <h2 id="atualizacoes-titulo" className="m-0 text-xl font-semibold">
          O que mudou e como usar
        </h2>
        <p className="mt-1 mb-0 max-w-[70ch] text-muted">
          Itens com a fonte oficial e a data da conferência. O produto muda rápido: na dúvida,
          confirme na documentação antes de decidir.
        </p>
      </div>
      <div role="group" aria-label="Filtrar por tema" className="flex flex-wrap gap-2">
        {(['todas', ...tags] as const).map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={filtro === t}
            onClick={() => setFiltro(t)}
            className="rounded-full border border-border px-3 py-1 text-sm aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-on-primary"
          >
            {t === 'todas' ? 'Todas' : ROTULO_TAG[t]}
          </button>
        ))}
      </div>
      <ol className="m-0 flex list-none flex-col gap-4 p-0" aria-label="Novidades">
        {lista.map((n) => (
          <li key={n.id} className="rounded-2xl border border-border p-4">
            <p className="m-0 flex flex-wrap items-center gap-2 text-sm text-muted">
              <time dateTime={n.data}>{dataLonga(n.data)}</time>
              <span className="rounded-full border border-border px-2 py-0.5 text-xs">
                {ROTULO_TAG[n.tag]}
              </span>
            </p>
            <h3 className="mt-1 mb-1 text-lg font-semibold">{n.titulo}</h3>
            <p className="m-0">{n.resumo}</p>
            <p className="mt-3 mb-1 text-sm font-semibold">Como usar</p>
            <ol className="m-0 pl-5">
              {n.comoUsar.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ol>
            <p className="mt-3 mb-0 text-sm text-muted">
              Fonte:{' '}
              <a href={n.fonte.url} target="_blank" rel="noreferrer noopener">
                {n.fonte.rotulo}
              </a>{' '}
              · conferido em {dataLonga(n.verificadoEm)}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
