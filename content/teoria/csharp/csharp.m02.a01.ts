import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'csharp.m02.a01',
  resumo:
    'C#: classes e objetos, campos, propriedades (get, set, init), construtores, modificadores de acesso, membros static, readonly, required, this, ToString, igualdade e encapsulamento em C#.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Moldes, objetos e propriedades',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Na orientação a objetos, a **classe** é o molde e o **objeto** é a instância criada a partir dele. O C# acrescenta um recurso central que o diferencia do Java: as **propriedades**, que parecem campos para quem usa, mas são **métodos de acesso** por dentro, permitindo validar e proteger os dados sem a verbosidade de `getX`/`setX`.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'A classe `Chamado` é a **forma de bolo**; cada chamado real é um bolo feito com ela. A propriedade é a **janelinha de atendimento** do bolo: você pede ou entrega algo, e a confeitaria decide se aceita.',
            },
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public class Chamado\n{\n    public int Id { get; }                                  // só leitura (definida no construtor)\n    public string Titulo { get; set; } = "";                // leitura e escrita\n    public Status Situacao { get; private set; } = Status.Aberto;   // set privado\n\n    public Chamado(int id, string titulo)\n    {\n        Id = id;\n        Titulo = titulo;\n    }\n\n    public void Fechar() => Situacao = Status.Fechado;\n}\n\nvar c = new Chamado(1, "Rede lenta");\nc.Titulo = "VPN caiu";\nc.Fechar();',
              legenda:
                'Propriedades automáticas (`{ get; set; }`) geram o campo interno para você.',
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
          titulo: 'Propriedades em detalhe',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Forma', 'Efeito'],
              linhas: [
                ['`{ get; set; }`', 'leitura e escrita livres'],
                ['`{ get; }`', 'só leitura (definida no construtor ou no inicializador)'],
                ['`{ get; private set; }`', 'qualquer um lê; só a classe altera'],
                ['`{ get; init; }`', 'definida **apenas na criação** (imutável depois)'],
                ['`required`', 'obriga a informar na criação'],
                ['propriedade calculada', '`public decimal Total => Preco * Quantidade;`'],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public class Produto\n{\n    private decimal _preco;                       // campo privado (convenção _camelCase)\n\n    public required string Nome { get; init; }\n\n    public decimal Preco\n    {\n        get => _preco;\n        set\n        {\n            if (value < 0) throw new ArgumentOutOfRangeException(nameof(value), "Preço negativo");\n            _preco = value;                       // value: o valor atribuído\n        }\n    }\n\n    public decimal PrecoComImposto => Preco * 1.18m;\n}\n\nvar p = new Produto { Nome = "Mouse", Preco = 80m };     // inicializador de objeto',
              legenda:
                'Dentro de `set`, a palavra `value` representa o valor que está sendo atribuído.',
            },
          ],
        },
        {
          titulo: 'Construtores',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public class Cliente\n{\n    public string Cpf { get; }\n    public string Nome { get; set; }\n\n    public Cliente(string cpf, string nome)\n    {\n        Cpf = cpf ?? throw new ArgumentNullException(nameof(cpf));\n        Nome = nome;\n    }\n    public Cliente(string cpf) : this(cpf, "(sem nome)") { }     // encadeia outro construtor\n}\n\n// construtor primário (C# 12): parâmetros da classe\npublic class Servico(IRepositorio repo)\n{\n    public void Executar() => repo.Salvar();\n}',
              legenda:
                'Se você não declarar construtor, existe um padrão sem parâmetros; ao declarar um, o padrão some.',
            },
          ],
        },
        {
          titulo: 'Modificadores de acesso',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Modificador', 'Quem enxerga'],
              linhas: [
                ['`public`', 'qualquer um'],
                ['`private`', 'só a própria classe (padrão dos membros)'],
                ['`protected`', 'a classe e as derivadas'],
                ['`internal`', 'o mesmo projeto (assembly) — padrão das classes'],
                ['`protected internal` / `private protected`', 'combinações'],
              ],
              legenda: 'Comece tudo privado e abra só o necessário.',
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
          titulo: 'Uma classe com regra de negócio',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public class ContaBancaria\n{\n    public decimal Saldo { get; private set; }\n\n    public void Depositar(decimal valor)\n    {\n        if (valor <= 0) throw new ArgumentOutOfRangeException(nameof(valor));\n        Saldo += valor;\n    }\n\n    public void Sacar(decimal valor)\n    {\n        if (valor <= 0 || valor > Saldo)\n            throw new InvalidOperationException("Saque inválido");\n        Saldo -= valor;\n    }\n\n    public override string ToString() => $"Saldo: {Saldo:C}";\n}\n\nvar conta = new ContaBancaria();\nconta.Depositar(200);\nconta.Sacar(50);\nConsole.WriteLine(conta);       // chama ToString()\n// conta.Saldo = -1;            // erro de compilação: set é privado',
              legenda:
                'O saldo só muda por operações do negócio, que protegem a regra "nunca fica negativo".',
            },
          ],
        },
        {
          titulo: 'Membros estáticos e igualdade',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public class Conta\n{\n    private static int _proximoId = 1;                 // compartilhado entre objetos\n    public const decimal LimiteDiario = 5000m;         // constante\n\n    public int Id { get; } = _proximoId++;\n    public static decimal ConverterParaCentavos(decimal reais) => reais * 100;\n}\n\npublic class Cliente : IEquatable<Cliente>\n{\n    public string Cpf { get; }\n    public Cliente(string cpf) => Cpf = cpf;\n\n    public bool Equals(Cliente? outro) => outro is not null && Cpf == outro.Cpf;\n    public override bool Equals(object? o) => Equals(o as Cliente);\n    public override int GetHashCode() => Cpf.GetHashCode();\n}',
              legenda:
                'Ao sobrescrever `Equals`, sobrescreva também `GetHashCode` (coleções com hash dependem dos dois).',
            },
          ],
        },
        {
          titulo: 'Modelando com classes',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Liste os substantivos do problema',
                  texto: 'Cliente, Pedido, Produto, Chamado.',
                },
                { titulo: 'Defina o que cada um sabe', texto: 'Propriedades com tipos adequados.' },
                { titulo: 'Defina o que cada um faz', texto: 'Métodos que protegem as regras.' },
                {
                  titulo: 'Escolha o construtor',
                  texto: 'Quais dados são obrigatórios para existir?',
                },
                { titulo: 'Crie objetos e teste', texto: 'Verifique se o resultado é coerente.' },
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
                'Sistemas corporativos em C# são modelos de objetos do negócio (clientes, pedidos, faturas), e frameworks como o ASP.NET Core e o Entity Framework criam e preenchem esses objetos por você, usando propriedades. Saber desenhar classes com propriedades bem definidas (`init`, `private set`, `required`) evita estados inválidos e reduz bugs que só apareceriam em produção.',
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
                '**`NullReferenceException`:** usar referência `null`. Ative a nulabilidade, inicialize propriedades de texto (`= ""`) e use `?.` e `??`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Propriedade pública com `set` livre** em tudo: perde a proteção. Use `private set` ou `init`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Lógica pesada em getter/setter:** propriedades devem ser rápidas e sem surpresas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir campo e propriedade:** frameworks (serialização, EF) trabalham com **propriedades**, não com campos públicos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Igualdade por referência sem querer:** classes comparam referências por padrão; use `record` ou sobrescreva `Equals`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Classe "faz-tudo":** muitas responsabilidades em uma só.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Copiar referência achando que copiou o objeto.**',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**`static` mutável** (variável global) cria acoplamento escondido e problemas com várias threads.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um cadastro permitia `cliente.Nome = null` e, só horas depois, o relatório quebrava com `NullReferenceException` longe da origem. A equipe habilitou a nulabilidade no projeto: o compilador passou a apontar as linhas onde `null` podia entrar, e a propriedade `Nome` foi marcada como `required` com validação no setter. O erro passou a ser barrado **na entrada**, que é o lugar mais barato para corrigi-lo.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o que o compilador gera para propriedades',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma propriedade automática vira um **campo oculto** (`<Nome>k__BackingField`) e dois métodos (`get_Nome` e `set_Nome`) no IL. Por isso o acesso é tão rápido quanto a um campo (o JIT faz *inlining*), mas você pode mudar o corpo depois (acrescentando validação) **sem quebrar** quem já usa a propriedade. Já mudar de campo público para propriedade quebra a compatibilidade binária e a de serialização. É por isso que a regra do C# é: **dados públicos sempre como propriedades**.',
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
                ['Classe / objeto', 'molde / instância'],
                ['Propriedade', '`get`, `set`, `init`, `required`'],
                ['`private set`', 'só a classe altera'],
                ['Construtor', 'garante estado válido'],
                ['`Equals`/`GetHashCode`', 'sempre juntos'],
                ['`static`', 'pertence à classe'],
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
                  'O que é uma propriedade?',
                  'um membro que se usa como campo, mas executa métodos de acesso',
                ],
                ['O que faz `init`?', 'permite atribuir só na criação do objeto'],
                ['Para que serve `private set`?', 'só a própria classe altera o valor'],
                [
                  'Por que sobrescrever `GetHashCode` junto com `Equals`?',
                  'coleções com hash dependem dos dois consistentes',
                ],
                [
                  'Quando ocorre `NullReferenceException`?',
                  'ao usar um membro de uma referência nula',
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
                'Próxima aula: **Herança e polimorfismo**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
