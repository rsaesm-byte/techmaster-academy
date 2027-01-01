import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'cpp.m01.a05',
  resumo:
    'C++ funções, referências e const: declaração e definição, protótipos, parâmetros por valor, por referência e por referência constante, retorno, valores padrão, sobrecarga, const correctness, retornar referências, recursão, inline, nodiscard e passagem de coleções.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Dividir para conquistar, sem copiar à toa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Funções** dividem um programa em partes pequenas, nomeadas e reutilizáveis. Em C++, uma decisão central é **como passar os dados**: **por valor** (a função recebe uma **cópia**), **por referência** (recebe o **próprio objeto**, podendo alterá-lo) ou **por referência constante** (recebe o próprio objeto **somente para leitura**, sem copiar). Escolher bem evita cópias caras e alterações acidentais.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Passar por **valor** é entregar uma **fotocópia** do documento: pode rabiscar à vontade, o original está a salvo. Por **referência**, é entregar o **original**: o que fizerem nele vale. Por **referência constante**, é deixar o original **em uma vitrine**: pode ser lido, mas não tocado, e ninguém gastou tempo copiando.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Passagem', 'Sintaxe', 'Copia?', 'Altera o original?', 'Use quando'],
              linhas: [
                ['Por valor', 'void f(int x)', 'sim', 'não', 'tipos pequenos (int, double, char)'],
                [
                  'Por referência',
                  'void f(int& x)',
                  'não',
                  '**sim**',
                  'a função deve modificar o argumento',
                ],
                [
                  'Por referência constante',
                  'void f(const std::string& s)',
                  'não',
                  'não',
                  'objetos grandes só para leitura (o padrão!)',
                ],
                [
                  'Por ponteiro',
                  'void f(int* p)',
                  'não',
                  'sim',
                  'argumento opcional (nullptr) ou API de estilo C',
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
          titulo: 'Declaração, definição e retorno',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <iostream>\n#include <string>\n\nint quadrado(int x);                         // declaração (protótipo): "existe uma função assim"\n\nint main() {\n    std::cout << quadrado(5) << "\\n";        // 25\n}\n\nint quadrado(int x) {                        // definição: o corpo\n    return x * x;\n}\n\nstd::string saudacao(const std::string& nome, const std::string& tratamento = "Sr(a).") {\n    return "Olá, " + tratamento + " " + nome;   // valor padrão: o 2º argumento é opcional\n}',
              legenda:
                'Valores padrão ficam **no fim** da lista de parâmetros. Em projetos com vários arquivos, as declarações vão em **cabeçalhos** (`.hpp`) e as definições em `.cpp`. Exemplo não compilado aqui.',
            },
          ],
        },
        {
          titulo: 'Valor x referência',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                'void dobrar_copia(int x)      { x *= 2; }      // altera só a cópia local\nvoid dobrar_original(int& x)  { x *= 2; }      // altera o argumento\n\nint n = 5;\ndobrar_copia(n);       std::cout << n << "\\n";   // 5  (nada mudou)\ndobrar_original(n);    std::cout << n << "\\n";   // 10 (alterado)\n\n// leitura de um objeto grande: sem cópia e sem risco\ndouble media(const std::vector<double>& v) {\n    double soma = 0;\n    for (double x : v) soma += x;\n    return v.empty() ? 0.0 : soma / v.size();\n}',
              legenda:
                'Se passasse o vetor **por valor**, cada chamada copiaria todos os elementos. A **referência constante** evita o custo e **impede** alterações.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Regra prática', 'Tipo do parâmetro'],
              linhas: [
                ['Tipos pequenos (≤ 2 palavras) e fundamentais', 'por valor'],
                ['Objetos grandes que só se lê', 'const T&'],
                ['Objetos que a função altera', 'T&'],
                [
                  'Objetos que a função vai guardar/consumir',
                  'por valor + std::move (ou T&&) — aula de movimento',
                ],
                ['Textos só lidos (C++17)', 'std::string_view'],
              ],
            },
          ],
        },
        {
          titulo: 'Sobrecarga e const',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                'int    somar(int a, int b)       { return a + b; }\ndouble somar(double a, double b)  { return a + b; }        // mesmo nome, tipos diferentes\nstd::string somar(const std::string& a, const std::string& b) { return a + b; }\n\nsomar(2, 3);          // 5      → escolhe a versão de int\nsomar(2.5, 1.5);      // 4.0    → versão de double\n// somar(2, 3.5);     // AMBÍGUO ou conversão inesperada: cuidado!\n\nconst int MAX = 100;        // constante: não pode mudar\n// MAX = 200;               // erro de compilação',
              legenda:
                '**Sobrecarga**: o compilador escolhe a função pelos **tipos dos argumentos** (não pelo retorno). `const` transforma erros de lógica em **erros de compilação**, que são mais baratos.',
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
          titulo: 'Funções que retornam mais de um valor',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <tuple>\n#include <vector>\n#include <optional>\n\nstruct Estatisticas { double media; double maior; double menor; };\n\nstd::optional<Estatisticas> calcular(const std::vector<double>& v) {\n    if (v.empty()) return std::nullopt;               // "sem resultado"\n    double soma = 0, maior = v[0], menor = v[0];\n    for (double x : v) {\n        soma += x;\n        if (x > maior) maior = x;\n        if (x < menor) menor = x;\n    }\n    return Estatisticas{soma / v.size(), maior, menor};\n}\n\nint main() {\n    if (auto r = calcular({7.5, 9.0, 5.5, 8.0})) {\n        std::cout << r->media << " " << r->maior << " " << r->menor << "\\n";   // 7.5 9 5.5\n    }\n}',
              legenda:
                'Retornar uma **struct** (ou `std::optional`) é mais claro do que vários parâmetros de saída por referência. Conferindo: média 7,5; maior 9; menor 5,5. Exemplo não compilado aqui.',
            },
          ],
        },
        {
          titulo: 'Recursão',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                'long long fatorial(int n) {\n    if (n <= 1) return 1;              // caso base: PARA a recursão\n    return n * fatorial(n - 1);        // chamada que se aproxima do caso base\n}\n// fatorial(5) = 5*4*3*2*1 = 120 ; fatorial(20) cabe em long long ; fatorial(21) estoura',
              legenda:
                'Toda recursão precisa de **caso base** e de **progresso em direção a ele**. Recursões muito profundas estouram a **pilha** (*stack overflow*); prefira laços quando a profundidade puder ser grande.',
            },
          ],
        },
        {
          titulo: 'Roteiro para desenhar uma função',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Dê um nome que diga o que faz',
                  texto: '`calcular_media`, não `proc1`.',
                },
                { titulo: 'Defina entradas e saída', texto: 'Quais dados entram? O que sai?' },
                { titulo: 'Escolha a passagem', texto: 'Valor, `const T&` ou `T&`.' },
                { titulo: 'Faça uma coisa só', texto: 'Se precisa de "e" na descrição, divida.' },
                { titulo: 'Marque o que não muda como `const`', texto: 'Parâmetros e variáveis.' },
                {
                  titulo: 'Teste com casos normais e de borda',
                  texto: 'Vazio, um elemento, valores extremos.',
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
                'A **const-correctness** (usar `const` onde nada deve mudar) é um dos hábitos mais valorizados em revisões de código C++: documenta a intenção, deixa o compilador pegar erros e permite otimizações. Funções pequenas, bem nomeadas, com contratos claros (o que recebem, o que devolvem, o que pode falhar) são a base de código **testável e fácil de manter**.',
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
                '**Retornar referência (ou ponteiro) para variável local:** ela deixa de existir ao fim da função. `int& f() { int x = 1; return x; }` é comportamento indefinido.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Passar objetos grandes por valor** sem necessidade.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esperar que a função altere o argumento passado por valor.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer `const`** em parâmetros de leitura: impede passar temporários e constantes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Recursão sem caso base** ou que não se aproxima dele: estouro de pilha.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Sobrecargas ambíguas** (`f(int)` e `f(double)` chamadas com `f(3.5f)`) ou valores padrão que conflitam com sobrecargas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ignorar o valor de retorno** de funções que informam falha: use `[[nodiscard]]`.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Argumentos de saída por referência** escondem o que a função faz. Prefira **retornar** o resultado (struct, `optional`, `pair`) e deixe parâmetros por referência apenas para modificar objetos existentes.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma função `ordenar(std::vector<Registro> v)` ordenava o vetor, mas **o chamador continuava com os dados desordenados**: o parâmetro era passado **por valor**, e a função ordenava a cópia. Além disso, cada chamada copiava milhares de registros. Trocar por `std::vector<Registro>& v` resolveu os dois problemas. O compilador não reclama: só o **teste** (ou a revisão) acusa o erro.',
            },
          ],
        },
        {
          titulo: 'Por dentro: pilha, chamadas e otimizações',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada chamada cria um **quadro de pilha** (*stack frame*) com argumentos, variáveis locais e o endereço de retorno. Referências são, na prática, **ponteiros** que o compilador trata como apelidos. O compilador pode **inserir o corpo da função no ponto da chamada** (*inlining*), eliminando o custo da chamada, e aplicar **elisão de cópia** (RVO/NRVO): ao retornar um objeto local, ele é construído **direto no destino**, sem cópia; no C++17, isso é **garantido** em retornos de temporários. Por isso, retornar `std::vector` **por valor** é barato e recomendado. A palavra `inline` hoje significa principalmente "pode ser definida em vários arquivos (cabeçalhos) sem violar a regra de definição única". Funções `constexpr` podem ser executadas em **tempo de compilação**.',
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
                ['Valor', 'copia; não altera o original'],
                ['T&', 'altera o original'],
                ['const T&', 'leitura sem cópia (padrão para objetos grandes)'],
                ['Retorno', 'nunca referência a local'],
                ['Sobrecarga', 'escolhida pelos tipos dos argumentos'],
                ['const', 'erros viram erros de compilação'],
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
                  'Qual a diferença entre passar por valor e por referência?',
                  'por valor copia; por referência usa o próprio objeto',
                ],
                ['Quando usar const T&?', 'ao ler objetos grandes sem copiá-los nem alterá-los'],
                [
                  'Por que é perigoso retornar referência a variável local?',
                  'porque ela é destruída ao fim da função',
                ],
                [
                  'O que é um caso base na recursão?',
                  'a condição que interrompe as chamadas recursivas',
                ],
                [
                  'Retornar um std::vector por valor é caro?',
                  'geralmente não, graças à elisão de cópia',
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
                'Próxima aula: **C++: ponteiros e memória**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
