import type { DisciplinaEntrada } from '@/domain/conteudo';

export const sociedade: DisciplinaEntrada = {
  id: 'sociedade',
  escola: 'M',
  titulo: 'Sociedade e Sustentabilidade',
  descricao:
    'Tecnologia e sociedade, inclusão digital, desenvolvimento sustentável e ODS, TI verde, ética e LGPD, acessibilidade e o futuro do trabalho.',
  modulos: [
    {
      id: 'sociedade.m01',
      titulo: 'Tecnologia com responsabilidade',
      descricao:
        'Impactos sociais e ambientais da tecnologia, ESG, descarte de equipamentos, privacidade e acessibilidade.',
      aulas: [
        'sociedade.m01.a01',
        'sociedade.m01.a02',
        'sociedade.m01.a03',
        'sociedade.m01.a04',
        'sociedade.m01.a05',
      ],
    },
  ],
};
