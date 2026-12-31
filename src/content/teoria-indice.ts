import type { Teoria } from '@/domain/teoria';

/**
 * Índice dos arquivos de teoria (um por aula, em content/teoria/<disciplina>/<idDaAula>.ts).
 * Fica em um pedaço à parte do build, carregado só quando a teoria é aberta ou testada.
 */
const arquivos = import.meta.glob<{ default: Teoria }>('../../content/teoria/*/*.ts');

const porAula = new Map<string, () => Promise<{ default: Teoria }>>();
for (const [caminho, carregar] of Object.entries(arquivos)) {
  const nome = caminho.split('/').pop()?.replace(/\.ts$/, '') ?? '';
  porAula.set(nome, carregar);
}

export const aulasComTeoria = (): string[] => [...porAula.keys()];

export async function carregarArquivo(aulaId: string): Promise<Teoria | null> {
  const carregar = porAula.get(aulaId);
  return carregar ? (await carregar()).default : null;
}
