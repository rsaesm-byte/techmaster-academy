import type { DisciplinaEntrada } from '@/domain/conteudo';

export const engsoft: DisciplinaEntrada = {
  id: 'engsoft',
  escola: 'F',
  titulo: 'Engenharia de Software',
  descricao:
    'Do requisito à entrega: métodos ágeis, Git, testes, requisitos, UML, arquitetura, Scrum, estimativas e riscos.',
  modulos: [
    {
      id: 'engsoft.m01',
      titulo: 'Do requisito à entrega',
      descricao:
        'Ciclo de vida e métodos ágeis, versionamento com Git, testes, requisitos e qualidade com CI/CD.',
      aulas: [
        'engsoft.m01.a01',
        'engsoft.m01.a02',
        'engsoft.m01.a03',
        'engsoft.m01.a04',
        'engsoft.m01.a05',
      ],
    },
    {
      id: 'engsoft.m02',
      titulo: 'Análise, projeto e gestão',
      descricao:
        'Casos de uso, diagrama de classes, arquitetura de software, Scrum a fundo, estimativas e riscos.',
      aulas: [
        'engsoft.m02.a01',
        'engsoft.m02.a02',
        'engsoft.m02.a03',
        'engsoft.m02.a04',
        'engsoft.m02.a05',
      ],
    },
  ],
};
