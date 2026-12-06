import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cx13 = montar({
  id: 'cpp.m03.a03',
  titulo: 'C++: iteradores e lambdas',
  objetivo:
    'Percorrer contêineres com iteradores e passar comportamento a algoritmos usando lambdas.',
  pre: ['cpp.m03.a02'],
  min: 30,
  diag: mc(
    'O que é uma lambda em C++?',
    'Uma função anônima escrita no próprio local de uso',
    [
      ['Uma variável global compartilhada por todo o programa', 'Não é variável global.'],
      ['Uma classe que só pode ter um objeto criado', 'Não é um singleton.'],
    ],
    '[](int x) { return x * 2; } é uma lambda.',
    0,
  ),
  simples: {
    titulo: 'Percorrer e personalizar',
    texto:
      '**Iteradores** funcionam como ponteiros para elementos:\n```\nstd::vector<int> v = {1, 2, 3};\nfor (auto it = v.begin(); it != v.end(); ++it)\n    std::cout << *it;\n```\n\n- `begin()` aponta ao primeiro; `end()` aponta para **depois** do último.\n- Tipos: de entrada, de avanço, bidirecionais, de acesso aleatório.\n\n**Lambdas:**\n```\nauto dobro = [](int x) { return x * 2; };\n\nint limite = 3;\nauto maiores = std::count_if(v.begin(), v.end(),\n    [limite](int n) { return n > limite; });\n\nstd::sort(v.begin(), v.end(), [](int a, int b) { return a > b; });\n```\n\n- **Captura:** `[x]` por valor, `[&x]` por referência, `[=]` e `[&]` capturam tudo (use com cuidado).\n- **mutable** permite alterar as cópias capturadas.\n- **std::function** guarda qualquer chamável (com algum custo).\n- **Generic lambdas:** `[](auto a, auto b) { return a + b; }`.\n\n**Cuidado:** capturar por referência algo que já foi destruído é UB.',
    essencial:
      'Iteradores generalizam a posição em contêineres; lambdas passam regras de comparação, filtro e transformação aos algoritmos.',
    guiado:
      'Ao usar:\n1. Prefira range-for.\n2. Use lambdas em algoritmos.\n3. Capture só o necessário.\n4. Atenção ao tempo de vida.',
    tecnico:
      'Lambdas são **objetos função** gerados pelo compilador, e o tipo é único; `auto` os guarda sem custo, e `std::function` adiciona uma indireção. A captura por referência em lambdas que **sobrevivem** ao escopo (threads, callbacks) é uma fonte clássica de UB. Em C++20, **ranges** e **views** (`std::views::filter`) compõem operações de forma preguiçosa. Modificar um vector invalida iteradores existentes.',
  },
  analogia: {
    titulo: 'Dedo na lista',
    texto:
      'O iterador é o dedo que percorre uma lista; end() é o espaço depois do último item. A lambda é um bilhete com a regra que você entrega a quem organiza a lista.',
    limites: 'O dedo é físico; o iterador pode ficar inválido se a lista mudar.',
  },
  demo: {
    titulo: 'Filtrar e transformar',
    instrucoes: 'Equivale a count_if e transform.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C++: std::count_if + lambda\nconst v = [1, 2, 3, 4, 5];\nconst limite = 3;\nconsole.log(v.filter((n) => n > limite).length);\nconsole.log(v.map((n) => n * 2));',
    },
  },
  tecnica: {
    titulo: 'Capturas',
    texto: '- [x]: por valor.\n- [&x]: por referência.\n- [=] e [&]: tudo.\n- mutable.',
  },
  diagrama: {
    titulo: 'Algoritmo com lambda',
    nos: [
      { forma: 'inicio', texto: 'Definir a regra em uma lambda' },
      { forma: 'passo', texto: 'Passar begin() e end()' },
      { forma: 'passo', texto: 'O algoritmo aplica a regra' },
      { forma: 'fim', texto: 'Receber o resultado' },
    ],
    descricao: 'Regra separada do algoritmo.',
  },
  exemplo: {
    titulo: 'Lambda com captura',
    codigo: {
      linguagem: 'cpp',
      fonte:
        'int limite = 3;\nauto qtd = std::count_if(v.begin(), v.end(),\n    [limite](int n) { return n > limite; });',
    },
    comentarios: [
      { linha: 1, texto: 'Valor usado na regra.' },
      { linha: 3, texto: 'Captura limite por valor.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'auto dobro = [](int x) { return x * 2; };\nstd::cout << dobro(5);',
      ['10'],
      'A lambda dobra o valor.',
      [],
      [],
      'cpp',
    ),
    mc(
      'Qual é o risco de [&] em lambdas que sobrevivem ao escopo?',
      'Capturar variáveis já destruídas, causando UB',
      [
        ['A lambda não compila em nenhum compilador', 'Ela compila.'],
        [
          'A lambda fica mais lenta de forma proporcional',
          'O problema é correção, não velocidade.',
        ],
      ],
      'Capture por valor nesses casos.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que aponta v.end()?',
      'std::vector<int> v = {1, 2, 3};\nauto e = v.end();',
      ['depois do último elemento', 'uma posição após o último', 'um passo depois do último'],
      'end() é um marcador de fim, sem desreferenciar.',
      [],
      [],
      'cpp',
    ),
    mc(
      'Para que serve mutable em uma lambda?',
      'Permitir alterar as cópias capturadas por valor',
      [
        ['Permitir que a lambda altere variáveis globais sempre', 'Não é isso.'],
        ['Impedir que a lambda seja chamada mais de uma vez', 'Não limita chamadas.'],
      ],
      'Altera só a cópia interna.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva aplicarEFiltrar(lista, fator, minimo): multiplique cada item por fator e devolva só os resultados maiores ou iguais ao mínimo.',
    'function aplicarEFiltrar(lista, fator, minimo) {\n  // seu código aqui\n}',
    'function aplicarEFiltrar(lista, fator, minimo) {\n  return lista.map((x) => x * fator).filter((x) => x >= minimo);\n}',
    'aplicarEFiltrar',
    [
      { argumentos: [[1, 2, 3], 2, 4], esperado: [4, 6] },
      { argumentos: [[], 2, 1], esperado: [] },
      { argumentos: [[1, 1], 3, 5], esperado: [] },
      { argumentos: [[5], 1, 5], esperado: [5] },
    ],
    ['Primeiro transforme com map.', 'Depois filtre.'],
    'Transform e copy_if da STL fazem isso.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['begin()', 'Primeiro elemento'],
        ['end()', 'Marcador após o último'],
        ['[x]', 'Captura por valor'],
        ['[&x]', 'Captura por referência'],
      ],
      'Iteradores e lambdas.',
    ),
    completar(
      'Complete a lambda.',
      'auto f = [](int x) { ___ x + 1; };',
      [{ aceitas: ['return'], feedback: 'Devolve o resultado.' }],
      'Seis letras.',
      'cpp',
    ),
  ],
  explique: {
    enunciado: 'Explique o que é uma lambda e quando usá-la.',
    modelo:
      'Lambda é uma função anônima escrita no ponto de uso, que pode capturar variáveis do escopo. É usada para passar regras a algoritmos, como critérios de ordenação, filtros e transformações.',
    rubrica: ['Definiu lambda', 'Citou a captura', 'Citou o uso em algoritmos'],
  },
  resumo: [
    'Iteradores generalizam posições.',
    'end() fica após o último.',
    'Lambdas capturam variáveis.',
    'Cuidado com o tempo de vida.',
  ],
  cards: [
    ['Capturar por valor?', '[x].'],
    ['Primeiro item?', 'begin().'],
    ['Função anônima?', 'Lambda.'],
    ['Permite alterar a cópia?', 'mutable.'],
  ],
  conexoes: {
    disciplinas: ['JavaScript: arrow functions.', 'C#: lambdas e LINQ.', 'Python: lambda.'],
    profissional: 'Lambdas tornam a STL flexível e expressiva.',
  },
  extra: {
    contexto:
      'Iteradores unificam o modo de percorrer qualquer contêiner, e **lambdas** permitem passar pequenos trechos de comportamento a algoritmos. Juntos, formam o estilo "moderno" do C++.',
    fundamentos:
      '**Iterador:** objeto que se comporta como um ponteiro para um elemento.\n- `v.begin()` aponta para o primeiro, `v.end()` para **uma posição depois do último** (não desreferencie).\n- `*it` valor; `++it` avança. O range-for usa iteradores por trás.\n- Categorias: entrada, saída, avanço, bidirecional, acesso aleatório (`vector`).\n- **Invalidação:** alterar o contêiner (inserir/apagar) pode invalidar iteradores; `erase` devolve o próximo iterador válido.\n\n**Lambda:** função anônima.\n`[captura](parâmetros) -> retorno { corpo }`\n- `[](int x){ return x * 2; }`\n- **Captura:** `[=]` por cópia, `[&]` por referência, `[x]`, `[&y]`, `[this]`. Prefira capturas **explícitas**.\n- **Cuidado:** capturar por referência algo que deixa de existir antes da lambda ser chamada (lambda "pendente").\n- `mutable` permite alterar cópias capturadas.\n- `auto f = [](int a){ ... };` guarda a lambda; `std::function` para tipos genéricos de função (com custo).\n\n**Com algoritmos:** `std::sort(v.begin(), v.end(), [](const P& a, const P& b){ return a.idade < b.idade; });`\n\n**Ranges (C++20):** `std::ranges::sort(v);` e *views* (`| std::views::filter(...)`) para encadear operações de forma legível.',
    casos:
      '**Caso 1 — ordenar por campo.**\nUma lambda como comparador ordena pessoas por idade.\n\n**Caso 2 — contar com condição.**\n`std::count_if(v.begin(), v.end(), [limite](int x){ return x > limite; });` captura `limite` por cópia.\n\n**Caso 3 — iterador inválido.**\nChamar `v.push_back` dentro de um laço que usa iteradores pode invalidá-los. Use índices ou colete as mudanças e aplique depois.',
  },
});
