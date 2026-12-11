import { lazy, Suspense, useMemo, useReducer, useState } from 'react';
import { usePrefereMenosMovimento } from '@/ui/usePrefereMenosMovimento';
import { Cena2D } from './Cena2D';
import { navReducer } from './estado';
import { executar as executarFluxo } from './javaModelo';
import { LAB_HERANCA } from './labHeranca';
import { LAB_GC } from './labGC';
import { LAB_INTERFACES } from './labInterfaces';
import { LAB_EXCECOES } from './labExcecoes';
import { LAB_METODOS, LAB_RECURSAO } from './labMetodos';
import { LAB_ARRAYS } from './labArrays';
import { LAB_OBJETOS } from './labObjetos';
import { LAB_CONDICIONAIS } from './labCondicionais';
import { LAB_REPETICOES } from './labRepeticoes';
import { LAB_VARIAVEIS } from './labVariaveis';
import type { LabDefinicao, ResultadoExecucao, Snapshot } from './tipos';

const Cena3D = lazy(() => import('./Cena3D'));

const LABS: Record<string, LabDefinicao> = {
  variaveis: LAB_VARIAVEIS,
  condicionais: LAB_CONDICIONAIS,
  repeticoes: LAB_REPETICOES,
  objetos: LAB_OBJETOS,
  arrays: LAB_ARRAYS,
  metodos: LAB_METODOS,
  recursao: LAB_RECURSAO,
  excecoes: LAB_EXCECOES,
  heranca: LAB_HERANCA,
  interfaces: LAB_INTERFACES,
  gc: LAB_GC,
};

export function temWebGL(): boolean {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') ?? c.getContext('webgl'));
  } catch {
    return false;
  }
}

const ROTULO_ERRO = {
  sintaxe: 'Erro de escrita',
  semantico: 'Erro de lógica',
  limite: 'Fora do que a simulação entende',
} as const;

export function LabJava({ labId }: { labId: string }) {
  const lab = LABS[labId];
  if (!lab) return <p role="alert">Laboratório "{labId}" não encontrado.</p>;
  return <LabJavaConteudo lab={lab} />;
}

