/**
 * Contratos do motor de laboratórios (Prompt Master v2, seção 06).
 * A lógica didática vive aqui; o renderer (2D ou 3D) apenas representa o Snapshot.
 */

export type Valor = number | string;

export interface VariavelEstado {
  nome: string;
  tipo: 'int';
  valor: number;
  /** Verdadeiro se esta variável foi escrita no passo atual (para realçar). */
  alteradaAgora: boolean;
}

/** Evento semântico produzido pelo runtime a cada comando executado. */
export interface Evento {
  tipo: 'declarar' | 'atribuir' | 'imprimir';
  passo: number;
  linhaFonte: number;
  nome?: string;
  valor: Valor;
  /** Variáveis lidas para calcular o valor (dependências). */
  leituras: string[];
}

export interface Snapshot {
  /** 0 = antes de executar qualquer linha. */
  passo: number;
  /** Linha (1-based) que acabou de executar; 0 no estado inicial. */
  linha: number;
  variaveis: VariavelEstado[];
  saida: string[];
  evento: Evento | null;
  explicacao: string;
}

export interface ErroLab {
  linha: number;
  mensagem: string;
  /** conceitual = o aluno entendeu algo errado; sintaxe = erro de escrita; limite = a simulação não suporta. */
  tipo: 'sintaxe' | 'semantico' | 'limite';
}

export type ResultadoExecucao =
  | { ok: true; snapshots: Snapshot[] }
  | { ok: false; erro: ErroLab; /** Passos que rodaram antes do erro. */ snapshots: Snapshot[] };

export interface Desafio {
  id: string;
  meta: string;
  /** Dicas progressivas: conceito, direção e exemplo parcial. */
  dicas: [string, string, string];
  /** Predicado seguro sobre o estado final (nunca avalia texto do aluno). */
  verificar: (final: Snapshot, todos: Snapshot[]) => { ok: boolean; feedback: string };
}

export interface LabDefinicao {
  id: string;
  schemaVersion: 1;
  titulo: string;
  objetivos: string[];
  codigoInicial: string;
  desafio: Desafio;
  /** Pergunta de previsão antes de executar. */
  previsao: { pergunta: string; esperado: (snaps: Snapshot[]) => string };
}
