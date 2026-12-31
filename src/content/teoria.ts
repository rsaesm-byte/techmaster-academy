import type { Teoria } from '@/domain/teoria';

/**
 * Disciplinas cuja teoria completa já está escrita: TODAS as aulas delas têm página de teoria
 * (o teste confere). Ao terminar uma disciplina nova, acrescente o id aqui.
 * Só esta lista pequena fica no app; os arquivos de teoria carregam sob demanda.
 */
export const DISCIPLINAS_COM_TEORIA: ReadonlySet<string> = new Set([
  'fundamentos',
  'logica',
  'matematica',
  'python',
  'javascript',
  'sql',
  'sio',
  'web',
  'vue',
  'ux',
  'estruturas',
  'bancos',
  'sql-server',
  'poo',
]);

export const temTeoria = (aulaId: string): boolean =>
  DISCIPLINAS_COM_TEORIA.has(aulaId.split('.')[0] ?? '');

export async function carregarTeoria(aulaId: string): Promise<Teoria | null> {
  if (!temTeoria(aulaId)) return null;
  return (await import('@/content/teoria-indice')).carregarArquivo(aulaId);
}
