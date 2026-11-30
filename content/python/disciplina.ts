import type { DisciplinaEntrada } from '@/domain/conteudo';

export const python: DisciplinaEntrada = {
  id: 'python',
  escola: 'C',
  titulo: 'Python',
  descricao:
    'Do primeiro print ao nível profissional: sintaxe, estruturas de dados, classes, geradores, testes, concorrência, pandas, FastAPI e projeto de automação.',
  modulos: [
    {
      id: 'python.m01',
      titulo: 'Primeiros passos em Python',
      descricao:
        'Variáveis e f-strings, condicionais com indentação, listas e laços, funções e dicionários com compreensões.',
      aulas: [
        'python.m01.a01',
        'python.m01.a02',
        'python.m01.a03',
        'python.m01.a04',
        'python.m01.a05',
      ],
    },
    {
      id: 'python.m02',
      titulo: 'Python no dia a dia',
      descricao: 'Textos, tuplas e conjuntos, arquivos, tratamento de erros e módulos com pip.',
      aulas: [
        'python.m02.a01',
        'python.m02.a02',
        'python.m02.a03',
        'python.m02.a04',
        'python.m02.a05',
      ],
    },
    {
      id: 'python.m03',
      titulo: 'Python intermediário',
      descricao:
        'Funções avançadas, compreensões e geradores, classes, herança, dataclasses e biblioteca padrão.',
      aulas: [
        'python.m03.a01',
        'python.m03.a02',
        'python.m03.a03',
        'python.m03.a04',
        'python.m03.a05',
      ],
    },
    {
      id: 'python.m04',
      titulo: 'Python profissional',
      descricao:
        'Decoradores, testes e tipagem, concorrência, pandas e FastAPI, e um projeto final de automação.',
      aulas: [
        'python.m04.a01',
        'python.m04.a02',
        'python.m04.a03',
        'python.m04.a04',
        'python.m04.a05',
      ],
    },
  ],
};
