import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'estruturas.m01.a03',
  resumo:
    'Lista ligada: nós e ponteiros, inserção e remoção, comparação com vetores/listas dinâmicas, lista dupla e circular, implementação em Python, inversão, detecção de ciclo e quando usar na prática.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Itens ligados por referências',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em uma lista comum (vetor), os itens ficam **lado a lado** na memória, e é fácil pular para a posição 5. Em uma **lista ligada**, cada item (**nó**) guarda **o dado** e **uma referência para o próximo nó**. Os nós podem estar espalhados pela memória; o que os mantém juntos são as referências. A lista é conhecida pela **cabeça** (o primeiro nó); o último nó aponta para `None` (nada).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em uma **caça ao tesouro**: cada pista leva à próxima. Para chegar à pista 5, você precisa passar pelas 4 anteriores (acesso lento), mas **inserir uma pista nova no meio** é só mudar o que a pista anterior diz, sem mover nada.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'cabeça -> [10 | •] -> [20 | •] -> [30 | None]\n\nInserir 15 depois do 10:\n  novo.proximo = no10.proximo      (novo aponta para o 20)\n  no10.proximo = novo              (o 10 aponta para o novo)',
              legenda: 'Inserção local: só dois ponteiros mudam.',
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
          titulo: 'Lista ligada x vetor',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Operação', 'Vetor (lista do Python)', 'Lista ligada'],
              linhas: [
                ['acessar o item `i`', 'O(1)', 'O(n)'],
                ['inserir/remover no início', 'O(n)', 'O(1)'],
                [
                  'inserir/remover no fim',
                  'O(1) amortizado',
                  'O(n), ou O(1) com ponteiro para o fim',
                ],
                ['inserir/remover no meio (já com a posição)', 'O(n)', 'O(1)'],
                ['buscar um valor', 'O(n)', 'O(n)'],
                [
                  'uso de memória',
                  'compacto, aproveita o cache',
                  'extra por ponteiro; nós espalhados',
                ],
              ],
              legenda:
                'Na prática, **vetores quase sempre vencem** por causa do cache do processador. A lista ligada brilha em situações específicas.',
            },
          ],
        },
        {
          titulo: 'Implementação básica',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'class No:\n    def __init__(self, valor, proximo=None):\n        self.valor = valor\n        self.proximo = proximo\n\nclass ListaLigada:\n    def __init__(self):\n        self.cabeca = None\n        self.tamanho = 0\n\n    def inserir_inicio(self, valor):          # O(1)\n        self.cabeca = No(valor, self.cabeca)\n        self.tamanho += 1\n\n    def inserir_fim(self, valor):             # O(n)\n        novo = No(valor)\n        if not self.cabeca:\n            self.cabeca = novo\n        else:\n            atual = self.cabeca\n            while atual.proximo:\n                atual = atual.proximo\n            atual.proximo = novo\n        self.tamanho += 1\n\n    def remover(self, valor):                 # O(n) para achar, O(1) para religar\n        anterior, atual = None, self.cabeca\n        while atual:\n            if atual.valor == valor:\n                if anterior:\n                    anterior.proximo = atual.proximo\n                else:\n                    self.cabeca = atual.proximo\n                self.tamanho -= 1\n                return True\n            anterior, atual = atual, atual.proximo\n        return False\n\n    def __iter__(self):\n        atual = self.cabeca\n        while atual:\n            yield atual.valor\n            atual = atual.proximo',
              legenda:
                'Repare nos casos especiais: lista vazia, remover a cabeça e remover o último.',
            },
          ],
        },
        {
          titulo: 'Variações',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Característica', 'Vantagem'],
              linhas: [
                ['Simplesmente ligada', 'cada nó aponta para o próximo', 'simples, pouca memória'],
                [
                  'Duplamente ligada',
                  '`anterior` e `proximo`',
                  'percorrer nos dois sentidos; remover um nó conhecido em O(1)',
                ],
                [
                  'Circular',
                  'o último aponta para a cabeça',
                  'revezamento (round-robin), playlists em repetição',
                ],
                ['Com sentinela', 'nó "falso" no início', 'evita casos especiais de lista vazia'],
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
          titulo: 'Inverter uma lista (clássico de entrevistas)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def inverter(cabeca):\n    anterior = None\n    atual = cabeca\n    while atual:\n        proximo = atual.proximo   # guarda o resto\n        atual.proximo = anterior  # vira a seta\n        anterior = atual          # avança\n        atual = proximo\n    return anterior               # nova cabeça',
              legenda: 'Três variáveis e um laço: O(n) de tempo e O(1) de memória extra.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Ao mexer em ponteiros, **desenhe** nós e setas no papel e simule linha a linha. A maioria dos erros é perder a referência ao resto da lista antes de mudar uma seta.',
            },
          ],
        },
        {
          titulo: 'Detectando ciclos (tartaruga e lebre)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def tem_ciclo(cabeca):\n    lenta = rapida = cabeca\n    while rapida and rapida.proximo:\n        lenta = lenta.proximo            # 1 passo\n        rapida = rapida.proximo.proximo  # 2 passos\n        if lenta is rapida:\n            return True\n    return False',
              legenda:
                'Se houver ciclo, o ponteiro rápido eventualmente alcança o lento. Sem memória extra.',
            },
          ],
        },
        {
          titulo: 'Onde a lista ligada realmente aparece',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Uso', 'Por quê'],
              linhas: [
                [
                  'implementação de pilhas, filas e `deque`',
                  'inserção e remoção nas pontas em O(1)',
                ],
                [
                  'cache LRU (guarda os mais recentes)',
                  'lista dupla + dicionário: move um item para a frente em O(1)',
                ],
                ['editores de texto (cordas, listas de linhas)', 'inserções no meio frequentes'],
                [
                  'sistemas de arquivos e alocadores de memória',
                  'encadear blocos livres e ocupados',
                ],
                ['listas de adjacência em grafos', 'guardar os vizinhos de cada vértice'],
              ],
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
                '**Perder o resto da lista** ao religar ponteiros na ordem errada. Salve o `proximo` antes de mudar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer o caso da lista vazia** ou de um único nó. Teste sempre: vazia, 1 nó, 2 nós e vários.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Laços infinitos** por ciclos acidentais. Um nó que aponta para um anterior prende o percurso para sempre.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Escolher lista ligada "porque inserir é O(1)"**, esquecendo que **achar a posição** é O(n). Se você precisa buscar antes, o ganho some.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Em linguagens sem coletor de lixo** (C e C++), esquecer de liberar nós causa vazamento de memória, e usar um nó já liberado causa falhas graves e brechas de segurança. Em Python, o coletor cuida, mas ciclos de referência ainda exigem atenção.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Raramente você implementará uma lista ligada do zero em um projeto de negócios; as bibliotecas padrão já oferecem `deque`, `LinkedList` (Java, C#) e outras. Mesmo assim, ela é **a primeira estrutura baseada em ponteiros** que se aprende, e treina o raciocínio usado em árvores, grafos e tabelas hash. Em entrevistas, problemas como inverter, achar o meio, detectar ciclos e fundir listas são comuns, pois testam organização de raciocínio e cuidado com casos de borda.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que o vetor costuma ganhar na prática',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Processadores modernos buscam a memória em **blocos** (linhas de cache). Ao ler um item de um vetor, os vizinhos vêm de graça, e o acesso sequencial fica muitas vezes mais rápido do que a análise de Big-O sugere. Em uma lista ligada, cada passo segue um ponteiro para um endereço potencialmente distante, causando **faltas de cache**. É por isso que, mesmo com inserção "O(1)", muitas listas ligadas perdem de vetores em testes reais. A moral: **Big-O é um guia, a medição é a decisão**.',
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
                ['Nó', 'valor + referência ao próximo'],
                ['Cabeça', 'primeiro nó; a lista é conhecida por ele'],
                ['Início', 'inserir e remover em O(1)'],
                ['Acesso por posição', 'O(n)'],
                ['Dupla e circular', 'dois sentidos; revezamento'],
                ['Casos de borda', 'vazia, 1 nó, remover cabeça e último'],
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
                ['O que guarda cada nó?', 'o dado e a referência ao próximo nó'],
                ['Por que acessar o item `i` é O(n)?', 'é preciso percorrer os nós desde a cabeça'],
                [
                  'Quando a lista ligada é boa?',
                  'inserções e remoções frequentes nas pontas ou em posição conhecida',
                ],
                [
                  'Como detectar ciclo sem memória extra?',
                  'ponteiros lento e rápido (tartaruga e lebre)',
                ],
                [
                  'Por que vetores costumam ser mais rápidos na prática?',
                  'melhor uso do cache do processador',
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
                'Faça os exercícios e os desafios da aula.',
                'Próxima aula: **Árvore binária de busca**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
