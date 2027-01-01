import type { DisciplinaEntrada } from '@/domain/conteudo';

export const apisMicro: DisciplinaEntrada = {
  id: 'apis-micro',
  escola: 'M',
  titulo: 'Desenvolvimento de APIs e Microsserviços',
  descricao:
    'Do REST e HTTP ao desenho de APIs, segurança, microsserviços e resiliência, com exercícios de código corrigidos automaticamente.',
  modulos: [
    {
      id: 'apis-micro.m01',
      titulo: 'APIs e microsserviços',
      descricao:
        'REST, HTTP e JSON, projeto de API, segurança, microsserviços, gateway, contêineres e resiliência.',
      aulas: [
        'apis-micro.m01.a01',
        'apis-micro.m01.a02',
        'apis-micro.m01.a03',
        'apis-micro.m01.a04',
        'apis-micro.m01.a05',
      ],
    },
  ],
};
