import type { DisciplinaEntrada } from '@/domain/conteudo';

export const cpp: DisciplinaEntrada = {
  id: 'cpp',
  escola: 'C',
  titulo: 'C++',
  descricao:
    'Do primeiro programa ao nível profissional: memória, orientação a objetos, templates, STL, C++ moderno, concorrência, CMake e testes.',
  modulos: [
    {
      id: 'cpp.m01',
      titulo: 'Primeiros passos em C++',
      descricao:
        'Compilação e primeiro programa, operadores e entrada, condicionais, laços e vector, e funções com referências.',
      aulas: ['cpp.m01.a01', 'cpp.m01.a02', 'cpp.m01.a03', 'cpp.m01.a04', 'cpp.m01.a05'],
    },
    {
      id: 'cpp.m02',
      titulo: 'C++ e memória',
      descricao:
        'Ponteiros e memória, classes e construtores, RAII, herança com funções virtuais e sobrecarga de operadores.',
      aulas: ['cpp.m02.a01', 'cpp.m02.a02', 'cpp.m02.a03', 'cpp.m02.a04', 'cpp.m02.a05'],
    },
    {
      id: 'cpp.m03',
      titulo: 'C++ moderno',
      descricao:
        'Templates, STL e algoritmos, iteradores e lambdas, ponteiros inteligentes e semântica de movimento.',
      aulas: ['cpp.m03.a01', 'cpp.m03.a02', 'cpp.m03.a03', 'cpp.m03.a04', 'cpp.m03.a05'],
    },
    {
      id: 'cpp.m04',
      titulo: 'C++ profissional',
      descricao: 'Exceções, concorrência, CMake, testes e sanitizers, e um projeto final.',
      aulas: ['cpp.m04.a01', 'cpp.m04.a02', 'cpp.m04.a03', 'cpp.m04.a04', 'cpp.m04.a05'],
    },
  ],
};
