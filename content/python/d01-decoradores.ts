import { associar, completar, mc, montar, ordenar, prever } from '../fundamentos/montar';

export const py16 = montar({
  id: 'python.m04.a01',
  titulo: 'Python: decoradores e gerenciadores de contexto',
  objetivo: 'Entender funções como objetos, escrever decoradores simples e usar with e contextlib.',
  pre: ['python.m03.a05'],
  min: 30,
  diag: mc(
    'O que um decorador faz com uma função?',
    'Envolve a função e adiciona comportamento sem alterá-la',
    [
      ['Apaga a função original para liberar memória no programa', 'Ele a envolve, e não a apaga.'],
      ['Converte a função em uma classe que guarda os dados', 'Continua sendo uma função.'],
    ],
    'Decoradores adicionam comportamento por fora.',
    0,
  ),
  simples: {
    titulo: 'Funções que transformam funções',
    texto:
      'Em Python funções são **objetos**: podem ser passadas e devolvidas. Um **decorador** recebe uma função e devolve outra:\n\n```\nimport time\n\ndef cronometrar(f):\n    def interna(*args, **kwargs):\n        ini = time.time()\n        r = f(*args, **kwargs)\n        print(time.time() - ini)\n        return r\n    return interna\n\n@cronometrar\ndef somar(a, b):\n    return a + b\n```\n\n`@cronometrar` equivale a `somar = cronometrar(somar)`. Use `functools.wraps` para preservar nome e documentação.\n\n**Gerenciadores de contexto** (`with`) garantem **preparação e limpeza**, como arquivos e conexões. Crie os seus com `contextlib.contextmanager` ou com `__enter__`/`__exit__`.',
    essencial:
      'Decorador envolve funções para somar comportamento (log, tempo, cache). with garante limpeza de recursos.',
    guiado:
      'Para escrever um decorador:\n1. Defina uma função que recebe f.\n2. Dentro, crie interna(*args, **kwargs).\n3. Chame f e devolva o resultado.\n4. Devolva interna e use @.',
    tecnico:
      'Decoradores usam **closures**: a função interna "lembra" de `f`. Eles aceitam parâmetros (uma fábrica a mais). `functools.lru_cache` e `functools.wraps` são exemplos. Frameworks como **FastAPI** e Flask usam decoradores para rotas. Context managers implementam o protocolo `__enter__`/`__exit__`; o `__exit__` roda mesmo com exceções.',
  },
  analogia: {
    titulo: 'Embalagem de presente',
    texto:
      'O presente (a função) continua o mesmo; a embalagem (decorador) adiciona laço e cartão. Quem recebe usa o presente como sempre.',
    limites:
      'Uma embalagem é visível; um decorador mal feito pode esconder o nome da função original.',
  },
  demo: {
    titulo: 'Decorador em JavaScript',
    instrucoes:
      'Veja uma função de ordem superior em JS que mede e registra chamadas, parecida com um decorador Python.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// Python: @cronometrar\nconst registrar = (f) => (...args) => {\n  const r = f(...args);\n  console.log("chamou com", args, "->", r);\n  return r;\n};\nconst somar = registrar((a, b) => a + b);\nsomar(2, 3);',
    },
  },
  tecnica: {
    titulo: 'Usos comuns',
    texto:
      '- Log e medição de tempo.\n- Cache (lru_cache).\n- Controle de acesso e validação.\n- Rotas em frameworks web.',
  },
  diagrama: {
    titulo: 'Como o decorador age',
    nos: [
      { forma: 'inicio', texto: '@decorador acima da função' },
      { forma: 'passo', texto: 'Python chama decorador(função)' },
      { forma: 'passo', texto: 'O nome passa a apontar para a interna' },
      { forma: 'fim', texto: 'Cada chamada executa o extra e a original' },
    ],
    descricao: 'A função original fica por baixo da nova.',
  },
  exemplo: {
    titulo: 'Registro de chamadas',
    codigo: {
      linguagem: 'python',
      fonte:
        'def registrar(f):\n    def interna(*args):\n        print("chamando", f.__name__)\n        return f(*args)\n    return interna\n\n@registrar\ndef dobro(x):\n    return x * 2\n\nprint(dobro(4))',
    },
    comentarios: [
      { linha: 1, texto: 'O decorador recebe a função f.' },
      { linha: 3, texto: 'Antes de chamar f, registra o nome.' },
      { linha: 9, texto: 'Mostra "chamando dobro" e depois 8.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'def d(f):\n    def i():\n        return f() + 1\n    return i\n\n@d\ndef g():\n    return 1\n\nprint(g())',
      ['2'],
      'A interna chama g (1) e soma 1.',
      [],
      [],
      'python',
    ),
    mc(
      'Por que o with é útil para arquivos?',
      'Garante o fechamento do arquivo, mesmo se houver erro',
      [
        ['Deixa o arquivo mais rápido ao usar um cache interno', 'O objetivo é a limpeza.'],
        [
          'Impede que o arquivo seja lido por outros programas',
          'Não controla acesso de outros programas.',
        ],
      ],
      'with executa a limpeza no final.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código mostra?',
      'def d(f):\n    return lambda: "x" + f()\n\n@d\ndef g():\n    return "y"\n\nprint(g())',
      ['xy'],
      'O decorador devolve uma lambda que concatena "x" com o resultado.',
      [],
      [],
      'python',
    ),
    mc(
      'Para que serve functools.wraps?',
      'Preservar nome e documentação da função decorada',
      [
        [
          'Acelerar a execução da função decorada em várias vezes',
          'Não é uma otimização de velocidade.',
        ],
        ['Transformar a função decorada em um gerador de valores', 'Não altera o tipo da função.'],
      ],
      'Mantém metadados.',
      1,
    ),
  ],
  desafio: ordenar(
    'Ordene os passos para criar e aplicar um decorador que registra chamadas.',
    [
      'Definir registrar(f)',
      'Criar a função interna que imprime e chama f',
      'Devolver a função interna',
      'Aplicar @registrar acima da função alvo',
    ],
    'Defina, envolva, devolva e aplique.',
  ),
  rec: [
    associar(
      'Associe o conceito à descrição.',
      [
        ['Decorador', 'Função que envolve outra função'],
        ['Closure', 'Função interna que lembra variáveis externas'],
        ['with', 'Garante preparação e limpeza'],
        ['lru_cache', 'Guarda resultados de chamadas repetidas'],
      ],
      'Funções de ordem superior.',
    ),
    completar(
      'Complete: o símbolo usado para aplicar um decorador é ___.',
      '___cronometrar\ndef somar(a, b):\n    return a + b',
      [{ aceitas: ['@'], feedback: 'Açúcar sintático.' }],
      'Equivale a somar = cronometrar(somar).',
    ),
  ],
  explique: {
    enunciado: 'Explique o que é um decorador e dê um uso prático.',
    modelo:
      'Um decorador é uma função que recebe outra função e devolve uma versão com comportamento extra, como registrar logs, medir tempo ou guardar resultados em cache, sem mudar o código original. Frameworks web usam decoradores para definir rotas.',
    rubrica: ['Definiu decorador', 'Citou envolver sem alterar o código', 'Deu um uso prático'],
  },
  resumo: [
    'Funções são objetos e podem ser passadas.',
    'Decorador envolve funções para somar comportamento.',
    'functools.wraps preserva metadados.',
    'with garante limpeza de recursos.',
  ],
  cards: [
    ['O que é closure?', 'Função que lembra o ambiente.'],
    ['Sintaxe do decorador?', '@nome acima da função.'],
    ['Exemplo de cache?', 'functools.lru_cache.'],
    ['with garante?', 'Limpeza de recursos.'],
  ],
  conexoes: {
    disciplinas: [
      'JavaScript: funções de ordem superior e closures.',
      'Engenharia de Software: preocupações transversais (log, cache).',
      'FastAPI: rotas definidas por decoradores.',
    ],
    profissional: 'Decoradores aparecem em quase todo framework Python moderno.',
  },
  extra: {
    contexto:
      'Decoradores e gerenciadores de contexto estão em frameworks (Flask, FastAPI, pytest) e em código profissional. Eles permitem **adicionar comportamento** (log, cache, medição de tempo) e **garantir limpeza** de recursos sem repetir código.',
    fundamentos:
      '**Decorador:** função que recebe uma função e devolve outra, "embrulhando-a".\n`@medir_tempo` acima de `def processar():` equivale a `processar = medir_tempo(processar)`.\n\n**Esqueleto**\n`def medir_tempo(func):` + `def wrapper(*args, **kwargs):` + (executa antes) + `resultado = func(*args, **kwargs)` + (executa depois) + `return resultado` + `return wrapper`.\n- Use `functools.wraps(func)` no wrapper para preservar nome e docstring.\n\n**Usos comuns:** log, cache (`functools.lru_cache`), autenticação, medição de tempo, repetição em caso de falha.\n\n**Decorador com argumentos:** uma função a mais por fora (`@repetir(3)`).\n\n**Gerenciador de contexto (`with`)**\nGarante **entrada e saída** de um recurso: abre e fecha arquivo, conexão, trava.\n- Classe com `__enter__` e `__exit__`; ou função com `@contextmanager` (de `contextlib`) e `yield`.\n\n**Por que importa:** a limpeza acontece **mesmo com erro**.\n\n**Cuidado:** abusar de decoradores dificulta a depuração; use onde reduzem repetição de verdade.',
    casos:
      '**Caso 1 — medir tempo.**\n`@medir_tempo` em várias funções imprime quanto cada uma levou, sem alterar o corpo delas.\n\n**Caso 2 — cache.**\n`@lru_cache` em uma função de cálculo pesado devolve instantaneamente o resultado de chamadas repetidas.\n\n**Caso 3 — conexão segura.**\n`with conectar() as conn:` fecha a conexão ao sair do bloco, inclusive se der exceção.',
  },
});
