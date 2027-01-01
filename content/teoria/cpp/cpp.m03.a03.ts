import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'cpp.m03.a03',
  resumo:
    'C++ iteradores e lambdas: begin e end, categorias de iteradores, invalidação, range-for, ranges do C++20, expressões lambda, captura por valor e referência, mutable, lambdas genéricas, std::function, comparadores e predicados, tempo de vida das capturas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Percorrer sem saber como os dados são guardados',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **iterador** é um objeto que **aponta para um elemento** de uma coleção e sabe **avançar** para o próximo. Ele generaliza o ponteiro: o mesmo código percorre um `vector`, uma `list` ou um `map`. Os algoritmos da STL trabalham com **pares de iteradores** (início e fim), sem precisar saber qual é o contêiner. Uma **lambda** é uma **função anônima** escrita no local de uso, e é o meio natural de dizer a um algoritmo **o critério**: "ordene por preço", "conte os maiores que 10".',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O iterador é o **marcador de livro**: indica "estou aqui", permite virar a página (`++it`) e ler (`*it`). O `end()` é a **contracapa**: não é uma página, apenas marca que acabou. A lambda é um **bilhete de instrução** que você entrega ao funcionário: "separe só os que forem urgentes".',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Operação', 'Significado'],
              linhas: [
                ['c.begin()', 'iterador do primeiro elemento'],
                ['c.end()', 'iterador **uma posição depois** do último (não desreferenciar!)'],
                ['*it', 'o elemento atual'],
                ['++it', 'avança'],
                ['it == c.end()', 'chegou ao fim'],
                ['std::next(it, n)', 'iterador avançado em n posições'],
                ['std::distance(a, b)', 'quantos passos entre a e b'],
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
          titulo: 'Percorrendo com iteradores',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                'std::vector<int> v{10, 20, 30};\n\nfor (auto it = v.begin(); it != v.end(); ++it)\n    std::cout << *it << " ";                      // 10 20 30\n\nfor (const auto& x : v) std::cout << x << " ";    // forma mais simples (usa begin/end por baixo)\n\nauto it = std::find(v.begin(), v.end(), 20);\nif (it != v.end()) {\n    std::cout << "índice " << std::distance(v.begin(), it) << "\\n";   // índice 1\n    v.erase(it);                                  // v = {10, 30}\n}',
              legenda:
                'Sempre compare com `end()` antes de desreferenciar o resultado de `find`. Exemplo não compilado aqui.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Categoria', 'Capacidades', 'Exemplos de contêiner'],
              linhas: [
                ['Entrada / saída', 'uma passada', 'fluxos de entrada'],
                ['Avanço (forward)', '`++`, várias passadas', '`forward_list`, `unordered_*`'],
                ['Bidirecional', '`++` e `--`', '`list`, `map`, `set`'],
                ['Acesso aleatório', '`+ n`, `[]`, diferença', '`deque`, `vector`'],
                [
                  'Contígua (C++17)',
                  'como acesso aleatório e memória contígua',
                  '`vector`, `array`, `string`',
                ],
              ],
              legenda:
                'O `std::sort` exige **acesso aleatório**: não funciona em `std::list` (que tem seu próprio `list.sort()`).',
            },
          ],
        },
        {
          titulo: 'Lambdas',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '//  [captura](parâmetros) -> retorno_opcional { corpo }\nauto dobro = [](int x) { return x * 2; };\nstd::cout << dobro(21) << "\\n";                    // 42\n\nint limite = 10;\nauto maior_que_limite = [limite](int x) { return x > limite; };   // captura limite POR VALOR (cópia)\nstd::vector<int> v{5, 12, 8, 20};\nauto n = std::count_if(v.begin(), v.end(), maior_que_limite);     // 2 (12 e 20)\n\nint contagem = 0;\nstd::for_each(v.begin(), v.end(), [&contagem](int) { ++contagem; });   // captura POR REFERÊNCIA\n// contagem == 4',
              legenda:
                'A **captura** define quais variáveis externas a lambda enxerga: `[]` nada, `[x]` x por valor, `[&x]` x por referência, `[=]` tudo por valor, `[&]` tudo por referência. Prefira capturas **explícitas**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Captura', 'Efeito', 'Cuidado'],
              linhas: [
                ['[]', 'nenhuma', 'só usa o que recebe'],
                ['[x]', 'cópia de x', 'alterações não afetam o original'],
                ['[&x]', 'referência a x', 'x precisa **viver mais** que a lambda'],
                [
                  '[=]',
                  'copia tudo que usar',
                  'em métodos, captura `this` implicitamente (descontinuado em C++20)',
                ],
                ['[&]', 'refere tudo que usar', 'risco de referência pendente'],
                [
                  '[x = std::move(y)]',
                  'captura com inicialização (C++14)',
                  'útil para tipos só-movimento',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Lambdas genéricas e std::function',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                'auto soma = [](auto a, auto b) { return a + b; };    // genérica (C++14)\nsoma(1, 2);        // 3\nsoma(1.5, 2.5);    // 4.0\nsoma(std::string("a"), std::string("b"));   // "ab"\n\n#include <functional>\nstd::function<int(int)> f = [](int x) { return x + 1; };   // guarda qualquer "chamável" com essa assinatura\nf = [](int x) { return x * 10; };                           // pode ser reatribuída',
              legenda:
                '`std::function` é flexível (apaga o tipo da lambda), porém **mais lenta** (indireção e possível alocação). Em templates, prefira receber o chamável como parâmetro genérico (`template <typename F>`).',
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
          titulo: 'Ordenando por critérios',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <algorithm>\n#include <iostream>\n#include <string>\n#include <vector>\n\nstruct Chamado { int id; std::string categoria; int prioridade; };\n\nint main() {\n    std::vector<Chamado> v{\n        {1, "vpn", 2}, {2, "senha", 1}, {3, "vpn", 1}, {4, "impressora", 3},\n    };\n\n    std::sort(v.begin(), v.end(), [](const Chamado& a, const Chamado& b) {\n        if (a.prioridade != b.prioridade) return a.prioridade < b.prioridade;   // 1º: prioridade crescente\n        return a.id < b.id;                                                     // desempate: id\n    });\n\n    for (const auto& c : v) std::cout << c.id << " ";    // 2 3 1 4\n}',
              legenda:
                'Resultado: prioridade 1 (ids 2 e 3), depois 2 (id 1), depois 3 (id 4). O comparador deve ser uma **ordem fraca estrita** (`<`, nunca `<=`). Exemplo não compilado aqui.',
            },
          ],
        },
        {
          titulo: 'Filtrando e transformando com ranges (C++20)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <ranges>\n\nstd::vector<int> v{1, 2, 3, 4, 5, 6};\nauto resultado = v\n    | std::views::filter([](int x) { return x % 2 == 0; })     // 2, 4, 6\n    | std::views::transform([](int x) { return x * x; });      // 4, 16, 36\nfor (int x : resultado) std::cout << x << " ";                 // 4 16 36',
              legenda:
                'Visões (*views*) são **preguiçosas**: nada é calculado até percorrer, e não copiam dados. É a versão moderna dos pipelines, parecida com os `map/filter` de outras linguagens.',
            },
          ],
        },
        {
          titulo: 'Roteiro para usar lambdas com segurança',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina o critério em uma frase',
                  texto: '"ordenar por prioridade e depois por id".',
                },
                { titulo: 'Receba parâmetros por `const&`', texto: 'Evita cópias.' },
                {
                  titulo: 'Capture o mínimo e explicitamente',
                  texto: '`[limite]` em vez de `[=]`.',
                },
                {
                  titulo: 'Cuide do tempo de vida',
                  texto: 'Capturas por referência só se a lambda não sair do escopo.',
                },
                { titulo: 'Nomeie lambdas longas', texto: '`auto por_prioridade = ...;`.' },
                { titulo: 'Teste o comparador', texto: 'Casos iguais, vazios, extremos.' },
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
                'Lambdas mudaram o jeito de escrever C++: **callbacks**, **tarefas em threads**, **manipuladores de eventos**, **predicados** e **pipelines** de dados ficaram simples. Também aparecem em interfaces gráficas, redes assíncronas e testes. Entender **capturas e tempo de vida** é essencial para evitar os erros mais sutis do C++ moderno.',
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
              texto: '**Desreferenciar `end()`:** comportamento indefinido.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Iterador inválido** depois de `push_back`, `insert` ou `erase`: reobtenha-o (`erase` devolve o próximo iterador válido).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Misturar iteradores de contêineres diferentes** em um mesmo intervalo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Capturar por referência e retornar a lambda:** a variável já morreu quando a lambda for chamada (referência pendente).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`[=]` dentro de método:** captura `this` (ponteiro), e a lambda pode sobreviver ao objeto.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Comparador inconsistente** no `sort` (`<=`): pode travar ou corromper.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Modificar a coleção dentro de `for_each`/range-for.**',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Lambdas em threads:** capturar por referência variáveis locais e deixar a thread rodar depois do fim da função é um clássico de condições de corrida e de uso após o fim da vida.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma função devolvia `auto contador = [&total]() { return ++total; };` onde `total` era uma **variável local**. Ao chamar a lambda fora da função, ela incrementava uma **posição de pilha já liberada**: às vezes funcionava, às vezes corrompia outras variáveis. Capturar **por valor com `mutable`** (`[total]() mutable { return ++total; }`) ou guardar o estado dentro de um objeto resolveu. **Capturas por referência pedem que o dono viva mais que a lambda.**',
            },
          ],
        },
        {
          titulo: 'Por dentro: o que é uma lambda de verdade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O compilador transforma cada lambda em uma **classe anônima** (um *closure type*) com um `operator()` e **um membro para cada captura**. Por isso, uma lambda sem capturas custa **zero** e pode converter-se em ponteiro de função; uma com capturas é um objeto do tamanho das variáveis capturadas. Como o tipo é único, o compilador consegue **inserir o corpo** no algoritmo (*inlining*), o que torna `std::sort` com lambda **mais rápido** que com ponteiro de função (`qsort`). As **categorias de iteradores** viraram **conceitos** no C++20 (`std::random_access_iterator`), e os **ranges** substituíram pares de iteradores por **intervalos** compostos por visões, com projeções (`std::ranges::sort(v, {}, &Chamado::prioridade);`), reduzindo muito o código.',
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
                ['Iterador', 'ponteiro generalizado; begin e end'],
                ['end()', 'uma posição após o último'],
                ['Invalidação', 'inserir/apagar pode invalidar'],
                ['Lambda', '[captura](params){corpo}'],
                ['Captura', 'valor x referência; tempo de vida'],
                ['Comparador', 'ordem fraca estrita'],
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
                  'O que é end() de um contêiner?',
                  'um iterador para a posição seguinte ao último elemento, que não pode ser desreferenciado',
                ],
                [
                  'Qual a diferença entre [x] e [&x]?',
                  '[x] copia x para a lambda; [&x] refere o original',
                ],
                [
                  'Por que std::sort não funciona com std::list?',
                  'porque exige iteradores de acesso aleatório',
                ],
                [
                  'Qual o risco de capturar por referência e retornar a lambda?',
                  'a variável capturada pode já ter sido destruída',
                ],
                [
                  'O que é uma lambda para o compilador?',
                  'um objeto de uma classe anônima com operator() e membros para as capturas',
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
                'Próxima aula: **C++: ponteiros inteligentes**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
