/**
 * Montador de aulas da escola A. As aulas de Fundamentos seguem sempre as mesmas
 * etapas obrigatórias; este arquivo cuida da parte repetitiva (ids, ordem, critério
 * de domínio) para o arquivo de cada aula conter só o conteúdo.
 */
import type { AulaEntrada } from '@/domain/conteudo';

type Etapas = AulaEntrada['etapas'];
type Etapa = Etapas[number];
type Questao = Extract<Etapa, { questoes: unknown[] }>['questoes'][number];
type Q = Omit<Questao, 'id'>;
type Linguagem =
  | 'pseudocodigo'
  | 'javascript'
  | 'python'
  | 'html'
  | 'css'
  | 'java'
  | 'csharp'
  | 'cpp'
  | 'shell'
  | 'powershell';
type Simulacao = Extract<Etapa, { tipo: 'demo' }>['simulacao'];

/** Questão de múltipla escolha: a correta vem primeiro; `pos` (0–2) escolhe onde ela aparece. */
export function mc(
  enunciado: string,
  correta: string,
  erradas: [string, string][],
  explicacao: string,
  pos = 0,
  codigo?: { linguagem: Linguagem; fonte: string },
): Q {
  const alt = [...erradas.map(([texto, feedback]) => ({ texto, feedback }))];
  alt.splice(Math.min(pos, alt.length), 0, { texto: correta, feedback: '' });
  const alternativas = alt.map((a, i) => ({
    id: 'abcdef'.charAt(i),
    texto: a.texto,
    ...(a.feedback ? { feedback: a.feedback } : {}),
  }));
  const id = alternativas.find((a) => a.texto === correta)?.id ?? 'a';
  return {
    tipo: 'multipla-escolha',
    enunciado,
    alternativas,
    correta: id,
    explicacao,
    ...(codigo ? { codigo } : {}),
  } as Q;
}

