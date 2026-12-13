import type { DisciplinaEntrada } from '@/domain/conteudo';

export const mlPython: DisciplinaEntrada = {
  id: 'ml-python',
  escola: 'K',
  titulo: 'Machine Learning com Python',
  descricao:
    'Especialização em IA: regressão linear, gradiente descendente, treino e teste, métricas de classificação e k-means, construídos à mão em Python.',
  modulos: [
    {
      id: 'ml-python.m01',
      titulo: 'Aprendizado de máquina por dentro',
      descricao:
        'Como um modelo aprende: ajustar uma reta, descer o erro, avaliar com honestidade, medir classificadores e agrupar sem rótulos.',
      aulas: [
        'ml-python.m01.a01',
        'ml-python.m01.a02',
        'ml-python.m01.a03',
        'ml-python.m01.a04',
        'ml-python.m01.a05',
      ],
    },
  ],
};
