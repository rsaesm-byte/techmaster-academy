/** Reducer de navegação pelos snapshots. Determinístico: o renderer só lê `indice`. */
export interface NavEstado {
  indice: number;
  total: number;
}

export type NavAcao =
  | { tipo: 'carregar'; total: number }
  | { tipo: 'ir'; indice: number }
  | { tipo: 'proximo' }
  | { tipo: 'anterior' }
  | { tipo: 'fim' }
  | { tipo: 'reiniciar' };

export function navReducer(e: NavEstado, a: NavAcao): NavEstado {
  switch (a.tipo) {
    case 'carregar':
      return { indice: 0, total: a.total };
    case 'ir':
      return { ...e, indice: Math.min(Math.max(a.indice, 0), Math.max(e.total - 1, 0)) };
    case 'proximo':
      return { ...e, indice: Math.min(e.indice + 1, e.total - 1) };
    case 'anterior':
      return { ...e, indice: Math.max(e.indice - 1, 0) };
    case 'fim':
      return { ...e, indice: Math.max(e.total - 1, 0) };
    case 'reiniciar':
      return { ...e, indice: 0 };
  }
}
