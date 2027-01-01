import type { DisciplinaEntrada } from '@/domain/conteudo';

export const devops: DisciplinaEntrada = {
  id: 'devops',
  escola: 'M',
  titulo: 'Práticas em Desenvolvimento e Operação (DevOps)',
  descricao:
    'Cultura DevOps, integração e entrega contínuas, contêineres, infraestrutura como código, monitoramento e segurança no fluxo de entrega.',
  modulos: [
    {
      id: 'devops.m01',
      titulo: 'Do código à produção',
      descricao:
        'Ciclo DevOps, pipelines de CI/CD, estratégias de implantação, contêineres, infraestrutura como código e observabilidade.',
      aulas: [
        'devops.m01.a01',
        'devops.m01.a02',
        'devops.m01.a03',
        'devops.m01.a04',
        'devops.m01.a05',
      ],
    },
  ],
};
