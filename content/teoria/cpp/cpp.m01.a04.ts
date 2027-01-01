import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'cpp.m01.a04',
  resumo:
    'C++ laços, arrays, vector e string: for, while, do-while, range-for, break e continue, arrays de C, std::array, std::vector, push_back, size, at, tamanho sem sinal, std::string, invalidação de iteradores e erros de limite.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Repetir e guardar coleções',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Computadores brilham em **repetir**. Os **laços** (`for`, `while`, `do-while`) executam um bloco várias vezes, e as **coleções** guardam muitos valores sob um mesmo nome. No C++ moderno, use **`std::vector`** (lista dinâmica, que cresce) e **`std::string`** (texto) em vez dos arrays "crus" herdados do C: eles conhecem o **próprio tamanho**, cuidam da memória e trazem funções prontas.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O `vector` é uma **fila de caixas numeradas** (0, 1, 2...) que cresce quando você acrescenta mais; o laço é o **fiscal que passa caixa por caixa** conferindo ou alterando. O erro mais comum é o fiscal tentar abrir uma caixa que **não existe** (fora dos limites).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Laço', 'Quando usar'],
              linhas: [
                [
                  'for (início; condição; passo)',
                  'número de repetições conhecido; precisa do índice',
                ],
                ['for (auto& x : coleção)', 'percorrer todos os elementos (o mais simples)'],
                ['while (condição)', 'repete enquanto algo for verdadeiro (número desconhecido)'],
                ['do { } while (condição);', 'executa **pelo menos uma vez** (ex.: menu)'],
                ['break', 'sai do laço'],
                ['continue', 'pula para a próxima iteração'],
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
          titulo: 'Os laços',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                'for (int i = 0; i < 5; ++i) {            // i = 0,1,2,3,4\n    std::cout << i << " ";\n}                                         // 0 1 2 3 4\n\nint n = 10;\nwhile (n > 0) { n -= 3; }                 // n: 10 → 7 → 4 → 1 → -2\nstd::cout << n << "\\n";                   // -2\n\nint tentativa = 0;\ndo {\n    ++tentativa;\n} while (tentativa < 3);                  // roda 3 vezes; tentativa = 3',
              legenda:
                'Conferindo: o `while` para quando `n` deixa de ser maior que 0, e termina em −2. O `for` com `i < 5` repete 5 vezes (0 a 4). Exemplos não executados aqui.',
            },
          ],
        },
        {
          titulo: 'std::vector',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <vector>\n#include <iostream>\n\nstd::vector<int> v{10, 20, 30};\nv.push_back(40);                  // acrescenta no fim → {10,20,30,40}\nstd::cout << v.size() << "\\n";    // 4\nstd::cout << v[1] << "\\n";        // 20  (sem verificação de limites)\nstd::cout << v.at(1) << "\\n";     // 20  (lança exceção se fora do limite)\nv.pop_back();                     // remove o último → {10,20,30}\n\nfor (int x : v) std::cout << x << " ";        // cópia de cada elemento\nfor (const auto& x : v) std::cout << x << " "; // sem copiar, só leitura (preferível)\nfor (auto& x : v) x *= 2;                      // altera: {20,40,60}',
              legenda:
                '`v[i]` não verifica o limite (rápido, mas perigoso); `v.at(i)` verifica. O **range-for** é o jeito mais seguro de percorrer tudo.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Operação', 'Efeito'],
              linhas: [
                ['push_back(x)', 'acrescenta no fim'],
                ['pop_back()', 'remove o último'],
                ['size() / empty()', 'quantidade / está vazio?'],
                ['clear()', 'esvazia'],
                ['insert / erase', 'inserem/removem no meio (custo proporcional ao tamanho)'],
                ['reserve(n)', 'reserva capacidade, evitando realocações'],
                ['front() / back()', 'primeiro / último'],
              ],
            },
          ],
        },
        {
          titulo: 'std::string e arrays',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <string>\n\nstd::string s = "Olá";\ns += ", mundo";                          // "Olá, mundo"\nstd::cout << s.size() << "\\n";           // 12 (bytes! "á" ocupa 2 em UTF-8)\nstd::cout << s.substr(0, 3) << "\\n";     // "Ol" + 1º byte de "á": cuidado com UTF-8\nstd::cout << s.find("mundo") << "\\n";    // posição (std::string::npos se não achar)\n\nint arr[3] = {1, 2, 3};                   // array de C: tamanho fixo, não sabe o próprio tamanho\n#include <array>\nstd::array<int, 3> a{1, 2, 3};            // tamanho fixo, mas conhece size()',
              legenda:
                '`std::string` conta **bytes**, não "letras": acentos e emojis em UTF-8 ocupam mais de um byte. Para tratar caracteres Unicode, use bibliotecas apropriadas (ICU, por exemplo).',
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
          titulo: 'Estatísticas de uma lista de notas',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<double> notas{7.5, 9.0, 5.5, 8.0};\n\n    double soma = 0;\n    double maior = notas.front();\n    for (const auto& n : notas) {\n        soma += n;\n        if (n > maior) maior = n;\n    }\n    double media = notas.empty() ? 0.0 : soma / notas.size();\n\n    std::cout << "média = " << media << ", maior = " << maior << "\\n";\n    // média = (7.5+9+5.5+8)/4 = 30/4 = 7.5 ; maior = 9\n}',
              legenda:
                'Confira à mão: 30 ÷ 4 = 7,5. Atenção: `notas.front()` em vetor vazio é **comportamento indefinido**: valide `empty()` antes. Exemplo não compilado aqui.',
            },
          ],
        },
        {
          titulo: 'Armadilha do tamanho sem sinal',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                'std::vector<int> v;                       // vazio\n// for (int i = 0; i <= v.size() - 1; ++i)  // ERRO: v.size() - 1 = 18446744073709551615 (sem sinal!)\nfor (std::size_t i = 0; i < v.size(); ++i) {   // correto\n    std::cout << v[i] << "\\n";\n}\nfor (const auto& x : v) std::cout << x << "\\n"; // ainda melhor',
              legenda:
                '`size()` devolve **`std::size_t` (sem sinal)**. `0 - 1` dá o maior número possível, e o laço vira "infinito" com acessos fora dos limites. Prefira `i < v.size()` ou o range-for.',
            },
          ],
        },
        {
          titulo: 'Removendo elementos durante o percurso',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <algorithm>\n\nstd::vector<int> v{1, 2, 3, 4, 5, 6};\nv.erase(std::remove_if(v.begin(), v.end(), [](int x) { return x % 2 == 0; }), v.end());\n// v = {1, 3, 5}   (idioma "apagar-remover"; em C++20, basta std::erase_if(v, ...))',
              legenda:
                '**Nunca** apague elementos de um `vector` dentro de um range-for sobre ele mesmo: os iteradores ficam inválidos. Use o idioma acima ou `std::erase_if` (C++20).',
            },
          ],
        },
        {
          titulo: 'Roteiro para trabalhar com coleções',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Escolha a coleção',
                  texto: '`vector` por padrão; `array` se o tamanho é fixo.',
                },
                { titulo: 'Prefira o range-for', texto: 'Evita erro de índice.' },
                { titulo: 'Use `const auto&`', texto: 'Não copie elementos grandes.' },
                { titulo: 'Valide vazio e limites', texto: '`empty()`, `at()`.' },
                {
                  titulo: 'Reserve quando souber o tamanho',
                  texto: '`reserve(n)` evita realocações.',
                },
                {
                  titulo: 'Não altere a coleção ao percorrê-la',
                  texto: 'Use algoritmos como `erase_if`.',
                },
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
                'Em código real, quase todo o trabalho é **percorrer e transformar coleções**: registros, linhas de arquivo, eventos. Conhecer as armadilhas de tamanho sem sinal, de limites e de invalidação de iteradores evita **falhas de segurança** (leituras fora do limite estão na origem de muitas vulnerabilidades famosas) e **travamentos** em produção.',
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
                '**Fora dos limites:** `v[10]` em um vetor de 3 elementos é UB, sem erro visível.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`i <= v.size()`** (em vez de `<`): erro de "uma unidade a mais" (*off-by-one*).',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**`size() - 1` em vetor vazio.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Laço infinito:** esquecer de alterar a variável da condição.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Invalidar iteradores:** `push_back` pode realocar o vetor e invalidar referências e iteradores obtidos antes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Copiar elementos grandes** em `for (auto x : v)`: use `const auto&`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir tamanho em bytes e em caracteres** numa `std::string` com acentos.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**`vector<bool>` é especial:** guarda bits e não se comporta como os outros vetores (`auto& x`). Prefira `std::vector<char>` ou `std::bitset` se isso importar.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um programa guardava uma referência ao primeiro elemento do vetor (`auto& primeiro = v[0];`) e depois chamava `v.push_back(...)` várias vezes. Em algum momento o vetor **realocou**, e `primeiro` passou a apontar para memória liberada: o programa "às vezes" imprimia lixo. O defeito só aparecia com **muitos dados**. O **AddressSanitizer** (`-fsanitize=address`) o teria apontado na hora, tema da aula de sanitizers.',
            },
          ],
        },
        {
          titulo: 'Por dentro: como o vector cresce',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um `std::vector` guarda seus elementos em um **bloco contíguo** de memória (como um array), com três dados: ponteiro para o início, **tamanho** (elementos em uso) e **capacidade** (espaço reservado). Quando o tamanho atinge a capacidade, o `push_back` **aloca um bloco maior** (normalmente 1,5× ou 2×), **move os elementos** e libera o antigo. O custo médio de `push_back` é **amortizado constante**, mas cada realocação invalida referências e iteradores. Por estar **contíguo**, o `vector` é muito amigável ao **cache** do processador e, na prática, supera listas encadeadas na maioria dos casos. Dados não contíguos (`std::list`, `std::deque`, `std::map`) existem para necessidades específicas, vistas na aula da STL.',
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
                ['Laços', 'for, range-for, while, do-while'],
                ['vector', 'dinâmico, contíguo: push_back, size, at'],
                ['size_t', 'sem sinal: cuidado com size() - 1'],
                ['Limites', 'at() verifica; [] não'],
                ['Invalidação', 'push_back pode invalidar referências'],
                ['string', 'conta bytes (UTF-8)'],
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
                ['Qual laço executa pelo menos uma vez?', 'o do-while'],
                [
                  'Qual a diferença entre v[i] e v.at(i)?',
                  'at verifica o limite e lança exceção; [] não verifica',
                ],
                [
                  'Por que size() - 1 em vetor vazio é perigoso?',
                  'porque size() é sem sinal e o resultado dá a volta para um valor enorme',
                ],
                ['Por que usar const auto& no range-for?', 'para não copiar os elementos'],
                [
                  'O que pode invalidar iteradores de um vector?',
                  'operações como push_back que realocam, ou erase',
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
                'Próxima aula: **C++: funções, referências e const**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
