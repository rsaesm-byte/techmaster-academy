import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cx10 = montar({
  id: 'cpp.m02.a05',
  titulo: 'C++: sobrecarga de operadores e tipos de valor',
  objetivo: 'Definir operadores para suas classes e escrever tipos de valor naturais de usar.',
  pre: ['cpp.m02.a04'],
  min: 30,
  diag: mc(
    'O que é sobrecarga de operadores?',
    'Dar um significado próprio a operadores como + e == para uma classe',
    [
      ['Criar novos símbolos de operadores no programa', 'Não é possível criar símbolos.'],
      ['Executar o operador várias vezes em sequência', 'Não é repetição.'],
    ],
    'Operadores viram funções.',
    0,
  ),
  simples: {
    titulo: 'Tipos que parecem nativos',
    texto:
      '```\nstruct Vetor2 {\n    double x{}, y{};\n\n    Vetor2 operator+(const Vetor2& o) const { return {x + o.x, y + o.y}; }\n    bool operator==(const Vetor2& o) const = default;\n};\n\nstd::ostream& operator<<(std::ostream& os, const Vetor2& v) {\n    return os << "(" << v.x << ", " << v.y << ")";\n}\n\nVetor2 a{1, 2}, b{3, 4};\nstd::cout << a + b;   // (4, 6)\n```\n\n- **Operadores comuns:** `+ - * / == != < [] () <<`.\n- Podem ser **membros** ou **funções livres**.\n- **`<=>`** (C++20, "spaceship") gera todas as comparações: `auto operator<=>(const T&) const = default;`.\n- **Regra:** o operador deve fazer o que se espera (princípio da menor surpresa).\n- **Conversões implícitas** podem surpreender: use `explicit`.\n- **Não** sobrecarregue `&&`, `||` nem `,`.\n\nTipos de valor bem escritos (cópia barata, comparação clara) funcionam com a STL.',
    essencial:
      'Sobrecargar operadores torna tipos próprios tão naturais quanto os nativos, desde que o comportamento seja o esperado.',
    guiado:
      'Ao sobrecarregar:\n1. Pergunte se faz sentido.\n2. Mantenha o significado esperado.\n3. Marque const quando possível.\n4. Considere o default do C++20.',
    tecnico:
      '`operator<<` para saída é função livre porque o primeiro operando é o stream. `operator[]` costuma ter versões const e não const. **Operadores de conversão** e **literais definidos pelo usuário** (`10_km`) existem. Com `<=>` e `= default`, o compilador gera comparações corretas. **Tipos de valor** devem ser regulares: copiáveis, atribuíveis e comparáveis, o que os torna compatíveis com contêineres e algoritmos.',
  },
  analogia: {
    titulo: 'Língua com sotaque',
    texto:
      'Operadores sobrecarregados são como ensinar sua classe a "falar" a língua dos números: a + b passa a significar algo natural para ela.',
    limites: 'Um sotaque é opcional; aqui, o significado precisa ser óbvio para quem lê.',
  },
  demo: {
    titulo: 'Somando vetores',
    instrucoes: 'Equivale a somar dois vetores 2D.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C++: Vetor2 operator+(const Vetor2& o) const\nfunction somar(a, b) { return { x: a.x + b.x, y: a.y + b.y }; }\nconsole.log(somar({ x: 1, y: 2 }, { x: 3, y: 4 }));',
    },
  },
  tecnica: {
    titulo: 'Operadores comuns',
    texto: '- operator+ e operator-.\n- operator==.\n- operator<<.\n- operator<=> (C++20).',
  },
  diagrama: {
    titulo: 'Operador vira função',
    nos: [
      { forma: 'inicio', texto: 'Escrever a + b' },
      { forma: 'passo', texto: 'O compilador chama a.operator+(b)' },
      { forma: 'passo', texto: 'Executa o código da classe' },
      { forma: 'fim', texto: 'Devolve o resultado' },
    ],
    descricao: 'É só uma função com nome especial.',
  },
  exemplo: {
    titulo: 'Soma de vetores',
    codigo: {
      linguagem: 'cpp',
      fonte: 'Vetor2 operator+(const Vetor2& o) const {\n    return {x + o.x, y + o.y};\n}',
    },
    comentarios: [
      { linha: 1, texto: 'Membro const, recebe outro vetor por referência.' },
      { linha: 2, texto: 'Devolve um novo vetor.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'Vetor2 a{1, 2}, b{3, 4};\nstd::cout << a + b;',
      ['(4, 6)'],
      'Soma componente a componente.',
      [],
      [],
      'cpp',
    ),
    mc(
      'Por que operator<< costuma ser função livre?',
      'Porque o primeiro operando é o stream, e não a classe',
      [
        ['Porque funções livres são mais rápidas que membros', 'Não é o motivo.'],
        ['Porque membros não podem ser sobrecarregados', 'Podem ser sobrecarregados.'],
      ],
      'O operando da esquerda é o ostream.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o = default faz em operator== ?',
      'bool operator==(const Vetor2& o) const = default;',
      ['gera a comparação campo a campo', 'compara todos os membros', 'gera automaticamente'],
      'O compilador gera a comparação dos membros.',
      [],
      [],
      'cpp',
    ),
    mc(
      'Qual é o princípio ao sobrecarregar operadores?',
      'Manter o comportamento que o leitor espera do símbolo',
      [
        ['Dar ao operador o significado mais criativo possível', 'Surpreende o leitor.'],
        ['Sobrecarregar o máximo de operadores em toda classe', 'Só faça quando fizer sentido.'],
      ],
      'Menor surpresa.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva somarVetores(a, b): cada vetor é {x, y}; devolva um novo vetor com as somas dos componentes.',
    'function somarVetores(a, b) {\n  // seu código aqui\n}',
    'function somarVetores(a, b) {\n  return { x: a.x + b.x, y: a.y + b.y };\n}',
    'somarVetores',
    [
      {
        argumentos: [
          { x: 1, y: 2 },
          { x: 3, y: 4 },
        ],
        esperado: { x: 4, y: 6 },
      },
      {
        argumentos: [
          { x: 0, y: 0 },
          { x: 0, y: 0 },
        ],
        esperado: { x: 0, y: 0 },
      },
      {
        argumentos: [
          { x: -1, y: 5 },
          { x: 1, y: -5 },
        ],
        esperado: { x: 0, y: 0 },
      },
    ],
    ['Some x com x.', 'Some y com y.'],
    'É o operator+ de um tipo de valor.',
  ),
  rec: [
    associar(
      'Associe o operador ao uso.',
      [
        ['operator+', 'Soma de objetos'],
        ['operator==', 'Comparação de igualdade'],
        ['operator<<', 'Saída em streams'],
        ['operator<=>', 'Comparação completa em C++20'],
      ],
      'Operadores.',
    ),
    completar(
      'Complete a comparação padrão.',
      'bool operator==(const T&) const = ___;',
      [{ aceitas: ['default'], feedback: 'default gera a comparação.' }],
      'Sete letras.',
      'cpp',
    ),
  ],
  explique: {
    enunciado: 'Explique por que sobrecarregar operadores deve seguir a menor surpresa.',
    modelo:
      'Quem lê espera que + some, e == compare. Se o operador faz algo diferente, o código fica confuso e propenso a erros. Por isso a sobrecarga deve manter o significado esperado do símbolo.',
    rubrica: [
      'Citou a expectativa do leitor',
      'Citou a confusão ou erros',
      'Concluiu com o princípio',
    ],
  },
  resumo: [
    'Operadores são funções.',
    'Mantenha o significado esperado.',
    '<=> gera comparações no C++20.',
    'Prefira tipos de valor.',
  ],
  cards: [
    ['Soma?', 'operator+.'],
    ['Saída?', 'operator<<.'],
    ['Gerar comparação?', '= default.'],
    ['Evitar?', '&&, || e vírgula.'],
  ],
  conexoes: {
    disciplinas: [
      'Matemática: vetores.',
      'Python: métodos especiais.',
      'C#: sobrecarga de operadores.',
    ],
    profissional: 'Bibliotecas de matemática e gráficos dependem de operadores sobrecarregados.',
  },
  extra: {
    contexto:
      'Fazer `a + b` funcionar com seus próprios tipos (vetores, frações, dinheiro) torna o código mais natural. A sobrecarga de operadores e a **semântica de valor** são o que faz objetos C++ se comportarem como tipos nativos.',
    fundamentos:
      '**Sobrecarga de operadores:** definir o significado de `+`, `==`, `<<`, `[]` etc. para sua classe.\n- Como membro: `Dinheiro operator+(const Dinheiro& o) const`.\n- Como função livre: `std::ostream& operator<<(std::ostream& os, const Dinheiro& d)` (para `std::cout << d`).\n- **`operator==`** e, em C++20, **`operator<=>`** (comparação three-way) com `= default` gera todas as comparações.\n\n**Princípios**\n1. **Mantenha o sentido óbvio** (não faça `+` subtrair).\n2. Operadores de atribuição composta (`+=`) como membros e `+` implementado a partir deles.\n3. Mantenha **consistência** entre `==` e `!=`, `<` etc.\n\n**Semântica de valor:** objetos se copiam, comparam e atribuem como `int`.\n- **Cópia:** construtor/atribuição de cópia.\n- **Igualdade por conteúdo**, não por endereço.\n- Prefira tipos pequenos e imutáveis quando possível.\n\n**Conversões:** operadores de conversão e construtores não-`explicit` criam conversões implícitas; use `explicit` para evitar surpresas.\n\n**Operadores que **não** se deve sobrecarregar sem muito critério:** `&&`, `||`, `,` (perdem curto-circuito/ordem).\n\n**Funções amigas (`friend`):** acesso a privados; use com parcimônia.\n\n**Exemplo clássico:** `Fracao`, `Vetor2D`, `Dinheiro`, `Matriz`.',
    casos:
      '**Caso 1 — imprimir.**\nCom `operator<<`, `std::cout << preco << "\\n";` mostra "R$ 10,50".\n\n**Caso 2 — comparação automática (C++20).**\n`auto operator<=>(const Versao&) const = default;` permite `<`, `>`, `==` e ordenar vetores de `Versao`.\n\n**Caso 3 — surpresa de conversão.**\nUm construtor `Dinheiro(double)` sem `explicit` faz `Dinheiro d = 5.5;` e `soma(5.5)` compilarem; marque como `explicit`.',
  },
});
