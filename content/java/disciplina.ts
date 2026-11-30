import type { DisciplinaEntrada } from '@/domain/conteudo';

export const java: DisciplinaEntrada = {
  id: 'java',
  escola: 'C',
  titulo: 'Java',
  descricao:
    'Do primeiro programa ao nível profissional: sintaxe, orientação a objetos, coleções, streams, testes, concorrência, JVM e APIs com Spring Boot.',
  modulos: [
    {
      id: 'java.m01',
      titulo: 'Primeiros passos em Java',
      descricao: 'Primeiro programa, tipos e operadores, condicionais, laços e arrays, e métodos.',
      aulas: ['java.m01.a01', 'java.m01.a02', 'java.m01.a03', 'java.m01.a04', 'java.m01.a05'],
    },
    {
      id: 'java.m02',
      titulo: 'Orientação a objetos em Java',
      descricao:
        'Classes, encapsulamento, herança e polimorfismo, interfaces e classes abstratas, enums e records.',
      aulas: ['java.m02.a01', 'java.m02.a02', 'java.m02.a03', 'java.m02.a04', 'java.m02.a05'],
    },
    {
      id: 'java.m03',
      titulo: 'Java intermediário',
      descricao: 'Exceções, coleções, generics, lambdas e streams, strings, datas e Optional.',
      aulas: ['java.m03.a01', 'java.m03.a02', 'java.m03.a03', 'java.m03.a04', 'java.m03.a05'],
    },
    {
      id: 'java.m04',
      titulo: 'Java profissional',
      descricao:
        'Maven e JUnit, concorrência, JVM e memória, APIs com Spring Boot e um projeto final.',
      aulas: ['java.m04.a01', 'java.m04.a02', 'java.m04.a03', 'java.m04.a04', 'java.m04.a05'],
    },
  ],
};
