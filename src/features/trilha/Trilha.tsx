import { Link, useParams, useSearchParams } from 'react-router';
import { catalogo } from '@/content';
import { AbasCarrossel } from '@/features/catalogo/AbasCarrossel';
import { Atualizacoes } from '@/features/trilha/Atualizacoes';
import { novidadesDe } from '@/content/novidades';
import { NaoEncontrada } from '@/features/NaoEncontrada';
import { BarraProgresso } from '@/features/trilha/BarraProgresso';
import { resumir } from '@/features/trilha/resumo';
import { MapaJornada } from '@/features/trilha/MapaJornada';
import { useProgressoGeral } from '@/features/trilha/useProgressoGeral';

/** A trilha de uma disciplina: um mapa por módulo, com o progresso real. */
export default function Trilha() {
  const { disciplinaId = '' } = useParams();
  const disciplina = catalogo.disciplinas.find((d) => d.id === disciplinaId);
  const dados = useProgressoGeral();
  const [params, setParams] = useSearchParams();
  if (!disciplina) return <NaoEncontrada />;
  return (
    <div className="flex flex-col gap-8">
      <div>
        <p className="m-0 text-sm text-muted">
          <Link to="/escolas" className="text-muted">
            Escolas
          </Link>{' '}
          › Escola {disciplina.escola}
        </p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">{disciplina.titulo}</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">{disciplina.descricao}</p>
        {dados && (
          <div className="mt-3 max-w-md">
            <BarraProgresso
              rotulo={`Progresso em ${disciplina.titulo}`}
              r={resumir(
                disciplina.modulos.flatMap((m) => m.aulas),
                dados.progressos,
              )}
              grande
            />
          </div>
        )}
      </div>
      {!dados ? (
        <p role="status">Carregando seu progresso…</p>
      ) : (
        <Modulos
          disciplina={disciplina}
          progressos={dados.progressos}
          pedida={params.get('modulo')}
          mudar={(id) => setParams({ modulo: id }, { replace: true })}
        />
      )}
      <p className="m-0 text-sm text-muted">
        Você pode abrir qualquer aula a qualquer momento. A ordem do mapa é a recomendada: cada aula
        usa o que veio antes.
      </p>
    </div>
  );
}

type Disc = NonNullable<(typeof catalogo.disciplinas)[number]>;

/** Módulos da disciplina: com mais de um, viram abas em carrossel (abre no primeiro não concluído). */
function Modulos({
  disciplina,
  progressos,
  pedida,
  mudar,
}: {
  disciplina: Disc;
  progressos: ReturnType<typeof useProgressoGeral> extends infer R
    ? R extends { progressos: infer P }
      ? P
      : never
    : never;
  pedida: string | null;
  mudar: (id: string) => void;
}) {
  const modulos = disciplina.modulos;
  const bloco = (m: (typeof modulos)[number], i: number) => (
    <section key={m.id} aria-labelledby={`m-${m.id}`} className="flex flex-col gap-4">
      <div>
        <p className="m-0 text-sm font-semibold text-muted">MÓDULO {i + 1}</p>
        <h2 id={`m-${m.id}`} className="m-0 text-xl font-semibold">
          {m.titulo}
        </h2>
        <p className="mt-1 mb-0 text-muted">{m.descricao}</p>
      </div>
      <MapaJornada modulo={m} progressos={progressos} />
    </section>
  );
  const nNovidades = novidadesDe(disciplina.id).length;
  if (modulos.length <= 1 && nNovidades === 0) return <>{modulos.map(bloco)}</>;

  const feitas = (m: (typeof modulos)[number]) =>
    m.aulas.filter((a) => {
      const s = progressos.get(a)?.status;
      return s === 'concluida' || s === 'dominada';
    }).length;
  const padrao = modulos.find((m) => feitas(m) < m.aulas.length) ?? modulos[0];
  const nova = pedida === 'novidades' && nNovidades > 0;
  const ativa = nova ? undefined : (modulos.find((m) => m.id === pedida) ?? padrao);
  const abas = modulos.map((m, i) => ({
    id: m.id,
    rotulo: `Módulo ${i + 1}`,
    detalhe: `${feitas(m)}/${m.aulas.length} · ${m.titulo.length > 22 ? `${m.titulo.slice(0, 21)}…` : m.titulo}`,
  }));
  if (nNovidades > 0) {
    abas.push({
      id: 'novidades',
      rotulo: 'Atualizações',
      detalhe: `${nNovidades} novidades`,
    });
  }
  return (
    <AbasCarrossel
      abas={abas}
      ativa={nova ? 'novidades' : (ativa?.id ?? '')}
      onMudar={mudar}
      rotulo={`Módulos de ${disciplina.titulo}`}
    >
      {nova ? (
        <Atualizacoes disciplinaId={disciplina.id} />
      ) : (
        ativa && bloco(ativa, modulos.indexOf(ativa))
      )}
    </AbasCarrossel>
  );
}
