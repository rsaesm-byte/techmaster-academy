import type { DisciplinaEntrada } from '@/domain/conteudo';

export const projetos: DisciplinaEntrada = {
  id: 'projetos',
  escola: 'F',
  titulo: 'Gestão de Projetos de TI',
  descricao:
    'Como entregar projetos no prazo e no custo: escopo e EAP, caminho crítico, estimativas, valor agregado, Scrum e Kanban, com exercícios em JavaScript.',
  modulos: [
    {
      id: 'projetos.m01',
      titulo: 'Do escopo à entrega',
      descricao:
        'Escopo e EAP, cronograma e caminho crítico, estimativas PERT, controle por valor agregado e métodos ágeis.',
      aulas: [
        'projetos.m01.a01',
        'projetos.m01.a02',
        'projetos.m01.a03',
        'projetos.m01.a04',
        'projetos.m01.a05',
      ],
    },
  ],
};
