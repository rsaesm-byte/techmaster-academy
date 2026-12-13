import { associar, completar, mc, montar, ordenar, prever } from '../fundamentos/montar';

export const jv01 = montar({
  id: 'java.m01.a01',
  titulo: 'Java: o primeiro programa, JDK e tipos',
  objetivo:
    'Entender como o Java compila e executa, escrever um Hello World e conhecer os tipos primitivos.',
  pre: ['logica.m01.a02', 'logica.m01.a05'],
  min: 30,
  diag: mc(
    'O que o comando javac faz?',
    'Compila o código-fonte .java em bytecode .class',
    [
      ['Executa o programa Java já compilado na máquina virtual', 'Quem executa é o comando java.'],
      [
        'Instala bibliotecas externas no projeto automaticamente',
        'Isso é papel de ferramentas como Maven.',
      ],
    ],
    'javac compila; java executa.',
    0,
  ),
  simples: {
    titulo: 'Escreva uma vez, rode em qualquer lugar',
    texto:
      '**Java** é uma linguagem **compilada para bytecode**, executado pela **JVM** (máquina virtual). Por isso o mesmo programa roda em Windows, Linux e macOS.\n\n```\npublic class Ola {\n    public static void main(String[] args) {\n        System.out.println("Olá, mundo!");\n    }\n}\n```\n\n- Todo código fica em **classes**; o arquivo `Ola.java` tem a classe `Ola`.\n- `main` é o ponto de entrada.\n- Cada instrução termina com **`;`** e blocos usam **`{ }`**.\n- **Compilar e executar:** `javac Ola.java` e `java Ola`.\n\n**Tipos primitivos:** `int`, `long`, `double`, `float`, `boolean`, `char`, `byte`, `short`. **`String`** é uma classe (texto). Java é de **tipagem estática**: o tipo é declarado e verificado na compilação.\n\n**JDK** = ferramentas para desenvolver (javac, java); **JRE/JVM** = ambiente para executar.',
    essencial:
      'Java compila para bytecode que a JVM executa. Todo código vive em classes, com main como entrada e tipos declarados.',
    guiado:
      'Para seu primeiro programa:\n1. Instale o JDK.\n2. Crie Ola.java.\n3. javac Ola.java\n4. java Ola',
    tecnico:
      'O bytecode é interpretado e também compilado em tempo de execução pelo **JIT** (HotSpot), o que dá bom desempenho. As versões **LTS** (como 17 e 21) são as mais usadas em produção. Em Java 11+ é possível rodar `java Ola.java` direto. `var` (Java 10+) infere o tipo local. O nome da classe pública deve igualar o do arquivo.',
  },
  analogia: {
    titulo: 'Tradutor com livro padrão',
    texto:
      'Você escreve em português (código-fonte), o tradutor (javac) produz um texto em uma "língua universal" (bytecode), e cada país tem um intérprete (JVM) que a entende.',
    limites: 'A língua universal é fixa; já o JIT otimiza o bytecode enquanto o programa roda.',
  },
  demo: {
    titulo: 'Hello e tipos em JS',
    instrucoes:
      'Este navegador executa JavaScript, não Java. O código abaixo mostra o equivalente em JS do exemplo Java. Compare a sintaxe.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// Java: System.out.println("Olá, mundo!");\nconsole.log("Olá, mundo!");\n// Java: int idade = 20; double altura = 1.65; boolean ok = true;\nconst idade = 20, altura = 1.65, ok = true;\nconsole.log(idade, altura, ok);',
    },
  },
  tecnica: {
    titulo: 'Tipos mais usados',
    texto:
      '- int: inteiros (32 bits).\n- long: inteiros grandes (use sufixo L).\n- double: decimais.\n- boolean: true ou false.\n- char: um caractere entre aspas simples.\n- String: texto entre aspas duplas.',
  },
  diagrama: {
    titulo: 'Da escrita à execução',
    nos: [
      { forma: 'inicio', texto: 'Escrever Ola.java' },
      { forma: 'passo', texto: 'javac gera Ola.class (bytecode)' },
      { forma: 'passo', texto: 'java Ola inicia a JVM' },
      { forma: 'fim', texto: 'A JVM executa o main' },
    ],
    descricao: 'Compila e depois executa.',
  },
  exemplo: {
    titulo: 'Olá, mundo',
    codigo: {
      linguagem: 'java',
      fonte:
        'public class Ola {\n    public static void main(String[] args) {\n        int idade = 20;\n        System.out.println("Idade: " + idade);\n    }\n}',
    },
    comentarios: [
      { linha: 1, texto: 'A classe tem o mesmo nome do arquivo.' },
      { linha: 2, texto: 'main é o ponto de entrada.' },
      { linha: 4, texto: '+ concatena texto com número.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'int a = 5;\nint b = 2;\nSystem.out.println(a + b);',
      ['7'],
      'Os dois são inteiros, então a soma é 7.',
      [{ resposta: '52', feedback: 'Sem aspas, + soma números.' }],
      [],
      'java',
    ),
    mc(
      'Por que Java roda em vários sistemas operacionais?',
      'Porque o bytecode é executado pela JVM de cada sistema',
      [
        [
          'Porque o código-fonte é traduzido para cada sistema ao salvar',
          'A compilação gera bytecode único.',
        ],
        ['Porque o Java só funciona dentro de navegadores da web', 'Java roda fora do navegador.'],
      ],
      'A JVM faz a ponte.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código mostra?',
      'String nome = "Ana";\nSystem.out.println("Oi, " + nome);',
      ['Oi, Ana'],
      '+ concatena os textos.',
      [],
      [],
      'java',
    ),
    mc(
      'Qual tipo guarda o valor true ou false?',
      'boolean',
      [
        ['int, que guarda números inteiros de 32 bits', 'int guarda números.'],
        ['String, que guarda textos entre aspas duplas', 'String guarda texto.'],
      ],
      'boolean é o tipo lógico.',
      1,
    ),
  ],
  desafio: ordenar(
    'Ordene os passos para rodar um programa Java pela linha de comando.',
    [
      'Escrever o código em Ola.java',
      'Compilar com javac Ola.java',
      'Executar com java Ola',
      'Ver a saída no terminal',
    ],
    'Escrever, compilar, executar e ver.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['JDK', 'Kit para desenvolver em Java'],
        ['JVM', 'Máquina virtual que executa bytecode'],
        ['Bytecode', 'Código intermediário gerado pelo javac'],
        ['main', 'Ponto de entrada do programa'],
      ],
      'Vocabulário básico.',
    ),
    completar(
      'Complete o ponto de entrada do programa.',
      'public static void ___(String[] args) {\n}',
      [{ aceitas: ['main'], feedback: 'Nome fixo do método inicial.' }],
      'A JVM procura por ele.',
      'java',
    ),
  ],
  explique: {
    enunciado: 'Explique como um programa Java passa do código-fonte à execução.',
    modelo:
      'Escrevo o código em um arquivo .java, o javac o compila para bytecode em um .class, e o comando java inicia a JVM, que executa o bytecode a partir do método main.',
    rubrica: ['Citou compilação com javac e bytecode', 'Citou a JVM', 'Citou o método main'],
  },
  resumo: [
    'Java compila para bytecode executado pela JVM.',
    'Todo código fica em classes; main é a entrada.',
    'Tipos são declarados (tipagem estática).',
    'javac compila; java executa.',
  ],
  cards: [
    ['O que é a JVM?', 'Máquina virtual do Java.'],
    ['Quem compila?', 'javac.'],
    ['Entrada do programa?', 'main.'],
    ['Tipagem?', 'Estática.'],
  ],
  conexoes: {
    disciplinas: [
      'Lógica de Programação: variáveis e tipos.',
      'Fundamentos da Computação: compilação e execução.',
      'JavaScript: comparação entre tipagem dinâmica e estática.',
    ],
    profissional: 'Java está entre as linguagens mais usadas em sistemas corporativos e Android.',
  },
  extra: {
    contexto:
      'Java está em sistemas bancários, apps Android, grandes empresas e back-ends. Antes de escrever código, vale entender o caminho do arquivo `.java` até a execução, e porque a linguagem é tão rígida com tipos: isso evita muitos erros antes do programa rodar.',
    fundamentos:
      '**Do código à execução**\n1. Você escreve `Main.java` (código-fonte).\n2. O **compilador `javac`** gera `Main.class` (**bytecode**).\n3. A **JVM** (`java Main`) executa o bytecode em qualquer sistema: "escreva uma vez, rode em qualquer lugar".\n\n**JDK, JRE, JVM:** a **JVM** executa; o **JRE** inclui bibliotecas; o **JDK** inclui tudo isso **mais** o compilador. Para programar, instale o JDK.\n\n**Estrutura mínima**\n`public class Main {` + `public static void main(String[] args) {` + `System.out.println("Olá");` + `}` + `}`\n- O arquivo deve ter o **mesmo nome** da classe pública.\n- Cada comando termina com **ponto e vírgula**; blocos usam **chaves**.\n- `main` é o ponto de entrada.\n\n**Tipagem estática e forte:** declare o tipo ao criar a variável.\n- Primitivos: `int`, `long`, `double`, `boolean`, `char`.\n- Referência: `String` (maiúscula, é uma classe).\n\n**Erros de compilação** aparecem antes de rodar (ponto e vírgula faltando, tipo incompatível); **erros de execução** (exceções) aparecem durante.\n\n**Maiúsculas importam:** `String` ≠ `string`; `System` ≠ `system`.',
    casos:
      '**Caso 1 — rodar o primeiro programa.**\n`javac Main.java` gera `Main.class`; `java Main` imprime "Olá".\n\n**Caso 2 — erro de compilação.**\n`int x = "texto";` não compila: tipo incompatível. O erro é pego antes de rodar.\n\n**Caso 3 — nome do arquivo.**\nClasse `public class Calculadora` em `Main.java` não compila. Deve ser `Calculadora.java`.',
  },
});
