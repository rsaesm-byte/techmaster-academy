import type { DisciplinaEntrada } from '@/domain/conteudo';

export const estruturas: DisciplinaEntrada = {
  id: 'estruturas',
  escola: 'B',
  titulo: 'Estruturas de Dados e Algoritmos',
  descricao:
    'Como guardar e achar dados com eficiência: custo de um algoritmo, pilhas, filas, listas ligadas, árvores e tabelas hash.',
  modulos: [
    {
      id: 'estruturas.m01',
      titulo: 'Guardar e achar dados',
      descricao:
        'Complexidade (Big-O), pilha e fila, lista ligada, árvore binária de busca e tabela hash, com JavaScript.',
      aulas: [
        'estruturas.m01.a01',
        'estruturas.m01.a02',
        'estruturas.m01.a03',
        'estruturas.m01.a04',
        'estruturas.m01.a05',
      ],
    },
  ],
};
