import type { Resumo } from './resumo';

/**
 * Barra em duas camadas: a clara é o que está concluído, a escura é o que já está dominado.
 * O texto repete os números para quem não enxerga a cor.
 */
export function BarraProgresso({
  rotulo,
  r,
  grande = false,
}: {
  rotulo: string;
  r: Resumo;
  grande?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1">
      <div
        role="progressbar"
        aria-label={rotulo}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={r.pctConcluido}
        aria-valuetext={`${r.pctConcluido}% concluído, ${r.pctDominado}% dominado`}
        className={`relative w-full overflow-hidden rounded-full bg-surface-2 ${grande ? 'h-3' : 'h-2'}`}
      >
        <div
          className="absolute inset-y-0 left-0 bg-success/50"
          style={{ width: `${r.pctConcluido}%` }}
        />
        <div
          className="absolute inset-y-0 left-0 bg-accent"
          style={{ width: `${r.pctDominado}%` }}
        />
      </div>
      <p className={`m-0 text-muted ${grande ? 'text-sm' : 'text-xs'}`}>
        <strong className="text-text">{r.pctConcluido}%</strong> concluído ·{' '}
        <strong className="text-text">{r.pctDominado}%</strong> dominado · {r.concluidas}/{r.total}{' '}
        aulas
      </p>
    </div>
  );
}
