import { useMemo, useReducer, useState } from 'react';
import { navReducer } from '../motor/estado';
import { FaixaExemplos } from '../passos/FaixaExemplos';
import { PainelPassos } from '../passos/PainelPassos';
import { useDesafioLab } from '../useDesafioLab';
import {
  avaliarDesafioSubredes,
  dividir,
  MAX_LISTADAS,
  passosSubredes,
  PREFIXO_INICIAL,
  REDE_INICIAL,
  REDE_DESAFIO,
  type ResultadoSubredes,
} from './subredesModelo';

const DICAS = [
  'Conceito: cada bit emprestado dobra o número de sub-redes e corta pela metade os endereços de cada uma.',
  `Direção: você precisa de pelo menos 4 sub-redes (2 bits emprestados) e de 50 equipamentos em cada. Parta de ${REDE_DESAFIO}.`,
  'Exemplo: /24 → /26 empresta 2 bits: 4 sub-redes de 64 endereços (62 para equipamentos).',
];

/** 32 bits em 4 grupos: rede original, bits emprestados e bits de equipamento. */
function BarraBits({ r }: { r: ResultadoSubredes }) {
  return (
    <div
      role="img"
      aria-label={`Dos 32 bits: ${r.prefixoOriginal} da rede original, ${r.bitsEmprestados} emprestados para sub-redes e ${32 - r.novoPrefixo} para equipamentos.`}
      className="flex flex-wrap gap-x-2 gap-y-1"
    >
      {[0, 1, 2, 3].map((g) => (
        <div key={g} className="flex gap-px" aria-hidden="true">
          {Array.from({ length: 8 }, (_, k) => {
            const b = g * 8 + k;
            const cls =
              b < r.prefixoOriginal
                ? 'bg-primary text-on-primary'
                : b < r.novoPrefixo
                  ? 'tm-lab-pulso bg-accent text-on-primary'
                  : 'bg-surface-2 text-muted';
            return (
              <span
                key={b}
                className={`flex h-6 w-4 items-center justify-center rounded-sm font-mono text-[10px] sm:h-7 sm:w-5 sm:text-xs ${cls}`}
              >
                {b < r.novoPrefixo ? 1 : 0}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}

export function LabSubredes() {
  const { concluido, marcar } = useDesafioLab('subredes');
  const [rede, setRede] = useState(REDE_INICIAL);
  const [prefixo, setPrefixo] = useState(PREFIXO_INICIAL);
  const [previsao, setPrevisao] = useState('');
  const [rodada, setRodada] = useState<ResultadoSubredes | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [nav, despachar] = useReducer(navReducer, { indice: 0, total: 1 });
  const [dicas, setDicas] = useState(0);
  const [veredito, setVeredito] = useState<{ ok: boolean; feedback: string } | null>(null);

  const passos = useMemo(() => (rodada ? passosSubredes(rodada) : []), [rodada]);
  const i = nav.indice;
  const terminou = rodada !== null && i === 3;

  function limpar() {
    setRodada(null);
    setErro(null);
    setVeredito(null);
    despachar({ tipo: 'carregar', total: 1 });
  }
  function preparar(): boolean {
    const d = dividir(rede, prefixo);
    if (!d.ok) {
      setErro(d.erro);
      return false;
    }
    setErro(null);
    setRodada(d.resultado);
    despachar({ tipo: 'carregar', total: 4 });
    return true;
  }
  function passo() {
    if (!rodada) {
      if (preparar()) despachar({ tipo: 'proximo' });
      return;
    }
    despachar({ tipo: 'proximo' });
  }
  function tudo() {
    if (!rodada && !preparar()) return;
    despachar({ tipo: 'fim' });
  }
  function verificar() {
    const r = avaliarDesafioSubredes(rede, prefixo);
    setVeredito(r);
    if (r.ok) marcar();
  }
  function escolher(codigo: string) {
    const [r = REDE_INICIAL, p = '26'] = codigo.split('\n');
    setRede(r);
    setPrefixo(Number(p));
    limpar();
  }

  const previu = previsao.trim();

  return (
    <section aria-label="Sub-redes" className="flex flex-col gap-4">
      <p className="m-0 rounded-xl border border-border bg-accent-soft px-3 py-2 text-sm font-semibold">
        Simulação didática: só cálculo com números, nenhuma rede real é consultada. Os endereços são
        de exemplo.
      </p>
      <ul className="m-0 flex list-none flex-col gap-1 p-0 text-sm text-muted">
        <li>• Entender o que é o prefixo /N e quantos equipamentos cabem numa rede.</li>
        <li>• Ver como "emprestar" bits divide uma rede em sub-redes iguais.</li>
        <li>• Ver o preço da divisão: mais sub-redes, menos equipamentos em cada.</li>
      </ul>

      <div className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="flex flex-col gap-1 font-semibold">
            Rede (IP/prefixo)
            <input
              value={rede}
              maxLength={20}
              onChange={(e) => {
                setRede(e.target.value);
                limpar();
              }}
              className="min-h-11 rounded-lg border border-border bg-bg px-3 font-mono font-normal"
            />
          </label>
          <label className="flex flex-col gap-1 font-semibold">
            Novo prefixo: /{prefixo}
            <input
              type="range"
              min={9}
              max={30}
              value={prefixo}
              onChange={(e) => {
                setPrefixo(Number(e.target.value));
                limpar();
              }}
              className="min-h-11"
            />
          </label>
        </div>
        {erro && (
          <p role="alert" className="m-0 rounded-lg border border-danger bg-danger-soft p-2">
            {erro}
          </p>
        )}
        {rodada && (
          <>
            <BarraBits r={rodada} />
            <p className="m-0 text-xs text-muted">
              Azul: bits da rede original · laranja: bits emprestados · cinza: bits de equipamentos.
            </p>
          </>
        )}
        {rodada && i >= 3 && (
          <div className="overflow-x-auto">
            <table aria-label="Sub-redes geradas" className="w-full text-left text-sm">
              <thead>
                <tr className="text-muted">
                  <th className="pr-3">#</th>
                  <th className="pr-3">rede</th>
                  <th className="pr-3">equipamentos</th>
                  <th>broadcast</th>
                </tr>
              </thead>
              <tbody>
                {rodada.subredes.map((s) => (
                  <tr key={s.indice} className="tm-lab-entra">
                    <td className="pr-3 font-mono">{s.indice}</td>
                    <td className="pr-3 font-mono">
                      {s.rede}/{rodada.novoPrefixo}
                    </td>
                    <td className="pr-3 font-mono">
                      {s.primeiro} – {s.ultimo}
                    </td>
                    <td className="font-mono">{s.broadcast}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {rodada.quantidade > MAX_LISTADAS && (
              <p className="m-0 mt-1 text-xs text-muted">
                Mostrando {MAX_LISTADAS} de {rodada.quantidade.toLocaleString('pt-BR')}.
              </p>
            )}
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
        vazio='Use "Próximo passo" para ver a rede ser dividida.'
      />

      <FaixaExemplos
        labId="subredes"
        codigoAtual={`${rede}\n${prefixo}`}
        aoEscolher={escolher}
        passos={rodada ? 4 : 0}
      />

      {!rodada && (
        <label className="flex flex-col gap-1">
          <span className="font-semibold">Previsão: quantas sub-redes vão sair?</span>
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
          Você previu <strong>{previu}</strong>; saíram <strong>{rodada.quantidade}</strong>.{' '}
          {previu === String(rodada.quantidade)
            ? 'Sua previsão estava certa.'
            : 'Lembre: 2 elevado ao número de bits emprestados.'}
        </p>
      )}

      <div className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4">
        <p className="m-0 font-bold">
          Desafio {concluido && <span className="text-success">✓ concluído</span>}
        </p>
        <p className="m-0">
          O setor precisa de pelo menos 4 sub-redes dentro de {REDE_DESAFIO}, cada uma com pelo
          menos 50 equipamentos. Escolha o novo prefixo.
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

export default LabSubredes;
