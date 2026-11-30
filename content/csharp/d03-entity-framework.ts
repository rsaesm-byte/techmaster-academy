import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cz18 = montar({
  id: 'csharp.m04.a03',
  titulo: 'C# profissional: Entity Framework Core',
  objetivo:
    'Persistir dados com Entity Framework Core usando DbContext, migrações e consultas LINQ.',
  pre: ['csharp.m04.a02'],
  min: 30,
  diag: mc(
    'O que um ORM como o Entity Framework faz?',
    'Mapeia objetos C# para tabelas do banco de dados',
    [
      ['Compila o código C# para a linguagem do banco', 'Não compila para SQL.'],
      ['Substitui a necessidade de existir um banco de dados', 'O banco continua existindo.'],
    ],
    'Objetos viram linhas e colunas.',
    0,
  ),
  simples: {
    titulo: 'Do objeto à tabela',
    texto:
      '```\npublic class Curso\n{\n    public int Id { get; set; }\n    public string Nome { get; set; } = "";\n    public decimal Preco { get; set; }\n}\n\npublic class LojaContext : DbContext\n{\n    public DbSet<Curso> Cursos => Set<Curso>();\n    protected override void OnConfiguring(DbContextOptionsBuilder o)\n        => o.UseSqlite("Data Source=loja.db");\n}\n```\n\n**Uso:**\n```\nusing var db = new LojaContext();\ndb.Cursos.Add(new Curso { Nome = "C#", Preco = 99 });\nawait db.SaveChangesAsync();\n\nvar baratos = await db.Cursos\n    .Where(c => c.Preco < 100)\n    .OrderBy(c => c.Nome)\n    .ToListAsync();\n```\n\n- **DbContext** é a sessão com o banco; **DbSet<T>** é uma tabela.\n- **Migrações:** `dotnet ef migrations add Inicial` e `dotnet ef database update`.\n- **Relacionamentos:** propriedades de navegação e `Include`.\n- **LINQ** vira SQL.\n- **AsNoTracking** acelera leituras.',
    essencial:
      'O EF mapeia classes para tabelas, rastreia mudanças e gera SQL a partir de consultas LINQ.',
    guiado:
      'Ao persistir:\n1. Modele as entidades.\n2. Crie o DbContext.\n3. Gere a migração.\n4. Consulte com LINQ.',
    tecnico:
      'O **change tracker** detecta mudanças e `SaveChanges` gera os comandos em uma **transação**. O problema **N+1** surge ao carregar relacionados em laço: use `Include` ou projeções com `Select`. Sempre **pagine** (`Skip` e `Take`). **Concorrência otimista** usa tokens de versão. Para consultas muito específicas, o **Dapper** ou SQL puro podem ser melhores. Nunca monte SQL concatenando texto (injeção de SQL).',
  },
  analogia: {
    titulo: 'Tradutor de idiomas',
    texto:
      'O EF é o tradutor entre o idioma dos objetos e o idioma das tabelas: você fala C#, ele fala SQL com o banco.',
    limites: 'Tradutores podem perder nuances; veja o SQL gerado em consultas críticas.',
  },
  demo: {
    titulo: 'Paginação',
    instrucoes: 'Equivale ao Skip e Take.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C#: db.Cursos.Skip((pagina - 1) * tamanho).Take(tamanho)\nconst itens = Array.from({ length: 10 }, (_, i) => i + 1);\nconst pagina = 2, tamanho = 3;\nconsole.log(itens.slice((pagina - 1) * tamanho, pagina * tamanho));',
    },
  },
  tecnica: {
    titulo: 'Peças do EF',
    texto: '- DbContext e DbSet<T>.\n- Migrações.\n- Include para relacionados.\n- SaveChanges.',
  },
  diagrama: {
    titulo: 'Do código ao banco',
    nos: [
      { forma: 'inicio', texto: 'Modelar as classes' },
      { forma: 'passo', texto: 'Gerar a migração' },
      { forma: 'passo', texto: 'Atualizar o banco' },
      { forma: 'fim', texto: 'Consultar e salvar com o DbContext' },
    ],
    descricao: 'O banco evolui por migrações.',
  },
  exemplo: {
    titulo: 'Consulta',
    codigo: {
      linguagem: 'csharp',
      fonte:
        'var baratos = await db.Cursos\n    .Where(c => c.Preco < 100)\n    .OrderBy(c => c.Nome)\n    .ToListAsync();',
    },
    comentarios: [
      { linha: 2, texto: 'Vira um WHERE no SQL.' },
      { linha: 3, texto: 'Vira um ORDER BY.' },
      { linha: 4, texto: 'Executa no banco.' },
    ],
  },
  guiado: [
    prever(
      'Qual método grava no banco as mudanças feitas no contexto?',
      'db.Cursos.Add(c);',
      ['SaveChanges', 'SaveChangesAsync'],
      'Sem SaveChanges, nada é gravado.',
      [],
      [],
      'csharp',
    ),
    mc(
      'O que é o problema N+1?',
      'Uma consulta inicial seguida de uma consulta extra para cada item',
      [
        [
          'Um erro que ocorre quando há mais de uma tabela no banco',
          'Não é erro de quantidade de tabelas.',
        ],
        ['Uma falha de compilação em consultas LINQ muito longas', 'Não é erro de compilação.'],
      ],
      'Use Include ou projeções.',
      0,
    ),
  ],
  indep: [
    prever(
      'Para que serve o Include?',
      'db.Pedidos.Include(p => p.Itens)',
      ['carregar dados relacionados', 'carrega os itens junto', 'dados relacionados'],
      'Traz os relacionados na mesma consulta.',
      [],
      [],
      'csharp',
    ),
    mc(
      'Como evitar injeção de SQL?',
      'Usando consultas parametrizadas, e não concatenando texto',
      [
        ['Escrevendo todo o SQL em letras maiúsculas sempre', 'Não protege.'],
        ['Desativando o banco de dados fora do horário comercial', 'Não resolve.'],
      ],
      'LINQ e parâmetros são seguros.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva paginar(lista, pagina, tamanho): devolva os itens da página (começa em 1); página fora do intervalo devolve [].',
    'function paginar(lista, pagina, tamanho) {\n  // seu código aqui\n}',
    'function paginar(lista, pagina, tamanho) {\n  return lista.slice((pagina - 1) * tamanho, pagina * tamanho);\n}',
    'paginar',
    [
      { argumentos: [[1, 2, 3, 4, 5], 2, 2], esperado: [3, 4] },
      { argumentos: [[1, 2, 3], 1, 5], esperado: [1, 2, 3] },
      { argumentos: [[1, 2], 3, 2], esperado: [] },
    ],
    ['Calcule o início com (pagina - 1) * tamanho.', 'Use slice.'],
    'É o Skip e Take do LINQ.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['DbContext', 'Sessão com o banco'],
        ['DbSet', 'Tabela'],
        ['Migração', 'Evolução do esquema'],
        ['Include', 'Carrega relacionados'],
      ],
      'Entity Framework.',
    ),
    completar(
      'Complete a gravação.',
      'await db.___();',
      [{ aceitas: ['SaveChangesAsync'], feedback: 'Grava as mudanças.' }],
      'Começa com Save.',
      'csharp',
    ),
  ],
  explique: {
    enunciado: 'Explique como o Entity Framework ajuda a persistir dados.',
    modelo:
      'O EF mapeia classes para tabelas, converte consultas LINQ em SQL, rastreia mudanças e grava tudo com SaveChanges em uma transação, além de gerenciar a evolução do esquema por migrações.',
    rubrica: ['Citou o mapeamento', 'Citou LINQ e SQL', 'Citou migrações ou SaveChanges'],
  },
  resumo: [
    'O EF mapeia objetos para tabelas.',
    'DbContext e DbSet.',
    'Migrações evoluem o banco.',
    'Evite N+1; pagine.',
  ],
  cards: [
    ['Tabela?', 'DbSet.'],
    ['Gravar?', 'SaveChanges.'],
    ['Relacionados?', 'Include.'],
    ['Evoluir o banco?', 'Migrações.'],
  ],
  conexoes: {
    disciplinas: [
      'SQL e Bancos de Dados: consultas e transações.',
      'Java: JPA.',
      'Python: SQLAlchemy.',
    ],
    profissional: 'ORMs aceleram o desenvolvimento, mas exigem conhecer o SQL gerado.',
  },
});
