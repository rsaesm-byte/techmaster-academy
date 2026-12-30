import { Link } from 'react-router';
import { catalogo } from '@/content';
import { JORNADA, posicaoNaJornada, type Etapa, type Nivel } from '@/content/jornada';
import { BarraProgresso } from '@/features/trilha/BarraProgresso';
import { resumir } from '@/features/trilha/resumo';
import { useProgressoGeral } from '@/features/trilha/useProgressoGeral';

const COR: Record<Nivel, string> = {
  iniciante: 'bg-success-soft text-success',
  intermediario: 'bg-accent-soft text-accent',
  avancado: 'bg-primary-soft text-primary',
};
const ETIQUETA: Record<Nivel, string> = {
  iniciante: 'Início',
  intermediario: 'Meio',
  avancado: 'Fim',
};

/** Dados de progresso compartilhados pelas abas da jornada. */
export function useJornada() {
  const dados = useProgressoGeral();
  const progressos = dados?.progressos ?? new Map();
  const aulasDe = (id: string) =>
    catalogo.disciplinas.find((x) => x.id === id)?.modulos.flatMap((m) => m.aulas) ?? [];
  const resumo = (id: string) => ({
    d: catalogo.disciplinas.find((x) => x.id === id),
    ...resumir(aulasDe(id), progressos),
  });
  const ordem = JORNADA.flatMap((e) => e.disciplinas);
  const proxima = dados ? ordem.find((id) => resumo(id).concluidas < resumo(id).total) : undefined;
  const daEtapa = (e: Etapa) => resumir(e.disciplinas.flatMap(aulasDe), progressos);
  return { resumo, proxima, daEtapa, geral: resumir(ordem.flatMap(aulasDe), progressos) };
}

/** Visão geral: progresso total, próxima parada e um cartão por etapa (leva à aba dela). */
export function VisaoGeral({ abrirAba }: { abrirAba: (id: string) => void }) {
  const { resumo, proxima, daEtapa, geral } = useJornada();
  const prox = proxima ? resumo(proxima) : undefined;
  return (
    <section aria-labelledby="jornada-titulo" className="flex flex-col gap-5">
      <div>
        <h2 id="jornada-titulo" className="m-0 text-2xl font-bold tracking-tight">
          Sua jornada de estudo
        </h2>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Do começo ao fim: siga a ordem para que cada matéria use o que a anterior ensinou. Você
          pode abrir qualquer uma quando quiser; se travar, cada exercício aponta onde rever a base.
        </p>
      </div>
      <div className="max-w-xl rounded-2xl border border-border bg-surface p-4">
        <p className="m-0 mb-2 text-sm font-semibold">Jornada completa</p>
        <BarraProgresso rotulo="Progresso na jornada completa" r={geral} grande />
      </div>
      {prox?.d && proxima && (
        <Link
          to={`/trilha/${proxima}`}
          className="flex max-w-xl flex-col gap-1 rounded-2xl border-2 border-primary bg-surface p-4 no-underline"
        >
          <span className="text-xs font-semibold text-muted">PRÓXIMA PARADA</span>
          <span className="font-semibold text-text">{prox.d.titulo}</span>
          <span className="text-sm font-semibold text-primary">Continuar →</span>
        </Link>
      )}
      <ol className="m-0 grid list-none gap-3 p-0 md:grid-cols-3">
        {JORNADA.map((etapa) => (
          <li
            key={etapa.nivel}
            className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4"
          >
            <h3 className="m-0 flex items-center gap-2 text-lg font-semibold">
              <span
                className={`rounded-md px-2 py-0.5 text-xs font-bold uppercase ${COR[etapa.nivel]}`}
              >
                {ETIQUETA[etapa.nivel]}
              </span>
              {etapa.titulo}
            </h3>
            <p className="m-0 text-sm text-muted">{etapa.resumo}</p>
            <BarraProgresso rotulo={`Progresso na etapa ${etapa.titulo}`} r={daEtapa(etapa)} />
            <button
              type="button"
              onClick={() => abrirAba(etapa.nivel)}
              className="mt-auto min-h-11 self-start rounded-lg border border-primary px-4 text-sm font-semibold text-primary"
            >
              Ver as {etapa.disciplinas.length} matérias →
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Uma etapa da jornada: as disciplinas dela, com o progresso real em cada uma. */
export function EtapaDaJornada({ nivel }: { nivel: Nivel }) {
  const { resumo, proxima, daEtapa } = useJornada();
  const etapa = JORNADA.find((e) => e.nivel === nivel);
  if (!etapa) return null;
  return (
    <section aria-label={etapa.titulo} className="flex flex-col gap-3">
      <div>
        <h2 className="m-0 flex items-center gap-2 text-2xl font-bold tracking-tight">
          <span className={`rounded-md px-2 py-0.5 text-xs font-bold uppercase ${COR[nivel]}`}>
            {ETIQUETA[nivel]}
          </span>
          {etapa.titulo}
        </h2>
        <p className="mt-1 mb-0 max-w-[70ch] text-sm text-muted">{etapa.resumo}</p>
        <div className="mt-2 max-w-md">
          <BarraProgresso rotulo={`Progresso na etapa ${etapa.titulo}`} r={daEtapa(etapa)} />
        </div>
      </div>
      <ol className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {etapa.disciplinas.map((id) => {
          const { d, ...r } = resumo(id);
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
                <span className="mt-auto">
                  <BarraProgresso rotulo={`Progresso em ${d.titulo}`} r={r} />
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
