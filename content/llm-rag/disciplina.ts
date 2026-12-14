import type { DisciplinaEntrada } from '@/domain/conteudo';

export const llmRag: DisciplinaEntrada = {
  id: 'llm-rag',
  escola: 'K',
  titulo: 'LLMs e RAG na prática',
  descricao:
    'Especialização em IA: tokens e janela de contexto, embeddings, chunking, recuperação e montagem do prompt com fontes, construídos à mão em Python.',
  modulos: [
    {
      id: 'llm-rag.m01',
      titulo: 'Do texto à resposta com fontes',
      descricao:
        'Como um assistente com base de conhecimento funciona: caber no contexto, representar significado, dividir documentos, recuperar trechos e pedir citações.',
      aulas: [
        'llm-rag.m01.a01',
        'llm-rag.m01.a02',
        'llm-rag.m01.a03',
        'llm-rag.m01.a04',
        'llm-rag.m01.a05',
      ],
    },
  ],
};
