import { useMemo, useReducer, useState } from 'react';
import { navReducer } from '../motor/estado';
import { FaixaExemplos } from '../passos/FaixaExemplos';
import { PainelPassos } from '../passos/PainelPassos';
import { useDesafioLab } from '../useDesafioLab';
import {
  ALVO_INICIAL,
  avaliarDesafioBusca,
  comparacoesDe,
  DICAS_BUSCA,
  lerAlvo,
  lerVetor,
  META_BUSCA,
  passosBusca,
  PREVISAO_BUSCA,
  PSEUDOCODIGO,
  quadrosBusca,
  VETOR_INICIAL,
} from './buscaModelo';
import type { Quadro } from '@/engines/algoritmos/ordenacao';

export function LabBuscaLinear() {
  const { concluido, marcar } = useDesafioLab('buscalinear');
  const [vetorTxt, setVetorTxt] = useState(VETOR_INICIAL);
  const [alvoTxt, setAlvoTxt] = useState(ALVO_INICIAL);
  const [previsao, setPrevisao] = useState('');
  const [quadros, setQuadros] = useState<Quadro[] | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [nav, despachar] = useReducer(navReducer, { indice: 0, total: 1 });
  const [dicas, setDicas] = useState(0);
  const [veredito, setVeredito] = useState<{ ok: boolean; feedback: string } | null>(null);

  const passos = useMemo(() => (quadros ? passosBusca(quadros) : []), [quadros]);
  const atual = quadros ? (quadros[Math.min(nav.indice, quadros.length - 1)] as Quadro) : null;
  const terminou = quadros !== null && nav.indice === quadros.length - 1;
  const vetorLido = lerVetor(vetorTxt);
  const celulas = atual ? atual.vetor : vetorLido.ok ? vetorLido.vetor : [];

  function limpar() {
    setQuadros(null);
    setErro(null);
    setVeredito(null);
    despachar({ tipo: 'carregar', total: 1 });
  }
  function preparar(): boolean {
    const v = lerVetor(vetorTxt);
    const a = lerAlvo(alvoTxt);
    if (!v.ok) return (setErro(v.erro), false);
    if (a === null)
      return (setErro('O alvo precisa ser um número inteiro de até 3 dígitos.'), false);
    setErro(null);
    const q = quadrosBusca(v.vetor, a);
    setQuadros(q);
    despachar({ tipo: 'carregar', total: q.length });
    return true;
  }
  function passo() {
    if (!quadros) {
      if (preparar()) despachar({ tipo: 'proximo' });
      return;
    }
    despachar({ tipo: 'proximo' });
  }
  function tudo() {
    if (!quadros && !preparar()) return;
    despachar({ tipo: 'fim' });
  }
  function verificar() {
    const v = lerVetor(vetorTxt);
    const a = lerAlvo(alvoTxt);
    if (!v.ok || a === null) {
      setVeredito({ ok: false, feedback: 'Corrija o vetor e o alvo antes de verificar.' });
      return;
    }
    const r = avaliarDesafioBusca(v.vetor, a);
    setVeredito(r);
    if (r.ok) marcar();
  }
  function escolher(codigo: string) {
    const [v = '', a = '0'] = codigo.split('\n');
    setVetorTxt(v);
    setAlvoTxt(a);
    limpar();
  }

  const esperado = quadros ? String(comparacoesDe(quadros)) : null;
  const previu = previsao.trim();

  return (
    <section aria-label="Busca linear" className="flex flex-col gap-4">
      <p className="m-0 rounded-xl border border-border bg-accent-soft px-3 py-2 text-sm font-semibold">
        Simulação didática: a mesma lógica do pseudocódigo em Portugol, rodando com os seus números
        (até {10}).
      </p>

      <div className="grid gap-3 rounded-2xl border border-border bg-surface p-4 sm:grid-cols-[2fr_1fr]">
        <label className="flex flex-col gap-1 font-semibold">
          Vetor (separe por vírgula)
          <input
            value={vetorTxt}
            maxLength={60}
            onChange={(e) => {
              setVetorTxt(e.target.value);
              limpar();
            }}
            className="min-h-11 rounded-lg border border-border bg-bg px-3 font-mono font-normal"
          />
        </label>
        <label className="flex flex-col gap-1 font-semibold">
          Alvo
          <input
            value={alvoTxt}
            maxLength={4}
            inputMode="numeric"
            onChange={(e) => {
              setAlvoTxt(e.target.value);
              limpar();
            }}
            className="min-h-11 rounded-lg border border-border bg-bg px-3 font-mono font-normal"
          />
        </label>
        {erro && (
          <p
            role="alert"
            className="m-0 rounded-lg border border-danger bg-danger-soft p-2 sm:col-span-2"
          >
            {erro}
          </p>
        )}
        {!vetorLido.ok && !erro && (
          <p className="m-0 text-sm text-danger sm:col-span-2">{vetorLido.erro}</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <ol
          aria-label="Células do vetor"
          className="m-0 flex list-none flex-wrap gap-2 p-0 font-mono"
        >
          {celulas.length === 0 && <li className="text-muted">(vetor vazio)</li>}
          {celulas.map((v, k) => {
            const pos = k + 1;
            const olhando = atual?.comparando?.[0] === pos;
            const achou = atual?.encontrado === pos;
            const passou = !!atual && !achou && (atual.comparando?.[0] ?? 0) > pos;
            const jaVistoNoFim =
              !!atual && !atual.encontrado && !atual.comparando && atual.comparacoes >= pos;
            return (
              <li
                key={pos}
                aria-label={`Posição ${pos}, valor ${v}${achou ? ', encontrado' : olhando ? ', sendo comparado' : passou || jaVistoNoFim ? ', já comparado e descartado' : ''}`}
                className={`flex w-14 flex-col items-center rounded-lg border-2 p-1 ${achou ? 'border-success bg-success-soft' : olhando ? 'tm-lab-pulso border-accent bg-accent-soft' : passou || jaVistoNoFim ? 'border-border bg-bg opacity-60' : 'border-border bg-bg'}`}
              >
                <span className="text-[10px] text-muted">{pos}</span>
                <span className="text-lg font-bold">{v}</span>
                <span aria-hidden="true" className="h-4 text-xs">
                  {achou ? '✓' : olhando ? '▶' : passou || jaVistoNoFim ? '✗' : ''}
                </span>
              </li>
            );
          })}
        </ol>
        <p className="m-0 text-sm">
          Comparações até aqui: <strong>{atual?.comparacoes ?? 0}</strong>
        </p>
      </div>

      <PainelPassos
        passos={passos}
        indice={nav.indice}
        executado={quadros !== null}
        aoProximo={passo}
        aoAnterior={() => despachar({ tipo: 'anterior' })}
        aoIr={(k) => despachar({ tipo: 'ir', indice: k })}
        aoReiniciar={() => despachar({ tipo: 'reiniciar' })}
        aoExecutarTudo={tudo}
        vazio='Use "Próximo passo" para ver a busca andar posição por posição.'
      />

      <FaixaExemplos
        labId="buscalinear"
        codigoAtual={`${vetorTxt}\n${alvoTxt}`}
        aoEscolher={escolher}
        passos={quadros ? quadros.length : 0}
      />

      {!quadros && (
        <label className="flex flex-col gap-1">
          <span className="font-semibold">Previsão: {PREVISAO_BUSCA}</span>
          <input
            value={previsao}
            onChange={(e) => setPrevisao(e.target.value)}
            inputMode="numeric"
            className="min-h-11 w-28 rounded-lg border border-border bg-bg px-3 font-mono"
          />
        </label>
      )}
      {terminou && esperado !== null && previu !== '' && (
        <p role="status" className="m-0 rounded-xl border border-border bg-surface p-3">
          Você previu <strong>{previu}</strong>; a busca fez <strong>{esperado}</strong>.{' '}
          {previu === esperado
            ? 'Sua previsão estava certa.'
            : 'Releia os passos: cada posição olhada conta uma comparação, e a busca para quando acha.'}
        </p>
      )}

      <ol
        aria-label="Pseudocódigo"
        className="m-0 list-none rounded-xl border border-border bg-surface p-2 font-mono text-sm"
      >
        {PSEUDOCODIGO.split('\n').map((l, i) => {
          const ativa = atual?.linha === i + 1;
          return (
            <li
              key={i}
              aria-current={ativa ? 'step' : undefined}
              className={`flex gap-2 rounded px-2 py-0.5 ${ativa ? 'bg-accent-soft font-bold' : ''}`}
            >
              <span className="w-5 text-right text-muted">{i + 1}</span>
              <span className="whitespace-pre-wrap">{l || ' '}</span>
              {ativa && <span aria-hidden="true">◀</span>}
            </li>
          );
        })}
      </ol>

      <div className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4">
        <p className="m-0 font-bold">
          Desafio {concluido && <span className="text-success">✓ concluído</span>}
        </p>
        <p className="m-0">{META_BUSCA}</p>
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
            {DICAS_BUSCA.slice(0, dicas).map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

export default LabBuscaLinear;
