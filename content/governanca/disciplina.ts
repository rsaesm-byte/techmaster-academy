import type { DisciplinaEntrada } from '@/domain/conteudo';

export const governanca: DisciplinaEntrada = {
  id: 'governanca',
  escola: 'J',
  titulo: 'Governança de TI, Riscos e LGPD',
  descricao:
    'Como a TI é organizada e controlada nas empresas: ITIL, COBIT, ISO 27001, gestão de riscos, LGPD e níveis de serviço.',
  modulos: [
    {
      id: 'governanca.m01',
      titulo: 'TI sob controle',
      descricao:
        'ITIL e gestão de serviços, COBIT e ISO 27001, LGPD, matriz de riscos e SLA, com exercícios em JavaScript.',
      aulas: [
        'governanca.m01.a01',
        'governanca.m01.a02',
        'governanca.m01.a03',
        'governanca.m01.a04',
        'governanca.m01.a05',
      ],
    },
  ],
};
