import { useMemo, useState } from 'react';
import { useDesafioLab } from '../useDesafioLab';
import {
  amostrar,
  avaliarConfiguracao,
  CANDIDATOS,
  DICAS_TEMPERATURA,
  distribuicao,
  FRASE,
  META_TEMPERATURA,
  TEMP_MAX,
  TEMP_MIN,
} from './temperaturaModelo';

const fmt = (p: number) => `${(p * 100).toFixed(1).replace('.', ',')}%`;

export function LabTemperatura() {
  const { concluido, marcar } = useDesafioLab('temperatura');
  const [temp, setTemp] = useState(1);
  const [topK, setTopK] = useState(6);
  const [semente, setSemente] = useState(1);
  const [previsao, setPrevisao] = useState<string>('');
  const [guardadas, setGuardadas] = useState({ previsivel: false, criativa: false });
  const [veredito, setVeredito] = useState<{ ok: boolean; feedback: string } | null>(null);
  const [dicas, setDicas] = useState(0);

  const dist = useMemo(() => distribuicao(CANDIDATOS, temp, topK), [temp, topK]);
  const amostras = useMemo(() => amostrar(dist, 100, semente), [dist, semente]);
  const maior = dist[0];

  function guardar(tipo: 'previsivel' | 'criativa') {
    const r = avaliarConfiguracao(tipo, temp, topK);
    setVeredito(r);
    if (!r.ok) return;
    const novo = { ...guardadas, [tipo]: true };
    setGuardadas(novo);
    if (novo.previsivel && novo.criativa) marcar();
  }

  return (
    <section aria-label="Temperatura e top-k" className="flex flex-col gap-4">
      <p className="m-0 rounded-xl border border-border bg-accent-soft px-3 py-2 text-sm font-semibold">
        Simulação didática: números inventados para mostrar a ideia. Modelos reais têm milhares de
        candidatas e outros detalhes.
      </p>

      <p className="m-0 text-lg">
        O modelo precisa continuar a frase: <strong>&quot;{FRASE} …&quot;</strong>
      </p>

      <div className="grid gap-3 rounded-2xl border border-border bg-surface p-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1 font-semibold">
          Temperatura: {temp.toFixed(1).replace('.', ',')}
          <input
            type="range"
            min={TEMP_MIN}
            max={TEMP_MAX}
            step={0.1}
            value={temp}
            onChange={(e) => {
              setTemp(Number(e.target.value));
              setVeredito(null);
            }}
          />
          <span className="text-sm font-normal text-muted">
            Baixa = previsível. Alta = variada.
          </span>
        </label>
        <label className="flex flex-col gap-1 font-semibold">
          Top-k (quantas candidatas ficam): {topK}
          <input
            type="range"
            min={1}
            max={CANDIDATOS.length}
            step={1}
            value={topK}
            onChange={(e) => {
              setTopK(Number(e.target.value));
              setVeredito(null);
            }}
          />
          <span className="text-sm font-normal text-muted">As demais são cortadas.</span>
        </label>
      </div>

      <ul
        aria-label="Probabilidade de cada próxima palavra"
        className="m-0 flex list-none flex-col gap-2 p-0"
      >
        {dist.map((d) => (
          <li key={d.token} className={`flex items-center gap-3 ${d.cortado ? 'opacity-50' : ''}`}>
            <span className="w-20 shrink-0 font-mono">{d.token}</span>
            <span className="h-5 grow rounded bg-surface-2">
              <span
                className="block h-5 rounded bg-primary"
                style={{ width: `${Math.max(d.p * 100, d.p > 0 ? 1 : 0)}%` }}
              />
            </span>
            <span className="w-16 shrink-0 text-right font-mono text-sm">
              {d.cortado ? 'cortada' : fmt(d.p)}
            </span>
          </li>
        ))}
      </ul>

      <label className="flex flex-col gap-1">
        <span className="font-semibold">
          Previsão: com a configuração atual, qual palavra será a mais sorteada em 100 tentativas?
        </span>
        <select
          value={previsao}
          onChange={(e) => setPrevisao(e.target.value)}
          className="min-h-11 w-48 rounded-lg border border-border bg-bg px-3"
        >
          <option value="">Escolha…</option>
          {dist
            .filter((d) => !d.cortado)
            .map((d) => (
              <option key={d.token} value={d.token}>
                {d.token}
              </option>
            ))}
        </select>
      </label>

      <div className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSemente((s) => s + 1)}
            className="min-h-11 rounded-lg bg-primary px-4 font-semibold text-on-primary"
          >
            Sortear 100 vezes
          </button>
          <span className="text-sm text-muted">Rodada {semente}</span>
        </div>
        <ul
          aria-label="Resultado do sorteio"
          className="m-0 flex list-none flex-wrap gap-2 p-0 font-mono text-sm"
        >
          {amostras.map((a) => (
            <li key={a.token} className="rounded-lg border border-border bg-bg px-2 py-1">
              {a.token}: {a.vezes}
            </li>
          ))}
        </ul>
        {previsao !== '' && (
          <p role="status" className="m-0 text-sm">
            {(() => {
              const top = [...amostras].sort((x, y) => y.vezes - x.vezes)[0];
              return top && top.token === previsao
                ? `Sua previsão (${previsao}) saiu na frente nesta rodada.`
                : `Nesta rodada a mais sorteada foi ${top?.token ?? '—'}, não ${previsao}. Com poucas tentativas o acaso interfere; a favorita é ${maior?.token ?? '—'}.`;
            })()}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4">
        <p className="m-0 font-bold">
          Desafio {concluido && <span className="text-success">✓ concluído</span>}
        </p>
        <p className="m-0">{META_TEMPERATURA}</p>
        <p className="m-0 text-sm">
          Previsível: {guardadas.previsivel ? '✓ guardada' : 'pendente'} · Criativa:{' '}
          {guardadas.criativa ? '✓ guardada' : 'pendente'}
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => guardar('previsivel')}
            className="min-h-11 rounded-lg bg-primary px-4 font-semibold text-on-primary"
          >
            Guardar como previsível
          </button>
          <button
            type="button"
            onClick={() => guardar('criativa')}
            className="min-h-11 rounded-lg bg-primary px-4 font-semibold text-on-primary"
          >
            Guardar como criativa
          </button>
          <button
            type="button"
            onClick={() => setDicas((d) => Math.min(3, d + 1))}
            disabled={dicas >= 3}
            className="min-h-11 rounded-lg border border-border bg-bg px-4 disabled:opacity-50"
          >
            Pedir dica {dicas < 3 ? `(${dicas + 1} de 3)` : ''}
          </button>
        </div>
        {veredito && (
          <p
            role="status"
            className={`m-0 rounded-lg border p-2 ${veredito.ok ? 'border-success bg-success-soft' : 'border-danger bg-danger-soft'}`}
          >
            {veredito.ok ? '✓ ' : '✗ '}
            {veredito.feedback}
          </p>
        )}
        {dicas > 0 && (
          <ol className="m-0 pl-5">
            {DICAS_TEMPERATURA.slice(0, dicas).map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

export default LabTemperatura;
