import type { DisciplinaEntrada } from '@/domain/conteudo';

export const requisitos: DisciplinaEntrada = {
  id: 'requisitos',
  escola: 'M',
  titulo: 'Engenharia de Requisitos',
  descricao:
    'Como descobrir, escrever, priorizar e gerenciar requisitos: elicitação, boas práticas de escrita, histórias de usuário, critérios de aceite e controle de mudanças.',
  modulos: [
    {
      id: 'requisitos.m01',
      titulo: 'Do levantamento à gestão de mudanças',
      descricao:
        'Tipos de requisito, elicitação, escrita, histórias de usuário, priorização e rastreabilidade.',
      aulas: [
        'requisitos.m01.a01',
        'requisitos.m01.a02',
        'requisitos.m01.a03',
        'requisitos.m01.a04',
        'requisitos.m01.a05',
      ],
    },
  ],
};
