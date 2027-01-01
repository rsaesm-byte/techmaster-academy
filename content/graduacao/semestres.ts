/**
 * Escola M: Graduação em Sistemas de Informação. Organiza por semestre as disciplinas do curso.
 * A maioria já existe no app (em outras escolas) e só é referenciada aqui; as do 3º semestre que
 * ainda não têm aulas ficam como "planejada" até serem criadas.
 */
export interface DisciplinaDoSemestre {
  nome: string;
  disciplina: string;
  /** Ainda sem aulas no app: aparece na lista, sem link. */
  planejada?: true;
}

export interface Semestre {
  numero: number;
  disciplinas: DisciplinaDoSemestre[];
}

export const GRADUACAO_TITULO = 'Graduação em Sistemas de Informação';

export const SEMESTRES: Semestre[] = [
  {
    numero: 1,
    disciplinas: [
      { nome: 'Linguagem de Programação', disciplina: 'python' },
      { nome: 'Lógica de Programação', disciplina: 'logica' },
      { nome: 'UX & Design Thinking', disciplina: 'ux' },
      { nome: 'Fundamentos de Banco de Dados', disciplina: 'bancos' },
      { nome: 'Soft Skills', disciplina: 'carreira' },
    ],
  },
  {
    numero: 2,
    disciplinas: [
      { nome: 'Linguagem SQL', disciplina: 'sql' },
      { nome: 'Engenharia de Software', disciplina: 'engsoft' },
      { nome: 'Desenvolvimento Web', disciplina: 'web' },
      { nome: 'Programação Orientada a Objetos', disciplina: 'poo' },
      { nome: 'Arquitetura de Redes de Computadores', disciplina: 'redes' },
    ],
  },
  {
    numero: 3,
    disciplinas: [
      {
        nome: 'Desenvolvimento de APIs e Microsserviços',
        disciplina: 'apis-micro',
        planejada: true,
      },
      {
        nome: 'Engenharia de Requisitos',
        disciplina: 'requisitos',
        planejada: true,
      },
      { nome: 'Estrutura de Dados', disciplina: 'estruturas' },
      {
        nome: 'Práticas em Desenvolvimento e Operação - DevOps',
        disciplina: 'devops',
        planejada: true,
      },
      {
        nome: 'Sociedade e Sustentabilidade',
        disciplina: 'sociedade',
        planejada: true,
      },
    ],
  },
];
