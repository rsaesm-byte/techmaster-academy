import type { DisciplinaEntrada } from '@/domain/conteudo';

export const fastapiApi: DisciplinaEntrada = {
  id: 'fastapi-api',
  escola: 'C',
  titulo: 'APIs com FastAPI',
  descricao:
    'Especialização em desenvolvimento: rotas, parâmetros, validação com Pydantic, códigos de status e testes de API, com a lógica de cada parte construída em Python puro.',
  modulos: [
    {
      id: 'fastapi-api.m01',
      titulo: 'Do pedido à resposta',
      descricao:
        'Como uma API decide a rota, lê parâmetros, valida a entrada, escolhe o código de status e se testa.',
      aulas: [
        'fastapi-api.m01.a01',
        'fastapi-api.m01.a02',
        'fastapi-api.m01.a03',
        'fastapi-api.m01.a04',
        'fastapi-api.m01.a05',
      ],
    },
  ],
};
