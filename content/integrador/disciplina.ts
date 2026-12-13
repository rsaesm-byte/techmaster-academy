import type { DisciplinaEntrada } from '@/domain/conteudo';

export const integrador: DisciplinaEntrada = {
  id: 'integrador',
  escola: 'F',
  titulo: 'Projeto Integrador',
  descricao:
    'O fechamento da jornada: escolher um problema real, planejar, construir um MVP, cuidar de qualidade e dados e apresentar o resultado no portfólio.',
  modulos: [
    {
      id: 'integrador.m01',
      titulo: 'Do problema ao portfólio',
      descricao:
        'Escopo e priorização, histórias de usuário, acompanhamento da construção, checklist de qualidade e LGPD, e README e apresentação, com exercícios em JavaScript.',
      aulas: [
        'integrador.m01.a01',
        'integrador.m01.a02',
        'integrador.m01.a03',
        'integrador.m01.a04',
        'integrador.m01.a05',
      ],
    },
  ],
};
