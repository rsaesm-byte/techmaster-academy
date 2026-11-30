import type { DisciplinaEntrada } from '@/domain/conteudo';

export const csharp: DisciplinaEntrada = {
  id: 'csharp',
  escola: 'C',
  titulo: 'C#',
  descricao:
    'Do primeiro programa ao nível profissional: sintaxe, orientação a objetos, LINQ, async e await, testes, ASP.NET Core e Entity Framework.',
  modulos: [
    {
      id: 'csharp.m01',
      titulo: 'Primeiros passos em C#',
      descricao:
        '.NET e primeiro programa, variáveis e operadores, condicionais, laços e coleções, e métodos.',
      aulas: [
        'csharp.m01.a01',
        'csharp.m01.a02',
        'csharp.m01.a03',
        'csharp.m01.a04',
        'csharp.m01.a05',
      ],
    },
    {
      id: 'csharp.m02',
      titulo: 'Orientação a objetos em C#',
      descricao:
        'Classes e propriedades, herança e polimorfismo, interfaces, structs, enums e records, e organização do projeto.',
      aulas: [
        'csharp.m02.a01',
        'csharp.m02.a02',
        'csharp.m02.a03',
        'csharp.m02.a04',
        'csharp.m02.a05',
      ],
    },
    {
      id: 'csharp.m03',
      titulo: 'C# intermediário',
      descricao:
        'Exceções, coleções e LINQ, generics, async e await, delegates, eventos e lambdas.',
      aulas: [
        'csharp.m03.a01',
        'csharp.m03.a02',
        'csharp.m03.a03',
        'csharp.m03.a04',
        'csharp.m03.a05',
      ],
    },
    {
      id: 'csharp.m04',
      titulo: 'C# profissional',
      descricao:
        'NuGet e xUnit, Web API com ASP.NET Core, Entity Framework, injeção de dependências e um projeto final.',
      aulas: [
        'csharp.m04.a01',
        'csharp.m04.a02',
        'csharp.m04.a03',
        'csharp.m04.a04',
        'csharp.m04.a05',
      ],
    },
  ],
};
