import type { DisciplinaEntrada } from '@/domain/conteudo';

export const matematica: DisciplinaEntrada = {
  id: 'matematica',
  escola: 'K',
  titulo: 'Matemática e Estatística para Computação e IA',
  descricao:
    'A base que sustenta dados e IA: estatística descritiva, probabilidade, vetores, matrizes e gradiente descendente, sempre calculados em JavaScript.',
  modulos: [
    {
      id: 'matematica.m01',
      titulo: 'Números que sustentam a IA',
      descricao:
        'Média, mediana e desvio; probabilidade e Bayes; vetores e similaridade; matrizes; derivada e gradiente descendente.',
      aulas: [
        'matematica.m01.a01',
        'matematica.m01.a02',
        'matematica.m01.a03',
        'matematica.m01.a04',
        'matematica.m01.a05',
      ],
    },
  ],
};
