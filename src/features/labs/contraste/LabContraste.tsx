import { useState } from 'react';
import { useDesafioLab } from '../useDesafioLab';
import {
  avaliarDesafioContraste,
  contraste,
  DICAS_CONTRASTE,
  FUNDO_DESAFIO,
  META_CONTRASTE,
  niveis,
  normalizarHex,
  TEXTO_INICIAL,
} from './contrasteModelo';

function Linha({ ok, nome }: { ok: boolean; nome: string }) {
  return (
    <li className="flex gap-2">
      <span aria-hidden="true" className={ok ? 'text-success' : 'text-danger'}>
        {ok ? '✓' : '✗'}
      </span>
      <span>
        <span className="sr-only">{ok ? 'Passa: ' : 'Falha: '}</span>
        {nome}
      </span>
    </li>
  );
}

export function LabContraste() {
  const { concluido, marcar } = useDesafioLab('contraste');
  const [texto, setTexto] = useState(TEXTO_INICIAL);
  const [fundo, setFundo] = useState(FUNDO_DESAFIO);
  const [veredito, setVeredito] = useState<{ ok: boolean; feedback: string } | null>(null);
  const [dicas, setDicas] = useState(0);

  const hexTexto = normalizarHex(texto);
  const hexFundo = normalizarHex(fundo);
  const razao = contraste(texto, fundo);
  const n = razao === null ? null : niveis(razao);

  function verificar() {
    const r = avaliarDesafioContraste(texto);
    // o desafio só vale com o fundo do enunciado
    if (r.ok && hexFundo !== FUNDO_DESAFIO) {
      setVeredito({
        ok: false,
        feedback: `Volte o fundo para ${FUNDO_DESAFIO}: o desafio vale para ele.`,
      });
      return;
    }
    setVeredito(r);
    if (r.ok) marcar();
  }

  return (
    <section aria-label="Contraste de cores" className="flex flex-col gap-4">
      <div className="grid gap-3 rounded-2xl border border-border bg-surface p-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <label htmlFor="cor-texto" className="font-semibold">
            Cor do texto (hex)
          </label>
          <div className="flex gap-2">
            <input
              type="color"
              aria-label="Escolher a cor do texto"
              value={hexTexto ?? '#000000'}
              onChange={(e) => {
                setTexto(e.target.value);
                setVeredito(null);
              }}
              className="h-11 w-14"
            />
            <input
              id="cor-texto"
              value={texto}
              maxLength={7}
              onChange={(e) => {
                setTexto(e.target.value);
                setVeredito(null);
              }}
              className="min-h-11 grow rounded-lg border border-border bg-bg px-3 font-mono"
            />
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="cor-fundo" className="font-semibold">
            Cor do fundo (hex)
          </label>
          <div className="flex gap-2">
            <input
              type="color"
              aria-label="Escolher a cor do fundo"
              value={hexFundo ?? '#ffffff'}
              onChange={(e) => {
                setFundo(e.target.value);
                setVeredito(null);
              }}
              className="h-11 w-14"
            />
            <input
              id="cor-fundo"
              value={fundo}
              maxLength={7}
              onChange={(e) => {
                setFundo(e.target.value);
                setVeredito(null);
              }}
              className="min-h-11 grow rounded-lg border border-border bg-bg px-3 font-mono"
            />
          </div>
        </div>
        {(!hexTexto || !hexFundo) && (
          <p role="alert" className="m-0 text-sm text-danger sm:col-span-2">
            Use cores em hexadecimal, como #3b2f00 ou #fff.
          </p>
        )}
      </div>

      <div
        data-testid="amostra"
        className="rounded-2xl border border-border p-4"
        style={{ background: hexFundo ?? '#ffffff', color: hexTexto ?? '#000000' }}
      >
        <p className="m-0 text-base">Texto normal: o botão de pagar fica logo abaixo.</p>
        <p className="mt-2 mb-0 text-2xl font-bold">Texto grande</p>
      </div>

      <div role="status" className="rounded-xl border border-border bg-surface p-3">
        <p className="m-0 font-bold">
          Razão de contraste: {razao === null ? '—' : `${razao.toFixed(2).replace('.', ',')}:1`}
        </p>
        {n && (
          <ul className="mt-2 mb-0 flex list-none flex-col gap-1 p-0 text-sm">
            <Linha ok={n.aaNormal} nome="AA texto normal (4,5:1)" />
            <Linha ok={n.aaGrande} nome="AA texto grande (3:1)" />
            <Linha ok={n.aaaNormal} nome="AAA texto normal (7:1)" />
            <Linha ok={n.aaaGrande} nome="AAA texto grande (4,5:1)" />
            <Linha ok={n.componente} nome="Componentes de interface (3:1)" />
          </ul>
        )}
      </div>

      <div className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4">
        <p className="m-0 font-bold">
          Desafio {concluido && <span className="text-success">✓ concluído</span>}
        </p>
        <p className="m-0">{META_CONTRASTE}</p>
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
            onClick={() => {
              setFundo(FUNDO_DESAFIO);
              setVeredito(null);
            }}
            className="min-h-11 rounded-lg border border-border bg-bg px-4"
          >
            Usar o fundo do desafio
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
            {DICAS_CONTRASTE.slice(0, dicas).map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

export default LabContraste;
