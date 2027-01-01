/**
 * Jornada de estudo: a ordem recomendada das disciplinas, do começo ao fim.
 * Cada disciplina do catálogo aparece exatamente uma vez (o teste garante).
 */
export type Nivel = 'iniciante' | 'intermediario' | 'avancado';

export interface Etapa {
  nivel: Nivel;
  titulo: string;
  resumo: string;
  /** Ids de disciplina na ordem de estudo recomendada. */
  disciplinas: string[];
}

export const JORNADA: Etapa[] = [
  {
    nivel: 'iniciante',
    titulo: 'Iniciante · o começo',
    resumo:
      'Como o computador funciona, pensar em passos, os primeiros programas, dados e a visão da empresa. Não pede nada além de curiosidade.',
    disciplinas: ['fundamentos', 'logica', 'matematica', 'python', 'javascript', 'sql', 'sio'],
  },
  {
    nivel: 'intermediario',
    titulo: 'Intermediário · o meio',
    resumo:
      'Construir de verdade: web, design, estruturas de dados, bancos, objetos, redes, sistemas e a forma profissional de organizar o trabalho.',
    disciplinas: [
      'web',
      'vue',
      'ux',
      'estruturas',
      'bancos',
      'sql-server',
      'poo',
      'so',
      'redes',
      'engsoft',
      'testes',
      'ctfl',
      'apis-micro',
      'requisitos',
      'github',
      'devops',
      'sociedade',
      'java',
      'csharp',
      'aspnet-legado',
      'nodejs',
      'flutter',
      'suporte',
      'projetos',
      'governanca',
      'analise-dados',
      'python-dados',
      'fastapi-api',
    ],
  },
  {
    nivel: 'avancado',
    titulo: 'Avançado · o fim da jornada',
    resumo:
      'Baixo nível, infraestrutura corporativa, segurança, inteligência artificial o projeto integrador e o passo final para a carreira.',
    disciplinas: [
      'cpp',
      'infra',
      'servcorp',
      'redescorp',
      'ciberseguranca',
      'ia',
      'ml-python',
      'llm-rag',
      'engenharia-dados',
      'prompt',
      'claude',
      'carreira',
      'integrador',
    ],
  },
];

const ROTULO: Record<Nivel, string> = {
  iniciante: 'Iniciante',
  intermediario: 'Intermediário',
  avancado: 'Avançado',
};

export const rotuloNivel = (n: Nivel) => ROTULO[n];

/** Posição (1 a N) da disciplina na jornada inteira, ou undefined se não estiver nela. */
export function posicaoNaJornada(disciplinaId: string): number | undefined {
  const i = JORNADA.flatMap((e) => e.disciplinas).indexOf(disciplinaId);
  return i < 0 ? undefined : i + 1;
}

export function nivelDe(disciplinaId: string): Nivel | undefined {
  return JORNADA.find((e) => e.disciplinas.includes(disciplinaId))?.nivel;
}
