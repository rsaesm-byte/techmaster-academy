import { useMemo, useReducer, useState } from 'react';
import { navReducer } from '../motor/estado';
import { FaixaExemplos } from '../passos/FaixaExemplos';
import { PainelPassos } from '../passos/PainelPassos';
import { useDesafioLab } from '../useDesafioLab';
import {
  analisarVazamento,
  avaliarDesafioHash,
  DICIONARIO,
  diferentes,
  passosVazamento,
  sha256,
  type ResultadoVazamento,
} from './hashModelo';

const DICAS = [
  'Conceito: o sal é um texto extra, único por conta, misturado à senha antes do hash. Ele impede hashes iguais para senhas iguais.',
  'Direção: ligue o sal e troque a senha da Dani por uma que não esteja na lista de palavras comuns, com pelo menos 10 caracteres.',
  'Exemplo: uma frase como "cafe com leite no domingo" tem mais de 10 caracteres e não está no dicionário.',
];

function Hex({ a, b }: { a: string; b?: string }) {
  return (
    <code className="block font-mono text-xs break-all" aria-label="hash">
      {[...a].map((c, i) => (
        <span
          key={i}
          className={b !== undefined && b[i] !== c ? 'rounded bg-danger px-px text-on-primary' : ''}
        >
          {c}
        </span>
      ))}
    </code>
  );
}

