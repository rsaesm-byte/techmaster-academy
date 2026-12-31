import { Link } from 'react-router';
import { catalogo } from '@/content';
import { JORNADA } from '@/content/jornada';
import { useTemTeoria } from '@/content/teoria';

/** Biblioteca de teoria: todas as páginas de teoria, agrupadas por disciplina e módulo. */
export default function BibliotecaTeoria() {
  const temTeoria = useTemTeoria();
  const ordem = JORNADA.flatMap((e) => e.disciplinas);
  const porId = new Map(catalogo.disciplinas.map((d) => [d.id, d]));
  const grupos = ordem
    .map((id) => porId.get(id))
    .flatMap((d) => {
      if (!d) return [];
      const modulos = d.modulos
        .map((m) => ({ m, aulas: m.aulas.filter(temTeoria) }))
        .filter((x) => x.aulas.length > 0);
      const total = d.modulos.reduce((n, m) => n + m.aulas.length, 0);
      const feitas = modulos.reduce((n, x) => n + x.aulas.length, 0);
      return feitas > 0 ? [{ d, modulos, total, feitas }] : [];
    });
  const soma = grupos.reduce((n, g) => n + g.feitas, 0);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="m-0 text-3xl font-bold tracking-tight">Biblioteca de teoria</h1>
        <p className="mt-2 mb-0 text-muted">
          {soma} páginas de teoria em {grupos.length} disciplinas, cada uma com abas coloridas. As
          demais disciplinas ganham a sua, uma de cada vez.
        </p>
      </div>
      {grupos.map(({ d, modulos, total, feitas }) => (
        <details key={d.id} className="rounded-2xl border border-border bg-surface p-5" open>
          <summary className="cursor-pointer text-lg font-semibold">
            {d.titulo}{' '}
            <span className="text-sm font-normal text-muted">
              · {feitas} de {total} aulas
            </span>
          </summary>
          <div className="mt-3 flex flex-col gap-4">
            {modulos.map(({ m, aulas }) => (
              <section key={m.id}>
                <h2 className="m-0 text-base font-semibold text-primary">{m.titulo}</h2>
                <ul className="mt-2 mb-0 flex list-none flex-col gap-1 p-0">
                  {aulas.map((id) => (
                    <li key={id}>
                      <Link
                        to={`/aula/${id}/teoria`}
                        className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 hover:bg-bg"
                      >
                        <span aria-hidden="true">📖</span>
                        {catalogo.aulas.get(id)?.titulo ?? id}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}
