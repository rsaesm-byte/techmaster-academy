import type { DisciplinaEntrada } from '@/domain/conteudo';

export const ctfl: DisciplinaEntrada = {
  id: 'ctfl',
  escola: 'F',
  titulo: 'Preparatório CTFL 4.0 (ISTQB)',
  descricao:
    'Treinamento completo para o exame Certified Tester Foundation Level 4.0: fundamentos, ciclo de desenvolvimento, testes estáticos, técnicas de teste, gerenciamento, ferramentas e estratégia de prova.',
  modulos: [
    {
      id: 'ctfl.m01',
      titulo: 'Do programa ao exame',
      descricao:
        'Os seis capítulos do programa, com exercícios de aplicação (K3), pesos oficiais por capítulo e plano de estudo.',
      aulas: [
        'ctfl.m01.a01',
        'ctfl.m01.a02',
        'ctfl.m01.a03',
        'ctfl.m01.a04',
        'ctfl.m01.a05',
        'ctfl.m01.a06',
        'ctfl.m01.a07',
        'ctfl.m01.a08',
      ],
    },
  ],
};
