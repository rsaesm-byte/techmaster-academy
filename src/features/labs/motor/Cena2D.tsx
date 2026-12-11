import type { Snapshot } from './tipos';

/** Visualização 2D da memória: a alternativa funcional ao 3D (WebGL indisponível ou preferência). */
export function Cena2D({ snap }: { snap: Snapshot }) {
  return (
    <div className="flex min-h-48 flex-col gap-3 rounded-2xl border border-border bg-bg p-4">
      <p className="m-0 text-sm text-muted">Memória (modelo conceitual, não são endereços reais)</p>
      {snap.variaveis.length === 0 ? (
        <p className="m-0 text-muted">
          Nenhum compartimento ainda. Execute um passo para criar o primeiro.
        </p>
      ) : (
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))] gap-3 p-0">
          {snap.variaveis.map((v) => (
            <li
              key={v.nome}
              className={`flex flex-col items-center gap-1 rounded-xl border-2 p-3 ${
                v.alteradaAgora ? 'border-accent bg-accent-soft' : 'border-border bg-surface'
              }`}
            >
              <span className="font-mono text-sm text-muted">
                {v.tipo} {v.nome}
              </span>
              <span className="font-mono text-3xl font-bold">{v.valor}</span>
              {v.alteradaAgora && <span className="text-xs font-semibold">● escrito agora</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
