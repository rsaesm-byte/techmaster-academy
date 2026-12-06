import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const jv11 = montar({
  id: 'java.m03.a01',
  titulo: 'Java: exceções e try-with-resources',
  objetivo:
    'Tratar erros com try/catch/finally, diferenciar exceções checked e unchecked e usar try-with-resources.',
  pre: ['java.m02.a05'],
  min: 30,
  diag: mc(
    'Qual bloco sempre executa, com erro ou sem erro?',
    'finally',
    [
      ['catch, que roda apenas quando ocorre uma exceção', 'catch só roda se houver erro.'],
      ['try, que roda apenas quando o código está correto', 'try roda, mas pode ser interrompido.'],
    ],
    'Use finally para liberar recursos.',
    0,
  ),
  simples: {
    titulo: 'Quando algo dá errado',
    texto:
      '```\ntry {\n    int n = Integer.parseInt("abc");\n} catch (NumberFormatException e) {\n    System.out.println("Número inválido");\n} finally {\n    System.out.println("Fim");\n}\n```\n\n- **Unchecked** (`RuntimeException`): erros de programação (`NullPointerException`, `IllegalArgumentException`). Não exigem `catch`.\n- **Checked** (`IOException`): o compilador **obriga** a tratar ou declarar com `throws`.\n- **Lançar:** `throw new IllegalArgumentException("idade inválida");`\n- **try-with-resources** fecha recursos automaticamente:\n```\ntry (BufferedReader r = new BufferedReader(new FileReader("a.txt"))) {\n    System.out.println(r.readLine());\n}\n```\n- **Boas práticas:** capture o mais **específico**, não engula exceções (`catch` vazio), registre em log e use mensagens claras. Crie exceções próprias quando o domínio pedir.',
    essencial:
      'try/catch/finally tratam erros; checked são obrigatórias, unchecked indicam bugs; try-with-resources fecha recursos.',
    guiado:
      'Para tratar erros:\n1. Coloque o risco no try.\n2. Capture a exceção específica.\n3. Libere recursos (finally ou try-with-resources).\n4. Registre e informe.',
    tecnico:
      'Exceções formam uma hierarquia a partir de `Throwable` (`Error` e `Exception`). `catch` múltiplo (`A | B`) evita repetição. **Encadear** com `new MeuErro("msg", causa)` preserva a causa. Lançar exceções é caro: não as use para controle de fluxo normal. Validações de entrada com `Objects.requireNonNull` falham cedo. **Fail fast** facilita a depuração.',
  },
  analogia: {
    titulo: 'Rede de proteção',
    texto:
      'Num circo, o trapezista tenta (try); se cair (exceção), a rede (catch) o segura; e, aconteça o que acontecer, os assistentes guardam o equipamento (finally).',
    limites: 'No circo a rede é uma só; no Java você escolhe uma por tipo de erro.',
  },
  demo: {
    titulo: 'Divisão segura',
    instrucoes: 'Equivale ao tratamento de erro em Java: devolver null quando não dá para dividir.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// Java: try { return a / b; } catch (ArithmeticException e) { return null; }\nfunction dividir(a, b) { return b === 0 ? null : a / b; }\nconsole.log(dividir(10, 2), dividir(1, 0));',
    },
  },
  tecnica: {
    titulo: 'Regras de ouro',
    texto:
      '- Capture o específico.\n- Nunca deixe catch vazio.\n- Feche recursos.\n- Mensagens úteis.',
  },
  diagrama: {
    titulo: 'Fluxo do try/catch',
    nos: [
      { forma: 'inicio', texto: 'Executar o bloco try' },
      { forma: 'decisao', texto: 'Ocorreu exceção?' },
      { forma: 'passo', texto: 'Sim: executar o catch correspondente' },
      { forma: 'fim', texto: 'Sempre: executar o finally' },
    ],
    descricao: 'O finally fecha o ciclo.',
  },
  exemplo: {
    titulo: 'Conversão segura',
    codigo: {
      linguagem: 'java',
      fonte:
        'try {\n    int n = Integer.parseInt(texto);\n    System.out.println(n * 2);\n} catch (NumberFormatException e) {\n    System.out.println("Número inválido");\n}',
    },
    comentarios: [
      { linha: 2, texto: 'Pode lançar exceção.' },
      { linha: 4, texto: 'Trata só o erro esperado.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'try {\n    int n = Integer.parseInt("abc");\n} catch (NumberFormatException e) {\n    System.out.println("inválido");\n}',
      ['inválido', 'invalido'],
      'parseInt falha e o catch roda.',
      [],
      [],
      'java',
    ),
    mc(
      'O que é uma exceção checked?',
      'Uma que o compilador obriga a tratar ou declarar',
      [
        [
          'Uma que só ocorre quando o código foi verificado antes',
          'Não tem relação com verificação prévia.',
        ],
        ['Uma que nunca interrompe o programa em execução', 'Interrompe, se não tratada.'],
      ],
      'IOException é checked.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código mostra?',
      'try {\n    System.out.println("a");\n} finally {\n    System.out.println("b");\n}',
      ['a b', 'a\nb', 'ab'],
      'O finally sempre roda depois.',
      [],
      [],
      'java',
    ),
    mc(
      'Por que evitar um catch vazio?',
      'Porque esconde erros e dificulta descobrir o problema',
      [
        ['Porque o compilador recusa blocos catch sem comandos', 'O compilador aceita.'],
        ['Porque deixa o programa mais lento que o normal', 'Não afeta velocidade.'],
      ],
      'Registre ou relance.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva dividirSeguro(a, b): devolva a / b, ou null se b for 0.',
    'function dividirSeguro(a, b) {\n  // seu código aqui\n}',
    'function dividirSeguro(a, b) {\n  return b === 0 ? null : a / b;\n}',
    'dividirSeguro',
    [
      { argumentos: [10, 2], esperado: 5 },
      { argumentos: [1, 0], esperado: null },
      { argumentos: [0, 5], esperado: 0 },
    ],
    ['Teste o divisor antes.', 'Devolva null no caso inválido.'],
    'Validar antes evita a exceção.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['try', 'Bloco com o código arriscado'],
        ['catch', 'Trata um tipo de exceção'],
        ['finally', 'Sempre executa no final'],
        ['throw', 'Lança uma exceção'],
      ],
      'Exceções em Java.',
    ),
    completar(
      'Complete o tratamento.',
      'try {\n    f();\n} ___ (Exception e) {\n    log(e);\n}',
      [{ aceitas: ['catch'], feedback: 'catch recebe a exceção.' }],
      'Capture o tipo mais específico.',
      'java',
    ),
  ],
  explique: {
    enunciado: 'Explique try, catch e finally e a diferença entre checked e unchecked.',
    modelo:
      'O try contém o código arriscado, o catch trata o erro e o finally sempre executa para liberar recursos. Checked são exceções que o compilador obriga a tratar; unchecked indicam erros de programação e não exigem tratamento.',
    rubrica: ['Explicou try, catch e finally', 'Definiu checked', 'Definiu unchecked'],
  },
  resumo: [
    'try/catch/finally tratam erros.',
    'Checked: obrigatórias; unchecked: bugs.',
    'try-with-resources fecha recursos.',
    'Nunca engula exceções.',
  ],
  cards: [
    ['Sempre executa?', 'finally.'],
    ['Lançar?', 'throw.'],
    ['Declarar?', 'throws.'],
    ['Fechar recursos?', 'try-with-resources.'],
  ],
  conexoes: {
    disciplinas: [
      'Python: try/except.',
      'JavaScript: try/catch.',
      'Engenharia de Software: logs e tratamento de falhas.',
    ],
    profissional: 'Sistemas robustos tratam falhas com clareza e registram o que ocorreu.',
  },
  extra: {
    contexto:
      'Em sistemas reais, o arquivo não existe, a rede cai, o usuário digita errado. Exceções são o mecanismo do Java para lidar com isso sem derrubar o programa. Tratar bem erros separa um sistema confiável de um frágil.',
    fundamentos:
      '**O que é:** um objeto que representa um erro e **interrompe o fluxo normal** até alguém tratá-lo.\n\n**Hierarquia:** `Throwable` → `Error` (problemas graves da JVM, não trate) e `Exception`.\n- **Checked (verificadas):** o compilador **obriga** a tratar ou declarar (`IOException`, `SQLException`).\n- **Unchecked:** `RuntimeException` e filhas (`NullPointerException`, `IllegalArgumentException`, `ArrayIndexOutOfBoundsException`); indicam bugs.\n\n**try / catch / finally**\n`try { ... } catch (IOException e) { ... } finally { ... }`\n- Capture o **mais específico** primeiro; evite `catch (Exception e)` vazio.\n- `finally` roda sempre (limpeza).\n\n**throw e throws:** `throw new IllegalArgumentException("idade inválida");` lança; `void ler() throws IOException` declara que pode lançar.\n\n**try-with-resources:** fecha recursos automaticamente (`AutoCloseable`).\n`try (BufferedReader r = new BufferedReader(new FileReader("a.txt"))) { ... }`\n\n**Exceções próprias:** `class SaldoInsuficienteException extends Exception`.\n\n**Boas práticas**\n1. Não engula exceções (`catch` vazio).\n2. **Registre** (log) com a causa.\n3. Mensagens úteis.\n4. Valide cedo e lance exceções claras.',
    casos:
      '**Caso 1 — ler arquivo.**\nCom try-with-resources, o arquivo fecha mesmo se der erro no meio da leitura.\n\n**Caso 2 — regra de negócio.**\n`sacar(500)` com saldo 100 lança `SaldoInsuficienteException`; a camada de cima mostra a mensagem ao usuário.\n\n**Caso 3 — catch vazio.**\nO erro some e ninguém sabe por que o dado não foi gravado. Ao menos registre a exceção.',
  },
});
