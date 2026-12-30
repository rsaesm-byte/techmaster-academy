import type { Teoria } from '@/domain/teoria';

/**
 * Páginas de teoria: um arquivo por aula em content/teoria/<disciplina>/<idDaAula>.ts,
 * carregado só quando a pessoa abre a teoria (cada arquivo vira um pedaço separado no build).
 */
const arquivos = import.meta.glob<{ default: Teoria }>('../../content/teoria/*/*.ts');

const porAula = new Map<string, () => Promise<{ default: Teoria }>>();
for (const [caminho, carregar] of Object.entries(arquivos)) {
  const nome = caminho.split('/').pop()?.replace(/\.ts$/, '') ?? '';
  porAula.set(nome, carregar);
}

export const aulasComTeoria = (): string[] => [...porAula.keys()];
export const temTeoria = (aulaId: string): boolean => porAula.has(aulaId);

export async function carregarTeoria(aulaId: string): Promise<Teoria | null> {
  const carregar = porAula.get(aulaId);
  return carregar ? (await carregar()).default : null;
}
