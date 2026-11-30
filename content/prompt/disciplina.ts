import type { DisciplinaEntrada } from '@/domain/conteudo';

export const promptEng: DisciplinaEntrada = {
  id: 'prompt',
  escola: 'K',
  titulo: 'Engenharia de Prompt',
  descricao:
    'Do primeiro prompt ao nível especialista: clareza, exemplos, raciocínio, saída estruturada, ferramentas, avaliação, segurança e prompts em produção. Vale para Claude, ChatGPT e outros assistentes.',
  modulos: [
    {
      id: 'prompt.m01',
      titulo: 'Fundamentos do prompt',
      descricao: 'O que é um prompt, como é lido e como montar pedidos claros.',
      aulas: [
        'prompt.m01.a01',
        'prompt.m01.a02',
        'prompt.m01.a03',
        'prompt.m01.a04',
        'prompt.m01.a05',
      ],
    },
    {
      id: 'prompt.m02',
      titulo: 'Técnicas essenciais',
      descricao: 'Raciocínio em etapas, cadeias de prompts, papéis, iteração e estrutura.',
      aulas: [
        'prompt.m02.a01',
        'prompt.m02.a02',
        'prompt.m02.a03',
        'prompt.m02.a04',
        'prompt.m02.a05',
      ],
    },
    {
      id: 'prompt.m03',
      titulo: 'Prompts avançados',
      descricao: 'Saída estruturada, RAG, ferramentas e agentes, parâmetros e código.',
      aulas: [
        'prompt.m03.a01',
        'prompt.m03.a02',
        'prompt.m03.a03',
        'prompt.m03.a04',
        'prompt.m03.a05',
      ],
    },
    {
      id: 'prompt.m04',
      titulo: 'Nível especialista',
      descricao: 'Avaliação, segurança, alucinações e vieses, produção e o projeto final.',
      aulas: [
        'prompt.m04.a01',
        'prompt.m04.a02',
        'prompt.m04.a03',
        'prompt.m04.a04',
        'prompt.m04.a05',
      ],
    },
  ],
};