export function LabHash() {
  const { concluido, marcar } = useDesafioLab('hash');
  const [a, setA] = useState('senha123');
  const [b, setB] = useState('senha124');
  const [senhaDani, setSenhaDani] = useState('qwerty');
  const [comSal, setComSal] = useState(false);
  const [previsao, setPrevisao] = useState('');
  const [rodada, setRodada] = useState<ResultadoVazamento | null>(null);
  const [nav, despachar] = useReducer(navReducer, { indice: 0, total: 1 });
  const [dicas, setDicas] = useState(0);
  const [veredito, setVeredito] = useState<{ ok: boolean; feedback: string } | null>(null);

  const ha = useMemo(() => sha256(a), [a]);
  const hb = useMemo(() => sha256(b), [b]);
  const passos = useMemo(() => (rodada ? passosVazamento(rodada) : []), [rodada]);
  const i = nav.indice;
  const terminou = rodada !== null && i === 3;

  function limpar() {
    setRodada(null);
    setVeredito(null);
    despachar({ tipo: 'carregar', total: 1 });
  }
  function preparar() {
    setRodada(analisarVazamento(senhaDani, comSal));
    despachar({ tipo: 'carregar', total: 4 });
  }
  function passo() {
    if (!rodada) {
      preparar();
      despachar({ tipo: 'proximo' });
      return;
    }
    despachar({ tipo: 'proximo' });
  }
  function tudo() {
    if (!rodada) preparar();
    despachar({ tipo: 'fim' });
  }
  function verificar() {
    const r = avaliarDesafioHash(senhaDani, comSal);
    setVeredito(r);
    if (r.ok) marcar();
  }
  function escolher(codigo: string) {
    const [s = '', sal = 'sem'] = codigo.split('\n');
    setSenhaDani(s);
    setComSal(sal === 'sal');
    limpar();
  }

  const previu = previsao.trim();

  return (
    <section aria-label="Senhas e hash" className="flex flex-col gap-4">
      <p className="m-0 rounded-xl border border-border bg-accent-soft px-3 py-2 text-sm font-semibold">
        Simulação didática com dados fictícios. Usa SHA-256 de verdade, mas para guardar senhas na
        prática se usam hashes LENTOS próprios (bcrypt, scrypt, Argon2) — SHA-256 puro é rápido
        demais.
      </p>
      <ul className="m-0 flex list-none flex-col gap-1 p-0 text-sm text-muted">
        <li>• Ver que uma mudança mínima na senha muda o hash por inteiro (efeito avalanche).</li>
        <li>• Ver por que senhas iguais geram hashes iguais e como o sal resolve isso.</li>
        <li>• Entender o que o sal NÃO resolve: senha fraca continua fraca.</li>
      </ul>

      <div className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4">
        <h2 className="m-0 text-lg font-bold">1. O hash e o efeito avalanche</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="flex flex-col gap-1 font-semibold">
            Texto A
            <input
              value={a}
              maxLength={80}
              onChange={(e) => setA(e.target.value)}
              className="min-h-11 rounded-lg border border-border bg-bg px-3 font-mono font-normal"
            />
          </label>
          <label className="flex flex-col gap-1 font-semibold">
            Texto B
            <input
              value={b}
              maxLength={80}
              onChange={(e) => setB(e.target.value)}
              className="min-h-11 rounded-lg border border-border bg-bg px-3 font-mono font-normal"
            />
          </label>
          <Hex a={ha} b={hb} />
          <Hex a={hb} b={ha} />
        </div>
        <p role="status" className="m-0 text-sm">
          {ha === hb
            ? 'Textos iguais geram o mesmo hash.'
            : `Hashes diferentes em ${diferentes(ha, hb)} de 64 caracteres (em vermelho). Não dá para "andar para trás" do hash até a senha.`}
        </p>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4">
        <h2 className="m-0 text-lg font-bold">2. Banco vazado: o que o atacante consegue?</h2>
        <label className="flex min-h-11 items-center gap-2">
          <input
            type="checkbox"
            checked={comSal}
            onChange={(e) => {
              setComSal(e.target.checked);
              limpar();
            }}
          />
          Guardar com sal (um sal diferente por conta)
        </label>
        <label className="flex flex-col gap-1 font-semibold">
          Senha da Dani (ana, bia e caio têm senhas fixas)
          <input
            value={senhaDani}
            maxLength={60}
            onChange={(e) => {
              setSenhaDani(e.target.value);
              limpar();
            }}
            className="min-h-11 rounded-lg border border-border bg-bg px-3 font-mono font-normal"
          />
        </label>
        <p className="m-0 text-xs text-muted">
          Dicionário do atacante: {DICIONARIO.map((p) => `"${p}"`).join(', ')}.
        </p>

        {rodada && i >= 0 && (
          <div className="overflow-x-auto">
            <table aria-label="Tabela vazada" className="w-full text-left text-sm">
              <thead>
                <tr className="text-muted">
                  <th className="pr-3">conta</th>
                  {rodada.comSal && <th className="pr-3">sal</th>}
                  <th className="pr-3">hash</th>
                  {i >= 3 && <th>senha descoberta</th>}
                </tr>
              </thead>
              <tbody>
                {rodada.contas.map((c) => (
                  <tr key={c.nome}>
                    <td className="pr-3 font-mono">{c.nome}</td>
                    {rodada.comSal && <td className="pr-3 font-mono">{c.sal}</td>}
                    <td className="pr-3 font-mono">{c.hash.slice(0, 16)}…</td>
                    {i >= 3 && (
                      <td
                        className={`font-mono ${c.quebrada ? 'font-bold text-danger' : 'text-success'}`}
                      >
                        {c.quebrada ?? 'resistiu'}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <PainelPassos
        passos={passos}
        indice={i}
        executado={rodada !== null}
        aoProximo={passo}
        aoAnterior={() => despachar({ tipo: 'anterior' })}
        aoIr={(k) => despachar({ tipo: 'ir', indice: k })}
        aoReiniciar={() => despachar({ tipo: 'reiniciar' })}
        aoExecutarTudo={tudo}
        vazio='Use "Próximo passo" para ver o banco vazar e o ataque de dicionário.'
      />

      <FaixaExemplos
        labId="hash"
        codigoAtual={`${senhaDani}\n${comSal ? 'sal' : 'sem'}`}
        aoEscolher={escolher}
        passos={rodada ? 4 : 0}
      />

      {!rodada && (
        <label className="flex flex-col gap-1">
          <span className="font-semibold">
            Previsão: quantas das 4 contas o dicionário vai quebrar?
          </span>
          <input
            value={previsao}
            onChange={(e) => setPrevisao(e.target.value)}
            inputMode="numeric"
            className="min-h-11 w-28 rounded-lg border border-border bg-bg px-3 font-mono"
          />
        </label>
      )}
      {terminou && previu !== '' && (
        <p role="status" className="m-0 rounded-xl border border-border bg-surface p-3">
          Você previu <strong>{previu}</strong>; o dicionário quebrou{' '}
          <strong>{rodada.quebradas}</strong>.{' '}
          {previu === String(rodada.quebradas)
            ? 'Sua previsão estava certa.'
            : 'Releia os passos para ver onde o raciocínio divergiu.'}
        </p>
      )}

      <div className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4">
        <p className="m-0 font-bold">
          Desafio {concluido && <span className="text-success">✓ concluído</span>}
        </p>
        <p className="m-0">
          Deixe o banco mais seguro: ligue o sal (ana e caio não podem ter o mesmo hash) e troque a
          senha da Dani por uma que o dicionário não quebre, com pelo menos 10 caracteres.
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

export default LabHash;
