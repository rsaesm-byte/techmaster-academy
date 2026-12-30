import { Link, useSearchParams } from 'react-router';
import { catalogo } from '@/content';
import { AbasCarrossel } from '@/features/catalogo/AbasCarrossel';
import { proximaAula, useProgressoGeral } from '@/features/trilha/useProgressoGeral';

const concluida = (s?: string) => s === 'concluida' || s === 'dominada';

/** "Onde parei": tudo o que já foi começado, com atalho para continuar de onde saiu. */
export default function OndeParei() {
  const dados = useProgressoGeral();
  const [params, setParams] = useSearchParams();
  if (!dados) return <p role="status">Carregando seu progresso…</p>;

  const emAndamento = [...dados.progressos.values()]
    .filter((p) => p.status === 'em-andamento' && catalogo.aulas.has(p.aulaId))
    .sort((a, b) => b.atualizadaEm.localeCompare(a.atualizadaEm));

  const disciplinas = catalogo.disciplinas
    .map((d) => {
      const ids = d.modulos.flatMap((m) => m.aulas);
      const feitas = ids.filter((id) => concluida(dados.progressos.get(id)?.status)).length;
      const iniciadas = ids.filter((id) => dados.progressos.has(id)).length;
      const ultima = ids
        .map((id) => dados.progressos.get(id)?.atualizadaEm ?? '')
        .reduce((a, b) => (a > b ? a : b), '');
      return { d, ids, feitas, iniciadas, ultima, proxima: proximaAula(ids, dados.progressos) };
    })
    .filter((x) => x.iniciadas > 0)
    .sort((a, b) => b.ultima.localeCompare(a.ultima));
  const emCurso = disciplinas.filter((x) => x.feitas < x.ids.length);
  const prontas = disciplinas.filter((x) => x.feitas >= x.ids.length);
  const abas = [
    {
      id: 'andamento',
      rotulo: 'Em andamento',
      detalhe: `${emAndamento.length} aula${emAndamento.length === 1 ? '' : 's'}`,
    },
    { id: 'disciplinas', rotulo: 'Disciplinas em curso', detalhe: `${emCurso.length}` },
    { id: 'concluidas', rotulo: 'Concluídas', detalhe: `${prontas.length}` },
  ];
  const pedida = params.get('aba') ?? 'andamento';
  const ativa = abas.some((a) => a.id === pedida) ? pedida : 'andamento';
  const lista = ativa === 'concluidas' ? prontas : emCurso;
  const mudar = (id: string) => setParams(id === 'andamento' ? {} : { aba: id }, { replace: true });

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="m-0 text-3xl font-bold tracking-tight">Onde parei</h1>
        <p className="mt-2 mb-0 text-muted">
          Tudo o que você já começou, da mais recente para a mais antiga. Escolha e continue de onde
          saiu.
        </p>
      </div>

      <AbasCarrossel abas={abas} ativa={ativa} onMudar={mudar} rotulo="Seções de Onde parei">
        {ativa === 'andamento' && (
          <section aria-labelledby="andamento" className="flex flex-col gap-3">
            <h2 id="andamento" className="m-0 text-xl font-semibold">
              Aulas em andamento ({emAndamento.length})
            </h2>
            {emAndamento.length === 0 ? (
              <p className="m-0 text-muted">
                Nenhuma aula pela metade. <Link to="/escolas">Escolha uma trilha</Link> para
                começar.
              </p>
            ) : (
              <ul className="m-0 flex list-none flex-col gap-3 p-0">
                {emAndamento.map((p) => {
                  const aula = catalogo.aulas.get(p.aulaId);
                  const loc = catalogo.localizar(p.aulaId);
                  if (!aula) return null;
                  const total = aula.etapas.length;
                  const etapa = Math.min(p.etapaAtual + 1, total);
                  return (
                    <li
                      key={p.aulaId}
                      className="flex flex-wrap items-center gap-4 rounded-2xl border border-border bg-surface p-4"
                    >
                      <div className="flex min-w-56 flex-1 flex-col gap-1">
                        <p className="m-0 text-sm text-muted">
                          {loc?.disciplina.titulo} · {loc?.modulo.titulo}
                        </p>
                        <p className="m-0 font-semibold">{aula.titulo}</p>
                        <div className="flex items-center gap-3">
                          <div
                            role="progressbar"
                            aria-label={`Progresso de ${aula.titulo}`}
                            aria-valuemin={1}
                            aria-valuemax={total}
                            aria-valuenow={etapa}
                            className="h-2 flex-1 overflow-hidden rounded-full bg-surface-2"
                          >
                            <div
                              className="h-full rounded-full bg-primary"
                              style={{ width: `${(etapa / total) * 100}%` }}
                            />
                          </div>
                          <span className="text-sm whitespace-nowrap text-muted">
                            etapa {etapa} de {total}
                          </span>
                        </div>
                      </div>
                      <Link
                        to={`/aula/${aula.id}`}
                        className="inline-flex min-h-11 items-center rounded-lg bg-primary px-5 font-semibold text-on-primary no-underline"
                      >
                        Continuar
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        )}
        {ativa !== 'andamento' && (
          <section aria-labelledby="disciplinas" className="flex flex-col gap-3">
            <h2 id="disciplinas" className="m-0 text-xl font-semibold">
              {ativa === 'concluidas' ? 'Disciplinas concluídas' : 'Disciplinas em curso'} (
              {lista.length})
            </h2>
            {lista.length === 0 ? (
              <p className="m-0 text-muted">
                {ativa === 'concluidas'
                  ? 'Nenhuma disciplina concluída ainda. Falta pouco em alguma?'
                  : 'Você ainda não começou nenhuma disciplina.'}
              </p>
            ) : (
              <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
                {lista.map(({ d, ids, feitas, proxima }) => {
                  const prox = proxima ? catalogo.aulas.get(proxima) : undefined;
                  return (
                    <li
                      key={d.id}
                      className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4"
                    >
                      <p className="m-0 font-semibold">{d.titulo}</p>
                      <p className="m-0 text-sm text-muted">
                        {feitas} de {ids.length} aulas concluídas
                      </p>
                      <div
                        role="progressbar"
                        aria-label={`Progresso em ${d.titulo}`}
                        aria-valuemin={0}
                        aria-valuemax={ids.length}
                        aria-valuenow={feitas}
                        className="h-2 overflow-hidden rounded-full bg-surface-2"
                      >
                        <div
                          className="h-full rounded-full bg-primary"
                          style={{ width: `${(feitas / ids.length) * 100}%` }}
                        />
                      </div>
                      {prox ? (
                        <Link
                          to={`/aula/${prox.id}`}
                          className="inline-flex min-h-11 items-center rounded-lg border border-border px-4 no-underline"
                        >
                          Próxima: {prox.titulo}
                        </Link>
                      ) : (
                        <p className="m-0 text-sm text-success">Disciplina concluída ✓</p>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        )}
      </AbasCarrossel>
    </div>
  );
}
