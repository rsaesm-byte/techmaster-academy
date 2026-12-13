import type { DisciplinaEntrada } from '@/domain/conteudo';

export const sio: DisciplinaEntrada = {
  id: 'sio',
  escola: 'J',
  titulo: 'Sistemas de Informação nas Organizações',
  descricao:
    'Como a informação move uma empresa: tipos de sistemas, ERP, CRM, BI e processos de negócio, com exercícios em JavaScript.',
  modulos: [
    {
      id: 'sio.m01',
      titulo: 'A empresa como sistema de informação',
      descricao:
        'Níveis e tipos de sistemas, ERP integrado, CRM e funil de vendas, BI e indicadores e processos de negócio com gargalos.',
      aulas: ['sio.m01.a01', 'sio.m01.a02', 'sio.m01.a03', 'sio.m01.a04', 'sio.m01.a05'],
    },
  ],
};
