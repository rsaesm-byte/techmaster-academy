import { associar, completar, mc, montar, ordenar, prever } from '../fundamentos/montar';

export const cz01 = montar({
  id: 'csharp.m01.a01',
  titulo: 'C#: o primeiro programa, .NET e tipos',
  objetivo:
    'Entender o que é o .NET, criar e executar um programa com a CLI dotnet e conhecer os tipos básicos do C#.',
  pre: [],
  min: 30,
  diag: mc(
    'Qual comando cria e executa um projeto de console no .NET?',
    'dotnet new console e depois dotnet run',
    [
      ['javac Programa.cs e depois java Programa', 'Esses comandos são do Java.'],
      ['npm init e depois npm start no terminal', 'Esses comandos são do Node.'],
    ],
    'A CLI dotnet cria, compila e executa projetos.',
    0,
  ),
  simples: {
    titulo: 'Uma plataforma, muitos tipos de app',
    texto:
      '**C#** é uma linguagem moderna, fortemente tipada, que roda sobre o **.NET**. Com ela você cria sites, APIs, apps de desktop, jogos (Unity) e serviços na nuvem.\n\n```\nConsole.WriteLine("Olá, mundo!");\n```\n\nDesde o C# 9 existem as **instruções de nível superior** (top-level statements): o programa simples não precisa de classe nem de `Main`.\n\n**Tipos básicos:**\n- `int`: inteiros.\n- `long`: inteiros grandes.\n- `double` e `decimal`: decimais (use `decimal` para dinheiro).\n- `bool`: verdadeiro ou falso.\n- `char`: um caractere.\n- `string`: texto.\n\n**Variáveis:** `int idade = 20;` ou `var idade = 20;` (o compilador infere o tipo).',
    essencial:
      'C# compila para código intermediário executado pelo .NET. O tipo de cada variável é conhecido em compilação.',
    guiado:
      'Para o seu primeiro projeto:\n1. Instale o SDK do .NET.\n2. dotnet new console -n Ola\n3. cd Ola\n4. dotnet run',
    tecnico:
      'O compilador gera **IL** (linguagem intermediária) que o **CLR** executa, com **JIT** e coleta de lixo. O .NET moderno é multiplataforma (Windows, Linux e macOS). As versões **LTS** são as indicadas para produção. O **NuGet** é o gerenciador de pacotes, e o arquivo `.csproj` descreve o projeto.',
  },
  analogia: {
    titulo: 'Cozinha padronizada',
    texto:
      'O .NET é uma cozinha profissional já equipada: você escreve a receita (C#) e a cozinha cuida de fogão, utensílios e limpeza (CLR, bibliotecas e coleta de lixo).',
    limites: 'Uma cozinha é física; o .NET é software e roda em vários sistemas.',
  },
  demo: {
    titulo: 'Olá e tipos em JS',
    instrucoes:
      'Este navegador executa JavaScript, não C#. O código abaixo é o equivalente em JS ao exemplo em C#.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C#: Console.WriteLine("Olá, mundo!");\nconsole.log("Olá, mundo!");\n// C#: int idade = 20; string nome = "Ana";\nconst idade = 20;\nconst nome = "Ana";\nconsole.log(nome + " tem " + idade + " anos");',
    },
  },
  tecnica: {
    titulo: 'Tipos mais usados',
    texto:
      '- int: inteiros de 32 bits.\n- double: decimais de ponto flutuante.\n- decimal: decimais exatos, ótimos para dinheiro.\n- bool: true ou false.\n- string: texto entre aspas duplas.',
  },
  diagrama: {
    titulo: 'Da escrita à execução',
    nos: [
      { forma: 'inicio', texto: 'Escrever Program.cs' },
      { forma: 'passo', texto: 'O compilador gera IL' },
      { forma: 'passo', texto: 'dotnet run inicia o .NET' },
      { forma: 'fim', texto: 'O CLR executa o programa' },
    ],
    descricao: 'Compila e depois executa.',
  },
  exemplo: {
    titulo: 'Olá, mundo',
    codigo: {
      linguagem: 'csharp',
      fonte:
        'int idade = 20;\nstring nome = "Ana";\nConsole.WriteLine($"{nome} tem {idade} anos");',
    },
    comentarios: [
      { linha: 1, texto: 'Variável inteira.' },
      { linha: 2, texto: 'Variável de texto.' },
      { linha: 3, texto: '$"..." interpola variáveis dentro do texto.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'int a = 5;\nint b = 2;\nConsole.WriteLine(a + b);',
      ['7'],
      'Os dois são inteiros, então a soma é 7.',
      [{ resposta: '52', feedback: 'Sem aspas, + soma números.' }],
      [],
      'csharp',
    ),
    mc(
      'Qual tipo é o mais indicado para valores em dinheiro?',
      'decimal',
      [
        ['double, por ser o mais rápido para qualquer cálculo', 'double tem imprecisão binária.'],
        ['string, para manter as casas decimais intactas', 'string é texto, não número.'],
      ],
      'decimal evita erros de arredondamento binário.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código mostra?',
      'string nome = "Ana";\nConsole.WriteLine($"Oi, {nome}");',
      ['Oi, Ana'],
      'A interpolação troca {nome} pelo valor.',
      [],
      [],
      'csharp',
    ),
    mc(
      'O que o var faz em var x = 10;?',
      'Deixa o compilador inferir o tipo como int',
      [
        [
          'Torna x um tipo dinâmico que muda durante a execução',
          'O tipo continua fixo em compilação.',
        ],
        ['Declara a variável como global em todo o projeto', 'Não muda o escopo.'],
      ],
      'var é inferência, não tipagem dinâmica.',
      2,
    ),
  ],
  desafio: ordenar(
    'Ordene os passos para criar e rodar um programa C#.',
    [
      'Instalar o SDK do .NET',
      'Criar o projeto com dotnet new console',
      'Escrever o código em Program.cs',
      'Executar com dotnet run',
    ],
    'Instalar, criar, escrever e executar.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['SDK', 'Kit para desenvolver em .NET'],
        ['CLR', 'Ambiente que executa o código'],
        ['NuGet', 'Gerenciador de pacotes'],
        ['IL', 'Código intermediário gerado'],
      ],
      'Peças do .NET.',
    ),
    completar(
      'Complete a interpolação de texto.',
      'Console.WriteLine(___"Idade: {idade}");',
      [{ aceitas: ['$'], feedback: 'O $ antes das aspas ativa a interpolação.' }],
      'É um único caractere.',
      'csharp',
    ),
  ],
  explique: {
    enunciado: 'Explique como um programa C# vai do código ao resultado na tela.',
    modelo:
      'Escrevo o código em um arquivo .cs, o compilador gera código intermediário (IL) e o CLR do .NET o executa, usando JIT. O comando dotnet run faz esse caminho em um passo.',
    rubrica: ['Citou o compilador e a IL', 'Citou o CLR do .NET', 'Citou o dotnet run'],
  },
  resumo: [
    'C# roda sobre o .NET.',
    'Tipos são verificados em compilação.',
    'decimal é o tipo para dinheiro.',
    '$"..." interpola variáveis.',
  ],
  cards: [
    ['Plataforma?', '.NET.'],
    ['Criar projeto?', 'dotnet new console.'],
    ['Dinheiro?', 'decimal.'],
    ['Interpolação?', '$"{x}".'],
  ],
  conexoes: {
    disciplinas: [
      'Lógica de Programação: variáveis e tipos.',
      'Fundamentos da Computação: compilação.',
      'Java: linguagem muito parecida.',
    ],
    profissional: 'C# é muito usada em sistemas corporativos, APIs e jogos com Unity.',
  },
});
