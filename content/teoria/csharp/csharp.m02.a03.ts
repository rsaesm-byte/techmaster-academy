import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'csharp.m02.a03',
  resumo:
    'C#: interfaces e classes abstratas, contratos, implementação múltipla, implementação explícita, membros default, injeção de dependência, IComparable, IEnumerable, IDisposable e quando usar cada abstração.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Contratos e esqueletos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma **interface** define um **contrato**: o que uma classe se compromete a oferecer, sem dizer como. Uma **classe abstrata** é um **esqueleto** parcialmente implementado, que não pode ser instanciado. Ambas permitem **programar para abstrações**, deixando o código flexível, substituível e fácil de testar. Por convenção, nomes de interfaces começam com **`I`** (`IRepositorio`, `INotificador`).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'A interface é a **tomada padrão da parede**: qualquer aparelho com o plugue certo funciona, seja secador ou carregador; quem fornece a energia não conhece cada aparelho.',
            },
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public interface INotificador\n{\n    void Enviar(string destinatario, string mensagem);\n}\n\npublic class NotificadorEmail : INotificador\n{\n    public void Enviar(string destinatario, string mensagem)\n        => Console.WriteLine($"E-mail para {destinatario}: {mensagem}");\n}\n\npublic class NotificadorSms : INotificador\n{\n    public void Enviar(string destinatario, string mensagem)\n        => Console.WriteLine($"SMS para {destinatario}: {mensagem}");\n}',
              legenda:
                'Quem usa um `INotificador` não sabe, nem precisa saber, se é e-mail ou SMS.',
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
          titulo: 'Interface x classe abstrata',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['', 'Interface', 'Classe abstrata'],
              linhas: [
                ['finalidade', 'contrato (o que fazer)', 'base parcial (o que + um pouco de como)'],
                ['estado (campos)', 'não tem', 'pode ter'],
                ['construtor', 'não', 'sim'],
                ['herança múltipla', 'uma classe implementa **várias**', 'só **uma** base'],
                [
                  'membros',
                  'assinaturas; implementação padrão opcional (C# 8+)',
                  'abstratos e concretos',
                ],
                [
                  'quando usar',
                  'capacidades e múltiplas implementações',
                  'código e estado comuns a classes muito próximas',
                ],
              ],
              legenda:
                'Regra prática: comece com **interface**; use classe abstrata quando houver código e estado comuns que valham compartilhar.',
            },
          ],
        },
        {
          titulo: 'Interfaces importantes do .NET',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Interface', 'Para quê'],
              linhas: [
                ['`IEnumerable<T>`', 'permite percorrer com `foreach` e usar LINQ'],
                ['`IComparable<T>`', 'ordem natural (`CompareTo`)'],
                ['`IEquatable<T>`', 'igualdade tipada'],
                ['`IDisposable`', 'liberar recursos (`using`)'],
                ['`IComparer<T>`', 'ordem alternativa'],
                ['`ILogger<T>`', 'registro de logs (ASP.NET)'],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public class Arquivo : IDisposable\n{\n    private readonly StreamReader _leitor;\n    public Arquivo(string caminho) => _leitor = new StreamReader(caminho);\n    public string? LerLinha() => _leitor.ReadLine();\n    public void Dispose() => _leitor.Dispose();\n}\n\nusing (var a = new Arquivo("dados.txt")) { Console.WriteLine(a.LerLinha()); }   // Dispose automático\nusing var b = new Arquivo("dados.txt");        // forma curta: libera ao fim do escopo',
              legenda: '`using` garante o `Dispose` mesmo se houver exceção.',
            },
          ],
        },
        {
          titulo: 'Implementação padrão e explícita',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public interface IDesconto\n{\n    decimal Aplicar(decimal valor);\n    string Descricao => "Desconto";                 // membro com implementação padrão\n}\n\npublic interface IA { void Fazer(); }\npublic interface IB { void Fazer(); }\npublic class Duplo : IA, IB\n{\n    void IA.Fazer() => Console.WriteLine("de A");   // implementação explícita\n    void IB.Fazer() => Console.WriteLine("de B");\n}',
              legenda:
                'A implementação explícita resolve o conflito quando duas interfaces têm o mesmo membro.',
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
          titulo: 'Programar para a interface (injeção de dependência)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public class ServicoChamados(INotificador notificador)       // recebe a abstração\n{\n    public void Fechar(string solicitante)\n    {\n        // ... regras de fechar o chamado ...\n        notificador.Enviar(solicitante, "Seu chamado foi fechado.");\n    }\n}\n\n// em produção\nvar servico = new ServicoChamados(new NotificadorEmail());\n\n// em teste: um dublê simples\nclass NotificadorFalso : INotificador\n{\n    public List<string> Enviadas { get; } = [];\n    public void Enviar(string d, string m) => Enviadas.Add($"{d}:{m}");\n}',
              legenda:
                'Receber a dependência pelo construtor facilita trocar implementações e testar sem enviar e-mails de verdade.',
            },
          ],
        },
        {
          titulo: 'Ordenação com IComparable',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public record Chamado(int Id, string Titulo, int Prioridade) : IComparable<Chamado>\n{\n    public int CompareTo(Chamado? outro) => Prioridade.CompareTo(outro?.Prioridade ?? 0);\n}\n\nvar lista = new List<Chamado> { new(1, "Rede", 2), new(2, "Impressora", 1) };\nlista.Sort();                                             // usa CompareTo\nlista.Sort((a, b) => string.Compare(a.Titulo, b.Titulo)); // ordem alternativa',
              legenda:
                '`IComparable` define a ordem **natural**; para outras ordens, passe uma comparação.',
            },
          ],
        },
        {
          titulo: 'Como escolher',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Identifique o que varia',
                  texto: 'Envio, armazenamento, cálculo, fonte de dados.',
                },
                { titulo: 'Defina a interface mínima', texto: 'Só o que o cliente precisa.' },
                {
                  titulo: 'Crie uma implementação por variação',
                  texto: 'E uma falsa para testes.',
                },
                {
                  titulo: 'Injete pelo construtor',
                  texto: 'Quem monta o objeto escolhe a implementação.',
                },
                {
                  titulo: 'Considere a classe abstrata',
                  texto: 'Se as implementações repetem muito código.',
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
                'Sistemas bem projetados têm **interfaces nas fronteiras**: repositórios, clientes de API, serviços de e-mail, relógio. Isso permite trocar o banco, simular serviços externos em testes e dividir o trabalho entre equipes que combinam o contrato e trabalham em paralelo. No ASP.NET Core, a **injeção de dependência** é nativa, e quase toda classe de serviço recebe interfaces no construtor.',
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
                '**Interface para tudo, sem necessidade:** se há uma única implementação e nenhuma razão para variar, é só burocracia.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Interfaces "gordas"** com dezenas de métodos: dividir em interfaces pequenas (Segregação de Interfaces).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer o `Dispose`/`using`** com recursos de arquivo, rede ou banco: vazamento de conexões.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`is` em cadeia** para tratar cada implementação: o comportamento deveria estar na interface.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Mudar uma interface publicada:** quebra todas as implementações. Evolua com membros padrão ou nova interface.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Estado em classe abstrata mal pensado**, que acopla todas as derivadas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Criar dependências com `new` dentro das classes**, impedindo trocar e testar.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Abstraia onde houver variação real ou necessidade de teste**, e não "por precaução".',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um módulo calculava frete chamando diretamente a API de uma transportadora. Quando surgiu uma segunda, o código se encheu de `if`. A equipe criou `ICalculadoraFrete` e uma implementação por transportadora, escolhida por configuração. Nos testes, uma implementação falsa devolvia valores fixos. A terceira transportadora levou meio dia para entrar, sem tocar no código existente.',
            },
          ],
        },
        {
          titulo: 'Por dentro: interfaces e desempenho',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Chamadas por interface usam um **despacho dinâmico** semelhante ao de métodos virtuais; o JIT o otimiza quando consegue identificar a implementação (e a *Dynamic PGO* do .NET moderno chega a "apostar" na implementação mais frequente). Para tipos de valor (`struct`), usar interfaces pode causar **boxing** (cópia para o heap), a menos que o código genérico use **restrições** (`where T : IComparable<T>`), que permitem chamadas diretas. É um dos motivos pelos quais bibliotecas de alto desempenho misturam generics e interfaces com cuidado.',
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
                ['Interface', 'contrato com prefixo `I`'],
                ['Classe abstrata', 'esqueleto com estado e código'],
                ['`IDisposable` / `using`', 'libera recursos'],
                ['`IEnumerable<T>`', 'base do `foreach` e do LINQ'],
                ['Injeção', 'receba a abstração no construtor'],
                ['Regra', 'comece com interface'],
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
                  'Qual a principal diferença entre interface e classe abstrata?',
                  'a interface define contrato e permite várias; a abstrata pode ter estado e código, mas só uma base',
                ],
                [
                  'Para que serve `IDisposable`?',
                  'liberar recursos como arquivos e conexões, com `using`',
                ],
                [
                  'O que é injeção de dependência?',
                  'entregar à classe as abstrações de que ela precisa, em vez de ela criá-las',
                ],
                ['Qual a convenção de nome de interfaces em C#?', 'começar com a letra I'],
                ['Quando não criar interface?', 'quando não há variação nem necessidade de teste'],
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
                'Próxima aula: **Structs, enums e records**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