/** Sinais de que o trecho é código ou pseudocódigo de verdade (e não uma situação em texto). */
const SINAIS_DE_CODIGO =
  /<-|escreva\(|print\(|\bentao\b|\bfaca\b|\bfuncao\b|\bretorne\b|^\s*(LDI|ADD|SUB|JNZ|HALT)\b|^\$ |\binicio\b|\bvar\b|;|\bdef\b|\bfor\b|\bwhile\b/im;

export function prever(
  enunciado: string,
  fonte: string,
  aceitas: string[],
  explicacao: string,
  erros: { resposta: string; feedback: string }[] = [],
  pistas: string[] = [],
  linguagem: Linguagem = 'pseudocodigo',
): Q {
  return {
    tipo: 'prever-saida',
    enunciado,
    codigo: { linguagem, fonte },
    ...(linguagem === 'pseudocodigo' && !SINAIS_DE_CODIGO.test(fonte)
      ? { formato: 'resposta-curta' as const }
      : {}),
    respostasAceitas: aceitas,
    errosComuns: erros,
    pistas,
    explicacao,
  } as Q;
}

export function associar(enunciado: string, pares: [string, string][], explicacao: string): Q {
  return {
    tipo: 'associacao',
    enunciado,
    pares: pares.map(([esquerda, direita], i) => ({ id: `p${i + 1}`, esquerda, direita })),
    explicacao,
  } as Q;
}

export function ordenar(enunciado: string, itens: string[], explicacao: string): Q {
  return {
    tipo: 'ordenacao',
    enunciado,
    itens: itens.map((texto, i) => ({ id: `i${i + 1}`, texto })),
    explicacao,
  } as Q;
}

export function completar(
  enunciado: string,
  fonte: string,
  lacunas: { aceitas: string[]; feedback?: string }[],
  explicacao: string,
  linguagem: Linguagem = 'pseudocodigo',
): Q {
  return {
    tipo: 'completar-codigo',
    enunciado,
    codigo: { linguagem, fonte },
    lacunas,
    explicacao,
  } as Q;
}

/** Exercício de programação em JavaScript, corrigido por casos de teste. */
export function programaJs(
  enunciado: string,
  codigoInicial: string,
  solucao: string,
  funcao: string,
  casos: { argumentos: unknown[]; esperado: unknown }[],
  pistas: string[],
  explicacao: string,
): Q {
  return {
    tipo: 'programa-js',
    enunciado,
    codigoInicial,
    solucao,
    funcao,
    casos,
    pistas,
    explicacao,
  } as Q;
}

/** Desafio de Python: o código roda num interpretador de subconjunto de Python no navegador. */
export function programaPy(
  enunciado: string,
  codigoInicial: string,
  solucao: string,
  funcao: string,
  casos: { argumentos: unknown[]; esperado: unknown }[],
  pistas: string[],
  explicacao: string,
): Q {
  return {
    ...(programaJs(enunciado, codigoInicial, solucao, funcao, casos, pistas, explicacao) as object),
    linguagem: 'python',
  } as unknown as Q;
}

/** Exercício de SQL, corrigido comparando o resultado com o da solução. */
export function consultaSql(
  enunciado: string,
  codigoInicial: string,
  solucao: string,
  pistas: string[],
  explicacao: string,
  ordenada = false,
): Q {
  return {
    tipo: 'consulta-sql',
    enunciado,
    codigoInicial,
    solucao,
    ordenada,
    pistas,
    explicacao,
  } as Q;
}

export interface Spec {
  id: string;
  titulo: string;
  objetivo: string;
  pre: string[];
  min: number;
  diag: Q;
  simples: { titulo: string; texto: string; essencial: string; guiado: string; tecnico: string };
  analogia: { titulo: string; texto: string; limites: string };
  demo: { titulo: string; instrucoes: string; simulacao: Simulacao };
  tecnica: { titulo: string; texto: string };
  diagrama: {
    titulo: string;
    nos: { forma: 'inicio' | 'passo' | 'decisao' | 'fim'; texto: string }[];
    descricao: string;
  };
  exemplo: {
    titulo: string;
    codigo: { linguagem: Linguagem; fonte: string };
    comentarios: { linha: number; texto: string }[];
  };
  /** Aprofundamento opcional: contexto, funcionamento por dentro e casos resolvidos. */
  extra?: { contexto: string; fundamentos: string; casos: string };
  guiado: [Q, Q];
  indep: [Q, Q];
  desafio: Q;
  rec: [Q, Q];
  explique: { enunciado: string; modelo: string; rubrica: string[] };
  resumo: string[];
  cards: [string, string][];
  conexoes: { disciplinas: string[]; profissional: string };
}

const comId = (prefixo: string, qs: Q[]): Questao[] =>
  qs.map((q, i) => ({ ...q, id: `${prefixo}.q${i + 1}` }) as Questao);

export function montar(s: Spec): AulaEntrada {
  const exGuiado = comId('ex-guiado', s.guiado);
  const exIndep = comId('ex-indep', s.indep);
  const desafio = comId('desafio', [s.desafio]);
  const rec = comId('rec', s.rec);
  const aberta: Questao = {
    id: 'rec.explique',
    tipo: 'resposta-aberta',
    enunciado: s.explique.enunciado,
    respostaModelo: s.explique.modelo,
    rubrica: s.explique.rubrica,
    explicacao: 'Explicar com as próprias palavras revela o que ainda não está claro.',
  } as Questao;
  return {
    id: s.id,
    versao: 1,
    status: 'publicada',
    titulo: s.titulo,
    objetivo: s.objetivo,
    preRequisitos: s.pre,
    duracaoMin: s.min,
    etapas: [
      {
        id: 'diag',
        tipo: 'diagnostico',
        titulo: 'Antes de começar: o que você já sabe?',
        questoes: comId('diag', [s.diag]),
      },
      {
        id: 'exp-simples',
        tipo: 'explicacao',
        nivel: 'simples',
        titulo: s.simples.titulo,
        texto: s.simples.texto,
        ...(s.extra ? { maisInfo: s.extra.contexto } : {}),
        porModo: {
          essencial: s.simples.essencial,
          guiado: s.simples.guiado,
          tecnico: s.simples.tecnico,
        },
      },
      { id: 'analogia', tipo: 'analogia', ...s.analogia } as Etapa,
      {
        id: 'demo',
        tipo: 'demo',
        titulo: s.demo.titulo,
        instrucoes: s.demo.instrucoes,
        simulacao: s.demo.simulacao,
      },
      {
        id: 'exp-tecnica',
        tipo: 'explicacao',
        nivel: 'tecnica',
        ...s.tecnica,
        ...(s.extra ? { maisInfo: s.extra.fundamentos } : {}),
      },
      {
        id: 'diagrama',
        tipo: 'diagrama',
        titulo: s.diagrama.titulo,
        nos: s.diagrama.nos,
        descricao: s.diagrama.descricao,
      },
      {
        id: 'exemplo',
        tipo: 'exemplo',
        ...s.exemplo,
        ...(s.extra ? { maisInfo: s.extra.casos } : {}),
      },
      {
        id: 'ex-guiado',
        tipo: 'exercicio',
        modo: 'guiado',
        titulo: 'Exercício guiado',
        questoes: exGuiado,
      },
      {
        id: 'ex-indep',
        tipo: 'exercicio',
        modo: 'independente',
        titulo: 'Agora é com você',
        questoes: exIndep,
      },
      { id: 'desafio', tipo: 'exercicio', modo: 'desafio', titulo: 'Desafio', questoes: desafio },
      {
        id: 'recuperacao',
        tipo: 'recuperacao',
        titulo: 'Sem olhar para cima: responda de memória',
        questoes: [...rec, aberta],
      },
      { id: 'resumo', tipo: 'resumo', pontos: s.resumo },
      {
        id: 'flashcards',
        tipo: 'flashcards',
        cards: s.cards.map(([frente, verso], i) => ({
          id: `${s.id}.fc${i + 1}`,
          frente,
          verso,
        })),
      },
      {
        id: 'conexoes',
        tipo: 'conexoes',
        disciplinas: s.conexoes.disciplinas,
        aplicacaoProfissional: s.conexoes.profissional,
      },
    ],
    criterioDominio: {
      questoes: ['ex-indep.q1', 'ex-indep.q2', 'desafio.q1', 'rec.q1', 'rec.q2'],
      minPercentual: 80,
    },
  };
}
