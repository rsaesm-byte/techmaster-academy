import type { DisciplinaEntrada } from '@/domain/conteudo';

export const carreira: DisciplinaEntrada = {
  id: 'carreira',
  escola: 'F',
  titulo: 'Empreendedorismo, Ética e Carreira em TI',
  descricao:
    'Como transformar conhecimento em trabalho e negócio com responsabilidade: modelo de negócio, ponto de equilíbrio, MVP, ética e licenças, e precificação de serviços.',
  modulos: [
    {
      id: 'carreira.m01',
      titulo: 'Do conhecimento ao trabalho',
      descricao:
        'Modelo de negócio, números do negócio, validação de ideias, ética profissional e licenças, e carreira com precificação, com exercícios em JavaScript.',
      aulas: [
        'carreira.m01.a01',
        'carreira.m01.a02',
        'carreira.m01.a03',
        'carreira.m01.a04',
        'carreira.m01.a05',
      ],
    },
  ],
};
