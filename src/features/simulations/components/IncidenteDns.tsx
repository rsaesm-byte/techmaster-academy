import { useState } from 'react';
import { useDesafioLab } from '@/features/labs/useDesafioLab';
import {
  avaliarIncidente,
  CAUSAS,
  DNS_BOM,
  INCIDENTE_INICIAL,
  nslookup,
  OPCOES_DNS,
  testarSite,
  type EstadoIncidente,
} from '../engine/incidenteDns';

const DICAS = [
  'Conceito: nome só vira IP se o servidor DNS configurado responder. Sem IP, o navegador nem tenta o TCP.',
  'Direção: rode o nslookup para ver se o DNS atual responde; depois escolha a causa, corrija o DNS e teste.',
  'Exemplo: nslookup portal.exemplo.test (usa o DNS da máquina) ou nslookup portal.exemplo.test 192.0.2.53 (escolhe o servidor).',
];

export function IncidenteDns() {
  const { concluido, marcar } = useDesafioLab('dnshttps');
  const [e, setE] = useState<EstadoIncidente>(INCIDENTE_INICIAL);
  const [cmd, setCmd] = useState('nslookup portal.exemplo.test');
  const [terminal, setTerminal] = useState<string[]>([]);
  const [teste, setTeste] = useState<{ ok: boolean; mensagem: string } | null>(null);
  const [dicas, setDicas] = useState(0);
  const [veredito, setVeredito] = useState<{ ok: boolean; feedback: string } | null>(null);

  function rodar() {
    const r = nslookup(cmd, e.dns);
    setTerminal((t) => [...t.slice(-30), `> ${cmd}`, ...r.linhas]);
    if (r.resultado === 'timeout') setE((x) => ({ ...x, viuTimeout: true }));
  }
  function verificar(est: EstadoIncidente) {
    const r = avaliarIncidente(est);
    setVeredito(r);
    if (r.ok) marcar();
  }

  return (
    <section
      aria-label="Incidente de DNS"
      className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4"
    >
      <p className="m-0 font-bold">
        Incidente: o portal não abre{' '}
        {concluido && <span className="text-success">✓ concluído</span>}
      </p>
      <p className="m-0">
        Um colega diz que <code>https://portal.exemplo.test</code> mostra "servidor não encontrado".
        Reproduza, encontre a causa, corrija e valide. O terminal é simulado: nada é executado no
        seu computador.
      </p>

      <ol
        aria-label="Etapas do incidente"
        className="m-0 flex list-none flex-col gap-1 p-0 text-sm"
      >
        {[
          [e.viuTimeout, '1. Evidência: rode o nslookup e veja o timeout'],
          [e.causa === 'dns', '2. Causa: marque o que o timeout indica'],
          [e.dns === DNS_BOM, '3. Correção: troque o servidor DNS'],
          [e.testou && e.dns === DNS_BOM, '4. Validação: toque em "Testar o site"'],
        ].map(([feito, texto]) => (
          <li key={String(texto)} className={feito ? 'font-semibold text-success' : 'text-muted'}>
            {feito ? '✓' : '○'} {texto as string}
          </li>
        ))}
      </ol>

      <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
        <label className="flex flex-col gap-1 font-semibold">
          Terminal simulado
          <input
            value={cmd}
            maxLength={80}
            onChange={(ev) => setCmd(ev.target.value)}
            onKeyDown={(ev) => {
              if (ev.key === 'Enter') rodar();
            }}
            className="min-h-11 rounded-lg border border-border bg-bg px-3 font-mono font-normal"
          />
        </label>
        <button
          type="button"
          onClick={rodar}
          className="min-h-11 self-end rounded-lg bg-primary px-4 font-semibold text-on-primary"
        >
          Executar comando
        </button>
      </div>
      <div
        role="log"
        aria-label="Saída do terminal"
        className="min-h-16 rounded-xl bg-text/90 p-3 font-mono text-sm whitespace-pre-wrap text-bg"
      >
        {terminal.length === 0 ? '—' : terminal.join('\n')}
      </div>

      <fieldset className="m-0 flex flex-col gap-1 border-0 p-0">
        <legend className="font-semibold">Qual é a causa mais provável?</legend>
        {CAUSAS.map((c) => (
          <label key={c.id} className="flex min-h-11 items-center gap-2">
            <input
              type="radio"
              name="causa"
              checked={e.causa === c.id}
              onChange={() => setE((x) => ({ ...x, causa: c.id }))}
            />
            {c.rotulo}
          </label>
        ))}
      </fieldset>

      <label className="flex flex-col gap-1 font-semibold">
        Servidor DNS configurado na máquina
        <select
          value={e.dns}
          onChange={(ev) => {
            setE((x) => ({ ...x, dns: ev.target.value, testou: false }));
            setTeste(null);
          }}
          className="min-h-11 rounded-lg border border-border bg-bg px-3 font-normal"
        >
          {OPCOES_DNS.map((o) => (
            <option key={o.valor} value={o.valor}>
              {o.rotulo}
            </option>
          ))}
        </select>
      </label>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setTeste(testarSite(e.dns));
            setE((x) => ({ ...x, testou: true }));
          }}
          className="min-h-11 rounded-lg border border-border bg-bg px-4"
        >
          Testar o site
        </button>
        <button
          type="button"
          onClick={() => verificar({ ...e })}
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
      {teste && (
        <p
          role="status"
          className={`m-0 rounded-lg border p-2 ${teste.ok ? 'border-success bg-success-soft' : 'border-danger bg-danger-soft'}`}
        >
          {teste.ok ? '✓ ' : '✗ '}
          {teste.mensagem}
        </p>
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
      {dicas > 0 && (
        <ol className="m-0 pl-5">
          {DICAS.slice(0, dicas).map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ol>
      )}
    </section>
  );
}
