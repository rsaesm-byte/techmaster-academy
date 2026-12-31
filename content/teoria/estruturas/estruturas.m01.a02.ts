import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'estruturas.m01.a02',
  resumo:
    'Pilha (LIFO) e fila (FIFO): operações, implementações em Python (list, deque), fila de prioridade, aplicações (desfazer, navegação, fila de chamados, BFS e DFS) e armadilhas de custo.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Duas regras simples para ordenar o trabalho',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Pilha** e **fila** são estruturas que controlam **a ordem em que os itens saem**. Na pilha, **o último a entrar é o primeiro a sair** (LIFO, *Last In, First Out*). Na fila, **o primeiro a entrar é o primeiro a sair** (FIFO, *First In, First Out*). São simples e estão por toda parte, dentro de editores de texto, navegadores, sistemas operacionais e filas de atendimento.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                '**Pilha = pilha de pratos:** você coloca e tira sempre pelo topo. **Fila = fila de banco:** quem chega primeiro é atendido primeiro. Para lembrar: a pilha "desfaz" (volta o que acabou de fazer) e a fila "atende na ordem".',
            },
            {
              tipo: 'tabela',
              cabecalho: ['', 'Pilha (stack)', 'Fila (queue)'],
              linhas: [
                ['regra', 'LIFO', 'FIFO'],
                ['entra', 'topo (`push`)', 'fim (`enqueue`)'],
                ['sai', 'topo (`pop`)', 'início (`dequeue`)'],
                [
                  'espiar',
                  '`peek`: olhar o topo sem remover',
                  '`front`: olhar o início sem remover',
                ],
                ['custo das operações', 'O(1)', 'O(1) (com a implementação certa)'],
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
          titulo: 'Pilha em Python',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'pilha = []\npilha.append("página A")   # push\npilha.append("página B")\npilha.append("página C")\nprint(pilha[-1])           # peek -> "página C"\nprint(pilha.pop())         # pop  -> "página C" (LIFO)\nprint(len(pilha))          # 2',
              legenda: '`list` serve bem como pilha: `append` e `pop` no fim são O(1).',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'O botão **Voltar** do navegador é uma pilha: cada página visitada é empilhada, e "voltar" desempilha a última.',
            },
          ],
        },
        {
          titulo: 'Fila em Python',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'from collections import deque\n\nfila = deque()\nfila.append("chamado 101")    # enqueue\nfila.append("chamado 102")\nfila.append("chamado 103")\nprint(fila[0])                # front -> "chamado 101"\nprint(fila.popleft())         # dequeue -> "chamado 101" (FIFO)',
              legenda:
                'Use `deque`, não `list`: `list.pop(0)` custa O(n) porque desloca todos os itens.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Operação', '`list`', '`deque`'],
              linhas: [
                ['adicionar no fim', 'O(1)', 'O(1)'],
                ['remover do fim', 'O(1)', 'O(1)'],
                ['remover do início', '**O(n)**', '**O(1)**'],
                ['acessar o meio', 'O(1)', 'O(n)'],
              ],
            },
          ],
        },
        {
          titulo: 'Variações importantes',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Estrutura', 'Regra', 'Uso'],
              linhas: [
                ['Fila circular', 'reaproveita um vetor de tamanho fixo', 'buffers de áudio, rede'],
                [
                  'Deque (fila dupla)',
                  'entra e sai pelos dois lados',
                  'janelas deslizantes, desfazer/refazer',
                ],
                [
                  'Fila de prioridade',
                  'sai o de **maior prioridade**, não o mais antigo',
                  'agendadores, urgências, Dijkstra',
                ],
                ['Pilha de chamadas', 'guarda as funções em execução', 'recursão, depuração'],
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
          titulo: 'Validando parênteses com uma pilha',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def balanceado(texto):\n    pares = {")": "(", "]": "[", "}": "{"}\n    pilha = []\n    for c in texto:\n        if c in "([{":\n            pilha.append(c)\n        elif c in pares:\n            if not pilha or pilha.pop() != pares[c]:\n                return False\n    return not pilha\n\nprint(balanceado("{[()]}"))   # True\nprint(balanceado("{[(])}"))   # False',
              legenda:
                'Todo problema de "fechar na ordem inversa de abrir" é um problema de pilha.',
            },
          ],
        },
        {
          titulo: 'Fila de atendimento com prioridade',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import heapq\n\nchamados = []   # (prioridade, ordem_de_chegada, descricao); menor número = mais urgente\nheapq.heappush(chamados, (3, 1, "Trocar mouse"))\nheapq.heappush(chamados, (1, 2, "Sistema fora do ar"))\nheapq.heappush(chamados, (2, 3, "Instalar certificado"))\n\nwhile chamados:\n    prioridade, _, descricao = heapq.heappop(chamados)\n    print(prioridade, descricao)\n# 1 Sistema fora do ar / 2 Instalar certificado / 3 Trocar mouse',
              legenda:
                '`heapq` implementa a fila de prioridade (heap). O número de chegada desempata, mantendo a ordem justa.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Um sistema de chamados reais combina as duas ideias: **prioridade** (impacto e urgência) e **ordem de chegada** dentro da mesma prioridade, o que se alinha ao SLA.',
            },
          ],
        },
        {
          titulo: 'Onde cada uma aparece',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Problema', 'Estrutura'],
              linhas: [
                ['desfazer e refazer', 'duas pilhas'],
                ['botão Voltar do navegador', 'pilha'],
                ['chamadas de função e recursão', 'pilha de chamadas'],
                ['impressão, atendimento, mensageria', 'fila'],
                ['busca em largura (BFS) em grafos', 'fila'],
                ['busca em profundidade (DFS)', 'pilha (ou recursão)'],
                ['avaliação de expressões (calculadoras)', 'pilha'],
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
                '**Usar `list.pop(0)` como fila.** Funciona, mas cada remoção é O(n); com milhares de itens, fica lento. Use `deque`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Desempilhar uma pilha vazia.** Gera erro (`IndexError`). Teste `if pilha:` antes de `pop`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Misturar as regras.** Se a ordem de saída importa, escolha a estrutura primeiro; não "ajeite" depois com ordenações.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Fila sem limite.** Em sistemas reais, uma fila que cresce sem parar consome memória. Defina um limite e uma política (recusar, descartar, esperar).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Concorrência:** com várias threads ou processos, use filas próprias para isso (`queue.Queue`, filas de mensagens), pois `list` e `deque` simples não garantem coordenação entre quem produz e quem consome.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em sistemas de verdade, filas aparecem como **mensageria** (RabbitMQ, Kafka, Azure Service Bus): um serviço coloca tarefas na fila e outros as processam em seu ritmo, desacoplando quem pede de quem executa. As pilhas aparecem de forma menos visível, mas decisiva: toda função chamada vai para a **pilha de chamadas**, e é por isso que uma recursão sem fim causa o famoso **estouro de pilha** (*stack overflow*). Entender as duas estruturas ajuda a depurar erros e a projetar fluxos de trabalho escaláveis.',
            },
          ],
        },
        {
          titulo: 'Por dentro: como o `deque` consegue ser rápido nas duas pontas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um `list` do Python é um **vetor contíguo** na memória: remover o primeiro item obriga a mover todos os outros uma posição. Já o `deque` é implementado como uma **lista duplamente ligada de blocos**, onde adicionar ou remover nas pontas só mexe em alguns ponteiros. O preço é que acessar o **meio** passa a exigir percorrer blocos (O(n)). É um exemplo clássico de **troca de desempenho**: não existe estrutura boa para tudo, e a escolha depende de quais operações você mais faz.',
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
                ['Pilha', 'LIFO; `append` e `pop`'],
                ['Fila', 'FIFO; use `deque` e `popleft`'],
                ['Prioridade', '`heapq`; sai o mais urgente'],
                ['Pilha vazia', 'verifique antes de desempilhar'],
                ['Usos', 'desfazer, recursão, BFS, mensageria'],
                ['Concorrência', '`queue.Queue` e filas de mensagens'],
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
                ['Qual a regra da pilha?', 'o último a entrar é o primeiro a sair'],
                [
                  'Por que `deque` e não `list` para filas?',
                  '`pop(0)` na lista é O(n); `popleft` no deque é O(1)',
                ],
                ['Que estrutura o botão Voltar usa?', 'uma pilha'],
                [
                  'Para que serve a fila de prioridade?',
                  'sair primeiro o mais importante, não o mais antigo',
                ],
                [
                  'O que é um estouro de pilha?',
                  'pilha de chamadas cheia, geralmente por recursão sem fim',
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
                'Próxima aula: **Lista ligada**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
