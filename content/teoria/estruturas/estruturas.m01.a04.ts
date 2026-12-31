import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'estruturas.m01.a04',
  resumo:
    'Árvore binária de busca: nós, raiz e folhas, propriedade de ordenação, inserção, busca e remoção, percursos em ordem, pré e pós-ordem, altura, árvores desbalanceadas e árvores balanceadas (AVL, rubro-negra).',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Busca binária que aceita inserções',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A busca binária é ótima, mas exige um **vetor ordenado**, e inserir em um vetor ordenado é lento (O(n)). A **árvore binária de busca** (BST, *Binary Search Tree*) resolve isso: ela guarda os dados em **nós**, cada um com no máximo **dois filhos** (esquerdo e direito), seguindo uma regra: **tudo à esquerda é menor** que o nó e **tudo à direita é maior**. Assim, em cada comparação, descartamos metade da árvore, e inserir também é rápido.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É o **jogo de adivinhar um número**: "é maior ou menor que 50?". Cada resposta elimina metade das possibilidades. A árvore é esse jogo desenhado como estrutura.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                '            50\n          /    \\\n        30      70\n       /  \\    /  \\\n     20   40  60   80\n\nBuscar 60: 60 > 50 vai à direita; 60 < 70 vai à esquerda; achou.',
              legenda: 'Para 7 nós, são 3 comparações no máximo.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Raiz', texto: 'Nó do topo, sem pai.' },
                { termo: 'Folha', texto: 'Nó sem filhos.' },
                { termo: 'Altura', texto: 'Maior distância da raiz até uma folha.' },
                { termo: 'Subárvore', texto: 'Um nó e tudo o que está abaixo dele.' },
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
          titulo: 'Implementação',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'class No:\n    def __init__(self, chave):\n        self.chave = chave\n        self.esq = None\n        self.dir = None\n\ndef inserir(no, chave):\n    if no is None:\n        return No(chave)\n    if chave < no.chave:\n        no.esq = inserir(no.esq, chave)\n    elif chave > no.chave:\n        no.dir = inserir(no.dir, chave)\n    return no                      # chave repetida: ignora\n\ndef buscar(no, chave):\n    while no and no.chave != chave:\n        no = no.esq if chave < no.chave else no.dir\n    return no is not None',
              legenda:
                'Inserção recursiva e busca iterativa; ambas seguem a regra "menor à esquerda, maior à direita".',
            },
          ],
        },
        {
          titulo: 'Percursos (como visitar todos os nós)',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Percurso', 'Ordem', 'Resultado no exemplo', 'Uso'],
              linhas: [
                [
                  'Em ordem (in-order)',
                  'esquerda, nó, direita',
                  '20 30 40 50 60 70 80',
                  'lista **ordenada** das chaves',
                ],
                [
                  'Pré-ordem',
                  'nó, esquerda, direita',
                  '50 30 20 40 70 60 80',
                  'copiar a árvore, serializar',
                ],
                [
                  'Pós-ordem',
                  'esquerda, direita, nó',
                  '20 40 30 60 80 70 50',
                  'apagar a árvore, calcular tamanhos',
                ],
                [
                  'Em largura (nível a nível)',
                  'usa uma **fila**',
                  '50 30 70 20 40 60 80',
                  'distâncias, árvores de decisão',
                ],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def em_ordem(no):\n    if no:\n        yield from em_ordem(no.esq)\n        yield no.chave\n        yield from em_ordem(no.dir)',
              legenda:
                'O percurso em ordem devolve as chaves **ordenadas**: é assim que a árvore "ordena de graça".',
            },
          ],
        },
        {
          titulo: 'Custos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Operação', 'Árvore balanceada', 'Árvore degenerada (pior caso)'],
              linhas: [
                ['buscar', 'O(log n)', 'O(n)'],
                ['inserir', 'O(log n)', 'O(n)'],
                ['remover', 'O(log n)', 'O(n)'],
                ['percorrer tudo', 'O(n)', 'O(n)'],
              ],
              legenda:
                'Tudo depende da **altura**: em uma árvore equilibrada ela é cerca de log₂ n; em uma "escada" (dados já ordenados inseridos em sequência) vira n.',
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
          titulo: 'Remoção: os três casos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Caso', 'O que fazer'],
              linhas: [
                ['nó folha', 'simplesmente remove'],
                ['nó com um filho', 'o filho ocupa o lugar do nó'],
                [
                  'nó com dois filhos',
                  'troca pela menor chave da subárvore direita (o **sucessor**) e remove o sucessor',
                ],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def minimo(no):\n    while no.esq:\n        no = no.esq\n    return no\n\ndef remover(no, chave):\n    if no is None:\n        return None\n    if chave < no.chave:\n        no.esq = remover(no.esq, chave)\n    elif chave > no.chave:\n        no.dir = remover(no.dir, chave)\n    else:\n        if no.esq is None: return no.dir\n        if no.dir is None: return no.esq\n        sucessor = minimo(no.dir)\n        no.chave = sucessor.chave\n        no.dir = remover(no.dir, sucessor.chave)\n    return no',
              legenda: 'O caso de dois filhos é o mais cobrado em provas e entrevistas.',
            },
          ],
        },
        {
          titulo: 'Calculando a altura',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def altura(no):\n    if no is None:\n        return 0\n    return 1 + max(altura(no.esq), altura(no.dir))',
              legenda:
                'Recursão em duas linhas. Uma árvore com 1 milhão de nós equilibrada tem altura ~20.',
            },
          ],
        },
        {
          titulo: 'Árvores no mundo real',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Onde', 'Tipo de árvore'],
              linhas: [
                [
                  'índices de bancos de dados (SQL Server, PostgreSQL)',
                  'árvore B e B+ (muitos filhos por nó, otimizadas para disco)',
                ],
                [
                  '`TreeMap` do Java, `std::map` do C++, `SortedDictionary` do C#',
                  'árvore rubro-negra (balanceada)',
                ],
                ['sistemas de arquivos', 'árvores B e variantes'],
                ['HTML e o DOM do navegador', 'árvore (não de busca)'],
                ['compiladores', 'árvore sintática abstrata (AST)'],
                ['jogos e IA', 'árvores de decisão e de busca'],
              ],
              legenda:
                'A ideia da BST vive em várias estruturas profissionais; a diferença é o **balanceamento** e a adaptação ao armazenamento.',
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
                '**Inserir dados já ordenados** em uma BST simples: ela degenera em uma lista ligada (altura n) e perde a vantagem. Embaralhe a entrada ou use uma árvore balanceada.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Violar a regra da ordenação** com comparações erradas, por exemplo ignorando chaves iguais ou trocando esquerda e direita.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer o caso da árvore vazia** (`None`) nas funções recursivas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Recursão profunda em árvores degeneradas**: pode estourar a pilha de chamadas (o Python limita a cerca de mil níveis por padrão).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Remoção com dois filhos** é a fonte mais comum de bugs: lembre-se de remover o sucessor da subárvore direita depois de copiar a sua chave.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Dificilmente você escreverá uma árvore binária de busca para um sistema de produção; usará dicionários ordenados da linguagem ou índices do banco de dados. O que importa é **entender o princípio**: dados organizados por uma regra de ordenação permitem encontrar, inserir e remover em tempo logarítmico, desde que a estrutura se mantenha **equilibrada**. Isso explica, por exemplo, por que um índice em um banco acelera consultas, e por que **muitas inserções em ordem crescente** (como um ID automático) exigem estruturas pensadas para isso.',
            },
          ],
        },
        {
          titulo: 'Por dentro: como as árvores se mantêm equilibradas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Árvores **AVL** e **rubro-negras** acompanham a altura (ou "cores") dos nós e, quando uma inserção ou remoção desequilibra a árvore, fazem **rotações**: pequenas reorganizações locais que mudam quem é pai de quem, preservando a ordenação e reduzindo a altura. Uma AVL garante que as subárvores de qualquer nó diferem em altura em no máximo 1 (busca mais rápida, mais rotações); a rubro-negra é mais relaxada (inserções mais baratas) e é a escolha de muitas bibliotecas padrão. O resultado é a garantia de **O(log n) no pior caso**, e não só na média.',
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
                ['BST', 'esquerda menor, direita maior'],
                ['Busca/inserção', 'O(altura): log n se balanceada'],
                ['Em ordem', 'chaves ordenadas'],
                ['Remoção', 'folha, um filho, dois filhos (sucessor)'],
                ['Degeneração', 'dados ordenados viram "lista"'],
                ['Balanceamento', 'AVL e rubro-negra, com rotações'],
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
                ['Qual a regra de uma BST?', 'menores à esquerda, maiores à direita'],
                ['O que o percurso em ordem devolve?', 'as chaves em ordem crescente'],
                ['Quando a BST fica O(n)?', 'quando degenera por inserções em ordem'],
                [
                  'Como remover um nó com dois filhos?',
                  'substituir pelo sucessor e remover o sucessor',
                ],
                ['O que as rotações fazem?', 'reequilibram a árvore sem perder a ordenação'],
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
                'Próxima aula: **Tabela hash**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