function LabJavaConteudo({ lab }: { lab: LabDefinicao }) {
  const executar = lab.motor ?? executarFluxo;
  const [codigo, setCodigo] = useState(lab.codigoInicial);
  const [previsao, setPrevisao] = useState('');
  const [rodada, setRodada] = useState<ResultadoExecucao | null>(null);
  const [nav, despachar] = useReducer(navReducer, { indice: 0, total: 1 });
  const [dicas, setDicas] = useState(0);
  const [veredito, setVeredito] = useState<{ ok: boolean; feedback: string } | null>(null);
  const [concluido, setConcluido] = useState(false);
  const [modo2D, setModo2D] = useState(() => !temWebGL());
  const [aviso3D, setAviso3D] = useState<string | null>(() =>
    temWebGL() ? null : 'WebGL indisponível neste navegador: usando a visualização 2D.',
  );
  const [resetCamera, setResetCamera] = useState(0);
  const [zoom, setZoom] = useState(1);
  const reduzir = usePrefereMenosMovimento();

  const snaps: Snapshot[] = useMemo(
    () => rodada?.snapshots ?? [executar('').snapshots[0] as Snapshot],
    [rodada, executar],
  );
  const atual = snaps[Math.min(nav.indice, snaps.length - 1)] as Snapshot;
  const erro = rodada && !rodada.ok ? rodada.erro : null;
  const terminou = rodada !== null && nav.indice === snaps.length - 1;

  function preparar(): ResultadoExecucao {
    const r = executar(codigo);
    setRodada(r);
    despachar({ tipo: 'carregar', total: r.snapshots.length });
    return r;
  }
  function editar(v: string) {
    setCodigo(v);
    setRodada(null);
    despachar({ tipo: 'carregar', total: 1 });
    setVeredito(null);
  }
  function passo() {
    if (!rodada) {
      const r = preparar();
      if (r.snapshots.length > 1) despachar({ tipo: 'proximo' });
      return;
    }
    despachar({ tipo: 'proximo' });
  }
  function tudo() {
    if (!rodada) preparar();
    despachar({ tipo: 'fim' });
  }
  function verificar() {
    const r = executar(codigo);
    if (!r.ok) {
      setVeredito({
        ok: false,
        feedback: `Antes de verificar, corrija o erro da linha ${r.erro.linha}: ${r.erro.mensagem}`,
      });
      return;
    }
    const final = r.snapshots[r.snapshots.length - 1] as Snapshot;
    const res = lab.desafio.verificar({
      fonte: codigo,
      final,
      todos: r.snapshots,
      rodar: executar,
    });
    setVeredito(res);
    // Conclusão idempotente: só marca uma vez.
    if (res.ok) setConcluido(true);
  }

  const esperado = rodada?.ok ? lab.previsao.esperado(rodada.snapshots) : null;
  const previu = previsao.trim();

  return (
    <section aria-label={lab.titulo} className="flex flex-col gap-4">
      <p className="m-0 rounded-xl border border-border bg-accent-soft px-3 py-2 text-sm font-semibold">
        Simulação didática — não é uma JVM.{' '}
        {lab.cena === 'objetos' ? (
          <>
            Entende classes só com campos, <code>new Classe();</code>, <code>b = a;</code>,{' '}
            <code>a.campo = valor;</code> e <code>System.out.println</code>. Sem métodos nem
            construtores com argumentos.
          </>
        ) : (
          <>
            Entende um subconjunto pequeno de Java: variáveis inteiras (<code>int x = 5;</code>),
            atribuições (<code>x += 1;</code>), <code>System.out.println</code>,{' '}
            <code>if / else</code>, <code>for</code> e <code>while</code>.
          </>
        )}
      </p>

      <ul className="m-0 flex list-none flex-col gap-1 p-0 text-sm text-muted">
        {lab.objetivos.map((o) => (
          <li key={o}>• {o}</li>
        ))}
      </ul>

      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className="min-h-11 rounded-lg border border-border bg-surface px-3 font-semibold"
            aria-pressed={modo2D}
            onClick={() => {
              setModo2D((v) => !v);
              setAviso3D(null);
            }}
            disabled={!temWebGL() && modo2D}
          >
            {modo2D ? 'Ver em 3D' : 'Ver em 2D'}
          </button>
          {!modo2D && (
            <>
              <button
                type="button"
                className="min-h-11 rounded-lg border border-border bg-surface px-3"
                onClick={() => {
                  setZoom(1);
                  setResetCamera((n) => n + 1);
                }}
              >
                Enquadrar
              </button>
              <button
                type="button"
                aria-label="Aproximar"
                className="min-h-11 min-w-11 rounded-lg border border-border bg-surface"
                onClick={() => setZoom((z) => Math.min(2.2, z + 0.3))}
              >
                +
              </button>
              <button
                type="button"
                aria-label="Afastar"
                className="min-h-11 min-w-11 rounded-lg border border-border bg-surface"
                onClick={() => setZoom((z) => Math.max(0.6, z - 0.3))}
              >
                −
              </button>
              <span className="text-sm text-muted">Arraste para girar a cena.</span>
            </>
          )}
        </div>
        {aviso3D && (
          <p role="status" className="m-0 text-sm text-muted">
            {aviso3D}
          </p>
        )}
        {modo2D ? (
          <Cena2D snap={atual} cena={lab.cena} />
        ) : (
          <Suspense
            fallback={
              <p role="status" className="m-0 rounded-2xl border border-border p-6 text-muted">
                Carregando a cena 3D…
              </p>
            }
          >
            <Cena3D
              snap={atual}
              cena={lab.cena}
              reduzirMovimento={reduzir}
              resetCamera={resetCamera}
              zoom={zoom}
              aoFalhar={(m) => {
                setModo2D(true);
                setAviso3D(`${m} Mostrando a visualização 2D.`);
              }}
            />
          </Suspense>
        )}
        <ul className="sr-only" aria-label="Estado da memória">
          {atual.variaveis.map((v) => (
            <li key={v.nome}>
              {v.tipo} {v.nome} vale {v.valor}
              {v.alteradaAgora ? ', escrita agora' : ''}
            </li>
          ))}
        </ul>
      </div>

      <label className="flex flex-col gap-1 font-semibold" htmlFor="lab-codigo">
        Código (edite e execute)
      </label>
      <textarea
        id="lab-codigo"
        spellCheck={false}
        rows={6}
        maxLength={2000}
        value={codigo}
        onChange={(e) => editar(e.target.value)}
        className="w-full rounded-xl border border-border bg-bg p-3 font-mono text-sm"
      />

      {!rodada && (
        <label className="flex flex-col gap-1">
          <span className="font-semibold">Previsão: {lab.previsao.pergunta}</span>
          <input
            inputMode="numeric"
            value={previsao}
            onChange={(e) => setPrevisao(e.target.value)}
            className="min-h-11 w-40 rounded-lg border border-border bg-bg px-3 font-mono"
          />
        </label>
      )}

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={passo}
          disabled={rodada !== null && (terminou || nav.total <= 1)}
          className="min-h-11 rounded-lg bg-primary px-4 font-semibold text-on-primary disabled:opacity-50"
        >
          Próximo passo
        </button>
        <button
          type="button"
          onClick={() => despachar({ tipo: 'anterior' })}
          disabled={nav.indice === 0}
          className="min-h-11 rounded-lg border border-border bg-surface px-4 disabled:opacity-50"
        >
          Voltar um passo
        </button>
        <button
          type="button"
          onClick={tudo}
          disabled={rodada !== null && terminou}
          className="min-h-11 rounded-lg border border-border bg-surface px-4 disabled:opacity-50"
        >
          Executar tudo
        </button>
        <button
          type="button"
          onClick={() => despachar({ tipo: 'reiniciar' })}
          disabled={nav.indice === 0}
          className="min-h-11 rounded-lg border border-border bg-surface px-4 disabled:opacity-50"
        >
          Reiniciar
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <ol
          aria-label="Linhas do programa"
          className="m-0 list-none rounded-xl border border-border bg-surface p-2 font-mono text-sm"
        >
          {codigo.split('\n').map((l, i) => {
            const ativa = atual.linha === i + 1;
            return (
              <li
                key={i}
                aria-current={ativa ? 'step' : undefined}
                className={`flex gap-2 rounded px-2 py-0.5 ${ativa ? 'bg-accent-soft font-bold' : ''}`}
              >
                <span className="w-5 text-right text-muted">{i + 1}</span>
                <span className="whitespace-pre">{l || ' '}</span>
                {ativa && <span aria-hidden="true">◀</span>}
              </li>
            );
          })}
        </ol>
        <div className="flex flex-col gap-2">
          <p aria-live="polite" className="m-0 rounded-xl border border-border bg-primary-soft p-3">
            <strong>
              Passo {atual.passo}
              {nav.total > 1 ? ` de ${nav.total - 1}` : ''}:
            </strong>{' '}
            {atual.explicacao}
          </p>
          <div className="rounded-xl bg-text/90 p-3 font-mono text-sm text-bg" aria-label="Console">
            <div className="text-xs opacity-70">Console</div>
            <div aria-live="polite" className="min-h-6">
              {atual.saida.length === 0 ? '—' : atual.saida.join('\n')}
            </div>
          </div>
        </div>
      </div>

      {erro && nav.indice === snaps.length - 1 && (
        <p
          role="alert"
          className="m-0 rounded-xl border border-danger bg-danger-soft p-3 text-danger"
        >
          <strong>
            {ROTULO_ERRO[erro.tipo]} na linha {erro.linha}:
          </strong>{' '}
          {erro.mensagem}
        </p>
      )}

      {terminou && esperado !== null && previu !== '' && (
        <p role="status" className="m-0 rounded-xl border border-border bg-surface p-3">
          Você previu <strong>{previu}</strong>; o programa mostrou <strong>{esperado}</strong>.{' '}
          {previu === esperado
            ? 'Sua previsão estava certa.'
            : 'Releia os passos para ver onde o raciocínio divergiu.'}
        </p>
      )}

      <div className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4">
        <p className="m-0 font-bold">
          Desafio {concluido && <span className="text-success">✓ concluído</span>}
        </p>
        <p className="m-0">{lab.desafio.meta}</p>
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
            {lab.desafio.dicas.slice(0, dicas).map((d) => (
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
        A memória mostrada é um modelo conceitual, não endereços físicos reais. Mexer na câmera não
        altera o resultado.
      </p>
    </section>
  );
}

export default LabJava;
