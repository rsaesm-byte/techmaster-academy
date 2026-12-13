import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const py12 = montar({
  id: 'python.m03.a02',
  titulo: 'Python: compreensões, iteradores e geradores',
  objetivo:
    'Escrever compreensões de lista e dicionário, entender iteradores e usar geradores para economizar memória.',
  pre: ['python.m03.a01'],
  min: 30,
  diag: mc(
    'O que a compreensão [x * 2 for x in [1, 2, 3]] produz?',
    'A nova lista [2, 4, 6], com cada valor dobrado',
    [
      ['A lista [1, 2, 3] sem nenhuma alteração', 'Cada valor é multiplicado por 2.'],
      ['O número 12, que é a soma de todos os valores', 'Ela devolve uma lista, não uma soma.'],
    ],
    'Uma compreensão cria uma nova lista aplicando uma expressão.',
    0,
  ),
  simples: {
    titulo: 'Listas em uma linha e valores sob demanda',
    texto:
      '**Compreensão de lista:** `[x * 2 for x in nums if x > 0]`: expressão, laço e filtro opcional. Também há de dicionário `{k: v for ...}` e de conjunto `{x for ...}`.\n\n**Iterável:** algo que dá para percorrer (listas, textos). **Iterador:** entrega um item de cada vez com `next()`.\n\n**Gerador:** função com `yield` que produz valores **sob demanda**, sem guardar tudo na memória:\n\n```\ndef pares(ate):\n    for n in range(ate):\n        if n % 2 == 0:\n            yield n\n```\n\nExpressão geradora: `(x * x for x in range(10))`. Use quando houver muitos dados e precisar de um item por vez.',
    essencial:
      'Compreensões criam coleções em uma linha. Geradores com yield entregam valores sob demanda e economizam memória.',
    guiado:
      'Para treinar:\n1. Escreva o laço normal.\n2. Transforme em compreensão.\n3. Troque [] por () para virar gerador.\n4. Consuma com for ou next().',
    tecnico:
      'Geradores são **preguiçosos** (lazy): calculam o próximo valor só quando pedido e guardam o estado entre chamadas. Podem ser percorridos **uma vez**. A memória cai de O(n) para O(1) ao processar fluxos grandes (arquivos, logs). Compreensões muito longas prejudicam a legibilidade: prefira laços quando houver lógica complexa. `itertools` oferece blocos prontos.',
  },
  analogia: {
    titulo: 'Esteira de fábrica',
    texto:
      'Em vez de empilhar todas as peças antes de embalar, uma esteira entrega uma peça por vez. O gerador é essa esteira: só produz a próxima quando o próximo passo pede.',
    limites:
      'Uma esteira tem custo contínuo; o gerador não guarda o passado, então só percorre uma vez.',
  },
  demo: {
    titulo: 'Compreensão e gerador em JavaScript',
    instrucoes:
      'O código usa map/filter e uma função geradora (function*) em JavaScript, equivalentes aos de Python.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// Python: [x * 2 for x in nums if x > 0]\nconst nums = [-1, 2, 3];\nconsole.log(nums.filter((x) => x > 0).map((x) => x * 2));\n// Python: def contar(n): yield ...\nfunction* contar(n) { for (let i = 0; i < n; i++) yield i; }\nconsole.log([...contar(4)]);',
    },
  },
  tecnica: {
    titulo: 'Padrões comuns',
    texto:
      '- `[f(x) for x in xs if cond]`\n- `{x: len(x) for x in palavras}`\n- `sum(x for x in xs)` (sem colchetes)\n- `next(gerador)` pega o próximo valor.',
  },
  diagrama: {
    titulo: 'Gerador em ação',
    nos: [
      { forma: 'inicio', texto: 'Chamar o gerador' },
      { forma: 'passo', texto: 'Executa até o primeiro yield' },
      { forma: 'passo', texto: 'Entrega o valor e pausa' },
      { forma: 'fim', texto: 'Continua de onde parou no próximo pedido' },
    ],
    descricao: 'O estado fica guardado entre os pedidos.',
  },
  exemplo: {
    titulo: 'Pares sob demanda',
    codigo: {
      linguagem: 'python',
      fonte:
        'def pares(ate):\n    for n in range(ate):\n        if n % 2 == 0:\n            yield n\n\nprint(list(pares(7)))',
    },
    comentarios: [
      { linha: 1, texto: 'A função usa yield: é um gerador.' },
      { linha: 3, texto: 'Só os pares passam pelo filtro.' },
      { linha: 6, texto: 'list() consome o gerador: [0, 2, 4, 6].' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'print([n * n for n in range(4)])',
      ['[0, 1, 4, 9]'],
      'range(4) gera 0, 1, 2, 3; cada um é elevado ao quadrado.',
      [{ resposta: '[1, 4, 9, 16]', feedback: 'range começa em 0.' }],
      [],
      'python',
    ),
    mc(
      'Qual é a vantagem de um gerador sobre uma lista grande?',
      'Gera um valor por vez, sem guardar todos na memória',
      [
        [
          'Permite percorrer os valores várias vezes sem recriá-los',
          'Geradores só são percorridos uma vez.',
        ],
        ['Ordena os valores automaticamente enquanto os produz', 'Não ordena nada.'],
      ],
      'Economia de memória é o ponto central.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código mostra?',
      'print([c for c in "abc" if c != "b"])',
      ["['a', 'c']"],
      'O filtro remove o "b".',
      [],
      [],
      'python',
    ),
    mc(
      'O que acontece ao percorrer um gerador uma segunda vez?',
      'Ele já foi consumido e não entrega mais valores',
      [
        ['Ele recomeça sozinho e entrega todos os valores de novo', 'Geradores não reiniciam.'],
        ['Ele dobra a velocidade porque já está aquecido na memória', 'Não há esse efeito.'],
      ],
      'Geradores se esgotam.',
      1,
    ),
  ],
  desafio: programaPy(
    'Escreva a função quadrados_impares(limite) que devolve, em uma lista, o quadrado de cada número ímpar de 0 até limite - 1 (use uma compreensão de lista).',
    'def quadrados_impares(limite):\n    pass\n',
    'def quadrados_impares(limite):\n    return [n * n for n in range(limite) if n % 2 == 1]\n',
    'quadrados_impares',
    [
      { argumentos: [10], esperado: [1, 9, 25, 49, 81] },
      { argumentos: [1], esperado: [] },
      { argumentos: [6], esperado: [1, 9, 25] },
      { argumentos: [0], esperado: [] },
    ],
    ['Estrutura: [expressão for n in range(...) if condição].', 'Ímpar: n % 2 == 1.'],
    'A compreensão junta laço, filtro e transformação em uma única expressão legível.',
  ),
  rec: [
    associar(
      'Associe o termo à descrição.',
      [
        ['Compreensão', 'Cria coleção em uma expressão'],
        ['Gerador', 'Produz valores sob demanda'],
        ['yield', 'Entrega um valor e pausa a função'],
        ['Iterador', 'Dá um item de cada vez com next()'],
      ],
      'Vocabulário de iteração.',
    ),
    completar(
      'Complete: a palavra-chave que transforma a função em gerador é ___.',
      'def contar(n):\n    for i in range(n):\n        ___ i',
      [{ aceitas: ['yield'], feedback: 'yield entrega e pausa.' }],
      'É o que cria o gerador.',
    ),
  ],
  explique: {
    enunciado: 'Explique quando usar um gerador no lugar de uma lista.',
    modelo:
      'Uso um gerador quando há muitos dados e preciso de um item por vez, pois ele produz sob demanda e economiza memória, como ao ler um arquivo grande linha a linha. Ele só pode ser percorrido uma vez.',
    rubrica: [
      'Citou produzir sob demanda',
      'Citou economia de memória',
      'Citou que é consumido uma vez',
    ],
  },
  resumo: [
    'Compreensões criam coleções em uma linha.',
    'Geradores usam yield e são preguiçosos.',
    'Economizam memória em dados grandes.',
    'São consumidos uma única vez.',
  ],
  cards: [
    ['O que faz yield?', 'Entrega um valor e pausa.'],
    ['Compreensão de dicionário?', '{k: v for ...}'],
    ['Gerador reinicia?', 'Não: se esgota.'],
    ['Vantagem do gerador?', 'Economiza memória.'],
  ],
  conexoes: {
    disciplinas: [
      'JavaScript: map, filter e function*.',
      'Engenharia de Dados: processar arquivos grandes em fluxo.',
      'Fundamentos da Computação: uso de memória.',
    ],
    profissional:
      'Pipelines de dados eficientes usam geradores para ler e transformar milhões de linhas.',
  },
  extra: {
    contexto:
      'Ao processar milhões de linhas ou fluxos de dados, guardar tudo em uma lista estoura a memória. Iteradores e geradores produzem os valores **sob demanda**, um por vez, e são a base de leituras eficientes.',
    fundamentos:
      '**Iterável e iterador**\n- **Iterável:** algo que se pode percorrer (lista, string, dicionário, arquivo).\n- **Iterador:** objeto que entrega o próximo item (`next(it)`) até lançar `StopIteration`. O `for` faz isso por baixo.\n\n**Compreensões**\n- Lista: `[x**2 for x in range(10)]`; com filtro: `if x % 2 == 0`.\n- Dicionário e conjunto: `{k: v for ...}`, `{x for ...}`.\n- **Expressão geradora:** `(x**2 for x in range(10))` com parênteses; **não cria a lista**, gera um por vez.\n\n**Gerador (função com `yield`)**\n`def contar(n):` + `i = 0` + `while i < n:` + `yield i` + `i += 1`. Cada `yield` **pausa** a função e devolve um valor; ao pedir o próximo, ela continua de onde parou.\n\n**Vantagens:** **memória constante**, começa a entregar antes de terminar, aceita fluxos infinitos.\n\n**Limitação:** geradores são **de uso único**: depois de percorridos, ficam vazios.\n\n**Funções úteis:** `sum`, `max`, `any`, `all` aceitam geradores; `itertools` oferece ferramentas (`islice`, `chain`).',
    casos:
      '**Caso 1 — arquivo enorme.**\nLer linha a linha com `for linha in f` (ou gerador) mantém a memória baixa; `readlines()` carregaria tudo.\n\n**Caso 2 — soma de quadrados sem lista.**\n`sum(x*x for x in range(1_000_000))` não cria a lista de 1 milhão.\n\n**Caso 3 — gerador esgotado.**\n`g = (x for x in range(3))`; `list(g)` → [0,1,2]; chamar `list(g)` de novo → `[]`.',
  },
});
