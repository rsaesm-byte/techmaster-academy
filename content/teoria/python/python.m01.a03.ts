import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'python.m01.a03',
  resumo:
    'Guardar vários valores em listas e repetir tarefas com for, range e while; indexação, fatiamento, métodos úteis e os cuidados com laços e cópias.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Listas: a coleção mais usada',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma **lista** guarda vários valores em ordem, entre colchetes: `notas = [8, 6.5, 9]`. Ela é **mutável** (dá para alterar, adicionar e remover itens), pode misturar tipos e cresce conforme necessário. É a versão Python dos vetores, com muito mais recursos.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Em Python, o primeiro índice é **0**. Em `[8, 6.5, 9]`, o 8 está no índice 0. Índices **negativos** contam do fim: `notas[-1]` é o último.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Lista', texto: 'Sequência ordenada e mutável de valores.' },
                { termo: 'Índice', texto: 'Posição do item; começa em 0.' },
                { termo: 'for', texto: 'Laço que percorre os itens de uma sequência.' },
                { termo: 'range', texto: 'Gera uma sequência de números para o laço.' },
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
          titulo: 'Criar, acessar e alterar',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'frutas = ["maçã", "banana", "uva"]\nprint(frutas[0])      # maçã\nprint(frutas[-1])     # uva\nfrutas[1] = "pera"    # altera\nfrutas.append("kiwi") # adiciona ao fim\nprint(len(frutas))    # 4',
              legenda: '`len()` devolve a quantidade de itens.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Método', 'O que faz'],
              linhas: [
                ['append(x)', 'adiciona x no fim'],
                ['insert(i, x)', 'insere x na posição i'],
                ['remove(x)', 'remove a primeira ocorrência de x'],
                ['pop()', 'remove e devolve o último (ou pop(i))'],
                ['sort()', 'ordena a própria lista'],
                ['reverse()', 'inverte a ordem'],
                ['index(x)', 'posição de x'],
                ['count(x)', 'quantas vezes x aparece'],
              ],
            },
          ],
        },
        {
          titulo: 'Fatiamento (slicing)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'n = [10, 20, 30, 40, 50]\nprint(n[1:4])   # [20, 30, 40]  (do 1 até antes do 4)\nprint(n[:2])    # [10, 20]\nprint(n[-2:])   # [40, 50]\nprint(n[::2])   # [10, 30, 50]  (de 2 em 2)\nprint(n[::-1])  # [50, 40, 30, 20, 10]  (invertida)',
              legenda: 'Em `[inicio:fim:passo]`, o fim **não** é incluído.',
            },
          ],
        },
        {
          titulo: 'Laços: for, range e while',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'for fruta in frutas:\n    print(fruta)\n\nfor i in range(5):          # 0, 1, 2, 3, 4\n    print(i)\n\nfor i in range(1, 10, 3):   # 1, 4, 7\n    print(i)\n\nn = 3\nwhile n > 0:\n    print(n)\n    n -= 1',
              legenda:
                '`for` quando há uma coleção ou contagem; `while` quando a parada depende de uma condição.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Para ter o índice e o valor juntos, use `enumerate`: `for i, fruta in enumerate(frutas):`. Para percorrer duas listas em paralelo, use `zip(a, b)`.',
            },
          ],
        },
        {
          titulo: 'Controle do laço',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Comando', 'Efeito'],
              linhas: [
                ['break', 'sai do laço imediatamente'],
                ['continue', 'pula para a próxima volta'],
                ['else (no laço)', 'executa se o laço terminou sem break'],
              ],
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
          titulo: 'Padrões clássicos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'notas = [8, 6.5, 9, 4, 7]\n\nsoma = 0\nfor n in notas:\n    soma += n\nmedia = soma / len(notas)      # 6.9\n\nmaior = max(notas)             # 9\naprovados = 0\nfor n in notas:\n    if n >= 7:\n        aprovados += 1         # 3\n\nprint(f"Média {media:.1f}, maior {maior}, aprovados {aprovados}")',
              legenda:
                'Python já tem `sum()`, `max()`, `min()` e `sorted()`: `sum(notas) / len(notas)` faz a média em uma linha.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Quantos números pares de 1 a 20? `sum(1 for n in range(1, 21) if n % 2 == 0)` dá 10. Aprenderemos essa forma em "compreensões".',
            },
          ],
        },
        {
          titulo: 'Menu com laço while',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'tarefas = []\nwhile True:\n    op = input("1-Adicionar 2-Listar 0-Sair: ")\n    if op == "1":\n        tarefas.append(input("Tarefa: "))\n    elif op == "2":\n        for i, t in enumerate(tarefas, start=1):\n            print(f"{i}. {t}")\n    elif op == "0":\n        break',
              legenda: '`while True` com `break` é o padrão para menus e leituras repetidas.',
            },
          ],
        },
        {
          titulo: 'Percorrendo e removendo com segurança',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Não remova itens de uma lista **enquanto a percorre** com `for`: os índices mudam e itens são pulados. Crie uma nova lista com os que ficam, ou percorra uma cópia (`for x in lista[:]`).',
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
                '**IndexError.** Acessar `lista[5]` numa lista de 5 itens (índices 0 a 4). Use `len()` e índices negativos com cuidado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Cópia que não é cópia.** `b = a` faz as duas variáveis apontarem para a **mesma** lista; alterar `b` altera `a`. Para copiar: `b = a.copy()` ou `b = a[:]`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Valor padrão mutável.** `def f(x, lista=[]):` compartilha a mesma lista entre chamadas. Use `None` como padrão e crie a lista dentro da função.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer o passo do contador no while** (`n -= 1`), criando laço infinito.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`sort()` devolve None.** `a = lista.sort()` deixa `a` como None. Use `sorted(lista)` para obter uma nova lista.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '`range(1, 10)` vai de 1 até **9**. O limite superior não é incluído: erro de "um a menos" muito comum.',
            },
          ],
        },
        {
          titulo: 'Listas e memória: o que realmente acontece',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma variável de lista guarda uma **referência** (um "endereço") para a lista na memória, e não a lista em si. Por isso `b = a` cria dois nomes para o mesmo objeto, e alterar por um nome é visível pelo outro. O mesmo vale ao passar uma lista para uma função: ela recebe a referência e pode alterar o original. Já os números, textos e tuplas são **imutáveis**: operações sobre eles criam novos objetos. Entender essa diferença elimina uma grande fração dos bugs de iniciantes.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                '`a = [1, 2]; b = a; b.append(3)` deixa `a` valendo `[1, 2, 3]`. Com `b = a.copy()`, `a` permanece `[1, 2]`. Em listas de listas, use `copy.deepcopy` para copiar também os níveis internos.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Dê nomes no plural às listas (`notas`, `clientes`) e no singular ao item (`nota`, `cliente`).',
                'Prefira `for item in lista` a `for i in range(len(lista))`, a menos que precise do índice.',
                'Use `sum`, `min`, `max`, `any` e `all` em vez de reescrever laços.',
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
                ['Índices', 'começam em 0; negativos contam do fim'],
                ['Fatia', '[inicio:fim:passo], fim excluído'],
                ['Mutável', 'append, insert, remove, pop, sort'],
                ['for', 'percorre coleções; range(n) vai de 0 a n-1'],
                ['while', 'repete enquanto a condição for verdadeira'],
                ['Cópia', 'b = a.copy(), não b = a'],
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
                ['O que é [10,20,30,40][1:3]?', '[20, 30]'],
                ['Quantas voltas em range(2, 8)?', '6'],
                [
                  'Qual a diferença entre sort() e sorted()?',
                  'sort altera a lista; sorted devolve uma nova',
                ],
                ['Como obter índice e valor no for?', 'enumerate'],
                ['O que faz break?', 'sai do laço'],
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
                'Faça os exercícios e os desafios de listas e laços.',
                'Próxima aula: **funções**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
