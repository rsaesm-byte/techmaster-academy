import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'python.m03.a02',
  resumo:
    'Compreensões de lista, dicionário e conjunto; como o laço for funciona por baixo (iteráveis e iteradores); e geradores com yield para processar grandes volumes de dados com pouca memória.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Construir e percorrer coleções do jeito Python',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Duas ideias se complementam: **compreensões** descrevem uma coleção nova em uma única expressão, e **geradores** produzem valores **sob demanda**, um de cada vez, sem guardar todos na memória. Juntos, permitem processar desde pequenas listas até arquivos de bilhões de linhas com código curto e eficiente.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Uma lista guarda **todos** os itens agora. Um gerador guarda **a receita** para produzir o próximo item quando alguém pedir. Em tarefas de "passar uma vez por tudo", o gerador usa memória constante.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Compreensão',
                  texto: 'Sintaxe curta para construir listas, dicionários e conjuntos.',
                },
                {
                  termo: 'Iterável',
                  texto:
                    'Qualquer coisa que o for aceita: listas, textos, arquivos, dicionários...',
                },
                { termo: 'Iterador', texto: 'Objeto que entrega o próximo item com `next()`.' },
                {
                  termo: 'Gerador',
                  texto: 'Função com `yield` (ou expressão entre parênteses) que cria um iterador.',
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
          titulo: 'Compreensões',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Sintaxe', 'Exemplo'],
              linhas: [
                [
                  'Lista',
                  '[expr for x in col if cond]',
                  '[n * 2 for n in range(4)] dá [0, 2, 4, 6]',
                ],
                [
                  'Dicionário',
                  '{k: v for ...}',
                  '{p: len(p) for p in ["a", "bb"]} dá {"a": 1, "bb": 2}',
                ],
                ['Conjunto', '{expr for ...}', '{n % 3 for n in range(10)} dá {0, 1, 2}'],
                ['Expressão geradora', '(expr for ...)', '(n * 2 for n in range(4)) é um gerador'],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'pares = [(x, y) for x in range(3) for y in range(3) if x < y]\n# [(0, 1), (0, 2), (1, 2)]   (dois for: lê-se na mesma ordem do laço aninhado)\n\nrotulo = ["par" if n % 2 == 0 else "ímpar" for n in range(4)]',
              legenda: 'Um `if` no fim filtra; um `if/else` no começo escolhe o valor.',
            },
          ],
        },
        {
          titulo: 'Iteráveis e iteradores',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'letras = ["a", "b"]\nit = iter(letras)       # cria o iterador\nprint(next(it))         # a\nprint(next(it))         # b\n# next(it) agora lança StopIteration (acabou)\n\n# o for faz exatamente isso por baixo:\nfor x in letras:\n    print(x)',
              legenda:
                'O `for` chama `iter()`, depois `next()` repetidamente, e para ao receber `StopIteration`.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Um iterador só pode ser percorrido **uma vez**. Depois de esgotado, fica vazio; para percorrer de novo, é preciso criar outro.',
            },
          ],
        },
        {
          titulo: 'Geradores com yield',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def contagem(ate):\n    n = 1\n    while n <= ate:\n        yield n          # devolve o valor e PAUSA aqui\n        n += 1\n\nfor x in contagem(3):\n    print(x)             # 1, 2, 3\n\ng = contagem(2)\nprint(next(g), next(g))  # 1 2',
              legenda:
                'Cada `yield` entrega um valor e congela a função; o próximo `next` continua de onde parou.',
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
          titulo: 'Processando um arquivo gigante',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def linhas_com_erro(caminho):\n    with open(caminho, encoding="utf-8") as f:\n        for linha in f:\n            if "ERRO" in linha:\n                yield linha.strip()\n\nprimeiros = []\nfor linha in linhas_com_erro("servidor.log"):\n    primeiros.append(linha)\n    if len(primeiros) == 5:\n        break          # para cedo: o resto do arquivo nem é lido',
              legenda:
                'O arquivo de 20 GB nunca vai inteiro para a memória; basta uma linha por vez.',
            },
          ],
        },
        {
          titulo: 'Comparando consumo de memória',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import sys\nlista = [n for n in range(1_000_000)]\ngerador = (n for n in range(1_000_000))\nprint(sys.getsizeof(lista))    # milhões de bytes (cerca de 8 MB)\nprint(sys.getsizeof(gerador))  # centenas de bytes',
              legenda: 'O gerador ocupa quase nada, porque só guarda o estado atual.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Situação', 'Use'],
              linhas: [
                ['Precisa percorrer várias vezes ou acessar por índice', 'lista'],
                ['Vai percorrer uma vez, dados grandes', 'gerador'],
                ['Quer só os N primeiros', 'gerador (com itertools.islice)'],
                ['Fluxo contínuo ou infinito', 'gerador'],
              ],
            },
          ],
        },
        {
          titulo: 'Ferramentas do itertools',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Função', 'O que faz'],
              linhas: [
                ['islice(g, n)', 'pega os n primeiros de qualquer iterável'],
                ['chain(a, b)', 'encadeia vários iteráveis'],
                ['cycle(x)', 'repete para sempre'],
                ['groupby(it, key)', 'agrupa itens consecutivos'],
                ['pairwise(it)', 'pares de itens vizinhos (3.10+)'],
              ],
              legenda: 'O módulo `itertools` combina bem com geradores.',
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
                '**Reusar um gerador esgotado.** Percorrer duas vezes o mesmo gerador: a segunda volta não produz nada, e **sem erro algum**.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Compreensão ilegível.** Dois `for` e três `if` em uma linha dificultam a leitura. Se não cabe em uma frase, use um laço.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Efeitos colaterais dentro da compreensão.** `[print(x) for x in lista]` cria uma lista inútil de `None`. Para ações, use `for`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Converter com `list()` o que deveria ser lazy.** Chamar `list(gerador_enorme)` carrega tudo na memória e derrota o propósito.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Geradores são **preguiçosos**: erros dentro deles só aparecem **quando são consumidos**, não quando são criados. Isso pode confundir ao depurar.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o que é "avaliação preguiçosa"',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando você cria um gerador, nada é calculado ainda. O Python guarda apenas a função e o ponto em que está. Só quando o `for` (ou `next`) pede o próximo valor é que o código executa até o próximo `yield`. É o oposto da avaliação ansiosa de uma lista, que calcula tudo na hora. Essa preguiça é o que permite fluxos infinitos (como "todos os números primos") e pipelines de processamento encadeados, em que cada etapa passa um item de cada vez à seguinte.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Use compreensões para transformar e filtrar de forma simples.',
                'Prefira geradores para dados grandes e fluxos.',
                'Dê nomes claros às funções geradoras (`ler_linhas`, `gerar_pedidos`).',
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
                ['Compreensão', '[expr for x in col if cond]'],
                ['Iterador', 'next() e StopIteration; só percorre uma vez'],
                ['yield', 'devolve um valor e pausa a função'],
                ['Expressão geradora', '(expr for ...)'],
                ['Memória', 'geradores usam memória constante'],
                ['itertools', 'islice, chain, groupby, cycle'],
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
                [
                  'Qual a diferença entre [x for ...] e (x for ...)?',
                  'lista (tudo agora) contra gerador (sob demanda)',
                ],
                ['O que acontece ao percorrer um gerador duas vezes?', 'a segunda não produz nada'],
                ['O que faz yield?', 'entrega um valor e pausa a função'],
                ['Para que serve islice?', 'pegar só os primeiros itens de um iterável'],
                ['O for usa quais funções por baixo?', 'iter() e next()'],
              ],
            },
          ],
        },
        {
          titulo: 'Para continuar',
          blocos: [
            {
              tipo: 'lista',
              itens: ['Faça os exercícios e os desafios.', 'Próxima aula: **classes e objetos**.'],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
