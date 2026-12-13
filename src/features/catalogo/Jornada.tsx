import { Link } from 'react-router';
import { catalogo } from '@/content';
import { JORNADA, posicaoNaJornada, type Nivel } from '@/content/jornada';
import { useProgressoGeral } from '@/features/trilha/useProgressoGeral';

const COR: Record<Nivel, string> = {
  iniciante: 'bg-success-soft text-success',
  intermediario: 'bg-accent-soft text-accent',
  avancado: 'bg-primary-soft text-primary',
};

/** A jornada de estudo: três etapas, da base ao final, com o progresso real em cada disciplina. */
export function Jornada() {
  const dados = useProgressoGeral();
  const resumo = (id: string) => {
    const d = catalogo.disciplinas.find((x) => x.id === id);
    const aulas = d?.modulos.flatMap((m) => m.aulas) ?? [];
    const feitas = aulas.filter((a) => {
      const s = dados?.progressos.get(a)?.status;
      return s === 'concluida' || s === 'dominada';
    }).length;
    return { d, total: aulas.length, feitas };
  };
  const ordem = JORNADA.flatMap((e) => e.disciplinas);
  const proxima = dados ? ordem.find((id) => resumo(id).feitas < resumo(id).total) : undefined;

  return (
    <section aria-labelledby="jornada-titulo" className="flex flex-col gap-6">
      <div>
        <h2 id="jornada-titulo" className="m-0 text-2xl font-bold tracking-tight">
          Sua jornada de estudo
        </h2>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Do começo ao fim: siga a ordem para que cada matéria use o que a anterior ensinou. Você
          pode abrir qualquer uma quando quiser; se travar, cada exercício aponta onde rever a base.
        </p>
      </div>
      {JORNADA.map((etapa) => (
        <div key={etapa.nivel} className="flex flex-col gap-3">
          <div>
            <h3 className="m-0 flex items-center gap-2 text-lg font-semibold">
              <span
                className={`rounded-md px-2 py-0.5 text-xs font-bold uppercase ${COR[etapa.nivel]}`}
              >
                {etapa.nivel === 'iniciante'
                  ? 'Início'
                  : etapa.nivel === 'avancado'
                    ? 'Fim'
                    : 'Meio'}
              </span>
              {etapa.titulo}
            </h3>
            <p className="mt-1 mb-0 max-w-[70ch] text-sm text-muted">{etapa.resumo}</p>
          </div>
          <ol className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {etapa.disciplinas.map((id) => {
              const { d, total, feitas } = resumo(id);
              if (!d) return null;
              const eProxima = id === proxima;
              return (
                <li key={id}>
                  <Link
                    to={`/trilha/${id}`}
                    className={`flex h-full flex-col gap-2 rounded-2xl border bg-surface p-4 no-underline ${eProxima ? 'border-2 border-primary' : 'border-border'}`}
                  >
                    <span className="flex items-center gap-2 text-xs font-semibold text-muted">
                      <span className="grid size-6 place-items-center rounded-full bg-surface-2 text-text">
                        {posicaoNaJornada(id)}
                      </span>
                      {eProxima ? 'PRÓXIMA PARADA' : `ESCOLA ${d.escola}`}
                    </span>
                    <span className="font-semibold text-text">{d.titulo}</span>
                    <span className="mt-auto flex items-center gap-2 text-sm text-muted">
                      <span
                        role="progressbar"
                        aria-label={`Progresso em ${d.titulo}`}
                        aria-valuemin={0}
                        aria-valuemax={total}
                        aria-valuenow={feitas}
                        className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-2"
                      >
                        <span
                          className="block h-full rounded-full bg-accent"
                          style={{ width: `${total ? (feitas / total) * 100 : 0}%` }}
                        />
                      </span>
                      {feitas}/{total} aulas
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      ))}
    </section>
  );
}
