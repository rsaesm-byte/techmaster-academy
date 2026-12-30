import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'python.m03.a01',
  resumo:
    'Argumentos padrão, *args e **kwargs, parâmetros só nomeados, funções lambda, funções como valores (map, filter, sorted com key) e as regras de escopo (LEGB).',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Funções mais flexíveis',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Na aula básica, você criou funções com parâmetros fixos. Aqui, vemos como fazê-las **aceitar uma quantidade variável de argumentos**, como passar funções como valores e como o Python decide **qual variável** você quer dizer quando usa um nome (escopo). Esses recursos aparecem em quase toda biblioteca profissional.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Em Python, funções são **cidadãs de primeira classe**: podem ser atribuídas a variáveis, passadas como argumento, devolvidas por outras funções e guardadas em listas e dicionários. É isso que torna o estilo da linguagem tão expressivo.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: '*args', texto: 'Reúne argumentos posicionais extras em uma tupla.' },
                { termo: '**kwargs', texto: 'Reúne argumentos nomeados extras em um dicionário.' },
                { termo: 'lambda', texto: 'Função anônima de uma única expressão.' },
                {
                  termo: 'Escopo LEGB',
                  texto: 'Ordem de busca de nomes: Local, Enclosing, Global, Built-in.',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'conceitos',
      titulo: 'Conceitos',
      icone: '🧠',
      cor: 'verde',
      secoes: [
        {
          titulo: '*args e **kwargs',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def somar(*numeros):\n    return sum(numeros)\n\nprint(somar(1, 2, 3, 4))        # 10\n\ndef criar_usuario(nome, **extras):\n    return {"nome": nome, **extras}\n\nprint(criar_usuario("Ana", idade=20, cidade="Sorocaba"))\n# {"nome": "Ana", "idade": 20, "cidade": "Sorocaba"}',
              legenda:
                '`numeros` é uma tupla; `extras` é um dicionário. Os nomes `args` e `kwargs` são só convenção.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'O asterisco também **desempacota** na chamada: `somar(*[1, 2, 3])` e `criar_usuario(**{"nome": "Bia"})`. O inverso do que acontece na definição.',
            },
          ],
        },
        {
          titulo: 'Parâmetros só posicionais e só nomeados',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def formatar(valor, /, casas=2, *, simbolo="R$"):\n    return f"{simbolo} {valor:.{casas}f}"\n\nprint(formatar(3.14159))                  # R$ 3.14\nprint(formatar(3.14159, 3, simbolo="US$"))  # US$ 3.142',
              legenda:
                'Antes da `/`, só posicional. Depois do `*`, só nomeado. Isso evita chamadas ambíguas em APIs públicas.',
            },
          ],
        },
        {
          titulo: 'lambda e funções de ordem superior',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'quadrado = lambda x: x ** 2\nprint(quadrado(5))                       # 25\n\nnumeros = [5, 2, 8, 1]\nprint(sorted(numeros, key=lambda n: -n))  # [8, 5, 2, 1]\n\npessoas = [("Ana", 30), ("Bia", 25)]\nprint(sorted(pessoas, key=lambda p: p[1]))  # ordena pela idade\n\nprint(list(map(lambda x: x * 2, numeros)))       # [10, 4, 16, 2]\nprint(list(filter(lambda x: x > 2, numeros)))    # [5, 8]',
              legenda:
                '`sorted`, `min`, `max` aceitam `key`. `map` e `filter` aplicam funções a coleções (compreensões costumam ser mais legíveis).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Use `lambda` apenas para funções pequenas e descartáveis. Se precisar de mais de uma linha ou de um nome claro, use `def`.',
            },
          ],
        },
        {
          titulo: 'Escopo: a regra LEGB',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Letra', 'Escopo', 'Exemplo'],
              linhas: [
                ['L', 'Local: dentro da função atual', 'variáveis e parâmetros da função'],
                [
                  'E',
                  'Enclosing: funções externas (closures)',
                  'variável da função que contém a atual',
                ],
                ['G', 'Global: nível do módulo', 'variáveis do arquivo'],
                ['B', 'Built-in: nomes que o Python traz', 'len, print, range'],
              ],
              legenda: 'O Python procura o nome nessa ordem e usa a primeira que encontrar.',
            },
          ],
        },
      ],
    },
    {
      id: 'pratica',
      titulo: 'Na prática',
      icone: '🔬',
      cor: 'roxo',
      secoes: [
        {
          titulo: 'Closures: funções que lembram',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def multiplicador(fator):\n    def multiplicar(x):\n        return x * fator      # "lembra" do fator da função externa\n    return multiplicar\n\ndobro = multiplicador(2)\ntriplo = multiplicador(3)\nprint(dobro(10), triplo(10))   # 20 30',
              legenda:
                'Cada chamada de `multiplicador` cria uma nova função com seu próprio `fator` guardado.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Closures são a base dos **decoradores** (aula adiante) e de funções de configuração: `validador_de_tamanho(minimo=3)` devolve uma função que valida textos com aquele mínimo.',
            },
          ],
        },
        {
          titulo: 'Função com opções flexíveis',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def registrar(mensagem, *tags, nivel="INFO", **contexto):\n    partes = [f"[{nivel}]", mensagem]\n    if tags:\n        partes.append("tags=" + ",".join(tags))\n    for chave, valor in contexto.items():\n        partes.append(f"{chave}={valor}")\n    print(" ".join(partes))\n\nregistrar("Login", "auth", "web", nivel="DEBUG", usuario="ana", ip="10.0.0.5")\n# [DEBUG] Login tags=auth,web usuario=ana ip=10.0.0.5',
              legenda:
                'Combinação típica: um argumento obrigatório, tags variáveis, um parâmetro nomeado com padrão e contexto livre.',
            },
          ],
        },
        {
          titulo: 'Funções como argumentos (callbacks)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def aplicar_a_todos(itens, regra):\n    return [regra(i) for i in itens]\n\nprint(aplicar_a_todos(["ana", "bia"], str.upper))       # ["ANA", "BIA"]\nprint(aplicar_a_todos([1, 2, 3], lambda n: n ** 2))     # [1, 4, 9]',
              legenda:
                'Quem escreve `aplicar_a_todos` não precisa saber o que a regra faz: é a **inversão de controle**, a base de frameworks.',
            },
          ],
        },
      ],
    },
    {
      id: 'cuidados',
      titulo: 'Erros e cuidados',
      icone: '⚠️',
      cor: 'vermelho',
      secoes: [
        {
          titulo: 'Armadilhas',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Padrão mutável.** `def f(x, lista=[])` compartilha a lista entre chamadas. Use `None`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**UnboundLocalError.** Se você **atribui** a uma variável dentro da função, o Python a trata como local em **toda** a função, mesmo antes da atribuição. Para alterar uma global, declare `global nome` (e prefira evitar).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Closures em laços.** `[lambda: i for i in range(3)]` cria funções que **todas** devolvem 2, porque olham o mesmo `i` no final. Corrija com valor padrão: `lambda i=i: i`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ordem de parâmetros.** Obrigatórios, depois padrão, depois `*args`, depois nomeados, depois `**kwargs`.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Funções com `*args, **kwargs` aceitam **qualquer coisa**, inclusive erros de digitação nos nomes. Use-as para encaminhar argumentos, não como atalho para evitar definir uma interface clara.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que o padrão mutável acontece',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O valor padrão de um parâmetro é calculado **uma única vez**, quando a função é definida (a instrução `def` é executada), e não a cada chamada. Se esse valor for um objeto mutável, como uma lista, todas as chamadas que não passarem o argumento compartilham o **mesmo objeto**. É um dos comportamentos mais surpreendentes da linguagem, e a solução idiomática é usar `None` como sinal de "não informado" e criar o objeto novo dentro da função.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Prefira argumentos nomeados em chamadas com mais de dois parâmetros.',
                'Documente o que vai em `**kwargs` na docstring.',
                'Prefira compreensões a `map`/`filter` com lambda quando ficarem mais legíveis.',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'revisao',
      titulo: 'Resumo e revisão',
      icone: '🧰',
      cor: 'ciano',
      secoes: [
        {
          titulo: 'Cola de estudo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Assunto', 'O que lembrar'],
              linhas: [
                ['*args', 'tupla de posicionais extras'],
                ['**kwargs', 'dict de nomeados extras'],
                ['lambda', 'função anônima de uma expressão'],
                ['key=', 'critério de ordenação em sorted, min, max'],
                ['Closure', 'função interna que lembra variáveis da externa'],
                ['LEGB', 'ordem de busca de nomes'],
              ],
            },
          ],
        },
        {
          titulo: 'Autoteste',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Pergunta', 'Resposta'],
              linhas: [
                ['O que é *args dentro da função?', 'uma tupla'],
                ['Como ordenar pessoas pela idade?', 'sorted(pessoas, key=lambda p: p[1])'],
                [
                  'Por que `def f(x, l=[])` é perigoso?',
                  'a lista é criada uma vez e compartilhada',
                ],
                [
                  'O que é uma closure?',
                  'função que mantém acesso às variáveis do escopo em que foi criada',
                ],
                [
                  'O que significa o `/` na assinatura?',
                  'parâmetros anteriores são só posicionais',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Para continuar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Faça os exercícios e os desafios.',
                'Próxima aula: **compreensões, iteradores e geradores**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
