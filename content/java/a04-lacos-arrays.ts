import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const jv04 = montar({
  id: 'java.m01.a04',
  titulo: 'Java: laços e arrays',
  objetivo: 'Repetir com for, while e for-each e guardar valores em arrays de tamanho fixo.',
  pre: ['java.m01.a03'],
  min: 30,
  diag: mc(
    'Qual é o índice do primeiro elemento de um array em Java?',
    '0',
    [
      ['1, como na contagem comum de itens', 'Arrays começam em 0.'],
      ['-1, para indicar o início da sequência', 'Índices negativos geram erro.'],
    ],
    'Um array de tamanho n vai de 0 a n-1.',
    0,
  ),
  simples: {
    titulo: 'Repetir e guardar',
    texto:
      '**Laços:**\n```\nfor (int i = 0; i < 5; i++) {\n    System.out.println(i);\n}\nint n = 3;\nwhile (n > 0) { n--; }\ndo { n++; } while (n < 3);\n```\n- `break` sai do laço; `continue` pula para a próxima volta.\n\n**Arrays:** tamanho **fixo**, mesmo tipo.\n```\nint[] notas = {7, 8, 9};\nint[] zeros = new int[5];\nSystem.out.println(notas.length);   // 3\nnotas[0] = 10;\nfor (int nota : notas) {            // for-each\n    System.out.println(nota);\n}\n```\n**Erros comuns:** acessar `notas[3]` lança **ArrayIndexOutOfBoundsException**; e `i <= notas.length` é "um a mais".\n\nPara listas que crescem, use `ArrayList` (veremos adiante).',
    essencial:
      'for, while e for-each repetem; arrays guardam valores do mesmo tipo com tamanho fixo e índices de 0 a length-1.',
    guiado:
      'Para percorrer:\n1. Use for-each para ler tudo.\n2. Use for com índice quando precisar da posição.\n3. Limite com i < length.',
    tecnico:
      'Arrays são **objetos** com `length` (campo, não método), inicializados com zeros, `false` ou `null`. `Arrays.toString`, `Arrays.sort` e `Arrays.copyOf` estão em `java.util.Arrays`. Matrizes são arrays de arrays (`int[][]`). O laço `for` evita erros de limite quando escrito com `i < length`. Para grandes coleções dinâmicas, prefira `List`.',
  },
  analogia: {
    titulo: 'Prateleira numerada',
    texto:
      'Cada prateleira tem um número de 0 a n-1. Você anda de uma em uma com o laço; a prateleira n não existe e dá erro.',
    limites: 'A prateleira é fixa; para aumentar, é preciso uma estante nova (outro array).',
  },
  demo: {
    titulo: 'Somando e achando o maior',
    instrucoes: 'Execute o equivalente em JS e altere o array.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// Java: int[] v = {3, 9, 2}; for (int x : v) ...\nconst v = [3, 9, 2];\nlet soma = 0, maior = v[0];\nfor (const x of v) { soma += x; if (x > maior) maior = x; }\nconsole.log(soma, maior);',
    },
  },
  tecnica: {
    titulo: 'Armadilhas',
    texto:
      '- Índices vão de 0 a length-1.\n- length sem parênteses no array.\n- Cuidado com laço infinito.\n- Array não cresce.',
  },
  diagrama: {
    titulo: 'Percorrendo um array',
    nos: [
      { forma: 'inicio', texto: 'Começar em i = 0' },
      { forma: 'decisao', texto: 'i < length?' },
      { forma: 'passo', texto: 'Sim: usar v[i] e fazer i++' },
      { forma: 'fim', texto: 'Não: terminar o laço' },
    ],
    descricao: 'Condição verificada a cada volta.',
  },
  exemplo: {
    titulo: 'Soma de notas',
    codigo: {
      linguagem: 'java',
      fonte:
        'int[] notas = {7, 8, 9};\nint soma = 0;\nfor (int nota : notas) {\n    soma += nota;\n}\nSystem.out.println(soma);',
    },
    comentarios: [
      { linha: 1, texto: 'Array de três notas.' },
      { linha: 3, texto: 'for-each percorre todas.' },
      { linha: 6, texto: 'Mostra 24.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'int[] v = {4, 5, 6};\nSystem.out.println(v[1]);',
      ['5'],
      'O índice 1 é o segundo elemento.',
      [{ resposta: '4', feedback: 'O primeiro está no índice 0.' }],
      [],
      'java',
    ),
    mc(
      'O que ocorre ao acessar v[3] em um array de 3 posições?',
      'Lança ArrayIndexOutOfBoundsException',
      [
        [
          'Devolve null e o programa continua normalmente',
          'Em int[] não há null; o erro é lançado.',
        ],
        ['Cria uma nova posição no final do array', 'Arrays não crescem.'],
      ],
      'O último índice é 2.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código mostra?',
      'int soma = 0;\nfor (int i = 1; i <= 3; i++) {\n    soma += i;\n}\nSystem.out.println(soma);',
      ['6'],
      '1 + 2 + 3 = 6.',
      [],
      [],
      'java',
    ),
    mc(
      'Qual laço percorre todos os itens sem usar índice?',
      'for-each: for (int x : v)',
      [
        ['for (int i = 0; i <= v.length; i++), que usa índice', 'Usa índice e passa do limite.'],
        ['while (true), que repete sem nenhuma parada', 'Laço infinito.'],
      ],
      'for-each simplifica.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva maiorValor(v): devolva o maior número da lista (assuma ao menos um elemento).',
    'function maiorValor(v) {\n  // seu código aqui\n}',
    'function maiorValor(v) {\n  let maior = v[0];\n  for (const x of v) {\n    if (x > maior) maior = x;\n  }\n  return maior;\n}',
    'maiorValor',
    [
      { argumentos: [[3, 9, 2]], esperado: 9 },
      { argumentos: [[-5, -1]], esperado: -1 },
      { argumentos: [[7]], esperado: 7 },
    ],
    ['Comece com o primeiro elemento.', 'Atualize ao achar um maior.'],
    'É o padrão clássico de busca do máximo.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['length', 'Quantidade de posições do array'],
        ['for-each', 'Percorre os itens sem índice'],
        ['break', 'Sai do laço'],
        ['continue', 'Pula para a próxima volta'],
      ],
      'Laços e arrays.',
    ),
    completar(
      'Complete o limite correto do laço.',
      'for (int i = 0; i ___ v.length; i++) {\n}',
      [{ aceitas: ['<'], feedback: 'Índices vão até length - 1.' }],
      '<= iria um a mais.',
      'java',
    ),
  ],
  explique: {
    enunciado: 'Explique como percorrer um array com segurança.',
    modelo:
      'Uso um for com i começando em 0 e condição i < v.length, ou um for-each, evitando passar do último índice, que lança ArrayIndexOutOfBoundsException.',
    rubrica: ['Citou índice de 0 a length-1', 'Citou for ou for-each', 'Citou o erro de limite'],
  },
  resumo: [
    'Arrays têm tamanho fixo e índices de 0.',
    'for, while e for-each repetem.',
    'Passar do limite lança exceção.',
    'Use List para tamanhos variáveis.',
  ],
  cards: [
    ['Primeiro índice?', '0.'],
    ['Tamanho?', 'v.length.'],
    ['Sem índice?', 'for-each.'],
    ['Erro de limite?', 'ArrayIndexOutOfBounds.'],
  ],
  conexoes: {
    disciplinas: [
      'Lógica de Programação: laços e vetores.',
      'Python: listas dinâmicas e for-in.',
      'Estruturas de dados: arrays e listas.',
    ],
    profissional: 'Percorrer e agregar dados é a base de relatórios e processamentos.',
  },
  extra: {
    contexto:
      'Repetir ações e guardar vários valores são necessidades constantes: percorrer lista de produtos, somar vendas, procurar um item. Laços e arrays são a base; coleções mais flexíveis aparecem depois.',
    fundamentos:
      '**Laços**\n- `for (int i = 0; i < 5; i++) {` ... `}` (contagem conhecida).\n- `while (condicao) {` ... `}` (testa antes) e `do { } while (cond);` (executa ao menos uma vez).\n- `break` sai do laço; `continue` pula para a próxima volta.\n- **for-each:** `for (int n : numeros) {` percorre sem índice.\n\n**Arrays:** tamanho **fixo**, mesmo tipo.\n- `int[] notas = new int[5];` (valores iniciais 0) ou `int[] notas = {7, 8, 9};`.\n- Índices de **0 a length−1**; `notas.length` é o tamanho (sem parênteses).\n- Acessar `notas[5]` em um array de 5 lança `ArrayIndexOutOfBoundsException`.\n\n**Padrões**\n- **Soma/acumulador:** `int soma = 0; for (int n : notas) soma += n;`.\n- **Maior valor:** guarde o maior até agora e compare.\n- **Matriz:** `int[][] m = new int[3][3];`.\n\n**Útil:** `Arrays.toString(arr)` para imprimir; `Arrays.sort(arr)` para ordenar.\n\n**Limite de arrays:** não crescem. Para tamanho variável use `ArrayList` (aula de coleções).',
    casos:
      '**Caso 1 — média das notas.**\nPercorra com for-each somando, depois divida por `notas.length` (use `double`).\n\n**Caso 2 — erro de limite.**\n`for (int i = 0; i <= notas.length; i++)` passa do fim e lança exceção. O correto é `i < notas.length`.\n\n**Caso 3 — procurar valor.**\nPercorra comparando; ao achar, guarde a posição e use `break`.',
  },
});
