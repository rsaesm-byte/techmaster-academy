import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cz11 = montar({
  id: 'csharp.m03.a01',
  titulo: 'C#: tratamento de exceções',
  objetivo:
    'Tratar erros com try, catch e finally, lançar exceções próprias e liberar recursos com using.',
  pre: ['csharp.m02.a05'],
  min: 30,
  diag: mc(
    'Qual bloco sempre executa, com ou sem exceção?',
    'finally',
    [
      ['catch, que só roda quando ocorre uma exceção', 'catch depende do erro.'],
      ['try, que só guarda o código que pode falhar', 'try não garante limpeza.'],
    ],
    'finally serve para limpeza.',
    0,
  ),
  simples: {
    titulo: 'Quando algo dá errado',
    texto:
      '```\ntry\n{\n    int n = int.Parse(texto);\n    Console.WriteLine(100 / n);\n}\ncatch (FormatException)\n{\n    Console.WriteLine("Não é um número.");\n}\ncatch (DivideByZeroException ex)\n{\n    Console.WriteLine(ex.Message);\n}\nfinally\n{\n    Console.WriteLine("Fim.");\n}\n```\n\n- **Hierarquia:** tudo deriva de `Exception`; capture do mais específico ao mais geral.\n- **throw** lança; **throw;** relança preservando a pilha.\n- **Exceção própria:** `class SaldoInsuficienteException : Exception { ... }`.\n- **using** libera recursos automaticamente (`using var arq = File.OpenRead(...)`).\n- **Filtros:** `catch (Exception ex) when (ex.Message.Contains("x"))`.\n\n**Boas práticas:**\n- Valide antes; exceção é para o **inesperado**.\n- Não engula erros (`catch { }`).\n- Use `TryParse` para entradas previsíveis.',
    essencial: 'try, catch e finally controlam falhas; using garante a liberação de recursos.',
    guiado:
      'Ao tratar:\n1. Valide antes.\n2. Capture o erro específico.\n3. Registre ou relance.\n4. Libere recursos.',
    tecnico:
      'Exceções são **caras** em desempenho; não use para fluxo normal. Em métodos **async**, exceções são capturadas na `Task` e chegam no `await`. **ExceptionDispatchInfo** preserva informações ao relançar. Em APIs, um **middleware** global converte exceções em respostas HTTP padronizadas. Registre com **logs estruturados** incluindo contexto.',
  },
  analogia: {
    titulo: 'Rede de proteção',
    texto:
      'O trapezista treina com rede: se cair (exceção), a rede (catch) amortece, e a limpeza do palco (finally) acontece de qualquer jeito.',
    limites: 'A rede é física; no código a exceção interrompe o fluxo até ser capturada.',
  },
  demo: {
    titulo: 'Conversão segura',
    instrucoes: 'Equivale a validar e tratar o erro.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C#: int.TryParse\nfunction lerIdade(texto) {\n  const n = Number(texto);\n  return Number.isInteger(n) && n >= 0 ? n : null;\n}\nconsole.log(lerIdade("20"), lerIdade("abc"), lerIdade("-3"));',
    },
  },
  tecnica: {
    titulo: 'Blocos',
    texto:
      '- try: código arriscado.\n- catch: tratar o erro.\n- finally: limpeza.\n- throw: lançar.',
  },
  diagrama: {
    titulo: 'Fluxo do try',
    nos: [
      { forma: 'inicio', texto: 'Executar o try' },
      { forma: 'decisao', texto: 'Ocorreu exceção?' },
      { forma: 'passo', texto: 'Executar o catch correspondente' },
      { forma: 'fim', texto: 'Executar o finally' },
    ],
    descricao: 'O finally roda sempre.',
  },
  exemplo: {
    titulo: 'Exceção própria',
    codigo: {
      linguagem: 'csharp',
      fonte:
        'public class SaldoInsuficienteException : Exception\n{\n    public SaldoInsuficienteException(decimal falta)\n        : base($"Faltam {falta:F2}") { }\n}',
    },
    comentarios: [
      { linha: 1, texto: 'Herda de Exception.' },
      { linha: 3, texto: 'Mensagem com o valor que falta.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'try { Console.WriteLine(int.Parse("abc")); }\ncatch (FormatException) { Console.WriteLine("erro"); }',
      ['erro'],
      'Parse lança FormatException para texto inválido.',
      [],
      [],
      'csharp',
    ),
    mc(
      'Qual é o problema de um catch vazio?',
      'Esconde erros e dificulta descobrir falhas',
      [
        ['Faz o programa terminar sempre com erro fatal', 'Não termina o programa.'],
        ['Impede o uso de blocos finally no mesmo try', 'Não impede.'],
      ],
      'Erros engolidos viram bugs invisíveis.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual bloco libera um arquivo aberto, mesmo com erro?',
      'using var arq = File.OpenRead("x.txt");',
      ['using', 'finally', 'o using'],
      'using chama Dispose ao sair do escopo.',
      [],
      [],
      'csharp',
    ),
    mc(
      'Qual é a ordem correta dos catch?',
      'Do mais específico para o mais geral',
      [
        ['Do mais geral para o mais específico sempre', 'O geral capturaria tudo antes.'],
        ['Em ordem alfabética dos nomes das exceções', 'A ordem importa por especificidade.'],
      ],
      'O primeiro compatível é usado.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva converterIdade(texto): devolva o número inteiro se o texto for um inteiro de 0 a 150; caso contrário devolva null.',
    'function converterIdade(texto) {\n  // seu código aqui\n}',
    'function converterIdade(texto) {\n  const n = Number(texto);\n  if (texto.trim() === "" || !Number.isInteger(n)) return null;\n  return n >= 0 && n <= 150 ? n : null;\n}',
    'converterIdade',
    [
      { argumentos: ['20'], esperado: 20 },
      { argumentos: ['abc'], esperado: null },
      { argumentos: ['-1'], esperado: null },
      { argumentos: ['151'], esperado: null },
      { argumentos: [''], esperado: null },
    ],
    ['Converta com Number.', 'Valide inteiro e faixa.'],
    'Validar antes evita exceções.',
  ),
  rec: [
    associar(
      'Associe o bloco à função.',
      [
        ['try', 'Código que pode falhar'],
        ['catch', 'Trata a exceção'],
        ['finally', 'Limpeza garantida'],
        ['throw', 'Lança uma exceção'],
      ],
      'Exceções em C#.',
    ),
    completar(
      'Complete para relançar sem perder a pilha.',
      'catch (Exception) { ___; }',
      [{ aceitas: ['throw'], feedback: 'throw sozinho preserva a pilha.' }],
      'Cinco letras.',
      'csharp',
    ),
  ],
  explique: {
    enunciado: 'Explique para que servem try, catch e finally.',
    modelo:
      'O try envolve o código que pode falhar, o catch trata a exceção específica quando ela ocorre e o finally executa a limpeza sempre, haja erro ou não.',
    rubrica: ['Descreveu try', 'Descreveu catch', 'Descreveu finally'],
  },
  resumo: [
    'try/catch/finally controlam falhas.',
    'Capture do específico ao geral.',
    'Não engula exceções.',
    'using libera recursos.',
  ],
  cards: [
    ['Limpeza?', 'finally.'],
    ['Lançar?', 'throw.'],
    ['Entrada previsível?', 'TryParse.'],
    ['Recursos?', 'using.'],
  ],
  conexoes: {
    disciplinas: ['Lógica de Programação: validação.', 'Java: exceções.', 'Python: try e except.'],
    profissional: 'Tratar falhas bem separa software amador de profissional.',
  },
  extra: {
    contexto:
      'Arquivo inexistente, rede fora, entrada inválida: exceções fazem parte da vida de qualquer sistema. Tratá-las bem evita travamentos, protege dados e gera mensagens úteis para usuários e para quem mantém o código.',
    fundamentos:
      '**try / catch / finally**\n`try { ... } catch (FileNotFoundException ex) { ... } catch (Exception ex) { ... } finally { ... }`\n- Capture o **mais específico primeiro**; `catch (Exception)` por último (ou só no topo da aplicação).\n- **`finally`** roda sempre (limpeza).\n- **Filtros:** `catch (HttpRequestException ex) when (ex.StatusCode == 404)`.\n\n**Lançar:** `throw new ArgumentException("idade inválida", nameof(idade));`\n- **Relançar** preservando a pilha: `throw;` (não `throw ex;`).\n- Validações: `ArgumentNullException.ThrowIfNull(x);`.\n\n**Exceções comuns:** `ArgumentException`, `InvalidOperationException`, `NullReferenceException`, `IndexOutOfRangeException`, `FormatException`, `IOException`.\n\n**Personalizadas:** `public class SaldoInsuficienteException : Exception { ... }`.\n\n**`using` para recursos:** `using var conexao = ...;` garante `Dispose` mesmo com exceção.\n\n**Boas práticas**\n1. **Não use exceções para controle de fluxo normal**: prefira `TryParse` e verificações.\n2. **Não engula** (catch vazio); registre com **log** e a exceção inteira.\n3. Trate onde você sabe **o que fazer**; deixe subir o resto.\n4. Mensagens claras, sem vazar detalhes sensíveis ao usuário final.\n5. Em APIs, converta exceções em respostas HTTP padronizadas (middleware).\n\n**Desempenho:** lançar é caro; não use em laços comuns.',
    casos:
      '**Caso 1 — ler arquivo.**\n`catch (FileNotFoundException)` avisa "arquivo não encontrado"; `catch (UnauthorizedAccessException)` avisa sobre permissão.\n\n**Caso 2 — relançar.**\n`catch (Exception ex) { _log.LogError(ex, "falha"); throw; }` registra e mantém a pilha original.\n\n**Caso 3 — evitar exceção.**\n`int.TryParse` em vez de `int.Parse` com `try/catch` para entrada do usuário.',
  },
});
