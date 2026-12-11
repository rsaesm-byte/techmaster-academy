import { useMemo, useReducer, useState } from 'react';
import { navReducer } from '../motor/estado';
import { FaixaExemplos } from '../passos/FaixaExemplos';
import { PainelPassos } from '../passos/PainelPassos';
import { useDesafioLab } from '../useDesafioLab';
import {
  avaliarDesafio,
  passosInjecao,
  tentarLogin,
  USUARIOS,
  type Modo,
  type ResultadoLogin,
} from './injecaoModelo';

const DICAS = [
  "Conceito: no modo concatenado o texto digitado entra dentro do SQL. Aspas simples (') fecham o texto e deixam você escrever código.",
  'Direção: feche a aspa da senha e acrescente uma condição que seja sempre verdadeira, deixando a última aspa do programa fechar o texto.',
  "Exemplo parcial: x' OR '1'='1 (ou entre como admin com admin'-- e qualquer senha).",
];

export function LabInjecao() {
  const { concluido, marcar } = useDesafioLab('injecao');
  const [usuario, setUsuario] = useState('ana');
  const [senha, setSenha] = useState('ana123');
  const [modo, setModo] = useState<Modo>('concatenado');
  const [previsao, setPrevisao] = useState('');
  const [rodada, setRodada] = useState<ResultadoLogin | null>(null);
  const [nav, despachar] = useReducer(navReducer, { indice: 0, total: 1 });
  const [dicas, setDicas] = useState(0);
  const [veredito, setVeredito] = useState<{ ok: boolean; feedback: string } | null>(null);

  const passos = useMemo(
    () => (rodada ? passosInjecao(rodada, usuario, senha) : []),
    [rodada, usuario, senha],
  );
  const i = nav.indice;
  const terminou = rodada !== null && i === 3;

  function limpar() {
    setRodada(null);
    setVeredito(null);
    despachar({ tipo: 'carregar', total: 1 });
  }
  function preparar() {
    const r = tentarLogin(usuario, senha, modo);
    setRodada(r);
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
  function verificarDesafio() {
    const r = avaliarDesafio(usuario, senha);
    setVeredito(r);
    if (r.ok) marcar();
  }
  function escolher(codigo: string) {
    const [u = '', s = ''] = codigo.split('\n');
    setUsuario(u);
    setSenha(s);
    limpar();
  }

  const previu = previsao.trim();

  return (
    <section aria-label="Injeção de SQL" className="flex flex-col gap-4">
      <p className="m-0 rounded-xl border border-border bg-accent-soft px-3 py-2 text-sm font-semibold">
        Simulação didática — não é um banco de dados real. Os dados são fictícios e ficam só nesta
        página. O objetivo é entender a falha para saber se defender: nunca monte SQL colando texto
        digitado.
      </p>
      <ul className="m-0 flex list-none flex-col gap-1 p-0 text-sm text-muted">
        <li>• Ver como o texto digitado vira código quando a consulta é concatenada.</li>
        <li>• Ver a consulta parametrizada tratar a mesma entrada só como dado.</li>
        <li>• Reconhecer sinais de injeção: aspas, OR, -- e erro de sintaxe.</li>
      </ul>

      <div className="rounded-xl border border-border bg-surface p-3">
        <p className="m-0 mb-1 text-xs font-bold tracking-wide text-muted uppercase">
          Tabela fictícia: usuarios
        </p>
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="text-muted">
              <th className="pr-3">nome</th>
              <th className="pr-3">papel</th>
              <th>senha (só para estudo)</th>
            </tr>
          </thead>
          <tbody>
            {USUARIOS.map((u) => (
              <tr key={u.nome}>
                <td className="pr-3 font-mono">{u.nome}</td>
                <td className="pr-3">{u.papel}</td>
                <td className="font-mono">
                  {u.nome === 'admin' ? '••••••••• (desconhecida)' : u.senha}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="m-0 mt-1 text-xs text-muted">
          Na vida real, senhas nunca ficam em texto puro: ficam como hash.
        </p>
      </div>

      <fieldset className="flex flex-wrap gap-4 rounded-xl border border-border p-3">
        <legend className="px-1 text-sm font-semibold">Como o programa monta a consulta</legend>
        {(
          [
            ['concatenado', 'Concatenada (vulnerável)'],
            ['parametrizado', 'Parametrizada (segura)'],
          ] as const
        ).map(([v, nome]) => (
          <label key={v} className="flex min-h-11 items-center gap-2">
            <input
              type="radio"
              name="modo-sql"
              checked={modo === v}
              onChange={() => {
                setModo(v);
                limpar();
              }}
            />
            {nome}
          </label>
        ))}
      </fieldset>

      {rodada && i >= 1 && (
        <div className="flex flex-col gap-2" data-testid="sql-visao">
          <p
            aria-label="Consulta montada"
            className="m-0 overflow-x-auto rounded-xl bg-text/90 p-3 font-mono text-sm whitespace-pre-wrap text-bg"
          >
            {rodada.modo === 'parametrizado'
              ? rodada.sql
              : rodada.trechos.map((t, k) => (
                  <span
                    key={k}
                    className={
                      t.origem === 'entrada' ? 'rounded bg-danger px-0.5 text-on-primary' : ''
                    }
                  >
                    {t.texto}
                  </span>
                ))}
          </p>
          <p className="m-0 text-xs text-muted">
            {rodada.modo === 'parametrizado'
              ? `Valores enviados à parte: ${rodada.parametros.map((p) => `"${p}"`).join(' e ')}.`
              : 'Em vermelho: o que veio do usuário.'}
          </p>
        </div>
      )}
      {rodada && i >= 2 && (
        <p
          role="status"
          className={`m-0 rounded-xl border p-3 ${rodada.injecao ? 'border-danger bg-danger-soft' : 'border-border bg-surface'}`}
        >
          <strong>{rodada.injecao ? 'Injeção detectada: ' : 'Leitura do banco: '}</strong>
          {rodada.erro ? `erro de sintaxe — ${rodada.erro}.` : rodada.leitura}
        </p>
      )}
      {rodada && i >= 3 && (
        <p
          role="status"
          className={`m-0 rounded-xl border-2 p-3 font-semibold ${rodada.logou ? (rodada.injecao ? 'border-danger bg-danger-soft' : 'border-success bg-success-soft') : 'border-border bg-surface'}`}
        >
          {rodada.logou
            ? `Acesso liberado como ${rodada.logou.nome} (${rodada.logou.papel}). ${rodada.injecao ? 'Isso NÃO deveria acontecer sem a senha!' : ''}`
            : 'Acesso negado.'}{' '}
          Linhas devolvidas: {rodada.linhas.length}.
        </p>
      )}

      <PainelPassos
        passos={passos}
        indice={i}
        executado={rodada !== null}
        aoProximo={passo}
        aoAnterior={() => despachar({ tipo: 'anterior' })}
        aoIr={(k) => despachar({ tipo: 'ir', indice: k })}
        aoReiniciar={() => despachar({ tipo: 'reiniciar' })}
        aoExecutarTudo={tudo}
        vazio='Preencha o formulário e use "Próximo passo" para ver a consulta ser montada.'
      />

      <FaixaExemplos
        labId="injecao"
        codigoAtual={`${usuario}\n${senha}`}
        aoEscolher={escolher}
        passos={rodada ? 4 : 0}
      />

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1 font-semibold">
          Usuário
          <input
            value={usuario}
            maxLength={80}
            onChange={(e) => {
              setUsuario(e.target.value);
              limpar();
            }}
            className="min-h-11 rounded-lg border border-border bg-bg px-3 font-mono font-normal"
          />
        </label>
        <label className="flex flex-col gap-1 font-semibold">
          Senha
          <input
            value={senha}
            maxLength={80}
            onChange={(e) => {
              setSenha(e.target.value);
              limpar();
            }}
            className="min-h-11 rounded-lg border border-border bg-bg px-3 font-mono font-normal"
          />
        </label>
      </div>

      {!rodada && (
        <label className="flex flex-col gap-1">
          <span className="font-semibold">Previsão: quantas linhas a consulta vai devolver?</span>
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
          Você previu <strong>{previu}</strong>; a consulta devolveu{' '}
          <strong>{rodada.linhas.length}</strong>.{' '}
          {previu === String(rodada.linhas.length)
            ? 'Sua previsão estava certa.'
            : 'Releia os passos para ver onde o raciocínio divergiu.'}
        </p>
      )}

      <div className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4">
        <p className="m-0 font-bold">
          Desafio {concluido && <span className="text-success">✓ concluído</span>}
        </p>
        <p className="m-0">
          Entre como <code>admin</code> SEM saber a senha usando a consulta concatenada. A mesma
          entrada precisa ser barrada pela consulta parametrizada.
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={verificarDesafio}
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
      <p className="m-0 text-sm text-muted">
        Modelo conceitual: bancos reais têm muitos recursos além de SELECT/WHERE. Use esse
        conhecimento só para proteger sistemas — em sistemas de terceiros, só com autorização.
      </p>
    </section>
  );
}

export default LabInjecao;
