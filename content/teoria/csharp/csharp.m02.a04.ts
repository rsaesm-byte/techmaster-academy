import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'csharp.m02.a04',
  resumo:
    'C#: structs, tipos de valor, enums e flags, records e record structs, igualdade por valor, imutabilidade com with, tuplas, classes versus structs e modelagem de domínio.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Tipos para o domínio',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Boas aplicações usam **tipos que expressam o problema**. Em C#: **enums** para conjuntos fixos de valores, **structs** para valores pequenos e leves, e **records** para dados imutáveis comparados por **valor**. Esses recursos tornam o código mais seguro (o compilador recusa o inválido) e mais curto.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O enum é um **menu fechado**; o struct, uma **moeda** (pequena, copiada de mão em mão); o record, uma **ficha de cadastro preenchida**: dois cadastros com os mesmos dados são "iguais".',
            },
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public enum Status { Aberto, EmAtendimento, Fechado }\n\npublic record Chamado(int Id, string Titulo, Status Situacao);\n\nvar a = new Chamado(1, "Rede lenta", Status.Aberto);\nvar b = new Chamado(1, "Rede lenta", Status.Aberto);\nConsole.WriteLine(a == b);             // True: comparação por VALOR\nConsole.WriteLine(a);                  // Chamado { Id = 1, Titulo = Rede lenta, Situacao = Aberto }\nvar c = a with { Situacao = Status.Fechado };     // cópia com alteração (não muda o original)',
              legenda:
                'O record gera construtor, propriedades `init`, `Equals`, `GetHashCode`, `ToString` e `with`.',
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
          titulo: 'Enums e flags',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public enum Prioridade { Baixa = 1, Media = 2, Alta = 3, Critica = 4 }\n\nvar p = Enum.Parse<Prioridade>("Alta");           // texto -> enum (lança exceção se inválido)\nEnum.TryParse("Foo", out Prioridade x);           // seguro\nforeach (var v in Enum.GetValues<Prioridade>()) { }\nstring nome = p.ToString();                       // "Alta"\n\n[Flags]\npublic enum Permissoes { Nenhuma = 0, Ler = 1, Escrever = 2, Excluir = 4, Admin = Ler | Escrever | Excluir }\n\nvar perm = Permissoes.Ler | Permissoes.Escrever;        // combinação de bits\nbool podeEscrever = perm.HasFlag(Permissoes.Escrever);',
              legenda:
                'Enums com `[Flags]` guardam **várias opções** em um único valor (potências de 2).',
            },
          ],
        },
        {
          titulo: 'Structs e records',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['', 'class', 'struct', 'record (class)', 'record struct'],
              linhas: [
                ['tipo', 'referência', 'valor', 'referência', 'valor'],
                [
                  'cópia',
                  'copia a referência',
                  'copia os dados',
                  'copia a referência',
                  'copia os dados',
                ],
                [
                  'igualdade padrão',
                  'por referência',
                  'por valor (campos)',
                  '**por valor**',
                  'por valor',
                ],
                [
                  'mutabilidade',
                  'livre',
                  'livre (cuidado)',
                  '`init` por padrão',
                  '`readonly` recomendado',
                ],
                ['herança', 'sim', 'não', 'sim (entre records)', 'não'],
                [
                  'uso',
                  'objetos com identidade e comportamento',
                  'valores pequenos (ponto, cor, dinheiro)',
                  'DTOs, mensagens, valores do domínio',
                  'valores pequenos imutáveis',
                ],
              ],
              legenda:
                'Use struct quando o tipo for **pequeno (até cerca de 16 bytes)**, imutável e semanticamente um **valor**.',
            },
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public readonly record struct Dinheiro(decimal Valor, string Moeda)\n{\n    public Dinheiro Somar(Dinheiro outro) =>\n        Moeda == outro.Moeda ? this with { Valor = Valor + outro.Valor }\n                             : throw new InvalidOperationException("Moedas diferentes");\n}',
              legenda:
                '`readonly record struct` une cópia leve, imutabilidade e igualdade por valor.',
            },
          ],
        },
        {
          titulo: 'Tuplas e desconstrução',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                '(string Nome, int Idade) pessoa = ("Ana", 29);\nConsole.WriteLine(pessoa.Nome);\n\nvar (nome, idade) = pessoa;                         // desconstrução\nvar chamado = new Chamado(1, "Rede", Status.Aberto);\nvar (id, titulo, situacao) = chamado;               // records permitem desconstruir\n\n(int, int) MinMax(int[] v) => (v.Min(), v.Max());',
              legenda:
                'Tuplas são ótimas para retornos rápidos; para dados que circulam, prefira um record com nome.',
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
          titulo: 'Modelando com tipos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public enum Pagamento { Cartao, Pix, Boleto }\n\npublic abstract record Evento(DateTime Quando);\npublic record ChamadoAberto(DateTime Quando, int Id, string Titulo) : Evento(Quando);\npublic record ChamadoFechado(DateTime Quando, int Id, string Solucao) : Evento(Quando);\n\nstring Descrever(Evento e) => e switch\n{\n    ChamadoAberto a => $"Aberto #{a.Id}: {a.Titulo}",\n    ChamadoFechado f => $"Fechado #{f.Id}: {f.Solucao}",\n    _ => "Evento desconhecido"\n};\n\nvar inicial = new ChamadoAberto(DateTime.UtcNow, 1, "Rede lenta");\nConsole.WriteLine(Descrever(inicial));',
              legenda:
                'Hierarquias de records + `switch` com padrões são uma forma elegante de modelar variantes.',
            },
          ],
        },
        {
          titulo: 'Value objects: tipos que dizem mais',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public readonly record struct Cpf\n{\n    public string Valor { get; }\n    public Cpf(string valor)\n    {\n        var digitos = new string(valor.Where(char.IsDigit).ToArray());\n        if (digitos.Length != 11) throw new ArgumentException("CPF deve ter 11 dígitos");\n        Valor = digitos;\n    }\n    public override string ToString() => Valor;\n}\n// void Cadastrar(Cpf cpf) em vez de void Cadastrar(string cpf): impossível passar lixo',
              legenda: 'O tipo carrega a **validação**: onde existe um `Cpf`, ele é válido.',
            },
          ],
        },
        {
          titulo: 'Como escolher o tipo',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Tem identidade e ciclo de vida?',
                  texto: 'Sim: `class`. Exemplo: `Pedido`.',
                },
                {
                  titulo: 'É um valor pequeno e imutável?',
                  texto: 'Sim: `readonly record struct`.',
                },
                { titulo: 'É um dado comparado por conteúdo?', texto: '`record`.' },
                {
                  titulo: 'É um conjunto fixo de opções?',
                  texto: '`enum` (com `[Flags]` se combináveis).',
                },
                { titulo: 'Precisa de herança ou mutabilidade?', texto: '`class`.' },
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
                'Em projetos reais, records são usados em respostas de APIs, mensagens e objetos de valor; enums, em status e categorias; structs, em código sensível a desempenho (coordenadas, cores, valores monetários). Um domínio com tipos próprios (`Cpf`, `Dinheiro`, `Email`) torna as regras explícitas e os bugs, mais raros: o compilador passa a ajudar a revisão.',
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
                '**Structs grandes ou mutáveis:** a cópia a cada passagem custa e causa bugs (a alteração vai para a cópia).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Boxing:** tratar struct como `object` ou interface aloca no heap, perdendo a vantagem.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`enum` com valor inválido:** `(Status)99` compila e existe. Valide com `Enum.IsDefined`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Gravar o valor numérico do enum** no banco: reordenar quebra os dados. Grave o nome (texto) ou valores explícitos fixos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Records com listas mutáveis dentro:** a igualdade e a imutabilidade são só superficiais.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`record` como entidade de banco com identidade:** use `class`; records comparam por valor, entidades por identidade.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`default(struct)`** cria o struct com campos zerados, o que pode burlar validações do construtor.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Flags:** use potências de 2 (1, 2, 4, 8...), senão as combinações ficam ambíguas.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um sistema guardava o status do pedido como texto e acumulou "Cancelado", "cancelado" e "CANCELADO". Relatórios contavam três grupos. Criaram um `enum StatusPedido`, migraram os dados com uma normalização e passaram a gravar o nome do enum no banco, com conversão no EF Core. O compilador passou a barrar valores inventados, e o relatório voltou a bater.',
            },
          ],
        },
        {
          titulo: 'Por dentro: igualdade em records e structs',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Para um **record class**, o compilador gera `Equals` comparando **todos os campos** (e o tipo), `GetHashCode` consistente e os operadores `==`/`!=`. Para um **struct** comum, a igualdade padrão usa reflexão ou comparação de bytes e pode ser **lenta**; implementar `IEquatable<T>` (ou usar `record struct`) a torna rápida. O `with` cria uma **cópia rasa** com as alterações, o que significa que objetos aninhados (listas, por exemplo) continuam compartilhados entre o original e a cópia.',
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
                ['Enum', 'conjunto fixo; `[Flags]` combina'],
                ['Struct', 'valor pequeno e imutável'],
                ['Record', 'igualdade por valor, `with`'],
                ['`record struct`', 'record de valor'],
                ['Boxing', 'evite tratar struct como object'],
                ['Value object', 'tipo próprio que valida'],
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
                  'Quando usar um record?',
                  'para dados comparados por valor, como DTOs e objetos de valor',
                ],
                ['O que faz `with` em um record?', 'cria uma cópia com as alterações indicadas'],
                ['Quando usar struct?', 'em valores pequenos, imutáveis e semanticamente um valor'],
                ['Para que serve `[Flags]`?', 'permitir combinar várias opções de um enum'],
                [
                  'Por que não gravar o número do enum no banco?',
                  'reordenar as constantes corrompe os dados',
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
                'Próxima aula: **Namespaces, organização e estáticos**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
