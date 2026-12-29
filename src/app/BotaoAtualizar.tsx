import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { lerPendente, ouvirPendente } from '@/app/avisoStore';
import { APP_BUILD, formatarVersao, versaoPublicada, haVersaoNova } from '@/app/versao';
import { verificarAtualizacao, type ResultadoAtualizacao } from '@/app/offline';

const MENSAGENS: Record<ResultadoAtualizacao, string> = {
  aplicando: 'Versão nova encontrada. Atualizando…',
  atual: 'Você já está na versão mais recente.',
  'sem-conexao': 'Sem conexão. Tente de novo quando estiver online.',
};

/** Procura uma versão nova do app e a aplica, sem precisar limpar o navegador. */
export function BotaoAtualizar({ compacto = false }: { compacto?: boolean }) {
  const [buscando, setBuscando] = useState(false);
  const [resultado, setResultado] = useState<ResultadoAtualizacao | null>(null);
  const pendente = useSyncExternalStore(ouvirPendente, lerPendente, () => null);
  const [dica, setDica] = useState<string | null>(null);
  const temporizador = useRef(0);
  useEffect(() => () => window.clearTimeout(temporizador.current), []);

  /** Parar o mouse 2 s sobre o botão mostra a versão instalada e se há uma nova. */
  function aoEntrar(e: React.PointerEvent) {
    if (e.pointerType !== 'mouse') return;
    window.clearTimeout(temporizador.current);
    temporizador.current = window.setTimeout(() => {
      setDica('Procurando atualização…');
      void versaoPublicada().then((v) =>
        setDica(
          v === null
            ? 'Não consegui verificar agora.'
            : haVersaoNova(v)
              ? `⬆ Nova versão disponível (${formatarVersao(v)}). Clique para atualizar.`
              : '✓ Você está na versão mais recente.',
        ),
      );
    }, 2000);
  }
  function aoSair() {
    window.clearTimeout(temporizador.current);
    setDica(null);
  }

  async function clicar() {
    setBuscando(true);
    setResultado(null);
    setResultado(await verificarAtualizacao());
    setBuscando(false);
  }

  if (compacto) {
    return (
      <div className="relative">
        <button
          type="button"
          onClick={() => {
            aoSair();
            void clicar();
          }}
          onPointerEnter={aoEntrar}
          onPointerLeave={aoSair}
          disabled={buscando}
          aria-label="Atualizar app"
          className={`${pendente ? 'tem-versao-nova ' : ''}inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-bg text-muted hover:bg-surface-2 hover:text-text disabled:opacity-60`}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={buscando ? 'animate-spin' : ''}
          >
            <path d="M21 12a9 9 0 1 1-3-6.7" />
            <path d="M21 3v6h-6" />
          </svg>
        </button>
        {dica && !resultado && (
          <p className="absolute top-12 right-0 z-40 m-0 w-60 rounded-lg border border-border bg-surface p-2 text-xs shadow-xl">
            <b>Versão instalada:</b>{' '}
            {APP_BUILD === 'dev' ? 'desenvolvimento' : formatarVersao(APP_BUILD, true)}
            <br />
            {dica}
          </p>
        )}
        <p
          aria-live="polite"
          className={
            resultado
              ? 'absolute top-12 right-0 z-40 m-0 w-56 rounded-lg border border-border bg-surface p-2 text-sm shadow-xl'
              : 'sr-only'
          }
        >
          {resultado ? MENSAGENS[resultado] : ''}
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-start gap-1">
      <button
        type="button"
        onClick={() => void clicar()}
        disabled={buscando}
        className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-surface px-4 text-sm font-semibold hover:bg-surface-2 disabled:opacity-60"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={buscando ? 'animate-spin' : ''}
        >
          <path d="M21 12a9 9 0 1 1-3-6.7" />
          <path d="M21 3v6h-6" />
        </svg>
        {buscando ? 'Procurando…' : 'Atualizar app'}
      </button>
      <p role="status" className="m-0 min-h-5 text-sm text-muted">
        {resultado ? MENSAGENS[resultado] : ''}
      </p>
    </div>
  );
}
