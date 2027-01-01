import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'cpp.m03.a02',
  resumo:
    'C++ STL: contêineres sequenciais e associativos, vector, array, deque, list, map, set, unordered_map, unordered_set, stack, queue, priority_queue, complexidade, algoritmos sort, find, count, accumulate, transform, remove_if, ranges e escolha do contêiner.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'A caixa de ferramentas padrão',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **STL** (*Standard Template Library*, hoje parte da biblioteca padrão) oferece **contêineres** (formas de guardar dados), **algoritmos** (operações prontas sobre os dados) e **iteradores** (a ponte entre os dois). Antes de escrever um laço à mão, procure se já existe um algoritmo: eles são **testados, otimizados e expressivos** (`std::sort` diz o que faz; um laço de 15 linhas precisa ser lido).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Contêineres são **tipos de estantes** (de prateleira simples, de gavetas por etiqueta, de ordem alfabética) e algoritmos são **funcionários especializados** (organizar, achar, contar). Escolher a estante certa faz o trabalho dos funcionários ficar rápido; a errada, lento.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Contêiner', 'Estrutura', 'Acesso', 'Quando usar'],
              linhas: [
                [
                  '`vector`',
                  'array dinâmico contíguo',
                  'por índice, O(1)',
                  '**padrão** para sequências',
                ],
                ['`array`', 'array fixo', 'por índice', 'tamanho conhecido em compilação'],
                ['`deque`', 'blocos de arrays', 'índice + inserir nas duas pontas', 'fila dupla'],
                [
                  '`list`',
                  'lista duplamente encadeada',
                  'sequencial',
                  'inserir/remover no meio com iteradores estáveis (raro)',
                ],
                [
                  '`map` / `set`',
                  'árvore balanceada ordenada',
                  'busca O(log n)',
                  'chaves **ordenadas**, percurso em ordem',
                ],
                [
                  '`unordered_map` / `unordered_set`',
                  'tabela hash',
                  'busca O(1) média',
                  'busca rápida por chave, sem ordem',
                ],
                [
                  '`stack` / `queue` / `priority_queue`',
                  'adaptadores',
                  'topo/frente',
                  'pilha, fila, fila de prioridade',
                ],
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
          titulo: 'Associativos: map e unordered_map',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <iostream>\n#include <map>\n#include <string>\n#include <unordered_map>\n\nint main() {\n    std::map<std::string, int> estoque;            // ordenado por chave\n    estoque["mouse"] = 10;\n    estoque["teclado"] = 5;\n    estoque["monitor"] = 2;\n\n    for (const auto& [nome, qtd] : estoque)        // structured bindings (C++17)\n        std::cout << nome << ": " << qtd << "\\n";  // monitor, mouse, teclado (ordem alfabética)\n\n    if (auto it = estoque.find("cabo"); it == estoque.end())\n        std::cout << "sem cabo\\n";\n    if (estoque.contains("mouse")) {}              // C++20\n\n    std::unordered_map<std::string, int> rapido(estoque.begin(), estoque.end());   // sem ordem garantida\n}',
              legenda:
                '`operator[]` **cria** a entrada se a chave não existir (com valor `0`): para apenas consultar, use `find`, `contains` ou `at`. Exemplo não compilado aqui.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Operação', 'vector', 'map', 'unordered_map'],
              linhas: [
                ['Acesso por posição/índice', 'O(1)', '-', '-'],
                ['Busca por chave/valor', 'O(n)', 'O(log n)', 'O(1) média'],
                ['Inserir no fim', 'O(1) amortizado', 'O(log n)', 'O(1) média'],
                ['Inserir no meio', 'O(n)', 'O(log n)', '-'],
                ['Percorrer em ordem', 'na ordem inserida', 'ordenada por chave', 'sem ordem'],
              ],
              legenda:
                'Complexidades **assintóticas** ignoram constantes: em coleções pequenas, o `vector` costuma vencer estruturas "mais espertas" pela localidade no cache.',
            },
          ],
        },
        {
          titulo: 'Algoritmos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <algorithm>\n#include <numeric>\n#include <vector>\n\nstd::vector<int> v{5, 2, 9, 1, 7};\n\nstd::sort(v.begin(), v.end());                           // {1,2,5,7,9}\nauto it = std::find(v.begin(), v.end(), 7);              // iterador para o 7 (ou end())\nauto n = std::count_if(v.begin(), v.end(), [](int x) { return x > 4; });   // 3 (5, 7, 9)\nint soma = std::accumulate(v.begin(), v.end(), 0);       // 24 (em <numeric>)\nauto [mn, mx] = std::minmax_element(v.begin(), v.end()); // *mn = 1, *mx = 9\nbool existe = std::binary_search(v.begin(), v.end(), 5); // true (exige ordenado)\n\nstd::vector<int> quadrados(v.size());\nstd::transform(v.begin(), v.end(), quadrados.begin(), [](int x) { return x * x; });\n// {1,4,25,49,81}',
              legenda:
                'Conferindo: após ordenar, {1,2,5,7,9}; soma = 24; maiores que 4: 5, 7 e 9. Em C++20, há a versão **ranges**: `std::ranges::sort(v);`, mais curta.',
            },
          ],
        },
        {
          titulo: 'Adaptadores',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <queue>\n#include <stack>\n\nstd::stack<int> pilha;  pilha.push(1); pilha.push(2);   // pilha.top() == 2 (LIFO)\nstd::queue<int> fila;   fila.push(1);  fila.push(2);    // fila.front() == 1 (FIFO)\n\nstd::priority_queue<int> pq;  pq.push(3); pq.push(9); pq.push(5);   // pq.top() == 9 (maior primeiro)\nstd::priority_queue<int, std::vector<int>, std::greater<int>> menor_primeiro;',
              legenda:
                '`pop()` **não devolve** o elemento: use `top()`/`front()` antes de `pop()`.',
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
          titulo: 'Contagem de palavras',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <algorithm>\n#include <iostream>\n#include <map>\n#include <sstream>\n#include <string>\n#include <vector>\n\nint main() {\n    std::string texto = "chamado vpn chamado senha vpn chamado";\n    std::map<std::string, int> freq;\n    std::istringstream in(texto);\n    for (std::string palavra; in >> palavra;)\n        ++freq[palavra];                                 // cria com 0 e incrementa\n\n    std::vector<std::pair<std::string, int>> itens(freq.begin(), freq.end());\n    std::sort(itens.begin(), itens.end(),\n              [](const auto& a, const auto& b) { return a.second > b.second; });   // maior primeiro\n\n    for (const auto& [p, n] : itens) std::cout << p << ": " << n << "\\n";\n    // chamado: 3 | vpn: 2 | senha: 1\n}',
              legenda:
                'Aqui `operator[]` é **vantajoso** (cria e incrementa). Conferindo o texto: "chamado" aparece 3 vezes, "vpn" 2 e "senha" 1. Exemplo não compilado aqui.',
            },
          ],
        },
        {
          titulo: 'Escolhendo o contêiner',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Necessidade', 'Escolha'],
              linhas: [
                ['Lista de itens, percorrer e acrescentar', 'vector'],
                ['Tamanho fixo, conhecido', 'array'],
                ['Procurar por chave, sem importar a ordem', 'unordered_map / unordered_set'],
                ['Procurar por chave e percorrer ordenado', 'map / set'],
                ['Remover duplicatas e testar presença', 'set / unordered_set'],
                ['Processar em ordem de chegada', 'queue'],
                ['Sempre pegar o mais urgente', 'priority_queue'],
                ['Inserir/remover nas duas pontas', 'deque'],
              ],
              legenda:
                'Regra prática: **comece com `vector`**; troque só se medir um problema ou se a estrutura de dados exigir.',
            },
          ],
        },
        {
          titulo: 'Roteiro para usar a STL',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Descreva o que quer fazer em uma frase',
                  texto: '"contar", "ordenar", "procurar", "filtrar".',
                },
                {
                  titulo: 'Procure o algoritmo',
                  texto: '`<algorithm>` e `<numeric>` têm centenas.',
                },
                { titulo: 'Escolha o contêiner pelo uso', texto: 'Acesso, ordem, busca.' },
                { titulo: 'Use lambdas para o critério', texto: 'Próxima aula.' },
                { titulo: 'Confirme pré-condições', texto: 'Ordenado? Não vazio?' },
                { titulo: 'Meça se for crítico', texto: 'Perfil de desempenho, não palpite.' },
              ],
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Dominar a STL é um **multiplicador de produtividade**: o código fica curto, correto e eficiente. Em entrevistas técnicas, escolher o contêiner certo e explicar a **complexidade** é rotina. Em equipes, revisores costumam perguntar "isso já não existe como algoritmo?" diante de um laço feito à mão.',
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
              texto: '**`binary_search` em dados não ordenados:** resultado inválido.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**`operator[]` em `map` para consultar:** insere entradas vazias sem querer.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer `erase` depois de `remove`:** `std::remove` só **reorganiza**; apague com `v.erase(novo_fim, v.end())` (ou `std::erase_if` em C++20).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Comparador inválido no `sort`:** deve ser uma **ordem fraca estrita**; `<=` causa comportamento indefinido.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Iteradores invalidados** ao inserir ou apagar durante o percurso.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar `list` achando que é mais rápida:** na prática perde para `vector`, por causa do cache.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Chaves mutáveis em `map` ou `unordered_map`** (alterar o que define a ordem ou o hash).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**`unordered_map` não é sempre mais rápido:** hash ruim, muitas colisões ou poucas chaves podem torná-lo pior que `map` ou até que um `vector` ordenado com busca binária.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma busca "está nesta lista de 50 mil IPs bloqueados?" usava `std::find` em um `vector` a cada requisição: **50 mil comparações por requisição**. Trocar por `std::unordered_set<std::string>` reduziu a busca a **uma consulta de hash**. A mudança foi de duas linhas, e a latência caiu de dezenas de milissegundos para microssegundos. **Escolher a estrutura certa** é muitas vezes mais eficaz do que otimizar o código.',
            },
          ],
        },
        {
          titulo: 'Por dentro: como as estruturas funcionam',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O `std::map` é geralmente uma **árvore rubro-negra** (autobalanceada), e por isso guarda cada nó separadamente na memória (um ponteiro por filho e por pai, mais a cor), o que custa **mais memória e mais falhas de cache**. O `unordered_map` usa **encadeamento**: um array de "baldes", cada um com uma lista de entradas; o **fator de carga** controla quando reorganizar (*rehash*), o que invalida iteradores. Existem alternativas de alto desempenho com **endereçamento aberto** (como `absl::flat_hash_map` e `boost::unordered_flat_map`), e o C++23 adicionou `std::flat_map` (vetores ordenados). O `std::sort` é tipicamente **introsort** (quicksort + heapsort + insertion sort), garantindo **O(n log n)** no pior caso; use `stable_sort` quando a ordem relativa dos iguais importar.',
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
                ['vector', 'padrão para sequências'],
                ['map x unordered_map', 'ordenado O(log n) x hash O(1)'],
                ['Algoritmos', 'sort, find, count_if, accumulate, transform'],
                ['Adaptadores', 'stack, queue, priority_queue'],
                ['operator[] em map', 'cria a chave'],
                ['remove', 'precisa de erase'],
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
                ['Qual contêiner usar por padrão para uma sequência?', 'std::vector'],
                [
                  'Qual a diferença entre map e unordered_map?',
                  'map é ordenado (busca O(log n)); unordered_map usa hash (busca O(1) em média)',
                ],
                [
                  'O que faz map[chave] quando a chave não existe?',
                  'cria a entrada com valor padrão',
                ],
                [
                  'Por que std::remove não apaga de fato?',
                  'só reorganiza os elementos; é preciso chamar erase em seguida',
                ],
                [
                  'Quando usar priority_queue?',
                  'quando se precisa sempre do elemento de maior prioridade',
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
                'Próxima aula: **C++: iteradores e lambdas**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
