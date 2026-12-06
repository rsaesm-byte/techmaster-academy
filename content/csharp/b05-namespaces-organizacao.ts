import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cz10 = montar({
  id: 'csharp.m02.a05',
  titulo: 'C#: namespaces, organização e estáticos',
  objetivo:
    'Organizar um projeto em arquivos e namespaces e entender membros estáticos e modificadores de acesso.',
  pre: ['csharp.m02.a04'],
  min: 30,
  diag: mc(
    'Para que serve um namespace?',
    'Agrupar tipos relacionados e evitar conflitos de nomes',
    [
      ['Executar o programa em paralelo em vários núcleos', 'Não tem relação com paralelismo.'],
      ['Guardar variáveis globais acessíveis em qualquer lugar', 'Não é para variáveis globais.'],
    ],
    'Organiza e separa nomes.',
    0,
  ),
  simples: {
    titulo: 'Casa organizada',
    texto:
      '```\nnamespace Loja.Dominio;\n\npublic class Produto\n{\n    public string Nome { get; init; } = "";\n    public decimal Preco { get; init; }\n}\n```\n\n```\nusing Loja.Dominio;\n\nvar p = new Produto { Nome = "Café", Preco = 12.5m };\n```\n\n- **Um tipo por arquivo**, com o nome do tipo.\n- **namespace file-scoped** (`namespace X;`) reduz o aninhamento.\n- **using** importa namespaces; **global using** vale no projeto todo.\n- **Acesso:** `public`, `internal` (mesmo projeto), `protected`, `private`.\n- **static:** `Math.Max(2, 5)`; classes estáticas não são instanciadas.\n- **Soluções e projetos:** `.sln` agrupa projetos `.csproj`.\n\nEstrutura comum: `Dominio`, `Aplicacao`, `Infraestrutura`, `Api`.',
    essencial:
      'Namespaces e pastas organizam; modificadores de acesso protegem; static compartilha sem instanciar.',
    guiado:
      'Para organizar:\n1. Um tipo por arquivo.\n2. Namespaces espelham as pastas.\n3. Exponha o mínimo (public só quando necessário).\n4. Separe domínio e infraestrutura.',
    tecnico:
      '**internal** limita o acesso ao assembly (o projeto). **InternalsVisibleTo** libera para os testes. Classes **estáticas** devem ser sem estado para evitar problemas de concorrência. **Extension methods** vivem em classes estáticas. Dependências devem apontar para o **domínio**, e não o contrário (arquitetura em camadas e limpa).',
  },
  analogia: {
    titulo: 'Biblioteca por seções',
    texto:
      'Os livros ficam em seções (namespaces) e prateleiras (pastas), o que facilita achar cada um e permite dois livros com o mesmo título em seções diferentes.',
    limites: 'Na biblioteca isso é físico; no código, o compilador resolve os nomes.',
  },
  demo: {
    titulo: 'Slug de título',
    instrucoes: 'Equivale a um método estático utilitário.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C#: static class Texto { public static string Slug(string t) => ... }\nconst Texto = { slug: (t) => t.trim().toLowerCase().split(/\\s+/).join("-") };\nconsole.log(Texto.slug("  Curso De C Sharp "));',
    },
  },
  tecnica: {
    titulo: 'Visibilidade',
    texto:
      '- public: visível a todos.\n- internal: só no projeto.\n- protected: classe e filhas.\n- private: só na classe.',
  },
  diagrama: {
    titulo: 'Estrutura do projeto',
    nos: [
      { forma: 'inicio', texto: 'Solução (.sln)' },
      { forma: 'passo', texto: 'Projetos (.csproj)' },
      { forma: 'passo', texto: 'Pastas e namespaces' },
      { forma: 'fim', texto: 'Um tipo por arquivo' },
    ],
    descricao: 'Do geral ao específico.',
  },
  exemplo: {
    titulo: 'Utilitário estático',
    codigo: {
      linguagem: 'csharp',
      fonte:
        'public static class Texto\n{\n    public static string Slug(string t) =>\n        t.Trim().ToLower().Replace(" ", "-");\n}',
    },
    comentarios: [
      { linha: 1, texto: 'Classe estática: não é instanciada.' },
      { linha: 3, texto: 'Método estático chamado por Texto.Slug(...).' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'Console.WriteLine(Math.Max(2, 5));',
      ['5'],
      'Math.Max é estático e devolve o maior.',
      [],
      [],
      'csharp',
    ),
    mc(
      'Qual modificador restringe o acesso ao projeto atual?',
      'internal',
      [
        ['private, que restringe só à própria classe', 'private é mais restrito.'],
        ['public, que libera para qualquer outro projeto', 'public é o mais aberto.'],
      ],
      'internal vale dentro do assembly.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que faz a diretiva using Loja.Dominio;?',
      'using Loja.Dominio;',
      [
        'importa o namespace',
        'importa o namespace Loja.Dominio',
        'permite usar os tipos do namespace',
      ],
      'Evita escrever o nome completo.',
      [],
      [],
      'csharp',
    ),
    mc(
      'Por que expor o mínimo possível (private por padrão)?',
      'Para reduzir o acoplamento e facilitar mudanças futuras',
      [
        ['Porque o compilador não aceita membros públicos em classes', 'Aceita normalmente.'],
        [
          'Porque membros privados executam mais rápido que públicos',
          'Não há ganho de velocidade.',
        ],
      ],
      'Menos superfície, menos quebras.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva slug(titulo): remova espaços nas pontas, deixe em minúsculas e troque grupos de espaços por "-".',
    'function slug(titulo) {\n  // seu código aqui\n}',
    'function slug(titulo) {\n  return titulo.trim().toLowerCase().split(/\\s+/).join("-");\n}',
    'slug',
    [
      { argumentos: ['  Curso De C Sharp '], esperado: 'curso-de-c-sharp' },
      { argumentos: ['Olá'], esperado: 'olá' },
      { argumentos: ['A  B'], esperado: 'a-b' },
    ],
    ['Use trim e toLowerCase.', 'split com espaços e join com -.'],
    'Funções utilitárias pequenas são fáceis de testar.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['namespace', 'Agrupa tipos'],
        ['using', 'Importa namespaces'],
        ['internal', 'Visível no projeto'],
        ['static', 'Pertence ao tipo'],
      ],
      'Organização em C#.',
    ),
    completar(
      'Complete o namespace do arquivo.',
      '___ Loja.Dominio;',
      [{ aceitas: ['namespace'], feedback: 'Declara o namespace do arquivo.' }],
      'Palavra de nove letras.',
      'csharp',
    ),
  ],
  explique: {
    enunciado: 'Explique por que organizar o código em namespaces e pastas ajuda o projeto.',
    modelo:
      'Namespaces e pastas agrupam tipos relacionados, evitam conflitos de nomes, facilitam encontrar o código e deixam claro quais partes dependem de quais, o que reduz o acoplamento e ajuda a manter o sistema.',
    rubrica: ['Citou agrupamento', 'Citou conflitos de nomes', 'Citou manutenção'],
  },
  resumo: [
    'Namespaces agrupam e separam nomes.',
    'Um tipo por arquivo.',
    'Exponha o mínimo.',
    'static é do tipo, não do objeto.',
  ],
  cards: [
    ['Importar?', 'using.'],
    ['Só no projeto?', 'internal.'],
    ['Sem instância?', 'static.'],
    ['Agrupar?', 'namespace.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: arquitetura em camadas.',
      'Java: pacotes.',
      'Python: módulos.',
    ],
    profissional: 'A organização é o que mantém projetos grandes compreensíveis.',
  },
  extra: {
    contexto:
      'À medida que o projeto cresce, é preciso organizar: namespaces para evitar conflitos, arquivos por responsabilidade e membros estáticos para o que não depende de instância. Boa organização é metade da manutenibilidade.',
    fundamentos:
      '**Namespaces**\n- Agrupam tipos e evitam conflito de nomes: `namespace Empresa.Chamados.Dominio;` (**file-scoped**, uma linha no topo).\n- **`using System.Collections.Generic;`** importa. **`global using`** vale para o projeto todo. **Implicit usings** já incluem os comuns.\n- Convenção: `Empresa.Projeto.Camada`, refletindo as pastas.\n\n**Organização típica:** `Dominio` (entidades), `Aplicacao` (casos de uso/serviços), `Infraestrutura` (banco, APIs externas), `Api` (controllers). Um tipo público por arquivo, com o nome da classe.\n\n**`static`**\n- Membros estáticos pertencem ao **tipo**, não à instância: `Math.Sqrt`, `Console.WriteLine`.\n- **Classe estática:** só membros estáticos (utilitários, métodos de extensão).\n- **Construtor estático:** inicializa o tipo.\n- `static readonly`/`const` para constantes.\n- **Cuidado com estado estático mutável:** é global e difícil de testar.\n\n**Métodos de extensão:** `public static string Capitalizar(this string s)` permite `"ana".Capitalizar()`.\n\n**Modificadores de acesso por assembly:** `internal` (só no projeto), `public` (para outros).\n\n**Boas práticas:** dependências **em um sentido** (API → Aplicação → Domínio), nomes claros, evite "pasta Utils" gigante.',
    casos:
      '**Caso 1 — conflito de nomes.**\nDuas classes `Cliente` em namespaces diferentes: use o nome qualificado ou um alias (`using Dominio = Empresa.Dominio;`).\n\n**Caso 2 — utilitário.**\n`static class Moeda { public static string Formatar(decimal v) => v.ToString("C"); }`.\n\n**Caso 3 — estado estático global.**\nUma lista `static` compartilhada vira fonte de bugs em testes paralelos. Prefira injetar a dependência.',
  },
});
