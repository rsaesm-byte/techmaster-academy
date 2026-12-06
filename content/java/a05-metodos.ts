import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const jv05 = montar({
  id: 'java.m01.a05',
  titulo: 'Java: métodos e recursão',
  objetivo:
    'Criar métodos com parâmetros e retorno, sobrecarregá-los e entender recursão e escopo.',
  pre: ['java.m01.a04'],
  min: 30,
  diag: mc(
    'O que significa o tipo de retorno void em um método?',
    'Que o método não devolve nenhum valor',
    [
      ['Que o método devolve sempre o número zero', 'void não devolve nada.'],
      ['Que o método só pode ser chamado uma vez', 'Não há esse limite.'],
    ],
    'Use return valor; quando houver tipo.',
    0,
  ),
  simples: {
    titulo: 'Pedaços reutilizáveis',
    texto:
      '**Método:** `tipoDeRetorno nome(parâmetros) { ... }`\n\n```\npublic static int somar(int a, int b) {\n    return a + b;\n}\n\npublic static void saudar(String nome) {\n    System.out.println("Oi, " + nome);\n}\n```\n\n- `static` permite chamar sem criar objeto (por enquanto, use nos exemplos de `main`).\n- **Sobrecarga:** mesmo nome, parâmetros diferentes (`somar(int, int)` e `somar(double, double)`).\n- Parâmetros são passados **por valor** (cópia; em objetos, a cópia da referência).\n- **Escopo:** variáveis existem só dentro do bloco `{ }` onde foram declaradas.\n- **Recursão:** o método chama a si mesmo, com **caso base**:\n```\nstatic int fatorial(int n) {\n    if (n <= 1) return 1;\n    return n * fatorial(n - 1);\n}\n```\nSem caso base ocorre **StackOverflowError**.',
    essencial:
      'Métodos organizam o código: parâmetros, retorno, sobrecarga e escopo. Na recursão, defina sempre o caso base.',
    guiado:
      'Para criar um método:\n1. Dê um nome de verbo.\n2. Defina parâmetros e tipo de retorno.\n3. Retorne o resultado.\n4. Teste com valores diferentes.',
    tecnico:
      'Cada chamada cria um **quadro de pilha** (stack frame) com variáveis locais. Métodos pequenos e com **um propósito** facilitam teste e leitura. Varargs (`int... nums`) aceitam argumentos variáveis. A recursão profunda pode estourar a pilha; muitas vezes um laço é mais seguro. Em Java, não há valores padrão de parâmetro: use sobrecarga.',
  },
  analogia: {
    titulo: 'Receita de cozinha',
    texto:
      'Uma receita (método) recebe ingredientes (parâmetros) e entrega o prato (retorno). Você pode usá-la várias vezes, com ingredientes diferentes.',
    limites: 'Uma receita é lida por pessoas; a JVM executa o método e empilha as chamadas.',
  },
  demo: {
    titulo: 'Fatorial',
    instrucoes: 'Compare, em JS, o fatorial recursivo igual ao do Java.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// Java: static int fatorial(int n) { if (n <= 1) return 1; return n * fatorial(n - 1); }\nconst fatorial = (n) => (n <= 1 ? 1 : n * fatorial(n - 1));\nconsole.log(fatorial(5));',
    },
  },
  tecnica: {
    titulo: 'Boas práticas',
    texto:
      '- Nome de verbo.\n- Um método, uma tarefa.\n- Poucos parâmetros.\n- Sempre um caso base na recursão.',
  },
  diagrama: {
    titulo: 'Chamando um método',
    nos: [
      { forma: 'inicio', texto: 'Chamada somar(2, 3)' },
      { forma: 'passo', texto: 'Parâmetros recebem cópias dos valores' },
      { forma: 'passo', texto: 'O corpo é executado' },
      { forma: 'fim', texto: 'return devolve o resultado ao chamador' },
    ],
    descricao: 'Entrada, processamento e retorno.',
  },
  exemplo: {
    titulo: 'Somar e saudar',
    codigo: {
      linguagem: 'java',
      fonte:
        'public static int somar(int a, int b) {\n    return a + b;\n}\n\npublic static void main(String[] args) {\n    int r = somar(2, 3);\n    System.out.println(r);\n}',
    },
    comentarios: [
      { linha: 1, texto: 'Retorna int e recebe dois int.' },
      { linha: 2, texto: 'return devolve a soma.' },
      { linha: 6, texto: 'Mostra 5.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'static int dobro(int x) {\n    return x * 2;\n}\nSystem.out.println(dobro(4));',
      ['8'],
      '4 vezes 2 é 8.',
      [],
      [],
      'java',
    ),
    mc(
      'O que é sobrecarga de métodos?',
      'Métodos com o mesmo nome e parâmetros diferentes',
      [
        ['Um método que chama a si mesmo até chegar ao fim', 'Isso é recursão.'],
        ['Um método que recebe mais argumentos do que aceita', 'Isso gera erro de compilação.'],
      ],
      'A lista de parâmetros diferencia.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código mostra?',
      'static int f(int n) {\n    if (n <= 1) return 1;\n    return n * f(n - 1);\n}\nSystem.out.println(f(4));',
      ['24'],
      '4 × 3 × 2 × 1 = 24.',
      [],
      [],
      'java',
    ),
    mc(
      'O que acontece em uma recursão sem caso base?',
      'StackOverflowError, por excesso de chamadas',
      [
        ['O método termina sozinho depois de dez chamadas', 'Não há limite assim.'],
        ['O compilador recusa o código e não gera bytecode', 'O compilador não detecta isso.'],
      ],
      'A pilha se esgota.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva fatorial(n): devolva n! (fatorial(0) e fatorial(1) valem 1).',
    'function fatorial(n) {\n  // seu código aqui\n}',
    'function fatorial(n) {\n  if (n <= 1) return 1;\n  return n * fatorial(n - 1);\n}',
    'fatorial',
    [
      { argumentos: [5], esperado: 120 },
      { argumentos: [0], esperado: 1 },
      { argumentos: [1], esperado: 1 },
    ],
    ['Defina o caso base primeiro.', 'Depois chame fatorial(n - 1).'],
    'A recursão se apoia no caso base.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['void', 'Método sem retorno'],
        ['Sobrecarga', 'Mesmo nome, parâmetros diferentes'],
        ['Caso base', 'Condição que encerra a recursão'],
        ['Escopo', 'Onde a variável existe'],
      ],
      'Métodos em Java.',
    ),
    completar(
      'Complete para devolver o resultado.',
      'static int somar(int a, int b) {\n    ___ a + b;\n}',
      [{ aceitas: ['return'], feedback: 'return devolve o valor.' }],
      'O tipo deve combinar com int.',
      'java',
    ),
  ],
  explique: {
    enunciado: 'Explique o que é recursão e qual é o seu risco.',
    modelo:
      'Recursão é um método que chama a si mesmo para resolver um problema menor, com um caso base que encerra as chamadas. Sem caso base, ocorre StackOverflowError.',
    rubrica: ['Definiu recursão', 'Citou o caso base', 'Citou StackOverflowError'],
  },
  resumo: [
    'Métodos têm parâmetros e retorno.',
    'Sobrecarga: mesmo nome, parâmetros diferentes.',
    'Escopo limita onde a variável existe.',
    'Recursão precisa de caso base.',
  ],
  cards: [
    ['void?', 'Sem retorno.'],
    ['Sobrecarga?', 'Mesmo nome, outros parâmetros.'],
    ['Caso base?', 'Para a recursão.'],
    ['Erro da recursão infinita?', 'StackOverflowError.'],
  ],
  conexoes: {
    disciplinas: [
      'Lógica de Programação: funções.',
      'Python: def e retorno.',
      'Engenharia de Software: funções pequenas e testáveis.',
    ],
    profissional:
      'Dividir o problema em métodos é a habilidade central de quem programa profissionalmente.',
  },
  extra: {
    contexto:
      'Métodos organizam o código em partes reutilizáveis. A recursão (um método que chama a si mesmo) resolve elegantemente problemas que se repetem em versões menores, como fatorial, árvores e pastas dentro de pastas.',
    fundamentos:
      '**Declaração:** `static int somar(int a, int b) { return a + b; }`\n- Partes: **tipo de retorno** (`void` se nada devolve), **nome**, **parâmetros**, **corpo**.\n- **Sobrecarga:** mesmo nome com parâmetros diferentes (`somar(int,int)` e `somar(double,double)`).\n- Java passa argumentos **por valor**: alterar o parâmetro primitivo não muda o original. Em objetos, passa-se a **referência** (alterações no objeto aparecem fora).\n\n**Boas práticas:** um método, uma responsabilidade; nomes com verbo; poucos parâmetros.\n\n**Recursão**\nTodo método recursivo tem:\n1. **Caso base:** quando para.\n2. **Passo recursivo:** chama a si mesmo com um problema **menor**.\n`static int fatorial(int n) { if (n <= 1) return 1; return n * fatorial(n - 1); }`\n\n**Pilha de chamadas:** cada chamada ocupa espaço; sem caso base (ou muito profunda), ocorre `StackOverflowError`.\n\n**Quando usar:** estruturas recursivas (árvores, pastas), divisão e conquista. Para contagens simples, um laço é mais eficiente.\n\n**Dica:** teste com valores pequenos (n=0, 1, 2) e acompanhe a pilha no papel.',
    casos:
      '**Caso 1 — fatorial(4).**\n4 × fatorial(3) → 4 × 3 × fatorial(2) → 4 × 3 × 2 × fatorial(1) = 24.\n\n**Caso 2 — sem caso base.**\n`f(n) { return f(n-1); }` nunca para: `StackOverflowError`.\n\n**Caso 3 — sobrecarga.**\n`imprimir(int)` e `imprimir(String)` com o mesmo nome; o compilador escolhe pelo tipo do argumento.',
  },
});
