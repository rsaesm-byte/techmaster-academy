import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cx05 = montar({
  id: 'cpp.m01.a05',
  titulo: 'C++: funções, referências e const',
  objetivo:
    'Criar funções, passar parâmetros por valor, por referência e por referência constante.',
  pre: ['cpp.m01.a04'],
  min: 30,
  diag: mc(
    'Qual forma evita copiar um objeto grande sem permitir alterá-lo?',
    'Passar por referência constante (const T&)',
    [
      ['Passar por valor, que copia todo o objeto', 'Copia.'],
      ['Passar por ponteiro sem const e sem verificar', 'Permite alterar.'],
    ],
    'const T& evita cópia e alteração.',
    0,
  ),
  simples: {
    titulo: 'Reaproveitar código',
    texto:
      '```\ndouble media(double a, double b) {\n    return (a + b) / 2;\n}\n\nvoid dobrar(int& x) { x *= 2; }          // por referência\nint soma(const std::vector<int>& v);     // referência constante\n```\n\n- **Declaração e definição:** o protótipo vem antes do uso.\n- **Valor padrão:** `std::string saudar(std::string nome = "visitante");`\n- **Sobrecarga:** o mesmo nome com parâmetros diferentes.\n- **Passagem:**\n  - **por valor:** copia;\n  - **por referência (`T&`):** altera o original;\n  - **por referência constante (`const T&`):** lê sem copiar.\n- **inline** e **constexpr** em funções pequenas.\n- **Retorno de vários valores:** `std::pair`, `std::tuple` ou uma `struct`.\n- **auto** no retorno e **lambdas** (visto adiante).\n\n**Nunca** devolva referência a variável local: ela deixa de existir.',
    essencial:
      'Passe tipos pequenos por valor e tipos grandes por const&; use & quando precisar alterar o original.',
    guiado:
      'Ao criar:\n1. Dê um nome de verbo.\n2. Escolha o modo de passagem.\n3. Faça uma tarefa só.\n4. Teste os limites.',
    tecnico:
      'Referências são **apelidos** que não podem ser nulos nem reatribuídos. Uma referência para algo destruído é **dangling** (UB). Devolver objetos grandes por valor é barato graças ao **RVO** e à **semântica de movimento**. `[[nodiscard]]` avisa quando o resultado é ignorado. `noexcept` indica funções que não lançam exceções. Prefira **funções puras** para facilitar testes.',
  },
  analogia: {
    titulo: 'Receita com ingredientes',
    texto:
      'A função é uma receita: o valor é uma cópia dos ingredientes, a referência é a própria despensa, e a referência constante é olhar a despensa sem mexer.',
    limites: 'A despensa é física; a referência em C++ é garantida pelo compilador.',
  },
  demo: {
    titulo: 'Média em função',
    instrucoes: 'Equivale à função media e ao valor padrão.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C++: double media(double a, double b) { return (a + b) / 2; }\nconst media = (a, b) => (a + b) / 2;\nfunction saudar(nome = "visitante") { return "Olá, " + nome; }\nconsole.log(media(7, 8), saudar(), saudar("Ana"));',
    },
  },
  tecnica: {
    titulo: 'Modos de passagem',
    texto:
      '- T: por valor (cópia).\n- T&: altera o original.\n- const T&: leitura sem cópia.\n- T*: ponteiro (visto adiante).',
  },
  diagrama: {
    titulo: 'Chamando uma função',
    nos: [
      { forma: 'inicio', texto: 'Chamar media(7, 8)' },
      { forma: 'passo', texto: 'Passar os argumentos' },
      { forma: 'passo', texto: 'Executar o corpo' },
      { forma: 'fim', texto: 'Devolver 7.5' },
    ],
    descricao: 'O fluxo volta ao ponto da chamada.',
  },
  exemplo: {
    titulo: 'Por referência',
    codigo: {
      linguagem: 'cpp',
      fonte: 'void dobrar(int& x) {\n    x *= 2;\n}\n\nint n = 4;\ndobrar(n);\nstd::cout << n;',
    },
    comentarios: [
      { linha: 1, texto: 'x é um apelido para o original.' },
      { linha: 6, texto: 'Mostra 8.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'void dobrar(int& x) { x *= 2; }\nint n = 4;\ndobrar(n);\nstd::cout << n;',
      ['8'],
      'A referência altera a variável original.',
      [{ resposta: '4', feedback: 'Isso valeria para passagem por valor.' }],
      [],
      'cpp',
    ),
    mc(
      'Quando usar const T& em um parâmetro?',
      'Quando o objeto é grande e só será lido',
      [
        ['Quando a função precisa alterar o objeto original', 'Nesse caso, T&.'],
        ['Quando o parâmetro é um int simples e pequeno', 'Para tipos pequenos, o valor basta.'],
      ],
      'Evita cópias desnecessárias.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código mostra?',
      'void f(int x) { x = 99; }\nint n = 4;\nf(n);\nstd::cout << n;',
      ['4'],
      'Por valor, a função altera só a cópia.',
      [],
      [],
      'cpp',
    ),
    mc(
      'Por que não devolver referência a variável local?',
      'Porque a variável deixa de existir ao fim da função',
      [
        ['Porque o compilador sempre recusa esse código', 'Compila, com aviso.'],
        [
          'Porque referências não podem ser devolvidas por funções',
          'Podem, para objetos que continuam vivos.',
        ],
      ],
      'Referência pendente causa comportamento indefinido.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva calcularMedia(notas) que devolva a média dos números da lista, arredondada para 1 casa decimal; lista vazia devolve 0.',
    'function calcularMedia(notas) {\n  // seu código aqui\n}',
    'function calcularMedia(notas) {\n  if (notas.length === 0) return 0;\n  const soma = notas.reduce((s, n) => s + n, 0);\n  return Math.round((soma / notas.length) * 10) / 10;\n}',
    'calcularMedia',
    [
      { argumentos: [[7, 8, 5]], esperado: 6.7 },
      { argumentos: [[]], esperado: 0 },
      { argumentos: [[10]], esperado: 10 },
      { argumentos: [[6, 7]], esperado: 6.5 },
    ],
    ['Trate a lista vazia primeiro.', 'Arredonde com Math.round.'],
    'Dividir por zero com lista vazia seria um erro grave.',
  ),
  rec: [
    associar(
      'Associe o modo ao efeito.',
      [
        ['T', 'Copia o argumento'],
        ['T&', 'Altera o original'],
        ['const T&', 'Lê sem copiar'],
        ['T*', 'Aponta para o original'],
      ],
      'Passagem de parâmetros.',
    ),
    completar(
      'Complete o parâmetro de leitura.',
      'int soma(___ std::vector<int>& v);',
      [{ aceitas: ['const'], feedback: 'Impede alterações.' }],
      'Cinco letras.',
      'cpp',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre passar por valor e por referência.',
    modelo:
      'Por valor, a função recebe uma cópia, e mudanças não afetam o original. Por referência, a função recebe um apelido do original, então alterações são refletidas, e a referência constante evita cópias sem permitir alterar.',
    rubrica: ['Explicou valor', 'Explicou referência', 'Citou const'],
  },
  resumo: [
    'Valor copia; referência é apelido.',
    'const T& lê sem copiar.',
    'Não devolva referência a local.',
    'Uma tarefa por função.',
  ],
  cards: [
    ['Alterar o original?', 'T&.'],
    ['Sem cópia?', 'const T&.'],
    ['Mesmo nome?', 'Sobrecarga.'],
    ['Vários retornos?', 'pair, tuple ou struct.'],
  ],
  conexoes: {
    disciplinas: [
      'Lógica de Programação: funções.',
      'Engenharia de Software: código limpo.',
      'C#: métodos e out.',
    ],
    profissional: 'Escolher bem a passagem de parâmetros é essencial em C++.',
  },
  extra: {
    contexto:
      'Funções organizam o código; referências e `const` evitam cópias caras e protegem dados. Entender **como os argumentos são passados** é uma das habilidades centrais do C++.',
    fundamentos:
      '**Função:** `double media(double a, double b) { return (a + b) / 2; }`\n- **Declaração** (protótipo) no cabeçalho, **definição** no `.cpp`.\n- **Sobrecarga:** mesmo nome, parâmetros diferentes; **argumentos padrão:** `void f(int a, int b = 10)`.\n- `inline`, `constexpr` (avaliada em tempo de compilação), `[[nodiscard]]` (avisa se ignorar o retorno).\n\n**Passagem de parâmetros**\n- **Por valor:** `void f(int x)`: cópia; alterar não afeta o original.\n- **Por referência:** `void f(int& x)`: altera o original.\n- **Por referência `const`:** `void f(const std::string& s)`: **sem cópia e sem alteração**. É o padrão para objetos grandes.\n- **Ponteiro:** aceita `nullptr`.\n\n**Referência:** um **apelido** para outra variável; deve ser inicializada e não pode ser reatribuída. `int& r = x;`.\n\n**`const`**\n- `const int x = 5;` constante; `const` em métodos (`double area() const`) promete não alterar o objeto.\n- **Const-correctness:** use `const` por padrão.\n\n**Retorno:** por valor (o compilador otimiza); **nunca devolva referência ou ponteiro para variável local** (ela deixa de existir).\n\n**Recursão:** caso base e passo recursivo; cuidado com estouro de pilha.',
    casos:
      '**Caso 1 — evitar cópia.**\n`void imprimir(const std::vector<int>& v)` não copia o vetor inteiro.\n\n**Caso 2 — trocar valores.**\n`void trocar(int& a, int& b)` altera as variáveis originais.\n\n**Caso 3 — referência pendente.**\n`int& f() { int x = 5; return x; }` devolve algo que não existe mais: comportamento indefinido.',
  },
});
