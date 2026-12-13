import type { DisciplinaEntrada } from '@/domain/conteudo';

export const pythonDados: DisciplinaEntrada = {
  id: 'python-dados',
  escola: 'F',
  titulo: 'Python para Dados',
  descricao:
    'Especialização: de listas e dicionários ao NumPy e ao pandas, com filtros, groupby, merge e limpeza, e exercícios corrigidos em Python no navegador.',
  modulos: [
    {
      id: 'python-dados.m01',
      titulo: 'Da lista à tabela',
      descricao:
        'Tabelas em Python puro, arrays e vetorização com NumPy, Series e DataFrame, groupby e merge, e limpeza de valores ausentes.',
      aulas: [
        'python-dados.m01.a01',
        'python-dados.m01.a02',
        'python-dados.m01.a03',
        'python-dados.m01.a04',
        'python-dados.m01.a05',
      ],
    },
  ],
};
