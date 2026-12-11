import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const jv02 = montar({
  id: 'java.m01.a02',
  titulo: 'Java: variáveis, operadores e entrada de dados',
  objetivo:
    'Declarar variáveis, usar operadores aritméticos e lógicos, entender a divisão inteira e ler dados com Scanner.',
  pre: ['java.m01.a01'],
  min: 30,
  diag: mc(
    'Quanto vale 7 / 2 em Java, com dois inteiros?',
    '3, porque a divisão de inteiros descarta a parte decimal',
    [
      [
        '3.5, porque o Java sempre devolve um número com casas decimais',
        'Com dois int, o resultado é int.',
      ],
      ['4, porque o Java sempre arredonda os resultados para cima', 'Descarta, não arredonda.'],
    ],
    'Para decimais, use pelo menos um double.',
    0,
  ),
  simples: {
    titulo: 'Variáveis e contas',
    texto:
      '**Declaração:** `tipo nome = valor;`\n\n```\nint idade = 20;\ndouble preco = 9.99;\nfinal double PI = 3.14159; // constante\nString nome = "Ana";\n```\n\n**Operadores:** `+ - * / %` (resto), `++` e `--`, atribuições compostas (`+=`), comparação (`== != < > <= >=`) e lógicos (`&& || !`).\n\n**Divisão inteira:** `7 / 2` é `3`; `7 % 2` é `1`; `7 / 2.0` é `3.5`. **Conversão (cast):** `(double) a / b`.\n\n**Entrada de dados:**\n```\nimport java.util.Scanner;\n\nScanner sc = new Scanner(System.in);\nint n = sc.nextInt();\nString linha = sc.nextLine();\n```\n\n**Strings:** compare com **`equals`**, e não com `==`: `nome.equals("Ana")`.',
    essencial:
      'Declare com tipo, cuidado com a divisão inteira, use final para constantes, Scanner para entrada e equals para comparar textos.',
    guiado:
      'Para ler e calcular:\n1. Importe Scanner.\n2. Leia com nextInt ou nextDouble.\n3. Calcule.\n4. Mostre com println.',
    tecnico:
      'Overflow: um `int` vai até cerca de 2,1 bilhões e, ao passar, "dá a volta" sem erro. `==` em objetos compara **referências**; em primitivos, valores. `char` aceita aritmética. A promoção numérica converte tipos menores para maiores em expressões. Use `BigDecimal` para dinheiro, pois `double` tem erros de arredondamento.',
  },
  analogia: {
    titulo: 'Calculadora com visor',
    texto:
      'Se você só digita números inteiros na calculadora, ela mostra só números inteiros; para ver casas decimais, é preciso indicar que o número é decimal.',
    limites: 'Calculadoras decimais mostram tudo; em Java o tipo decide o resultado.',
  },
  demo: {
    titulo: 'Variáveis e memória, passo a passo',
    instrucoes:
      'Veja cada variável virar um compartimento com nome e valor. Antes de executar, **preveja** o que vai aparecer no console. Depois experimente trocar o código: `int q = 7 / 2;` mostra a divisão inteira (3) e `int r = 7 % 2;` mostra o resto (1). Por fim, resolva o desafio.',
    simulacao: { tipo: 'lab-java', labId: 'variaveis' },
  },
  tecnica: {
    titulo: 'Cuidados',
    texto:
      '- int / int = int.\n- Use equals em String.\n- final para constantes.\n- BigDecimal para dinheiro.',
  },
  diagrama: {
    titulo: 'Lendo e calculando',
    nos: [
      { forma: 'inicio', texto: 'Criar o Scanner' },
      { forma: 'passo', texto: 'Ler os valores' },
      { forma: 'passo', texto: 'Calcular com os operadores' },
      { forma: 'fim', texto: 'Mostrar o resultado' },
    ],
    descricao: 'Entrada, cálculo e saída.',
  },
  exemplo: {
    titulo: 'Média de dois números',
    codigo: {
      linguagem: 'java',
      fonte:
        'import java.util.Scanner;\n\npublic class Media {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        double a = sc.nextDouble();\n        double b = sc.nextDouble();\n        System.out.println((a + b) / 2);\n    }\n}',
    },
    comentarios: [
      { linha: 5, texto: 'Scanner lê do teclado.' },
      { linha: 8, texto: 'Como são double, a divisão é decimal.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'System.out.println(7 / 2);',
      ['3'],
      'Divisão de inteiros descarta a parte decimal.',
      [{ resposta: '3.5', feedback: 'Com dois int o resultado é int.' }],
      [],
      'java',
    ),
    mc(
      'Como comparar o conteúdo de duas Strings?',
      'Com o método equals',
      [
        [
          'Com o operador ==, que compara o conteúdo do texto',
          '== compara referências em objetos.',
        ],
        ['Com o operador =, que compara e atribui juntos', '= só atribui.'],
      ],
      'Use a.equals(b).',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código mostra?',
      'System.out.println(7 % 3);',
      ['1'],
      'O resto de 7 por 3 é 1.',
      [],
      [],
      'java',
    ),
    mc(
      'Qual cast produz uma divisão decimal entre dois int a e b?',
      '(double) a / b',
      [
        ['(int) a / b, que mantém o tipo inteiro', 'Continua inteira.'],
        ['a / (int) b, que também mantém inteiros', 'Continua inteira.'],
      ],
      'O cast do numerador promove a operação.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva dividirInteiro(a, b): devolva {quociente, resto} como em Java com int (quociente truncado em direção a zero; resto com o sinal de a).',
    'function dividirInteiro(a, b) {\n  // seu código aqui\n}',
    'function dividirInteiro(a, b) {\n  return { quociente: Math.trunc(a / b), resto: a % b };\n}',
    'dividirInteiro',
    [
      { argumentos: [7, 2], esperado: { quociente: 3, resto: 1 } },
      { argumentos: [-7, 2], esperado: { quociente: -3, resto: -1 } },
      { argumentos: [10, 5], esperado: { quociente: 2, resto: 0 } },
    ],
    ['Math.trunc descarta a parte decimal.', 'O operador % já mantém o sinal de a.'],
    'É exatamente o comportamento do int em Java.',
  ),
  rec: [
    associar(
      'Associe o operador ao efeito.',
      [
        ['%', 'Resto da divisão'],
        ['&&', 'E lógico'],
        ['++', 'Soma 1 à variável'],
        ['final', 'Variável que não pode mudar'],
      ],
      'Operadores e modificadores.',
    ),
    completar(
      'Complete para ler um inteiro do teclado.',
      'int n = sc.next___();',
      [{ aceitas: ['Int'], feedback: 'nextInt lê um inteiro.' }],
      'Há nextDouble, nextLine e outros.',
      'java',
    ),
  ],
  explique: {
    enunciado: 'Explique por que 7 / 2 vale 3 em Java e como obter 3.5.',
    modelo:
      'Com dois inteiros, a divisão descarta a parte decimal. Para obter 3.5, ao menos um operando deve ser double, como 7 / 2.0 ou (double) a / b.',
    rubrica: [
      'Explicou a divisão inteira',
      'Citou usar double',
      'Citou o cast ou um operando decimal',
    ],
  },
  resumo: [
    'int / int dá int.',
    'equals compara Strings.',
    'final cria constantes.',
    'Scanner lê a entrada.',
  ],
  cards: [
    ['7 / 2?', '3.'],
    ['7 % 2?', '1.'],
    ['Comparar texto?', 'equals.'],
    ['Constante?', 'final.'],
  ],
  conexoes: {
    disciplinas: [
      'Lógica de Programação: variáveis e operadores.',
      'JavaScript: números sempre decimais, diferente de int.',
      'Banco de Dados: tipos numéricos e precisão.',
    ],
    profissional:
      'Erros de arredondamento em dinheiro custam caro: conhecer os tipos evita bugs financeiros.',
  },
  extra: {
    contexto:
      'Programas guardam dados em variáveis, calculam com operadores e recebem informações do usuário. Em Java, cada tipo tem um tamanho e comportamento definidos, e escolher o tipo certo evita erros sutis como perder casas decimais.',
    fundamentos:
      '**Declaração:** `tipo nome = valor;` → `int idade = 30;` `double preco = 19.9;` `String nome = "Ana";`.\n\n**Tipos principais:** `int` (inteiro de 32 bits, até ~2,1 bilhões), `long` (64 bits, sufixo `L`), `double` (decimais), `float` (sufixo `f`), `boolean`, `char` (aspas **simples**).\n\n**Operadores**\n- Aritméticos: `+ - * / %`. **Divisão de inteiros é inteira:** `7 / 2` = 3. Para decimal: `7 / 2.0` = 3.5.\n- Atribuição composta: `x += 5`, `x++`.\n- Comparação: `== != < > <= >=`; lógicos: `&& || !`.\n\n**Conversão (cast):** de menor para maior é automática (`int` → `double`); de maior para menor exige cast: `int n = (int) 3.9;` (vira 3, perde a parte decimal).\n\n**Comparar textos:** use `texto.equals("x")`, **não** `==` (que compara referências).\n\n**Entrada de dados**\n`Scanner sc = new Scanner(System.in);` + `int n = sc.nextInt();` + `String linha = sc.nextLine();`.\nApós `nextInt()`, chame `nextLine()` para consumir a quebra de linha pendente.\n\n**Constantes:** `final double IVA = 0.18;`.',
    casos:
      '**Caso 1 — média.**\n`double media = (a + b) / 2.0;` Com `/ 2` e a e b inteiros, a parte decimal se perde.\n\n**Caso 2 — comparar Strings.**\n`"ana".equals(nome)` funciona; `nome == "ana"` pode dar falso mesmo com o mesmo texto.\n\n**Caso 3 — Scanner.**\nLer um número e depois um nome com `nextLine()` pula o nome por causa da quebra de linha. Consuma-a antes com um `nextLine()` extra.',
  },
});
