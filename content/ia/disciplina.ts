import type { DisciplinaEntrada } from '@/domain/conteudo';

export const ia: DisciplinaEntrada = {
  id: 'ia',
  escola: 'K',
  titulo: 'Inteligência Artificial',
  descricao:
    'Da base da IA (aprendizado de máquina, redes neurais, IA generativa) ao uso profissional de assistentes como Claude e ChatGPT, com privacidade, ética e um plano de adoção.',
  modulos: [
    {
      id: 'ia.m01',
      titulo: 'IA na prática',
      descricao:
        'De regras a dados, classificação por vizinhança, métricas de avaliação, o neurônio artificial e os modelos de linguagem.',
      aulas: ['ia.m01.a01', 'ia.m01.a02', 'ia.m01.a03', 'ia.m01.a04', 'ia.m01.a05'],
    },
    {
      id: 'ia.m02',
      titulo: 'Assistentes de IA na prática',
      descricao:
        'Claude e ChatGPT lado a lado: modos, arquivos, pesquisa, estudo, projetos e memória.',
      aulas: ['ia.m02.a01', 'ia.m02.a02', 'ia.m02.a03', 'ia.m02.a04', 'ia.m02.a05'],
    },
    {
      id: 'ia.m03',
      titulo: 'IA no trabalho e nos estudos',
      descricao: 'Escrita, análise de dados, programação, automações e assistentes personalizados.',
      aulas: ['ia.m03.a01', 'ia.m03.a02', 'ia.m03.a03', 'ia.m03.a04', 'ia.m03.a05'],
    },
    {
      id: 'ia.m04',
      titulo: 'IA responsável e avançada',
      descricao:
        'LLMs por dentro, RAG, fine-tuning e agentes, LGPD, ética e projeto final de adoção.',
      aulas: ['ia.m04.a01', 'ia.m04.a02', 'ia.m04.a03', 'ia.m04.a04', 'ia.m04.a05'],
    },
  ],
};
