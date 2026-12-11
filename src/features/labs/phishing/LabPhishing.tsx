import { useState } from 'react';
import { FaixaExemplos } from '../passos/FaixaExemplos';
import { useDesafioLab } from '../useDesafioLab';
import {
  avaliarDesafioPhishing,
  avaliarEmail,
  EMAILS,
  trechosDe,
  type Avaliacao,
  type Trecho,
} from './phishingModelo';

type Decisao = 'phishing' | 'legitimo';

const DICAS = [
  'Conceito: um golpe quase sempre deixa pistas no remetente, no destino dos links, na pressa ou no pedido de dados.',
  'Direção: leia o domínio depois do @, passe o cursor (ou o foco) sobre o link para ver o destino real e pergunte: por que a pressa?',
  'Exemplo: banc0-seguro.com não é meubanco.com.br; e ninguém legítimo pede senha por e-mail.',
];

export function LabPhishing() {
  const { concluido, marcar } = useDesafioLab('phishing');
  const [atualId, setAtualId] = useState(EMAILS[0]?.id ?? '');
  const [marcas, setMarcas] = useState<Record<string, string[]>>({});
  const [decisoes, setDecisoes] = useState<Record<string, Decisao>>({});
  const [revelados, setRevelados] = useState<Record<string, Avaliacao>>({});
  const [destino, setDestino] = useState<string | null>(null);
  const [dicas, setDicas] = useState(0);
  const [veredito, setVeredito] = useState<{ ok: boolean; feedback: string } | null>(null);

  const email = EMAILS.find((e) => e.id === atualId) ?? (EMAILS[0] as (typeof EMAILS)[number]);
  const m = marcas[email.id] ?? [];
  const dec = decisoes[email.id] ?? null;
  const rev = revelados[email.id] ?? null;

  function alternar(id: string) {
    if (rev) return;
    setMarcas((x) => {
      const atual = x[email.id] ?? [];
      return {
        ...x,
        [email.id]: atual.includes(id) ? atual.filter((k) => k !== id) : [...atual, id],
      };
    });
  }
  function analisar() {
    if (dec === null) return;
    setRevelados((r) => ({ ...r, [email.id]: avaliarEmail(email, m, dec) }));
  }
  function refazer() {
    setRevelados((r) => {
      const { [email.id]: _fora, ...resto } = r;
      void _fora;
      return resto;
    });
  }
  function verificar() {
    const perfeitos = Object.fromEntries(
      Object.entries(revelados).map(([k, v]) => [k, v.perfeito]),
    );
    const r = avaliarDesafioPhishing(perfeitos);
    setVeredito(r);
    if (r.ok) marcar();
  }

  function marca(t: Trecho) {
    const ativa = m.includes(t.id);
    const certo = rev ? (t.sinal ? 'ok' : ativa ? 'falso' : null) : null;
    const perdido = rev && t.sinal && !ativa;
    const cor = rev
      ? t.sinal
        ? ativa
          ? 'border-success bg-success-soft'
          : 'border-danger bg-danger-soft'
        : ativa
          ? 'border-danger bg-danger-soft'
          : 'border-transparent'
      : ativa
        ? 'border-primary bg-primary-soft'
        : 'border-dashed border-border hover:bg-accent-soft';
    return (
      <span key={t.id} className="inline">
        <button
          type="button"
          aria-pressed={ativa}
          disabled={!!rev}
          onClick={() => alternar(t.id)}
          onMouseEnter={() => t.destino && setDestino(t.destino)}
          onFocus={() => t.destino && setDestino(t.destino)}
          onMouseLeave={() => setDestino(null)}
          onBlur={() => setDestino(null)}
          className={`rounded border px-1 py-0.5 text-left ${cor} ${t.destino ? 'underline' : ''}`}
        >
          {t.texto}
          {certo === 'ok' && <span aria-hidden="true"> ✓</span>}
          {certo === 'falso' && <span aria-hidden="true"> ✗</span>}
          {perdido && <span aria-hidden="true"> ⚠ não marcado</span>}
        </button>
      </span>
    );
  }

  return (
    <section aria-label="Phishing" className="flex flex-col gap-4">
      <p className="m-0 rounded-xl border border-border bg-accent-soft px-3 py-2 text-sm font-semibold">
        Simulação didática: e-mails 100% fictícios e nenhum site é acessado. Clique nos trechos que
        parecem suspeitos, decida se o e-mail é golpe e depois peça a análise.
      </p>
      <ul className="m-0 flex list-none flex-col gap-1 p-0 text-sm text-muted">
        <li>• Ler o remetente e o destino real dos links antes de clicar.</li>
        <li>• Reconhecer urgência, saudação genérica e pedido de senha ou código.</li>
        <li>• Não acusar o que é legítimo: nem todo e-mail com link é golpe.</li>
      </ul>

      <FaixaExemplos
        labId="phishing"
        codigoAtual={email.id}
        aoEscolher={(id) => {
          setAtualId(id);
          setDestino(null);
          setVeredito(null);
        }}
      />

      <div
        className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4"
        aria-label="E-mail"
      >
        <div className="flex flex-wrap gap-1 text-sm">
          <span className="text-muted">De:</span> {marca(email.de)}
        </div>
        <div className="flex flex-wrap gap-1 text-sm">
          <span className="text-muted">Assunto:</span> {marca(email.assunto)}
        </div>
        <hr className="m-0 border-border" />
        <p className="m-0 leading-9">
          {email.corpo.map((p, i) => (typeof p === 'string' ? <span key={i}>{p}</span> : marca(p)))}
        </p>
        <p
          aria-label="Barra de status do navegador"
          className="m-0 min-h-7 rounded bg-text/90 px-2 py-1 font-mono text-xs text-bg"
        >
          {destino
            ? `Destino real do link: ${destino}`
            : 'Passe o cursor (ou o foco) sobre um link para ver o destino real.'}
        </p>
      </div>

      {!rev && (
        <fieldset className="flex flex-wrap items-center gap-4 rounded-xl border border-border p-3">
          <legend className="px-1 text-sm font-semibold">Previsão: este e-mail é…</legend>
          {(
            [
              ['phishing', 'Golpe (phishing)'],
              ['legitimo', 'Legítimo'],
            ] as const
          ).map(([v, nome]) => (
            <label key={v} className="flex min-h-11 items-center gap-2">
              <input
                type="radio"
                name={`decisao-${email.id}`}
                checked={dec === v}
                onChange={() => setDecisoes((d) => ({ ...d, [email.id]: v }))}
              />
              {nome}
            </label>
          ))}
          <button
            type="button"
            onClick={analisar}
            disabled={dec === null}
            className="min-h-11 rounded-lg bg-primary px-4 font-semibold text-on-primary disabled:opacity-50"
          >
            Analisar
          </button>
        </fieldset>
      )}

      {rev && (
        <div
          className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4"
          role="status"
        >
          <p className="m-0 font-bold">
            {rev.perfeito
              ? '✓ Análise perfeita'
              : rev.decisaoCerta
                ? 'Decisão certa, mas faltou ajustar as marcas'
                : 'Decisão errada'}
          </p>
          <p className="m-0 text-sm">
            Este e-mail é <strong>{email.phishing ? 'um golpe' : 'legítimo'}</strong>. Marcas
            certas: {rev.certos.length} · falsas: {rev.falsos.length} · sinais que passaram:{' '}
            {rev.perdidos.length}.
          </p>
          <ul className="m-0 flex list-none flex-col gap-1 p-0 text-sm">
            {trechosDe(email).map((t) => (
              <li key={t.id}>
                <strong>{t.sinal ? '⚑ Sinal' : '✔ Normal'}</strong> — “{t.texto}”: {t.porque}
                {t.destino && (
                  <>
                    {' '}
                    <code>(destino real: {t.destino})</code>
                  </>
                )}
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={refazer}
            className="min-h-11 w-fit rounded-lg border border-border bg-bg px-4"
          >
            Refazer este e-mail
          </button>
        </div>
      )}

      <div className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4">
        <p className="m-0 font-bold">
          Desafio {concluido && <span className="text-success">✓ concluído</span>}
        </p>
        <p className="m-0">
          Analise os três e-mails com perfeição: decida certo, marque todos os sinais e não acuse o
          que é legítimo.
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={verificar}
            className="min-h-11 rounded-lg bg-primary px-4 font-semibold text-on-primary"
          >
            Verificar desafio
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
        {dicas > 0 && (
          <ol className="m-0 pl-5">
            {DICAS.slice(0, dicas).map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ol>
        )}
        {veredito && (
          <p
            role="status"
            className={`m-0 rounded-lg border p-2 ${veredito.ok ? 'border-success bg-success-soft' : 'border-danger bg-danger-soft'}`}
          >
            {veredito.ok ? '✓ ' : '✗ '}
            {veredito.feedback}
          </p>
        )}
      </div>
    </section>
  );
}

export default LabPhishing;
