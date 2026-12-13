import { Link } from 'react-router';

interface Props {
  posicao: number;
  total: number;
  ocupado: boolean;
  onAnterior: () => void;
  onProxima: () => void;
}

const BOTAO =
  'grid size-11 place-items-center rounded-full border-2 border-white/70 bg-black/30 text-white backdrop-blur-sm hover:bg-white hover:text-slate-900 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-40';

export function SubjectNavigationControls({
  posicao,
  total,
  ocupado,
  onAnterior,
  onProxima,
}: Props) {
  const varias = total > 1;
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        className={BOTAO}
        onClick={onAnterior}
        disabled={!varias}
        aria-label="Matéria anterior"
        aria-disabled={ocupado || undefined}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M15 5l-7 7 7 7" />
        </svg>
      </button>
      <p className="m-0 min-w-16 text-center font-mono text-sm text-white" aria-hidden="true">
        {String(posicao).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </p>
      <button
        type="button"
        className={BOTAO}
        onClick={onProxima}
        disabled={!varias}
        aria-label="Próxima matéria"
        aria-disabled={ocupado || undefined}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>
      <Link
        to="/escolas"
        className="ml-1 text-sm font-semibold text-white underline underline-offset-4 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        Abrir catálogo completo
      </Link>
    </div>
  );
}
