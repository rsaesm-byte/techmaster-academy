import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'csharp.m02.a05',
  resumo:
    'C#: namespaces, using, file-scoped namespaces, organização de projetos e soluções, classes estáticas, métodos de extensão, partial, internal, assemblies, global usings e estrutura de pastas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Organização que escala',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'À medida que os projetos crescem, a **organização** vira tão importante quanto o código. **Namespaces** agrupam tipos por assunto e evitam conflitos de nomes; **projetos** e **soluções** separam responsabilidades; **classes estáticas** e **métodos de extensão** oferecem utilitários sem criar objetos. Uma boa estrutura permite que qualquer pessoa ache as coisas sem perguntar.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Namespaces são **pastas e prateleiras de um armazém**: dois produtos podem se chamar "Cabo", mas um está na seção Elétrica e outro na Informática; o endereço completo evita confusão.',
            },
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'namespace Empresa.Chamados.Dominio;          // file-scoped (C# 10): vale para o arquivo todo\n\npublic class Chamado { }\n\n// em outro arquivo\nusing Empresa.Chamados.Dominio;             // traz os tipos para uso sem prefixo\nvar c = new Chamado();',
              legenda: 'O nome do namespace costuma seguir **Empresa.Produto.Camada**.',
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
          titulo: 'Estrutura: solução, projetos e assemblies',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Empresa.Chamados.sln                  (solução: agrupa os projetos)\n ├── src/\n │    ├── Empresa.Chamados.Dominio/    (regras, entidades)        -> .dll\n │    ├── Empresa.Chamados.Aplicacao/  (casos de uso, serviços)   -> .dll\n │    ├── Empresa.Chamados.Infra/      (banco, e-mail)            -> .dll\n │    └── Empresa.Chamados.Api/        (ASP.NET Core)             -> executável\n └── tests/\n      └── Empresa.Chamados.Testes/     (xUnit)',
              legenda:
                'Cada projeto vira um **assembly**; as referências entre projetos definem quem pode usar quem.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'Detalhe'],
              linhas: [
                ['`.sln`', 'arquivo de solução (conjunto de projetos)'],
                ['`.csproj`', 'arquivo de projeto: versão do .NET, pacotes, referências'],
                ['assembly', '`.dll` ou `.exe` resultante da compilação'],
                ['`internal`', 'visível só dentro do assembly'],
                ['`global using`', '`using` válido para o projeto todo'],
                ['`ImplicitUsings`', 'conjunto de `using` comuns já incluídos'],
              ],
            },
          ],
        },
        {
          titulo: 'Classes estáticas e métodos de extensão',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public static class Texto\n{\n    public static string Resumir(this string s, int max)       // método de extensão (this)\n        => s.Length <= max ? s : s[..max] + "...";\n\n    public static bool EhEmail(this string s)\n        => s.Contains(\'@\') && s.Contains(\'.\');\n}\n\nstring t = "Chamado sobre lentidão na rede do 3º andar";\nConsole.WriteLine(t.Resumir(15));          // "Chamado sobre l..."\nConsole.WriteLine("a@b.com".EhEmail());',
              legenda:
                'Métodos de extensão **parecem** métodos do tipo, mas são estáticos, e funcionam com `using` do namespace.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Recurso', 'Para quê'],
              linhas: [
                ['classe `static`', 'utilitários sem estado; não instanciável'],
                ['método de extensão', 'acrescentar operações a tipos que você não controla'],
                ['`partial`', 'dividir uma classe em vários arquivos (código gerado + seu código)'],
                ['membros `static`', 'compartilhados pela classe toda'],
              ],
            },
          ],
        },
        {
          titulo: 'Organização por camadas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Camada', 'Contém', 'Depende de'],
              linhas: [
                ['Domínio', 'entidades, regras, interfaces', 'ninguém'],
                ['Aplicação', 'casos de uso, serviços', 'Domínio'],
                ['Infraestrutura', 'banco, e-mail, arquivos', 'Domínio e Aplicação'],
                ['API / Interface', 'controllers, telas', 'Aplicação'],
              ],
              legenda:
                'A seta de dependência aponta **para o domínio**: ele não conhece detalhes de banco nem de web.',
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
          titulo: 'Criando uma solução com a CLI',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'dotnet new sln -n Empresa.Chamados\ndotnet new classlib -n Empresa.Chamados.Dominio -o src/Empresa.Chamados.Dominio\ndotnet new webapi   -n Empresa.Chamados.Api     -o src/Empresa.Chamados.Api\ndotnet new xunit    -n Empresa.Chamados.Testes  -o tests/Empresa.Chamados.Testes\n\ndotnet sln add src/Empresa.Chamados.Dominio src/Empresa.Chamados.Api tests/Empresa.Chamados.Testes\ndotnet add src/Empresa.Chamados.Api reference src/Empresa.Chamados.Dominio\ndotnet add tests/Empresa.Chamados.Testes reference src/Empresa.Chamados.Dominio\ndotnet build\ndotnet test',
              legenda: 'Os comandos montam a estrutura de camadas e as referências entre projetos.',
            },
          ],
        },
        {
          titulo: 'Organizando o código do dia a dia',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Um tipo principal por arquivo',
                  texto: 'O nome do arquivo igual ao da classe.',
                },
                {
                  titulo: 'Pastas e namespaces coerentes',
                  texto: '`Dominio/Entidades/Chamado.cs` → `Empresa.Chamados.Dominio.Entidades`.',
                },
                {
                  titulo: 'Mantenha utilitários pequenos',
                  texto:
                    'Classes estáticas por assunto (`Texto`, `Datas`), e não uma "Util" gigante.',
                },
                {
                  titulo: 'Esconda o interno',
                  texto: '`internal` por padrão; `public` só o contrato.',
                },
                {
                  titulo: 'Padronize com `.editorconfig`',
                  texto: 'Estilo e análises compartilhados pela equipe.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Estilo e analisadores',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                '# .editorconfig\n[*.cs]\nindent_style = space\nindent_size = 4\ncsharp_style_namespace_declarations = file_scoped:warning\ndotnet_diagnostic.CA1062.severity = warning',
              legenda:
                'O `.editorconfig` faz o compilador e a IDE apontarem violações de estilo e boas práticas automaticamente.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ao abrir um projeto desconhecido, a estrutura de soluções, projetos e namespaces é o primeiro "mapa". Projetos bem organizados reduzem o tempo de adaptação de novos membros e facilitam a revisão: fica claro onde cada mudança deve ficar. Métodos de extensão e classes estáticas bem escolhidos eliminam repetição, mas exigem disciplina para não virarem "gavetas de bagunça" (`Util`, `Helper`, `Common`).',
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
          titulo: 'Armadilhas',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Classe `Util`/`Helper` gigante** com tudo dentro: ninguém acha nada e tudo depende dela.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Dependências circulares** entre projetos: o compilador recusa; reorganize as camadas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Namespace diferente da pasta:** confunde a navegação (o compilador aceita, mas a IDE avisa).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Estado `static` mutável:** variável global disfarçada, difícil de testar e perigosa com threads.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Tudo `public`:** expõe detalhes internos como se fossem contrato.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Métodos de extensão em excesso** sobre tipos comuns (`string`, `object`): poluem o autocompletar e surpreendem.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Projetos demais cedo demais:** divida quando houver motivo real, não por reflexo.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Conflito de nomes:** dois namespaces com o mesmo tipo geram ambiguidade; resolva com alias (`using Fila = System.Collections.Generic.Queue<int>;`).',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma classe `Utilidades` de 2 mil linhas misturava formatação de CPF, envio de e-mail e acesso a banco, e todo projeto a referenciava. Uma pequena mudança nela quebrava dez sistemas. A refatoração distribuiu o código em `Formatacao`, `Notificacoes` e `Dados`, cada um em seu projeto e com interfaces. As mudanças passaram a ter impacto previsível e restrito.',
            },
          ],
        },
        {
          titulo: 'Por dentro: como o compilador resolve nomes',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ao encontrar um nome simples (`Chamado`), o compilador procura primeiro nos tipos aninhados, depois no namespace atual e nos externos (de dentro para fora) e, por fim, nos `using`. Se achar dois candidatos em um mesmo nível, reporta **ambiguidade**. Métodos de extensão só entram na busca se o namespace deles estiver importado, e perdem para métodos de instância de mesmo nome. Conhecer essas regras explica erros como "The name X does not exist in the current context" e por que **adicionar um `using`** faz uma extensão aparecer.',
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
                ['Namespace', 'agrupa tipos e evita conflitos'],
                ['Solução / projeto', '`.sln` agrupa `.csproj`'],
                ['`internal`', 'visível no assembly'],
                ['Extensão', '`this` no primeiro parâmetro'],
                ['Camadas', 'dependência aponta para o domínio'],
                ['`.editorconfig`', 'estilo da equipe'],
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
                ['Para que servem namespaces?', 'agrupar tipos e evitar conflitos de nomes'],
                [
                  'O que é um método de extensão?',
                  'um método estático que parece pertencer a um tipo existente',
                ],
                ['O que faz `internal`?', 'limita o acesso ao assembly'],
                ['Qual a relação entre solução e projetos?', 'a solução agrupa vários projetos'],
                [
                  'Por que evitar classes `Util` gigantes?',
                  'misturam responsabilidades e acoplam tudo',
                ],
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
                'Próxima aula: **Tratamento de exceções**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
