import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { estadoInicial, LABS_CSS, medidasCaixa, type Estado, type LabCssDef } from './labsCss';

export function LabCss({ labId }: { labId: string }) {
  const lab = LABS_CSS[labId as LabCssDef['id']];
  if (!lab) return <p role="alert">Laboratório "{labId}" não encontrado.</p>;
  return <LabCssConteudo lab={lab} />;
}

function Diagrama({ v }: { v: Estado }) {
  const m = medidasCaixa(v);
  const esc = Math.min(1, 300 / Math.max(m.ocupadoW, 1));
  const px = (x: number) => Math.max(0, x * esc);
  return (
    <div
      role="img"
      aria-label={`Diagrama das camadas: conteúdo ${m.conteudoW} por ${m.conteudoH}, padding ${v.padding}, borda ${v.borda}, margem ${v.margem} pixels`}
      className="flex min-h-48 items-center justify-center overflow-hidden rounded-2xl border border-border bg-surface-2 p-3"
    >
      <div style={{ padding: px(Number(v.margem)), background: '#fed7aa' }} className="relative">
        <span className="absolute top-0 left-1 text-[10px] font-bold text-[#9a3412]">
          margin {v.margem}
        </span>
        <div style={{ padding: px(Number(v.borda)), background: '#1d4ed8' }} className="relative">
          <span className="absolute top-0 left-1 text-[10px] font-bold text-white">
            border {v.borda}
          </span>
          <div
            style={{ padding: px(Number(v.padding)), background: '#bfdbfe' }}
            className="relative"
          >
            <span className="absolute top-0 left-1 text-[10px] font-bold text-[#1e3a8a]">
              padding {v.padding}
            </span>
            <div
              style={{
                width: px(m.conteudoW),
                height: Math.max(px(m.conteudoH), 22),
                background: '#fde68a',
              }}
              className="grid place-items-center overflow-hidden text-[11px] font-bold text-[#713f12]"
            >
              {m.conteudoW}×{m.conteudoH}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LabCssConteudo({ lab }: { lab: LabCssDef }) {
  const ids = useId();
  const [v, setV] = useState<Estado>(() => estadoInicial(lab));
  const [execucao, setExecucao] = useState(0);
  const [palpite, setPalpite] = useState('');
  const [conferido, setConferido] = useState<{ ok: boolean; texto: string } | null>(null);
  const [dicas, setDicas] = useState(0);
  const [veredito, setVeredito] = useState<{ ok: boolean; feedback: string } | null>(null);
  const iframe = useRef<HTMLIFrameElement>(null);
  const gerado = useMemo(() => lab.gerar(v), [lab, v]);

  useEffect(() => {
    const t = setTimeout(() => setExecucao((x) => x + 1), 250);
    return () => clearTimeout(t);
  }, [gerado]);

  useEffect(() => {
    const ouvir = (ev: MessageEvent) => {
      if (ev.source !== iframe.current?.contentWindow) return;
      const d = ev.data as { origem?: string; tipo?: string };
      if (d?.origem !== 'tm-lab' || d.tipo !== 'pronto') return;
      iframe.current?.contentWindow?.postMessage(
        { origem: 'tm-editor', html: gerado.html, css: gerado.css, js: '' },
        '*',
      );
    };
    window.addEventListener('message', ouvir);
    return () => window.removeEventListener('message', ouvir);
  }, [gerado]);

  const resumo = lab.resumo?.(v);
  const previsao = lab.previsao;

  return (
    <section aria-label={lab.titulo} className="flex flex-col gap-4">
      <ul className="m-0 list-disc pl-5 text-sm text-muted">
        {lab.objetivos.map((o) => (
          <li key={o}>{o}</li>
        ))}
      </ul>

      {previsao && (
        <div className="flex flex-col gap-2 rounded-2xl border border-border p-4">
          <label htmlFor={`${ids}-prev`} className="font-semibold">
            Previsão: {previsao.pergunta}
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <input
              id={`${ids}-prev`}
              inputMode="numeric"
              value={palpite}
              onChange={(e) => setPalpite(e.target.value)}
              className="min-h-11 w-32 rounded-lg border border-border bg-surface px-3"
            />
            <button
              type="button"
              className="min-h-11 rounded-lg border border-border px-4 text-sm hover:bg-surface-2"
              onClick={() => {
                const esperado = previsao?.esperado(v);
                setConferido(
                  palpite.trim() === esperado
                    ? { ok: true, texto: `Acertou: ${esperado}. ${resumo ?? ''}` }
                    : {
                        ok: false,
                        texto: `Não foi dessa vez: o valor é ${esperado}. ${resumo ?? ''}`,
                      },
                );
              }}
            >
              Conferir previsão
            </button>
          </div>
          {conferido && (
            <p
              role="status"
              className={`m-0 text-sm font-semibold ${conferido.ok ? 'text-success' : 'text-danger'}`}
            >
              {conferido.texto}
            </p>
          )}
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="flex flex-col gap-3">
          <fieldset className="m-0 flex flex-col gap-3 rounded-2xl border border-border p-4">
            <legend className="px-1 text-sm font-semibold text-muted">Controles</legend>
            {lab.controles.map((c) =>
              c.tipo === 'faixa' ? (
                <label key={c.id} className="flex items-center gap-3 text-sm">
                  <span className="w-32 font-mono">{c.rotulo}</span>
                  <input
                    type="range"
                    min={c.min}
                    max={c.max}
                    step={c.passo}
                    value={Number(v[c.id])}
                    onChange={(e) => setV((p) => ({ ...p, [c.id]: Number(e.target.value) }))}
                    className="min-h-11 flex-1"
                  />
                  <output className="w-16 text-right font-mono">
                    {v[c.id]}
                    {c.unidade}
                  </output>
                </label>
              ) : (
                <label key={c.id} className="flex items-center gap-3 text-sm">
                  <span className="w-32 font-mono">{c.rotulo}</span>
                  <select
                    value={String(v[c.id])}
                    onChange={(e) => setV((p) => ({ ...p, [c.id]: e.target.value }))}
                    className="min-h-11 flex-1 rounded-lg border border-border bg-surface px-2 font-mono"
                  >
                    {c.opcoes.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </label>
              ),
            )}
            <button
              type="button"
              onClick={() => setV(estadoInicial(lab))}
              className="min-h-11 self-start rounded-lg border border-border px-4 text-sm hover:bg-surface-2"
            >
              Reiniciar
            </button>
          </fieldset>
          <div>
            <p className="m-0 mb-1 text-sm font-semibold text-muted">CSS gerado</p>
            <pre className="m-0 overflow-x-auto rounded-xl bg-surface-2 p-3 font-mono text-[13px]">
              {gerado.regras}
            </pre>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-3">
          {lab.id === 'boxmodel' && <Diagrama v={v} />}
          <p className="m-0 text-sm font-semibold text-muted">
            Prévia (navegador de verdade, isolada)
          </p>
          <iframe
            key={execucao}
            ref={iframe}
            title="Prévia do CSS"
            src="./lab-runner.html"
            sandbox="allow-scripts"
            className="h-64 w-full rounded-xl border border-border bg-white"
          />
          {resumo && (
            <p role="status" className="m-0 rounded-xl bg-accent-soft p-3 text-sm">
              {resumo}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2 rounded-2xl border border-border p-4">
        <h2 className="m-0 text-lg font-bold">Desafio</h2>
        <p className="m-0">{lab.desafio.meta}</p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setVeredito(lab.desafio.verificar(v))}
            className="min-h-11 rounded-lg bg-primary px-4 font-semibold text-white"
          >
            Verificar desafio
          </button>
          <button
            type="button"
            disabled={dicas >= 3}
            onClick={() => setDicas((d) => Math.min(3, d + 1))}
            className="min-h-11 rounded-lg border border-border px-4 text-sm hover:bg-surface-2 disabled:opacity-50"
          >
            Pedir dica ({Math.min(dicas + 1, 3)} de 3)
          </button>
        </div>
        {dicas > 0 && (
          <ol className="m-0 list-decimal pl-5 text-sm">
            {lab.desafio.dicas.slice(0, dicas).map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ol>
        )}
        {veredito && (
          <p
            role="status"
            className={`m-0 font-semibold ${veredito.ok ? 'text-success' : 'text-danger'}`}
          >
            {veredito.ok ? '✔ ' : ''}
            {veredito.feedback}
          </p>
        )}
      </div>
    </section>
  );
}
