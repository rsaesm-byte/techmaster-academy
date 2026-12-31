import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'csharp.m03.a03',
  resumo:
    'C#: generics, classes e métodos genéricos, restrições com where, covariância e contravariância (in e out), tipos genéricos do .NET, Nullable, default, e quando criar tipos genéricos.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Tipos como parâmetros',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Generics** permitem escrever classes e métodos que funcionam com **vários tipos**, mantendo a **segurança de tipos** verificada em compilação. Em vez de uma lista "de qualquer coisa" (`ArrayList`, antiga), temos `List<string>`: o compilador garante que só entram textos e que o que sai é texto, **sem conversões**, e sem *boxing* para tipos de valor.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É uma **caixa com etiqueta de conteúdo**: "caixa de maçãs", "caixa de livros". A fábrica de caixas é a mesma, mas o compilador impede colocar um livro na caixa de maçãs.',
            },
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                '// sem generics (antigo): tudo é object, erros só na execução\nvar bruta = new System.Collections.ArrayList();\nbruta.Add("texto"); bruta.Add(42);\nstring s = (string)bruta[1];                     // InvalidCastException em execução\n\n// com generics: erro já na compilação\nvar lista = new List<string> { "texto" };\n// lista.Add(42);                                 // não compila\nstring t = lista[0];                              // sem cast',
              legenda:
                'Generics em C# são **reificados**: o tipo existe também em execução, ao contrário do apagamento de tipos do Java.',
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
          titulo: 'Classes e métodos genéricos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public class Caixa<T>\n{\n    private T? _conteudo;\n    public void Guardar(T item) => _conteudo = item;\n    public T? Abrir() => _conteudo;\n}\n\nvar c = new Caixa<string>();\nc.Guardar("Olá");\n\npublic static T? Primeiro<T>(IEnumerable<T> itens) => itens.FirstOrDefault();\n\nvar p = Primeiro(new[] { 3, 5, 7 });             // T inferido como int',
              legenda:
                'Por convenção: `T` (tipo), `TKey`/`TValue` (chave/valor), `TResult` (resultado).',
            },
          ],
        },
        {
          titulo: 'Restrições (where)',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Restrição', 'Significa', 'Permite'],
              linhas: [
                ['`where T : class`', 'tipo de referência', 'comparar com `null`'],
                ['`where T : struct`', 'tipo de valor', 'evitar `null` e boxing'],
                ['`where T : new()`', 'tem construtor sem parâmetros', '`new T()`'],
                ['`where T : IComparable<T>`', 'implementa a interface', 'chamar `CompareTo`'],
                ['`where T : Animal`', 'deriva de `Animal`', 'usar membros de `Animal`'],
                ['`where T : notnull`', 'não aceita nulo', ''],
                [
                  '`where T : INumber<T>`',
                  'tipos numéricos (genéricos matemáticos, .NET 7+)',
                  '`+`, `*`, `Zero`',
                ],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public static T Maior<T>(T a, T b) where T : IComparable<T>\n    => a.CompareTo(b) >= 0 ? a : b;\n\nMaior(3, 7);              // 7\nMaior("ana", "bia");      // "bia"\n\npublic class Repositorio<T> where T : class, IEntidade, new()\n{\n    private readonly List<T> _dados = [];\n    public void Adicionar(T e) => _dados.Add(e);\n    public T Criar() => new T();\n}',
              legenda:
                'As restrições dizem ao compilador **o que o tipo sabe fazer**, e é isso que permite usar seus membros.',
            },
          ],
        },
        {
          titulo: 'Variância: in e out',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Palavra', 'Nome', 'Significado', 'Exemplo'],
              linhas: [
                [
                  '`out T`',
                  'covariância',
                  'só **produz** `T` (retorno)',
                  '`IEnumerable<Gato>` serve onde se espera `IEnumerable<Animal>`',
                ],
                [
                  '`in T`',
                  'contravariância',
                  'só **consome** `T` (parâmetro)',
                  '`IComparer<Animal>` serve para comparar `Gato`',
                ],
                [
                  '(nenhuma)',
                  'invariância',
                  '`T` entra e sai',
                  '`List<Gato>` **não** é `List<Animal>`',
                ],
              ],
              legenda:
                'Regra mnemônica: `out` = sai; `in` = entra. Aplica-se a interfaces e delegates, não a classes.',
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
          titulo: 'Um repositório genérico',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public interface IEntidade { int Id { get; } }\n\npublic interface IRepositorio<T> where T : IEntidade\n{\n    void Salvar(T entidade);\n    T? BuscarPorId(int id);\n    IReadOnlyList<T> ListarTodos();\n}\n\npublic class RepositorioEmMemoria<T> : IRepositorio<T> where T : IEntidade\n{\n    private readonly Dictionary<int, T> _dados = [];\n    public void Salvar(T e) => _dados[e.Id] = e;\n    public T? BuscarPorId(int id) => _dados.GetValueOrDefault(id);\n    public IReadOnlyList<T> ListarTodos() => _dados.Values.ToList();\n}\n\npublic record Cliente(int Id, string Nome) : IEntidade;\n\nvar repo = new RepositorioEmMemoria<Cliente>();\nrepo.Salvar(new Cliente(1, "Ana"));\nConsole.WriteLine(repo.BuscarPorId(1));',
              legenda:
                'Uma só implementação serve para `Cliente`, `Chamado`, `Produto`, com segurança de tipos.',
            },
          ],
        },
        {
          titulo: 'Um resultado genérico',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public readonly record struct Resultado<T>(bool Sucesso, T? Valor, string? Erro)\n{\n    public static Resultado<T> Ok(T valor) => new(true, valor, null);\n    public static Resultado<T> Falha(string erro) => new(false, default, erro);\n}\n\nResultado<int> Dividir(int a, int b) =>\n    b == 0 ? Resultado<int>.Falha("Divisão por zero") : Resultado<int>.Ok(a / b);\n\nvar r = Dividir(10, 2);\nConsole.WriteLine(r.Sucesso ? $"Valor: {r.Valor}" : r.Erro);',
              legenda:
                'Retornar um resultado explícito é uma alternativa a exceções em fluxos esperados.',
            },
          ],
        },
        {
          titulo: 'Roteiro para usar generics',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Use as coleções genéricas sempre',
                  texto: 'Nunca `ArrayList` ou `Hashtable`.',
                },
                {
                  titulo: 'Crie um tipo genérico quando o algoritmo for o mesmo para vários tipos',
                  texto: 'Repositórios, caches, resultados.',
                },
                { titulo: 'Restrinja com `where`', texto: 'Para usar os membros de que precisa.' },
                {
                  titulo: 'Escolha a variância certa em interfaces',
                  texto: '`out` para produtores, `in` para consumidores.',
                },
                {
                  titulo: 'Mantenha simples',
                  texto: 'Assinaturas genéricas complexas são difíceis de ler.',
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
                'Você usa generics o tempo todo: `List<Chamado>`, `Dictionary<string, Cliente>`, `Task<Resultado>`, `ActionResult<Pedido>`, `ILogger<ServicoChamados>`, `DbSet<Cliente>`. Criar os seus aparece em repositórios, clientes de API, validadores e utilitários. Entender restrições e variância ajuda a ler assinaturas de bibliotecas e a interpretar mensagens de erro como "cannot convert from List<Gato> to List<Animal>".',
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
                '**Esperar que `List<Gato>` seja `List<Animal>`:** generics de classes são invariantes. Use `IEnumerable<Animal>` (covariante).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Usar `new T()` sem a restrição `new()`:** não compila.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Comparar `T` com `null` sem restrição:** pode ser um tipo de valor. Use `default` ou `is null`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Generics demais:** `Dictionary<string, List<Dictionary<int, HashSet<string>>>>` ilegível: crie tipos nomeados.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Boxing escondido** ao usar interfaces sem restrições com tipos de valor.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Repositório genérico "universal"** que esconde as particularidades de cada entidade e vira um ponto de acoplamento.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ignorar avisos de nulabilidade** em `T?`: o significado de `T?` depende da restrição.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Reflexão com generics** (`typeof(List<>)`) tem sintaxe própria e custo; evite sem necessidade.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um dicionário de configurações usava `Dictionary<string, object>` e, a cada leitura, `(int)config["limite"]`. Alguém gravou "10" (texto) e o sistema quebrou longe da origem. A equipe criou `Parametro<T>` com o conversor e a validação, e leituras tipadas (`Parametro<int> limite`). O erro passou a aparecer **na gravação**, onde é barato corrigir, e não na leitura, horas depois.',
            },
          ],
        },
        {
          titulo: 'Por dentro: generics reificados',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em .NET, o runtime cria código especializado para cada **tipo de valor** usado em um genérico (`List<int>` e `List<double>` têm versões próprias, sem boxing), e **compartilha** um único código para todos os tipos de **referência** (`List<string>` e `List<Cliente>`), com verificação em execução. Por isso é possível `typeof(T)`, `new T()` (com restrição) e `default(T)`, coisas impossíveis em Java por causa do apagamento. A contrapartida é que genéricos abertos (`List<>`) são tipos distintos dos fechados (`List<int>`), o que importa para reflexão e injeção de dependência.',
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
                ['Generics', 'tipos como parâmetros, seguros e sem boxing'],
                ['`where`', 'restrições do tipo'],
                ['`out` / `in`', 'covariância / contravariância'],
                ['Invariância', '`List<Gato>` não é `List<Animal>`'],
                ['Reificados', 'o tipo existe em execução'],
                ['Prática', '`IRepositorio<T>`, `Resultado<T>`'],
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
                [
                  'Qual o benefício dos generics?',
                  'segurança de tipos em compilação, sem casts e sem boxing',
                ],
                ['Para que serve `where T : new()`?', 'permite criar instâncias com `new T()`'],
                ['O que significa `out T` em uma interface?', '`T` só é produzido (covariância)'],
                ['`List<Gato>` pode ser usada como `List<Animal>`?', 'não, `List<T>` é invariante'],
                [
                  'Qual a diferença para o Java?',
                  'generics de C# existem em execução (reificados)',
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
                'Próxima aula: **Programação assíncrona com async e await**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
