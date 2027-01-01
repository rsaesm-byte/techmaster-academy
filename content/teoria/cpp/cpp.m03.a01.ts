import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'cpp.m03.a01',
  resumo:
    'C++ templates: funções e classes genéricas, typename, dedução de tipos, instanciação, especialização, CTAD, conceitos e requires do C++20, templates variádicos, código em cabeçalhos, mensagens de erro, polimorfismo estático e constexpr.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Escrever o código uma vez, para vários tipos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **template** é um **molde** de função ou classe em que o **tipo** é um parâmetro. Em vez de escrever `maior_int`, `maior_double` e `maior_string`, você escreve **uma** função `maior<T>` e o compilador **gera** a versão adequada para cada tipo usado (**instanciação**). Toda a biblioteca padrão (`vector<T>`, `map<K,V>`, `sort`) é feita de templates. Tudo é resolvido **em tempo de compilação**: sem custo de execução, mas com **mensagens de erro** famosamente longas.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É uma **forma de bolo com tamanho ajustável**: a receita (template) é uma só; quando você pede "bolo de chocolate redondo" ou "de cenoura quadrado", a confeitaria (o compilador) monta uma **fôrma específica** para aquele pedido. Se pedir algo impossível (bolo de pedra), ela recusa **antes** de acender o forno.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Termo', 'Significado'],
              linhas: [
                ['`template <typename T>`', 'declara um parâmetro de tipo `T`'],
                ['Instanciação', 'o compilador gera o código para um tipo concreto'],
                [
                  'Dedução',
                  'o compilador descobre `T` pelos argumentos (`maior(3, 5)` → `T = int`)',
                ],
                ['Especialização', 'versão especial para um tipo específico'],
                [
                  'CTAD (C++17)',
                  'dedução de argumentos de template de classes (`std::vector v{1,2,3};`)',
                ],
                ['Conceito (C++20)', 'restrição nomeada sobre o tipo (`std::integral`)'],
                ['Template variádico', 'aceita um número variável de tipos/argumentos'],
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
          titulo: 'Template de função',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <iostream>\n#include <string>\n\ntemplate <typename T>\nT maior(T a, T b) {\n    return (a > b) ? a : b;\n}\n\nint main() {\n    std::cout << maior(3, 7) << "\\n";                 // T = int      → 7\n    std::cout << maior(2.5, 1.5) << "\\n";             // T = double   → 2.5\n    std::cout << maior<std::string>("ana", "bia") << "\\n";   // T explícito → bia\n    // maior(3, 2.5);   // ERRO: T deduzido como int e double ao mesmo tempo\n}',
              legenda:
                'O tipo precisa **suportar as operações usadas** (aqui, `>`). Se não suportar, o erro aparece na **instanciação**. Em produção use `std::max`, que já existe. Exemplo não compilado aqui.',
            },
          ],
        },
        {
          titulo: 'Template de classe',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <stdexcept>\n#include <vector>\n\ntemplate <typename T>\nclass Pilha {\npublic:\n    void empilhar(T valor) { dados_.push_back(std::move(valor)); }\n    T desempilhar() {\n        if (dados_.empty()) throw std::out_of_range("pilha vazia");\n        T topo = std::move(dados_.back());\n        dados_.pop_back();\n        return topo;\n    }\n    bool vazia() const { return dados_.empty(); }\n    std::size_t tamanho() const { return dados_.size(); }\nprivate:\n    std::vector<T> dados_;\n};\n\nPilha<int> p;\np.empilhar(10); p.empilhar(20);\n// p.desempilhar() → 20, depois 10    (último a entrar, primeiro a sair)',
              legenda:
                '`Pilha<int>` e `Pilha<std::string>` são **tipos diferentes**, gerados do mesmo molde. A biblioteca já oferece `std::stack`.',
            },
          ],
        },
        {
          titulo: 'Conceitos (C++20): restringindo o tipo',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <concepts>\n\ntemplate <std::integral T>                    // só aceita tipos inteiros\nT dobro(T x) { return x * 2; }\n\ntemplate <typename T>\n    requires std::floating_point<T>           // outra sintaxe\nT metade(T x) { return x / 2; }\n\ndobro(21);          // ok: 42\n// dobro(2.5);      // ERRO CLARO: "double não satisfaz std::integral"\n\ntemplate <typename T>\nconcept Imprimivel = requires(T t, std::ostream& os) { os << t; };    // conceito próprio',
              legenda:
                'Sem conceitos, o erro de um tipo errado aparece **dentro** do template, em dezenas de linhas. Com conceitos, o compilador diz **qual requisito** não foi atendido, logo na chamada.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Conceito pronto', 'Aceita'],
              linhas: [
                ['std::integral', 'int, long, char, bool...'],
                ['std::floating_point', 'float, double, long double'],
                ['std::equality_comparable', 'tipos com =='],
                ['std::totally_ordered', 'tipos com <, >, ==...'],
                ['std::invocable<F, Args...>', 'algo chamável com esses argumentos'],
                ['std::ranges::range', 'algo com begin() e end()'],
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
          titulo: 'Uma função genérica útil',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <numeric>\n#include <vector>\n#include <iostream>\n\ntemplate <typename Container>\nauto media(const Container& c) {\n    using T = typename Container::value_type;\n    if (c.empty()) return 0.0;\n    T soma = std::accumulate(c.begin(), c.end(), T{});\n    return static_cast<double>(soma) / c.size();\n}\n\nint main() {\n    std::vector<int> a{2, 4, 9};\n    std::vector<double> b{1.5, 2.5};\n    std::cout << media(a) << " " << media(b) << "\\n";   // 5 2\n}',
              legenda:
                'Funciona com **qualquer contêiner** que tenha `begin()`, `end()`, `size()` e `value_type`. Conferindo: (2+4+9)/3 = 5 e (1,5+2,5)/2 = 2. Exemplo não compilado aqui.',
            },
          ],
        },
        {
          titulo: 'Template variádico e if constexpr',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <iostream>\n\ntemplate <typename... Args>\nvoid imprimir(const Args&... args) {\n    ((std::cout << args << " "), ...);      // "fold expression" (C++17)\n    std::cout << "\\n";\n}\n\ntemplate <typename T>\nstd::string descrever(const T& x) {\n    if constexpr (std::is_integral_v<T>) return "inteiro";\n    else if constexpr (std::is_floating_point_v<T>) return "decimal";\n    else return "outro";\n}\n\n// imprimir(1, "a", 2.5);  → 1 a 2.5\n// descrever(3) → "inteiro" ; descrever(1.5) → "decimal"',
              legenda:
                '`if constexpr` descarta, **em tempo de compilação**, os ramos que não se aplicam ao tipo. Exige `#include <type_traits>` e `<string>`.',
            },
          ],
        },
        {
          titulo: 'Onde colocar o código de templates',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O compilador precisa **ver a definição completa** do template ao instanciá-lo. Por isso, templates costumam ficar **inteiros nos cabeçalhos** (`.hpp`), e não separados em `.cpp`. Se você declarar no cabeçalho e definir num `.cpp`, o ligador reclamará de `undefined reference`, a menos que você instancie explicitamente os tipos no `.cpp`.',
            },
          ],
        },
        {
          titulo: 'Roteiro para criar um template',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Escreva primeiro a versão concreta',
                  texto: 'Funciona para `int`? Teste.',
                },
                { titulo: 'Troque o tipo por `T`', texto: 'Depois de ter testes verdes.' },
                {
                  titulo: 'Declare o que `T` precisa fazer',
                  texto: 'Com conceitos (`requires`) ou comentários.',
                },
                {
                  titulo: 'Evite suposições escondidas',
                  texto: 'Copiável? Comparável? Construtível por padrão?',
                },
                { titulo: 'Teste com 2 ou 3 tipos diferentes', texto: 'Incluindo um tipo seu.' },
                { titulo: 'Deixe tudo no cabeçalho', texto: 'Ou use instanciação explícita.' },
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
                'Templates dão **abstração sem custo**: `std::sort` sobre `vector<int>` é tão rápido quanto um laço escrito à mão, pois o compilador gera código específico e pode **inserir o corpo** das funções. Bibliotecas de álgebra (Eigen), de grafos, de serialização e de computação numérica são feitas assim. Escrever bons templates é uma habilidade de **autor de bibliotecas**; usar os da STL é habilidade de **todo mundo**.',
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
                '**Mensagens de erro gigantes:** leia a **primeira** e a **última** linha; compile com conceitos para mensagens claras.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Dedução conflitante:** `maior(1, 2.5)`. Converta ou passe `T` explicitamente.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Definir o template em `.cpp`** e declarar no `.hpp`: erro de ligação.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer `typename`** em nomes dependentes (`typename Container::value_type`).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Inchaço de código** (*code bloat*): muitas instanciações aumentam o executável e o tempo de compilação.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Especializar templates de função** (muda regras de sobrecarga): prefira sobrecarga ou `if constexpr`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Supor que todo tipo "se comporta como int":** `vector<bool>` é um exemplo famoso de exceção.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Complexidade excessiva:** metaprogramação pesada é difícil de manter. Use apenas o necessário e prefira conceitos e `if constexpr` às técnicas antigas (SFINAE).',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma equipe escreveu `template <typename T> T somar(const std::vector<T>& v)` usando `T soma = 0;`. Funcionava com `int` e `double`, mas ao usar um tipo `Dinheiro` (sem conversão de `0`) a compilação falhou com **60 linhas de erro**. Trocar por `T soma{};` (inicialização por valor) corrigiu, e acrescentar o conceito `requires std::default_initializable<T>` deixou a mensagem de erro **de uma linha**. Documente o que `T` deve oferecer.',
            },
          ],
        },
        {
          titulo: 'Por dentro: instanciação, ODR e metaprogramação',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O compilador processa um template em **duas fases**: ao definir, verifica o que não depende de `T`; ao **instanciar**, verifica o restante com o tipo real. Cada instanciação gera **código separado**, e o ligador elimina duplicatas entre arquivos (a **regra de definição única**, ODR, permite isso para templates e `inline`). A linguagem é **Turing-completa em tempo de compilação**: as primeiras bibliotecas faziam **metaprogramação de templates** (TMP) para calcular valores no compilador. Hoje se prefere **`constexpr`** (funções comuns executadas em tempo de compilação) e **`consteval`** (C++20). Os **módulos** (C++20) prometem reduzir os tempos de compilação, que são o principal custo de templates em projetos grandes.',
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
                ['Template', 'molde parametrizado por tipo'],
                ['Instanciação', 'código gerado por tipo, em compilação'],
                ['Dedução', 'T descoberto pelos argumentos'],
                ['Conceitos', 'restringem T e melhoram erros'],
                ['Cabeçalho', 'definição visível ao instanciar'],
                ['Custo', 'sem execução extra; compilação maior'],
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
                ['O que é um template?', 'um molde de função ou classe parametrizado por tipos'],
                [
                  'Quando o código do template é gerado?',
                  'na instanciação, em tempo de compilação',
                ],
                [
                  'Para que servem os conceitos do C++20?',
                  'para restringir os tipos aceitos e dar erros mais claros',
                ],
                [
                  'Por que templates ficam em cabeçalhos?',
                  'porque o compilador precisa ver a definição completa ao instanciar',
                ],
                [
                  'O que faz if constexpr?',
                  'escolhe o ramo em tempo de compilação, descartando os outros',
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
                'Próxima aula: **C++: a STL, contêineres e algoritmos**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
