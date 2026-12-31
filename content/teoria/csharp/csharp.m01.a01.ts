import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'csharp.m01.a01',
  resumo:
    'C#: primeiro programa, plataforma .NET, SDK e runtime, CLR, compilação para IL, top-level statements, tipos de valor e de referência, tipos primitivos, var, convenções de nomes e dotnet CLI.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Uma linguagem moderna sobre o .NET',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**C#** (lê-se "cê-sharp") é uma linguagem **orientada a objetos, de tipagem estática e multiparadigma**, criada pela Microsoft e usada em sistemas corporativos, APIs web, aplicativos desktop, jogos (Unity) e nuvem (Azure). Roda sobre a plataforma **.NET**, que é multiplataforma: Windows, Linux e macOS. O código-fonte (`.cs`) é compilado para uma linguagem intermediária (**IL**) e executado pelo **CLR** (*Common Language Runtime*), que o converte em código de máquina por compilação **JIT**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É a mesma ideia do Java: o IL é um "esperanto" que qualquer máquina com o .NET entende. Quem aprendeu Java reconhece quase tudo; C# só tem **mais açúcar sintático** (propriedades, LINQ, `async/await`, records).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Termo', 'Significado'],
              linhas: [
                ['.NET SDK', 'kit de desenvolvimento: compilador, CLI `dotnet`, templates'],
                ['.NET Runtime', 'o que executa os programas já compilados'],
                ['CLR', 'motor de execução: JIT, coleta de lixo, segurança de tipos'],
                ['BCL', 'biblioteca de classes base (`System`, `System.Collections`...)'],
                ['NuGet', 'gerenciador de pacotes'],
                ['Assembly', 'arquivo compilado (`.dll` ou `.exe`)'],
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'conceitos',
      titulo: 'Conceitos',
      icone: '🧠',
      cor: 'verde',
      secoes: [
        {
          titulo: 'O primeiro programa',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                '// Program.cs - forma moderna (top-level statements)\nConsole.WriteLine("Olá, mundo!");\n\n// forma tradicional, equivalente\nusing System;\n\nnamespace MeuApp;\n\nclass Program\n{\n    static void Main(string[] args)\n    {\n        Console.WriteLine("Olá, mundo!");\n    }\n}',
              legenda:
                'Desde o C# 9, o arquivo pode ter só instruções: o compilador cria o `Main` por você.',
            },
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'dotnet --version               # confere o SDK\ndotnet new console -n MeuApp   # cria um projeto de console\ncd MeuApp\ndotnet run                     # compila e executa\ndotnet build                   # só compila',
              legenda: 'O arquivo `.csproj` descreve o projeto (versão do .NET, pacotes).',
            },
          ],
        },
        {
          titulo: 'Tipos principais',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Descrição', 'Exemplo'],
              linhas: [
                ['`int`', 'inteiro de 32 bits', '`int idade = 25;`'],
                ['`long`', 'inteiro de 64 bits', '`long grande = 9_000_000_000;`'],
                ['`double`', 'decimal binário (64 bits)', '`double altura = 1.75;`'],
                ['`decimal`', 'decimal **exato**, para dinheiro', '`decimal preco = 19.90m;`'],
                ['`float`', 'decimal de 32 bits', '`float f = 3.14f;`'],
                ['`bool`', 'verdadeiro/falso', '`bool ativo = true;`'],
                ['`char`', 'um caractere', "`char letra = 'A';`"],
                ['`string`', 'texto (imutável)', '`string nome = "Ana";`'],
                ['`object`', 'raiz de todos os tipos', '`object o = 42;`'],
              ],
              legenda:
                'Em C# o tipo `decimal` existe justamente para valores monetários: evita os erros de arredondamento do `double`.',
            },
          ],
        },
        {
          titulo: 'Tipos de valor e de referência',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['', 'Tipo de valor', 'Tipo de referência'],
              linhas: [
                [
                  'exemplos',
                  '`int`, `double`, `bool`, `struct`, `enum`',
                  '`string`, `class`, arrays, `object`',
                ],
                ['guarda', 'o **valor** em si', 'uma **referência** para o objeto no heap'],
                ['cópia', 'copia o valor', 'copia a referência (mesmo objeto)'],
                [
                  '`null`',
                  'não aceita (usa-se `int?`)',
                  'aceita (com nulabilidade, o compilador avisa)',
                ],
              ],
              legenda:
                'Convenções: `PascalCase` para classes, métodos e propriedades; `camelCase` para variáveis locais e parâmetros; `_camelCase` para campos privados.',
            },
          ],
        },
      ],
    },
    {
      id: 'pratica',
      titulo: 'Na prática',
      icone: '🔬',
      cor: 'roxo',
      secoes: [
        {
          titulo: 'Um programa com tipos e interpolação',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'string nome = "Ana";\nint idade = 29;\ndecimal salario = 4200.50m;\nbool ativa = true;\nvar cidade = "Sorocaba";                       // var: o compilador infere (string)\n\nConsole.WriteLine($"{nome} tem {idade} anos e mora em {cidade}.");\nConsole.WriteLine($"Salário: {salario:C}");     // formato moeda (conforme a cultura)\nConsole.WriteLine($"Ativa? {ativa}");\nConsole.WriteLine($"Média: {(10 + 7) / 2.0:F1}");   // 1 casa decimal',
              legenda:
                '`$"..."` é a **interpolação de strings**: expressões entre chaves são avaliadas e inseridas no texto.',
            },
          ],
        },
        {
          titulo: 'Nulabilidade',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'int? talvez = null;                 // tipo de valor anulável\nstring? opcional = null;            // referência que PODE ser nula (anotação)\nstring obrigatorio = "texto";       // não deve ser nula\n\nint valor = talvez ?? 0;            // ?? : valor padrão se for null\nint? tamanho = opcional?.Length;    // ?. : só acessa se não for null',
              legenda:
                'Com a nulabilidade ativada (padrão em projetos novos), o compilador avisa quando você pode estar usando `null` por engano.',
            },
          ],
        },
        {
          titulo: 'Roteiro para começar',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Instale o .NET SDK', texto: 'Confira com `dotnet --version`.' },
                {
                  titulo: 'Escolha o editor',
                  texto: 'Visual Studio, VS Code com C# Dev Kit ou JetBrains Rider.',
                },
                { titulo: 'Crie o projeto', texto: '`dotnet new console`.' },
                { titulo: 'Rode e altere', texto: '`dotnet run`; modifique e rode de novo.' },
                {
                  titulo: 'Leia os avisos do compilador',
                  texto: 'Ele aponta nulos, variáveis sem uso e problemas de tipo.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'C# e .NET são muito usados em empresas que trabalham com o ecossistema Microsoft (Windows Server, Azure, SQL Server, Active Directory), em sistemas legados de grande porte (ASP.NET) e em novas APIs em .NET moderno, além de jogos na Unity. Para quem faz suporte e infraestrutura, saber ler um pouco de C# ajuda a entender ferramentas internas, serviços e logs; e, para desenvolvimento, é uma das linguagens com mais vagas corporativas.',
            },
          ],
        },
      ],
    },
    {
      id: 'cuidados',
      titulo: 'Erros e cuidados',
      icone: '⚠️',
      cor: 'vermelho',
      secoes: [
        {
          titulo: 'Armadilhas de iniciante',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer o sufixo `m`** em decimais: `decimal x = 19.90;` não compila (o literal é `double`).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Divisão de inteiros:** `7 / 2` vale `3`. Use `7 / 2.0` ou `(double)`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Usar `double` para dinheiro:** use `decimal`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Maiúsculas e minúsculas importam:** `Console` ≠ `console`; `String` e `string` são equivalentes, mas prefira `string`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer o `;`** ou fechar chaves de menos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ignorar avisos de nulabilidade:** são a causa de muitos `NullReferenceException`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Misturar cultura na formatação:** `{valor:C}` usa a cultura do computador; defina `CultureInfo` quando o resultado importa.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**`var` não é "tipo dinâmico":** o tipo é fixo, só foi inferido na compilação.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um estudante calculava `int media = (nota1 + nota2) / 2;` e obtinha 7 para notas 7 e 8. A correção foi usar `decimal media = (nota1 + nota2) / 2m;`. O mesmo erro aparece em qualquer linguagem de tipagem estática, e o hábito de **testar com valores conhecidos** (7 e 8 devem dar 7,5) o revela imediatamente.',
            },
          ],
        },
        {
          titulo: 'Por dentro: IL, JIT e AOT',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ao compilar, o C# gera **IL** (*Intermediate Language*) dentro de um assembly. Na primeira execução de cada método, o **JIT** o traduz para código nativo da máquina e o guarda; métodos muito usados podem ser recompilados com mais otimização (compilação em camadas). Para cenários que exigem inicialização rápida (contêineres, funções sob demanda), o .NET também oferece **compilação antecipada (Native AOT)**, que gera um executável nativo sem precisar do JIT, com menos flexibilidade (por exemplo, restrições a reflexão). A coleta de lixo gerenciada cuida da memória, como na JVM.',
            },
          ],
        },
      ],
    },
    {
      id: 'revisao',
      titulo: 'Resumo e revisão',
      icone: '🧰',
      cor: 'ciano',
      secoes: [
        {
          titulo: 'Cola de estudo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Assunto', 'O que lembrar'],
              linhas: [
                ['.NET / CLR', 'plataforma e motor de execução'],
                ['`dotnet run`', 'compila e executa'],
                ['`decimal`', 'para dinheiro'],
                ['`$"..."`', 'interpolação'],
                ['`?` e `??`', 'anulável e valor padrão'],
                ['Tipos', 'valor (cópia) e referência (aponta)'],
              ],
            },
          ],
        },
        {
          titulo: 'Autoteste',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Pergunta', 'Resposta'],
              linhas: [
                ['O que é o CLR?', 'o motor que executa o IL, com JIT e coleta de lixo'],
                ['Qual tipo usar para dinheiro?', '`decimal`'],
                ['O que faz `$"{nome}"`?', 'interpola o valor da variável no texto'],
                [
                  'Qual a diferença entre tipo de valor e de referência?',
                  'valor copia o dado; referência copia o endereço do objeto',
                ],
                ['O que significa `int?`', 'um inteiro que também pode ser `null`'],
              ],
            },
          ],
        },
        {
          titulo: 'Para continuar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Faça os exercícios e os desafios da aula.',
                'Próxima aula: **Variáveis, operadores e entrada de dados**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
