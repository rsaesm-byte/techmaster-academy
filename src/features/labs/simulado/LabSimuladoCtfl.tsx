import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import { BANCO_CTFL } from './bancoCtfl';
import {
  ACERTOS_MINIMOS,
  TEMPO_MINUTOS,
  TOTAL_QUESTOES,
  corrigirProva,
  formatarTempo,
  montarProva,
  type QuestaoProva,
} from './simuladoModelo';

type Fase = 'inicio' | 'prova' | 'resultado';

const BOTAO = 'min-h-11 rounded-lg bg-primary px-4 font-semibold text-on-primary';
const BOTAO_SEC = 'min-h-11 rounded-lg border border-border bg-surface px-4 font-semibold';

export function LabSimuladoCtfl() {
  const [fase, setFase] = useState<Fase>('inicio');
  const [prova, setProva] = useState<QuestaoProva[]>([]);
  const [respostas, setRespostas] = useState<Record<string, string | undefined>>({});
  const [marcadas, setMarcadas] = useState<Record<string, boolean>>({});
  const [indice, setIndice] = useState(0);
  const [restante, setRestante] = useState(TEMPO_MINUTOS * 60);
  const [confirmando, setConfirmando] = useState(false);
  const fim = useRef(0);

  function iniciar() {
    setProva(montarProva(BANCO_CTFL, `${Date.now()}-${Math.random()}`));
    setRespostas({});
    setMarcadas({});
    setIndice(0);
    setConfirmando(false);
    setRestante(TEMPO_MINUTOS * 60);
    fim.current = Date.now() + TEMPO_MINUTOS * 60 * 1000;
    setFase('prova');
  }

  function finalizar() {
    setConfirmando(false);
    setFase('resultado');
  }

  useEffect(() => {
    if (fase !== 'prova') return;
    const id = setInterval(() => {
      const s = Math.max(0, Math.ceil((fim.current - Date.now()) / 1000));
      setRestante(s);
      if (s === 0) {
        setFase('resultado');
      }
    }, 1000);
    return () => clearInterval(id);
  }, [fase]);

  const resultado = useMemo(
    () => (fase === 'resultado' ? corrigirProva(prova, respostas) : null),
    [fase, prova, respostas],
  );

  if (fase === 'inicio') {
    return (
      <section className="flex max-w-[70ch] flex-col gap-4" aria-labelledby="sim-regras">
        <h2 id="sim-regras" className="m-0 text-xl font-bold">
          Regras desta prova
        </h2>
        <ul className="m-0 flex flex-col gap-1 pl-5">
          <li>{TOTAL_QUESTOES} questões de múltipla escolha, com uma única resposta certa.</li>
          <li>{TEMPO_MINUTOS} minutos, com contagem regressiva.</li>
          <li>
            Aprovação com {ACERTOS_MINIMOS} acertos (
            {Math.round((ACERTOS_MINIMOS / TOTAL_QUESTOES) * 100)}%).
          </li>
          <li>Pesos por capítulo iguais aos do exame: 8, 6, 4, 11, 9 e 2 questões.</li>
          <li>Você pode marcar questões para revisar e voltar a elas antes de finalizar.</li>
        </ul>
        <p className="m-0 text-sm text-muted">
          Este simulado foi escrito para o curso e <strong>não é oficial</strong>: serve para
          treinar o estilo e os cálculos. Confirme regras, preço e datas do exame no BSTQB.
        </p>
        <div>
          <button type="button" className={BOTAO} onClick={iniciar}>
            Iniciar prova
          </button>
        </div>
      </section>
    );
  }

  if (fase === 'prova') {
    const q = prova[indice] ?? prova[0];
    if (!q) return null;
    const respondidas = prova.filter((p) => respostas[p.id] !== undefined).length;
    const baixo = restante <= 300;
    return (
      <section className="flex flex-col gap-4" aria-label="Prova em andamento">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="m-0 font-semibold">
            Questão {indice + 1} de {prova.length}
          </p>
          <p
            role="timer"
            aria-label={`Tempo restante ${formatarTempo(restante)}`}
            className={`m-0 rounded-lg border px-3 py-1 font-mono text-lg ${
              baixo ? 'border-danger text-danger' : 'border-border'
            }`}
          >
            {formatarTempo(restante)}
          </p>
        </div>
        <p className="m-0 text-sm text-muted">
          Respondidas: {respondidas} de {prova.length}
        </p>

        <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
          <legend className="mb-3 max-w-[70ch] text-lg font-semibold">{q.enunciado}</legend>
          {q.opcoes.map((o, i) => {
            const marcada = respostas[q.id] === o.id;
            return (
              <label
                key={o.id}
                className={`flex min-h-13 cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 hover:border-primary ${
                  marcada ? 'border-2 border-primary bg-primary-soft' : 'border-border bg-surface'
                }`}
              >
                <input
                  type="radio"
                  name={q.id}
                  value={o.id}
                  checked={marcada}
                  onChange={() => setRespostas((r) => ({ ...r, [q.id]: o.id }))}
                  className="size-4 accent-[var(--tm-primary)]"
                />
                <span aria-hidden="true" className="text-sm font-bold text-muted">
                  {String.fromCharCode(65 + i)}
                </span>
                <span>{o.texto}</span>
              </label>
            );
          })}
        </fieldset>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={marcadas[q.id] === true}
            onChange={(e) => setMarcadas((m) => ({ ...m, [q.id]: e.target.checked }))}
            className="size-4 accent-[var(--tm-primary)]"
          />
          Marcar para revisar
        </label>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className={BOTAO_SEC}
            disabled={indice === 0}
            onClick={() => setIndice((i) => i - 1)}
          >
            Anterior
          </button>
          <button
            type="button"
            className={BOTAO_SEC}
            disabled={indice === prova.length - 1}
            onClick={() => setIndice((i) => i + 1)}
          >
            Próxima
          </button>
          <button type="button" className={BOTAO} onClick={() => setConfirmando(true)}>
            Finalizar prova
          </button>
        </div>

        {confirmando ? (
          <div
            role="alertdialog"
            aria-label="Confirmar finalização"
            className="rounded-xl border border-border bg-surface p-4"
          >
            <p className="m-0 mb-3">
              {respondidas < prova.length
                ? `Faltam ${prova.length - respondidas} questões sem resposta. Finalizar mesmo assim?`
                : 'Todas as questões foram respondidas. Finalizar agora?'}
            </p>
            <div className="flex gap-2">
              <button type="button" className={BOTAO} onClick={finalizar}>
                Sim, finalizar
              </button>
              <button type="button" className={BOTAO_SEC} onClick={() => setConfirmando(false)}>
                Continuar prova
              </button>
            </div>
          </div>
        ) : null}

        <nav aria-label="Mapa das questões">
          <ol className="m-0 flex list-none flex-wrap gap-1.5 p-0">
            {prova.map((p, i) => {
              const feita = respostas[p.id] !== undefined;
              return (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => setIndice(i)}
                    aria-current={i === indice ? 'step' : undefined}
                    aria-label={`Questão ${i + 1}${feita ? ', respondida' : ', sem resposta'}${
                      marcadas[p.id] ? ', marcada para revisar' : ''
                    }`}
                    className={`size-9 rounded-md border text-sm font-semibold ${
                      i === indice ? 'border-2 border-primary' : 'border-border'
                    } ${feita ? 'bg-primary-soft' : 'bg-surface'}`}
                  >
                    {i + 1}
                    {marcadas[p.id] ? '*' : ''}
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>
      </section>
    );
  }

  if (!resultado) return null;
  const r = resultado;
  return (
    <section className="flex flex-col gap-5" aria-labelledby="sim-res">
      <h2 id="sim-res" className="m-0 text-2xl font-bold">
        {r.aprovado ? 'Aprovado neste simulado' : 'Não atingiu a nota de aprovação'}
      </h2>
      <p className="m-0 text-lg">
        <strong>
          {r.acertos} de {r.total}
        </strong>{' '}
        ({r.percentual}%). Mínimo para aprovar: {ACERTOS_MINIMOS} acertos.
      </p>

      <table className="w-full max-w-[60ch] border-collapse text-left">
        <caption className="mb-2 text-left font-semibold">Desempenho por capítulo</caption>
        <thead>
          <tr>
            <th className="border-b border-border py-1 pr-3">Capítulo</th>
            <th className="border-b border-border py-1">Acertos</th>
          </tr>
        </thead>
        <tbody>
          {r.porCapitulo.map((c) => (
            <tr key={c.cap}>
              <td className="py-1 pr-3">
                {c.cap}. {c.nome}
              </td>
              <td className="py-1">
                {c.acertos} de {c.total}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div>
        <button type="button" className={BOTAO} onClick={iniciar}>
          Refazer com outra ordem
        </button>
      </div>

      <div className="flex flex-col gap-4">
        <h3 className="m-0 text-xl font-bold">Revisão das questões</h3>
        {prova.map((q, i) => {
          const dada = respostas[q.id];
          const ok = dada === q.correta;
          const certa = q.opcoes.find((o) => o.id === q.correta);
          const escolhida = q.opcoes.find((o) => o.id === dada);
          return (
            <article key={q.id} className="rounded-xl border border-border bg-surface p-4">
              <h4 className="m-0 mb-2 text-base font-semibold">
                {i + 1}. {q.enunciado}
              </h4>
              <p className="m-0">
                <strong>{ok ? 'Acertou.' : dada === undefined ? 'Sem resposta.' : 'Errou.'}</strong>{' '}
                {!ok && escolhida ? <>Sua resposta: {escolhida.texto}. </> : null}
                Resposta certa: {certa?.texto}.
              </p>
              <p className="mt-2 mb-0 text-muted">{q.explicacao}</p>
              <p className="mt-2 mb-0 text-sm">
                Capítulo {q.cap} · {q.k} ·{' '}
                <Link className="underline" to={`/aula/${q.aula}`}>
                  Rever a aula
                </Link>
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
