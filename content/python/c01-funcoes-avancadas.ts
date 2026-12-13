import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const py11 = montar({
  id: 'python.m03.a01',
  titulo: 'Python: funções avançadas (args, kwargs, lambda, escopo)',
  objetivo: 'Usar argumentos padrão, *args, **kwargs, lambda e entender escopo de variáveis.',
  pre: ['python.m01.a04'],
  min: 30,
  diag: mc(
    'O que *args permite em uma função?',
    'Receber um número variável de argumentos posicionais',
    [
      [
        'Receber somente argumentos que sejam listas de números',
        '*args aceita quaisquer valores posicionais.',
      ],
      ['Impedir que a função receba argumentos nomeados', 'Nomeados são tratados por **kwargs.'],
    ],
    '*args agrupa os posicionais extras em uma tupla.',
    0,
  ),
  simples: {
    titulo: 'Funções flexíveis',
    texto:
      'Além de parâmetros simples, funções em Python aceitam:\n\n- **Valores padrão:** `def ola(nome="mundo")`.\n- **Nomeados:** `ola(nome="Ana")`.\n- **`*args`:** posicionais extras (tupla).\n- **`**kwargs`:** nomeados extras (dicionário).\n- **`lambda`:** função curta e anônima: `dobro = lambda x: x * 2`.\n\n**Escopo:** variáveis criadas dentro da função são **locais**. Para ler uma global, basta usá-la; para alterar, use `global` (evite). Prefira **devolver valores** com `return`.\n\n**Cuidado clássico:** nunca use lista ou dicionário como valor padrão (`def f(x=[])`): o mesmo objeto é reutilizado entre as chamadas. Use `None` e crie dentro.',
    essencial:
      'Padrão, *args e **kwargs dão flexibilidade; lambda cria funções curtas; variáveis internas são locais. Não use lista como padrão.',
    guiado:
      'Passo a passo:\n1. Defina valores padrão.\n2. Use *args para quantidade variável.\n3. Use **kwargs para opções nomeadas.\n4. Prefira return a global.',
    tecnico:
      'Os padrões são avaliados **uma vez**, na definição da função, por isso listas mutáveis causam bugs. A ordem dos parâmetros é: posicionais, `*args`, nomeados apenas (após `*`), `**kwargs`. O escopo segue a regra **LEGB** (local, envolvente, global, embutido). Funções são objetos de primeira classe: podem ser passadas, devolvidas e guardadas.',
  },
  analogia: {
    titulo: 'Receita com ingredientes opcionais',
    texto:
      'Uma receita tem ingredientes obrigatórios e opcionais. Os padrões são o que vem na receita; *args são acompanhamentos extras; **kwargs são ajustes nomeados como "sal=pouco".',
    limites:
      'Em receitas, ninguém reaproveita o mesmo prato entre pedidos; o padrão mutável em Python reaproveita.',
  },
  demo: {
    titulo: 'A mesma ideia em JavaScript',
    instrucoes:
      'O navegador executa JavaScript. O código mostra o equivalente do *args (parâmetro rest) e do valor padrão. Execute e altere.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// Python: def soma(*nums): return sum(nums)\nconst soma = (...nums) => nums.reduce((a, b) => a + b, 0);\nconsole.log(soma(1, 2, 3));\n// Python: def ola(nome="mundo"): ...\nconst ola = (nome = "mundo") => "Olá, " + nome;\nconsole.log(ola(), ola("Ana"));',
    },
  },
  tecnica: {
    titulo: 'Ordem dos parâmetros',
    texto:
      '`def f(a, b=2, *args, c=3, **kwargs)`\n- a: obrigatório.\n- b: padrão 2.\n- *args: extras posicionais.\n- c: só por nome.\n- **kwargs: extras nomeados.',
  },
  diagrama: {
    titulo: 'Como a chamada é distribuída',
    nos: [
      { forma: 'inicio', texto: 'Chamada f(1, 2, 3, c=4, x=5)' },
      { forma: 'passo', texto: '1 e 2 vão para a e b' },
      { forma: 'passo', texto: '3 vai para *args' },
      { forma: 'fim', texto: 'c=4 vai para c; x=5 vai para **kwargs' },
    ],
    descricao: 'Cada argumento encontra o seu destino.',
  },
  exemplo: {
    titulo: 'Soma flexível',
    codigo: {
      linguagem: 'python',
      fonte: 'def somar(*nums):\n    return sum(nums)\n\nprint(somar(1, 2, 3))\nprint(somar())',
    },
    comentarios: [
      { linha: 1, texto: '*args recebe tudo em uma tupla.' },
      { linha: 2, texto: 'sum soma os números da tupla.' },
      { linha: 5, texto: 'Sem argumentos, a tupla é vazia e a soma é 0.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'def f(a, b=10):\n    return a + b\n\nprint(f(1))',
      ['11'],
      'b usa o padrão 10: 1 + 10.',
      [{ resposta: '1', feedback: 'O padrão de b é somado.' }],
      [],
      'python',
    ),
    mc(
      'Por que evitar def f(x=[])?',
      'A mesma lista é reutilizada entre as chamadas',
      [
        [
          'Porque listas não podem ser usadas como parâmetros',
          'Podem ser parâmetros, só não como padrão.',
        ],
        [
          'Porque o Python não aceita nenhum valor padrão',
          'Aceita; o problema é o padrão mutável.',
        ],
      ],
      'Use None e crie a lista dentro da função.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código mostra?',
      'def f(*args):\n    return len(args)\n\nprint(f(4, 5, 6))',
      ['3'],
      'args é uma tupla com 3 itens.',
      [],
      [],
      'python',
    ),
    mc(
      'O que **kwargs recebe?',
      'Argumentos nomeados extras, em um dicionário',
      [
        ['Argumentos posicionais extras, guardados em uma tupla', 'Isso é *args.'],
        [
          'Somente argumentos do tipo texto, em uma lista de strings',
          'Qualquer tipo; e vem em dicionário.',
        ],
      ],
      'kwargs = keyword arguments.',
      1,
    ),
  ],
  desafio: programaPy(
    'Escreva a função ordenar_por_tamanho(palavras) que devolve a lista de palavras ordenada da menor para a maior (use sorted com key e lambda).',
    'def ordenar_por_tamanho(palavras):\n    pass\n',
    'def ordenar_por_tamanho(palavras):\n    return sorted(palavras, key=lambda p: len(p))\n',
    'ordenar_por_tamanho',
    [
      { argumentos: [['ccc', 'a', 'bb']], esperado: ['a', 'bb', 'ccc'] },
      { argumentos: [[]], esperado: [] },
      { argumentos: [['xx', 'yy', 'z']], esperado: ['z', 'xx', 'yy'] },
    ],
    [
      'key recebe uma função que diz o que comparar.',
      'lambda p: len(p) devolve o tamanho de cada palavra.',
    ],
    'A lambda é uma função curta passada em key; em empates, sorted mantém a ordem original (ordenação estável).',
  ),
  rec: [
    associar(
      'Associe o recurso ao que faz.',
      [
        ['*args', 'Posicionais extras (tupla)'],
        ['**kwargs', 'Nomeados extras (dicionário)'],
        ['lambda', 'Função curta e anônima'],
        ['Valor padrão', 'Usado quando o argumento não é passado'],
      ],
      'Recursos de argumentos.',
    ),
    completar(
      'Complete: use ___ como padrão no lugar de uma lista vazia.',
      'def f(x=___):\n    if x is None:\n        x = []',
      [{ aceitas: ['None'], feedback: 'None sinaliza ausência.' }],
      'Cria a lista dentro da função.',
    ),
  ],
  explique: {
    enunciado: 'Explique como *args, **kwargs e valores padrão deixam uma função flexível.',
    modelo:
      'Valores padrão tornam argumentos opcionais, *args recebe posicionais extras em uma tupla e **kwargs recebe nomeados extras em um dicionário. Nunca uso lista ou dicionário como padrão, e sim None.',
    rubrica: ['Explicou *args', 'Explicou **kwargs', 'Citou o cuidado com padrões mutáveis'],
  },
  resumo: [
    'Padrão, *args e **kwargs dão flexibilidade.',
    'lambda cria funções curtas.',
    'Variáveis internas são locais (LEGB).',
    'Evite listas como valor padrão.',
  ],
  cards: [
    ['O que é *args?', 'Posicionais extras em uma tupla.'],
    ['O que é **kwargs?', 'Nomeados extras em um dicionário.'],
    ['Padrão perigoso?', 'Lista ou dicionário mutável.'],
    ['Qual é a regra de escopo?', 'LEGB.'],
  ],
  conexoes: {
    disciplinas: [
      'JavaScript: parâmetros rest e valores padrão.',
      'Lógica de Programação: funções reutilizáveis.',
      'Engenharia de Software: assinaturas claras de API.',
    ],
    profissional: 'APIs bem desenhadas aceitam opções nomeadas sem quebrar quem já usa a função.',
  },
  extra: {
    contexto:
      'Quando as funções crescem, você precisa de flexibilidade: aceitar quantidades variáveis de argumentos, passar funções como valores, entender de onde vêm as variáveis. Esses recursos aparecem em bibliotecas, frameworks e decoradores.',
    fundamentos:
      '**Argumentos**\n- **Posicionais:** pela ordem. **Nomeados:** `f(valor=10, taxa=0.1)`, mais legíveis.\n- **Padrão:** `def f(a, b=2)`. **Nunca use lista ou dicionário mutável como padrão** (`def f(x=[])`): ele é compartilhado entre chamadas. Use `None` e crie dentro.\n- `*args`: recebe vários posicionais como **tupla**. `**kwargs`: recebe vários nomeados como **dicionário**.\n- `f(*lista)` e `f(**dic)` "desempacotam" na chamada.\n\n**Funções são objetos:** podem ser guardadas em variáveis, passadas a outras funções e devolvidas.\n- `sorted(itens, key=len)` usa `len` como critério.\n\n**lambda:** função anônima de uma linha: `lambda x: x * 2`. Boa para `key=` e `map/filter` simples. Se ficar complexa, use `def`.\n\n**Escopo (LEGB):** Local, Enclosing (função externa), Global, Built-in. Dentro da função, atribuir a uma variável cria uma **local**. `global` e `nonlocal` mudam isso (use com muita moderação).\n\n**Closure:** função interna que "lembra" variáveis da externa, base dos decoradores.\n\n**Boas práticas:** poucos parâmetros, nomes claros, **funções puras** (mesma entrada, mesma saída, sem efeitos colaterais) são mais fáceis de testar.',
    casos:
      '**Caso 1 — somar qualquer quantidade.**\n`def somar(*nums): return sum(nums)`; `somar(1, 2, 3)` → 6.\n\n**Caso 2 — ordenar por critério.**\n`sorted(clientes, key=lambda c: c["idade"])` ordena dicionários pela idade.\n\n**Caso 3 — armadilha do padrão mutável.**\n`def add(x, lista=[])` acumula valores entre chamadas. Correto: `lista=None` e `if lista is None: lista = []`.',
  },
});
