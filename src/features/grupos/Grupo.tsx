import { Link, useParams } from 'react-router';
import { catalogo } from '@/content';
import { GRUPOS } from '@/content/grupos';
import { BarraProgresso } from '@/features/trilha/BarraProgresso';
import { resumir } from '@/features/trilha/resumo';
import { useProgressoGeral } from '@/features/trilha/useProgressoGeral';

/** Página de um grupo de estudo: as disciplinas reunidas, com o motivo e o progresso de cada uma. */
export default function Grupo() {
  const { grupoId } = useParams();
  const grupo = GRUPOS.find((g) => g.id === grupoId);
  const dados = useProgressoGeral();
  if (!grupo)
    return (
      <p>
        Grupo não encontrado. <Link to="/escolas">Voltar às escolas</Link>
      </p>
    );
  const publicados = grupo.itens.filter((i) => !i.planejada).length;
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Grupo de estudo</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">{grupo.titulo}</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">{grupo.resumo}</p>
        <p className="mt-2 mb-0 max-w-[70ch] text-sm text-muted">{grupo.origem}</p>
        <p className="mt-2 mb-0 text-sm font-semibold">
          {publicados} de {grupo.itens.length} disciplinas já têm aulas.
        </p>
      </div>
      <ol className="m-0 flex list-none flex-col gap-3 p-0" aria-label="Disciplinas do grupo">
        {grupo.itens.map((item, n) => {
          const d = catalogo.disciplinas.find((x) => x.id === item.disciplina);
          const etiqueta = item.papel === 'citada' ? 'Citada na conversa' : 'Base e apoio';
          return (
            <li
              key={item.disciplina}
              className={`flex flex-col gap-2 rounded-2xl border p-4 ${d ? 'border-border bg-surface' : 'border-dashed border-border opacity-80'}`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold text-muted">{n + 1}.</span>
                <span className="text-lg font-bold">
                  {d ? d.titulo : tituloPlanejado(item.disciplina)}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-semibold ${item.papel === 'citada' ? 'bg-primary-soft text-primary' : 'bg-surface-2 text-muted'}`}
                >
                  {etiqueta}
                </span>
                {!d && (
                  <span className="rounded-full bg-surface-2 px-2 py-0.5 text-xs font-semibold text-muted">
                    Em construção
                  </span>
                )}
              </div>
              <p className="m-0 text-muted">{item.porque}</p>
              {d && (
                <>
                  {dados && (
                    <BarraProgresso
                      rotulo={`Progresso em ${d.titulo}`}
                      r={resumir(
                        d.modulos.flatMap((m) => m.aulas),
                        dados.progressos,
                      )}
                    />
                  )}
                  <Link to={`/trilha/${d.id}`} className="font-semibold">
                    Abrir {d.titulo} →
                  </Link>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

const TITULOS_PLANEJADOS: Record<string, string> = {
  'sql-server': 'SQL Server e T-SQL',
  'aspnet-legado': 'ASP.NET legado (Web Forms e MVC)',
  nodejs: 'Node.js',
  flutter: 'Flutter e Dart',
};

function tituloPlanejado(id: string): string {
  return TITULOS_PLANEJADOS[id] ?? id;
}
