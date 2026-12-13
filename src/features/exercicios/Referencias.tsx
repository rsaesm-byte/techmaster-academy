import { catalogo } from '@/content';

interface Ref {
  rotulo: string;
  titulo: string;
  href: string;
}

/** Reúne onde o aluno pode rever a base do exercício: aulas de pré-requisito e termos do glossário. */
function referenciasDe(aulaId: string | undefined): Ref[] {
  const aula = aulaId ? catalogo.aulas.get(aulaId) : undefined;
  if (!aulaId || !aula) return [];
  const refs: Ref[] = [];
  const naPropriaAula = window.location.hash.includes(`/aula/${aulaId}`);
  if (!naPropriaAula) {
    refs.push({ rotulo: 'Esta aula', titulo: aula.titulo, href: `#/aula/${aulaId}` });
  }
  let previas = aula.preRequisitos.filter((id) => catalogo.aulas.has(id));
  if (previas.length === 0) {
    const onde = catalogo.localizar(aulaId);
    const anterior = onde && onde.indice > 0 ? onde.modulo.aulas[onde.indice - 1] : undefined;
    if (anterior) previas = [anterior];
  }
  for (const id of previas.slice(0, 4)) {
    const a = catalogo.aulas.get(id);
    if (a) refs.push({ rotulo: 'Base', titulo: a.titulo, href: `#/aula/${id}` });
  }
  for (const t of catalogo.glossario.filter((x) => x.aulas.includes(aulaId)).slice(0, 4)) {
    refs.push({ rotulo: 'Termo', titulo: t.termo, href: `#/glossario#${t.id}` });
  }
  return refs;
}

/** "Não lembro / não aprendi": links para a aula que explica a base do exercício. */
export function Referencias({ aulaId }: { aulaId?: string | undefined }) {
  const refs = referenciasDe(aulaId);
  if (refs.length === 0) return null;
  return (
    <details className="rounded-xl border border-border bg-surface px-4 py-3 text-[15px]">
      <summary className="min-h-6 cursor-pointer font-semibold text-primary">
        Não lembro ou ainda não aprendi isto
      </summary>
      <p className="mt-2 mb-2 text-muted">
        Revise a base e volte para tentar de novo. Nada do que você fizer aqui se perde.
      </p>
      <ul className="m-0 flex list-none flex-col gap-2 p-0">
        {refs.map((r) => (
          <li key={r.href} className="flex flex-wrap items-baseline gap-2">
            <span className="rounded-md bg-surface-2 px-2 py-0.5 text-xs font-bold text-muted uppercase">
              {r.rotulo}
            </span>
            <a href={r.href} className="font-semibold">
              {r.titulo}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
