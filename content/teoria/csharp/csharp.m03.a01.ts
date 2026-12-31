import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'csharp.m03.a01',
  resumo:
    'C#: tratamento de exceções com try, catch, finally, throw, filtros when, hierarquia Exception, exceções personalizadas, using, ArgumentException e guard clauses, log com contexto e boas práticas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Quando algo dá errado',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Arquivo ausente, rede fora do ar, entrada inválida: situações inesperadas são normais. Em C#, elas são representadas por **exceções**, objetos que **interrompem o fluxo normal** e sobem pela pilha de chamadas até alguém **tratá-las**. Tratar bem exceções separa o caminho feliz do caminho de erro e permite reagir de forma controlada, em vez de o programa simplesmente encerrar.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É o **alarme de incêndio de um prédio**: algo grave acontece, o fluxo normal para, o alarme soa e a brigada (o `catch`) assume. Se ninguém atender, o prédio é evacuado (o programa encerra).',
            },
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'try\n{\n    int resultado = 10 / divisor;                  // pode lançar DivideByZeroException\n    Console.WriteLine(resultado);\n}\ncatch (DivideByZeroException)\n{\n    Console.WriteLine("Não é possível dividir por zero");\n}\nfinally\n{\n    Console.WriteLine("Sempre executa");           // limpeza\n}',
              legenda:
                '`try` envolve o código de risco; `catch` trata; `finally` sempre executa, com ou sem erro.',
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
          titulo: 'A hierarquia de exceções',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'System.Exception\n ├── SystemException\n │    ├── NullReferenceException\n │    ├── ArgumentException\n │    │     ├── ArgumentNullException\n │    │     └── ArgumentOutOfRangeException\n │    ├── InvalidOperationException\n │    ├── IndexOutOfRangeException\n │    ├── FormatException\n │    ├── IOException (FileNotFoundException ...)\n │    └── ...\n └── ApplicationException (evite herdar)',
              legenda:
                'Ao contrário do Java, C# **não tem exceções verificadas**: o compilador não obriga a tratar ou declarar.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Exceção', 'Quando lançar'],
              linhas: [
                ['`ArgumentNullException`', 'argumento nulo inválido'],
                ['`ArgumentOutOfRangeException`', 'valor fora da faixa'],
                ['`ArgumentException`', 'argumento inválido em geral'],
                [
                  '`InvalidOperationException`',
                  'operação inválida para o **estado atual** do objeto',
                ],
                [
                  '`NotSupportedException` / `NotImplementedException`',
                  'recurso não suportado / ainda não feito',
                ],
                ['`KeyNotFoundException`', 'chave inexistente'],
                ['personalizada', 'erros do **negócio** (ex.: `SaldoInsuficienteException`)'],
              ],
            },
          ],
        },
        {
          titulo: 'throw, filtros e múltiplos catch',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'static void Sacar(decimal saldo, decimal valor)\n{\n    ArgumentOutOfRangeException.ThrowIfNegativeOrZero(valor);      // guarda moderna\n    if (valor > saldo) throw new InvalidOperationException("Saldo insuficiente");\n}\n\ntry\n{\n    var linhas = File.ReadAllLines("dados.txt");\n}\ncatch (FileNotFoundException ex)                    // específica primeiro\n{\n    Console.WriteLine($"Arquivo não encontrado: {ex.FileName}");\n}\ncatch (IOException ex) when (ex.Message.Contains("em uso"))     // filtro when\n{\n    Console.WriteLine("Arquivo em uso por outro processo");\n}\ncatch (Exception ex)\n{\n    Console.WriteLine($"Falha inesperada: {ex.Message}");\n    throw;                                           // relança PRESERVANDO a stack trace\n}',
              legenda:
                'Use `throw;` (sem a variável) para relançar: `throw ex;` apaga a stack trace original.',
            },
          ],
        },
        {
          titulo: 'using e liberação de recursos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'using var leitor = new StreamReader("dados.txt");        // Dispose automático ao fim do escopo\nstring? linha;\nwhile ((linha = leitor.ReadLine()) is not null)\n    Console.WriteLine(linha);\n\n// equivalente com bloco\nusing (var conexao = new SqlConnection(texto))\n{\n    conexao.Open();\n}                                                            // Dispose, mesmo com exceção',
              legenda: '`using` chama `Dispose()` ao sair do escopo, mesmo se uma exceção ocorrer.',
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
          titulo: 'Exceção própria e encadeamento',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public class SaldoInsuficienteException : Exception\n{\n    public decimal Faltante { get; }\n    public SaldoInsuficienteException(decimal faltante)\n        : base($"Faltam {faltante:C}") => Faltante = faltante;\n}\n\npublic void Sacar(decimal valor)\n{\n    if (valor > Saldo) throw new SaldoInsuficienteException(valor - Saldo);\n    Saldo -= valor;\n}\n\n// traduzindo um erro técnico, preservando a causa\ntry\n{\n    repositorio.Salvar(chamado);\n}\ncatch (SqlException ex)\n{\n    throw new InvalidOperationException($"Não foi possível salvar o chamado {chamado.Id}", ex);\n}',
              legenda:
                'Passar a exceção original (`ex`) como **InnerException** preserva toda a história do erro.',
            },
          ],
        },
        {
          titulo: 'TryParse em vez de exceções para fluxo normal',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                '// ruim: usa exceção para um caso comum\ntry { n = int.Parse(texto); } catch (FormatException) { n = 0; }\n\n// bom: sem custo de exceção\nif (!int.TryParse(texto, out int n)) n = 0;',
              legenda:
                'Exceções são **lentas** e devem ser **excepcionais**: para validar entradas, use `TryParse` e condições.',
            },
          ],
        },
        {
          titulo: 'Roteiro de tratamento',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Valide cedo',
                  texto: 'Entradas inválidas viram `ArgumentException` no início do método.',
                },
                {
                  titulo: 'Trate onde dá para agir',
                  texto:
                    'Capture no ponto em que há uma resposta útil (tentar de novo, avisar o usuário).',
                },
                {
                  titulo: 'Traduza nas fronteiras',
                  texto: 'Converta exceções técnicas em exceções de negócio, mantendo a causa.',
                },
                {
                  titulo: 'Registre com contexto',
                  texto: 'Log com mensagem, dados relevantes e stack trace.',
                },
                { titulo: 'Libere recursos', texto: '`using` sempre que possível.' },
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
                'Em produção, ninguém acompanha a tela quando algo falha: o que existe é o **log**. Em ASP.NET Core, um *middleware* global captura as exceções não tratadas e as converte em respostas padronizadas (`ProblemDetails`), registrando-as com identificador de correlação. Tratar exceções com mensagens claras, contexto (qual chamado, qual usuário) e causa preservada permite diagnosticar em minutos um problema que levaria dias.',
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
              texto: '**`catch { }` vazio:** engole o erro e esconde o problema.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**`throw ex;`** em vez de `throw;`: perde a stack trace original.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Capturar `Exception` em todo lugar:** trata inclusive bugs que deveriam aparecer.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Exceção para controle de fluxo normal** (ex.: fim de laço, validação de entrada).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Perder a causa:** `throw new X(ex.Message)` descarta a original. Passe `ex` como inner.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Logar e relançar em cada camada:** o log fica com a mesma falha repetida.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Mensagens inúteis** ("Erro"): diga o que se tentava fazer e com quais dados.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Nunca registre senhas, tokens ou dados pessoais** em mensagens de exceção e logs.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma rotina noturna "terminava com sucesso" mas faltavam dados: um `catch (Exception) { }` engolia uma falha de leitura de arquivo e seguia adiante. Ao trocar o `catch` vazio por log com o nome do arquivo e uma nova tentativa, a causa apareceu no primeiro dia: o parceiro entregava o arquivo com atraso às segundas. O problema existia havia meses; só estava **escondido**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: custo e desenrolar da pilha',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ao lançar uma exceção, o runtime captura a **stack trace**, procura o `catch` compatível subindo pela pilha (**duas passagens**: primeiro avalia filtros `when`, depois executa os `finally`) e só então desenrola. É um caminho caro, milhares de vezes mais lento que um retorno comum, e por isso não deve ser usado em fluxos frequentes. Em código assíncrono, a exceção de uma `Task` fica guardada nela e é lançada no `await`; sem `await`, ela passa **despercebida**. Os filtros `when` são úteis porque avaliam a condição **antes** de desenrolar a pilha, preservando o contexto para depuração.',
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
                ['`try/catch/finally`', 'trata e limpa'],
                ['`throw;`', 'relança preservando a pilha'],
                ['`when`', 'filtra o `catch`'],
                ['`using`', '`Dispose` automático'],
                ['Causa', 'sempre como InnerException'],
                ['Fluxo normal', 'use `TryParse`, não exceções'],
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
                  'Qual a diferença entre `throw;` e `throw ex;`?',
                  '`throw;` preserva a stack trace original',
                ],
                ['C# tem exceções verificadas?', 'não'],
                ['Para que serve o `using`?', 'liberar recursos automaticamente com `Dispose`'],
                ['Por que evitar exceções no fluxo normal?', 'são lentas e confundem o fluxo'],
                ['O que é uma InnerException?', 'a exceção original que causou a atual'],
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
                'Próxima aula: **Coleções e LINQ**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
