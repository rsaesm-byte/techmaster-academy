import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'csharp.m04.a03',
  resumo:
    'C# profissional: Entity Framework Core, DbContext e DbSet, entidades e configuração, migrações, consultas LINQ, rastreamento, relacionamentos, carregamento (Include), problema N+1, transações e boas práticas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Objetos e tabelas conversando',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **Entity Framework Core (EF Core)** é um **ORM** (*Object-Relational Mapper*): ele mapeia **classes C#** para **tabelas** e traduz consultas **LINQ** para SQL. Assim, você trabalha com objetos e o EF cuida de `INSERT`, `UPDATE`, `SELECT` e `DELETE`. Também gerencia o **esquema do banco** por meio de **migrações**, versionando as mudanças junto com o código.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O EF Core é um **tradutor simultâneo** entre dois idiomas: objetos (C#) e tabelas (SQL). Você fala C#, o banco ouve SQL, e a conversa fica fluida, desde que você saiba o que o tradutor está dizendo.',
            },
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public class Chamado\n{\n    public int Id { get; set; }\n    public string Titulo { get; set; } = "";\n    public Status Situacao { get; set; } = Status.Aberto;\n    public DateTime AbertoEm { get; set; } = DateTime.UtcNow;\n    public int SolicitanteId { get; set; }\n    public Usuario Solicitante { get; set; } = null!;           // navegação\n    public List<Comentario> Comentarios { get; set; } = [];\n}\n\npublic class ChamadosContext(DbContextOptions<ChamadosContext> opcoes) : DbContext(opcoes)\n{\n    public DbSet<Chamado> Chamados => Set<Chamado>();           // tabela Chamados\n    public DbSet<Usuario> Usuarios => Set<Usuario>();\n\n    protected override void OnModelCreating(ModelBuilder mb)\n    {\n        mb.Entity<Chamado>(e =>\n        {\n            e.Property(c => c.Titulo).HasMaxLength(100).IsRequired();\n            e.Property(c => c.Situacao).HasConversion<string>();       // grava o nome do enum\n            e.HasIndex(c => c.Situacao);\n        });\n    }\n}',
              legenda:
                'O `DbContext` é a **sessão** com o banco; cada `DbSet<T>` representa uma tabela.',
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
          titulo: 'Migrações',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'dotnet tool install --global dotnet-ef\ndotnet ef migrations add CriaChamados          # gera o código da mudança de esquema\ndotnet ef database update                      # aplica ao banco\ndotnet ef migrations script --idempotent       # gera SQL para revisar ou aplicar em produção',
              legenda:
                'Migrações **versionam** o banco junto ao código e podem ser revisadas no PR. Em produção, prefira aplicar um **script SQL** revisado.',
            },
          ],
        },
        {
          titulo: 'Consultas e alterações',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                '// consulta (traduzida para SQL)\nvar abertos = await ctx.Chamados\n    .Where(c => c.Situacao == Status.Aberto)\n    .OrderByDescending(c => c.AbertoEm)\n    .Select(c => new ChamadoResumo(c.Id, c.Titulo))          // projeção: só as colunas necessárias\n    .ToListAsync(ct);\n\n// inserção\nctx.Chamados.Add(new Chamado { Titulo = "Rede lenta", SolicitanteId = 1 });\nawait ctx.SaveChangesAsync(ct);                              // um único comando, em transação\n\n// atualização (o EF rastreia as mudanças)\nvar c = await ctx.Chamados.FindAsync([id], ct);\nc!.Situacao = Status.Fechado;\nawait ctx.SaveChangesAsync(ct);\n\n// consulta somente leitura: mais leve\nvar lista = await ctx.Chamados.AsNoTracking().ToListAsync(ct);',
              legenda: '`SaveChanges` envia **todas** as mudanças rastreadas em **uma transação**.',
            },
          ],
        },
        {
          titulo: 'Relacionamentos e carregamento',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Estratégia', 'Como', 'Observação'],
              linhas: [
                [
                  'Eager (antecipado)',
                  '`.Include(c => c.Comentarios)`',
                  'traz relacionados na mesma consulta',
                ],
                ['Projeção', '`.Select(...)`', '**melhor**: só o necessário'],
                ['Lazy (preguiçoso)', 'proxies configurados', 'evite: gera consultas escondidas'],
                [
                  'Explícito',
                  '`ctx.Entry(c).Collection(...).LoadAsync()`',
                  'sob demanda, de forma consciente',
                ],
              ],
              legenda:
                'O **problema N+1**: carregar uma lista e, para cada item, uma consulta extra para seus relacionados. Resolva com `Include` ou projeção.',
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
          titulo: 'Repositório e serviço com EF',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public class ServicoChamados(ChamadosContext ctx) : IServicoChamados\n{\n    public async Task<ChamadoResposta?> BuscarAsync(int id, CancellationToken ct)\n        => await ctx.Chamados\n            .AsNoTracking()\n            .Where(c => c.Id == id)\n            .Select(c => new ChamadoResposta(c.Id, c.Titulo, c.Situacao.ToString(), c.Solicitante.Nome))\n            .FirstOrDefaultAsync(ct);\n\n    public async Task<ChamadoResposta> AbrirAsync(NovoChamado dados, CancellationToken ct)\n    {\n        var chamado = new Chamado { Titulo = dados.Titulo, SolicitanteId = dados.SolicitanteId };\n        ctx.Chamados.Add(chamado);\n        await ctx.SaveChangesAsync(ct);\n        return new ChamadoResposta(chamado.Id, chamado.Titulo, chamado.Situacao.ToString(), "");\n    }\n}\n\n// registro em Program.cs\nbuilder.Services.AddDbContext<ChamadosContext>(o =>\n    o.UseNpgsql(builder.Configuration.GetConnectionString("Banco")));\nbuilder.Services.AddScoped<IServicoChamados, ServicoChamados>();',
              legenda: 'Uma consulta com `Select` traz só as colunas necessárias e evita o N+1.',
            },
          ],
        },
        {
          titulo: 'Transação explícita e concorrência',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'await using var tx = await ctx.Database.BeginTransactionAsync(ct);\ntry\n{\n    ctx.Chamados.Add(novo);\n    await ctx.SaveChangesAsync(ct);\n    ctx.Comentarios.Add(new Comentario { ChamadoId = novo.Id, Texto = "Aberto" });\n    await ctx.SaveChangesAsync(ct);\n    await tx.CommitAsync(ct);\n}\ncatch { await tx.RollbackAsync(ct); throw; }\n\n// concorrência otimista: coluna de versão\npublic class Chamado { /* ... */ [Timestamp] public byte[]? Versao { get; set; } }',
              legenda:
                'Com a versão, se outra pessoa alterou o registro antes, o `SaveChanges` lança `DbUpdateConcurrencyException`.',
            },
          ],
        },
        {
          titulo: 'Roteiro para usar o EF Core',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Modele as entidades',
                  texto: 'Classes simples com chaves e navegações.',
                },
                {
                  titulo: 'Configure no `OnModelCreating`',
                  texto: 'Tamanhos, índices, conversões, relacionamentos.',
                },
                { titulo: 'Crie e revise a migração', texto: 'Veja o código e o SQL gerados.' },
                {
                  titulo: 'Escreva consultas com projeção',
                  texto: '`Select` para DTOs; `AsNoTracking` na leitura.',
                },
                {
                  titulo: 'Registre o SQL em desenvolvimento',
                  texto: '`LogTo` ou logs para ver o que o EF executa.',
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
                'O EF Core está em quase todo projeto .NET com banco relacional: reduz o código repetitivo e mantém o esquema sob controle de versão. Para quem entende SQL, ele é uma ferramenta poderosa; para quem não entende, vira uma caixa-preta que gera consultas lentas. Por isso, a prática profissional é **olhar o SQL gerado**, usar índices adequados e, em consultas complexas ou de alto volume, recorrer a SQL direto (`FromSql`) ou a bibliotecas como o Dapper.',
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
                '**Problema N+1:** laço que acessa navegações sem `Include`, gerando centenas de consultas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`ToList()` antes de filtrar:** traz a tabela inteira para a memória e filtra no C#.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Rastreamento desnecessário:** consultas de leitura sem `AsNoTracking` gastam memória.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`DbContext` como singleton** ou compartilhado entre threads: ele **não** é seguro para uso concorrente; registre como *Scoped*.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Aplicar migrações automaticamente em produção** sem controle.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Expor entidades diretamente na API** (ciclos de serialização, vazamento de dados).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`SaveChanges` dentro de laços:** uma ida ao banco por item; acumule e salve uma vez.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer de revisar o SQL gerado** de consultas críticas.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Segredos e connection strings** fora do código; permissões do usuário do banco **mínimas** (sem DDL em produção).',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma tela de listagem de chamados demorava 12 segundos. O log de SQL mostrou 1 consulta para a lista e **uma consulta por linha** para buscar o nome do solicitante (N+1) em 800 linhas. Trocar por uma projeção `Select(c => new { c.Titulo, c.Solicitante.Nome })` gerou **uma única consulta com JOIN**, e o tempo caiu para 150 ms. A causa era invisível no código C#; só o SQL gerado a revelou.',
            },
          ],
        },
        {
          titulo: 'Por dentro: rastreamento e SaveChanges',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ao carregar uma entidade, o EF guarda um **instantâneo** dos valores originais no *change tracker*. No `SaveChanges`, ele **compara** o estado atual com o instantâneo, detecta o que foi adicionado, modificado ou removido e gera os comandos `INSERT`, `UPDATE` e `DELETE` mínimos, na ordem certa respeitando chaves estrangeiras, tudo em uma transação. Com `AsNoTracking`, esse trabalho não existe: o resultado é mais rápido e leve, mas as entidades não são acompanhadas. Em lotes grandes, `ExecuteUpdateAsync`/`ExecuteDeleteAsync` fazem a operação em massa **direto no banco**, sem carregar objetos.',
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
                ['ORM', 'mapeia classes para tabelas'],
                ['`DbContext`', 'sessão com o banco (Scoped)'],
                ['Migrações', 'versionam o esquema'],
                ['`AsNoTracking`', 'leitura mais leve'],
                ['N+1', 'resolva com `Include` ou `Select`'],
                ['SQL gerado', 'sempre vale conferir'],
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
                ['O que é um ORM?', 'uma ferramenta que mapeia objetos para tabelas e gera SQL'],
                ['Para que servem as migrações?', 'versionar e aplicar mudanças de esquema'],
                ['O que é o problema N+1?', 'uma consulta extra por item de uma lista'],
                ['Qual o tempo de vida recomendado do `DbContext`?', 'Scoped (um por requisição)'],
                ['Quando usar `AsNoTracking`?', 'em consultas somente leitura'],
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
                'Próxima aula: **Injeção de dependências e arquitetura**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
