/**
 * Teoria completa de uma aula: uma página própria, dividida em abas (cada uma com sua cor),
 * seções e blocos. O texto aceita só **negrito** e `código` (nunca HTML).
 */
import type { Codigo } from '@/domain/conteudo';

export type CorAba = 'azul' | 'verde' | 'ambar' | 'rosa' | 'roxo' | 'ciano' | 'vermelho';
export type VarianteDestaque = 'ideia' | 'atencao' | 'dica' | 'exemplo' | 'erro' | 'curiosidade';

export type BlocoTeoria =
  | { tipo: 'texto'; texto: string }
  | { tipo: 'lista'; itens: string[]; ordenada?: boolean }
  | { tipo: 'destaque'; variante: VarianteDestaque; titulo?: string; texto: string }
  | { tipo: 'tabela'; cabecalho: string[]; linhas: string[][]; legenda?: string }
  | { tipo: 'codigo'; linguagem: Codigo['linguagem']; fonte: string; legenda?: string }
  | { tipo: 'passos'; itens: { titulo: string; texto: string }[] }
  | { tipo: 'conceitos'; itens: { termo: string; texto: string }[] };

export interface SecaoTeoria {
  titulo: string;
  blocos: BlocoTeoria[];
}

export interface AbaTeoria {
  id: string;
  titulo: string;
  icone: string;
  cor: CorAba;
  secoes: SecaoTeoria[];
}

export interface Teoria {
  aulaId: string;
  /** Uma frase: do que trata esta página. */
  resumo: string;
  abas: AbaTeoria[];
}
