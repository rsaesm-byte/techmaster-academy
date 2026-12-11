/**
 * Contratos do motor de laboratórios (Prompt Master v2, seção 06).
 * A lógica didática vive aqui; o renderer (2D ou 3D) apenas representa o Snapshot.
 */

export type Valor = number | string | boolean;

export interface VariavelEstado {
  nome: string;
  tipo: 'int';
  valor: number;
  /** Verdadeiro se esta variável foi escrita no passo atual (para realçar). */
  alteradaAgora: boolean;
}

/** Evento semântico produzido pelo runtime a cada comando executado. */
export interface Evento {
  tipo:
    | 'declarar'
    | 'atribuir'
    | 'imprimir'
    | 'condicao'
    | 'iniciar'
    | 'incrementar'
    | 'chamar'
    | 'retornar'
    | 'lancar'
    | 'capturar';
  passo: number;
  linhaFonte: number;
  nome?: string;
  valor: Valor;
  /** Variáveis lidas para calcular o valor (dependências). */
  leituras: string[];
}

/** Decisão (if / else if / else) em andamento ou já resolvida. */
export interface Decisao {
  /** Um rótulo por ramo: "se (nota >= 60)", "senão". */
  rotulos: string[];
  /** Índice do ramo executado, ou null enquanto ainda se testa. */
  escolhido: number | null;
  /** Condição que acabou de ser testada, com os valores já trocados. */
  condicao: string;
  resultado: boolean | null;
}

export interface Laco {
  fase: 'inicio' | 'condicao' | 'corpo' | 'incremento' | 'fim';
  condicao: string;
  /** Quantas vezes o corpo já executou (neste laço). */
  voltas: number;
}

/** Referência (variável de objeto): vive na "pilha" e aponta para um objeto do "heap". */
export interface ReferenciaEstado {
  nome: string;
  classe: string;
  /** id do objeto apontado; null = null. */
  alvo: number | null;
  alteradaAgora: boolean;
}

export interface CampoEstado {
  nome: string;
  tipo: string;
  valor: Valor | null;
  alteradoAgora: boolean;
}

/** Despacho dinâmico de um método em andamento. */
export interface ChamadaEstado {
  ref: string;
  estatico: string;
  real: string;
  metodo: string;
  /** Classe cujo corpo está executando agora. */
  definidoEm: string;
  /** Hierarquia do objeto real, da classe dele até a raiz. */
  cadeia: string[];
}

export interface ObjetoEstado {
  id: number;
  classe: string;
  campos: CampoEstado[];
  criadoAgora: boolean;
  /** Classe real e ancestrais (só nos labs de objetos). */
  cadeia?: string[];
  /** Nenhuma variável aponta para este objeto: candidato à coleta de lixo. */
  inalcancavel?: boolean;
}

export interface QuadroEstado {
  nome: string;
  args: string;
  vars: { nome: string; valor: number }[];
  retorno: number | null;
  ativo: boolean;
}

export interface ArrayEstado {
  nome: string;
  valores: number[];
  /** Posições lidas neste passo. */
  lidos: number[];
  /** Posição escrita neste passo. */
  escrito: number | null;
  novo: boolean;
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
  decisao: Decisao | null;
  laco: Laco | null;
  /** Total de voltas de laço executadas até aqui (alimenta a esteira). */
  iteracoes: number;
  /** Só nos labs de objetos. */
  arrays?: ArrayEstado[];
  /** Pilha de chamadas (base primeiro); só quando o código declara métodos. */
  pilha?: QuadroEstado[];
  /** Exceção em andamento (lançada, subindo a pilha ou capturada). */
  excecao?: { tipo: string; mensagem: string; fase: 'lancada' | 'subindo' | 'capturada' };
  refs?: ReferenciaEstado[];
  chamada?: ChamadaEstado;
  heap?: ObjetoEstado[];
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

export interface ContextoVerificacao {
  fonte: string;
  final: Snapshot;
  todos: Snapshot[];
  /** Roda outro código no mesmo modelo (para testar casos de fronteira). */
  rodar: (fonte: string) => ResultadoExecucao;
}

export interface Desafio {
  id: string;
  meta: string;
  /** Dicas progressivas: conceito, direção e exemplo parcial. */
  dicas: [string, string, string];
  /** Predicado seguro (nunca avalia texto do aluno como código do navegador). */
  verificar: (ctx: ContextoVerificacao) => { ok: boolean; feedback: string };
}

export interface LabDefinicao {
  id: string;
  schemaVersion: 1;
  /** Qual cena representa este laboratório. */
  cena:
    'memoria' | 'condicional' | 'esteira' | 'objetos' | 'array' | 'pilha' | 'excecao' | 'heranca';
  /** Interpretador próprio do laboratório (padrão: o modelo Java de variáveis/fluxo). */
  motor?: (fonte: string) => ResultadoExecucao;
  titulo: string;
  objetivos: string[];
  codigoInicial: string;
  desafio: Desafio;
  /** Pergunta de previsão antes de executar. */
  previsao: { pergunta: string; esperado: (snaps: Snapshot[]) => string };
}
