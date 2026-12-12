import { useState } from 'react';
import { SIM_FALHA, SIM_NORMAL } from '../content/dnsHttps';
import { IncidenteDns } from './IncidenteDns';
import { PlayerSimulacao } from './PlayerSimulacao';

export default function LabDnsHttpsPagina() {
  const [modo, setModo] = useState<'normal' | 'falha'>('normal');
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Laboratório · Redes</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">DNS, TCP e HTTPS: da URL à página</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Acompanhe, mensagem por mensagem, o que acontece quando você abre um endereço. Depois veja
          o que quebra quando o DNS falha e resolva o incidente.
        </p>
      </div>
      <div role="group" aria-label="Cenário" className="flex gap-2">
        {(
          [
            ['normal', 'Fluxo normal'],
            ['falha', 'Quando o DNS falha'],
          ] as const
        ).map(([id, nome]) => (
          <button
            key={id}
            type="button"
            aria-pressed={modo === id}
            onClick={() => setModo(id)}
            className={`min-h-11 rounded-lg border px-4 font-semibold ${modo === id ? 'border-primary bg-primary text-on-primary' : 'border-border bg-surface'}`}
          >
            {nome}
          </button>
        ))}
      </div>
      <PlayerSimulacao key={modo} sim={modo === 'normal' ? SIM_NORMAL : SIM_FALHA} />
      {modo === 'falha' && <IncidenteDns />}
    </div>
  );
}
