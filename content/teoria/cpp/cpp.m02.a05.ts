import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'cpp.m02.a05',
  resumo:
    'C++ sobrecarga de operadores e tipos de valor: operator+, ==, <<, [], <=> da C++20, funções membro e não membro, friend, tipos de valor, cópia e igualdade, operadores de conversão, explicit, regras de bom senso e Money como exemplo em centavos.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Fazer tipos seus parecerem tipos nativos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **sobrecarga de operadores** permite que seus tipos usem os símbolos familiares (`+`, `==`, `<<`, `[]`) com o **significado que faz sentido** para eles: somar dois vetores, comparar duas datas, imprimir uma conta. Bem usada, deixa o código **mais legível** (`a + b` em vez de `somar(a, b)`). Mal usada, é um quebra-cabeça. O objetivo é criar **tipos de valor** (*value types*): objetos que se comportam como `int` ou `std::string`: podem ser **copiados, comparados, atribuídos e impressos** de forma natural, sem surpresas.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É ensinar a **calculadora** a trabalhar com **moedas**: ao dizer "5 reais + 3 reais", ela já entende que o resultado é "8 reais", sem você ter de chamar uma função especial. Mas ela jamais deve fazer "5 reais × 3 reais" = "15 reais" se isso não existir no mundo real. Operadores devem refletir **operações que fazem sentido**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Operador', 'Forma típica', 'Observação'],
              linhas: [
                [
                  '+  -  *  /',
                  'não membro: `T operator+(const T&, const T&)`',
                  'simétricos; geralmente implementados a partir de `+=`',
                ],
                ['+=  -=', 'membro: `T& operator+=(const T&)`', 'altera e devolve `*this`'],
                [
                  '==  !=',
                  'não membro ou membro `const`',
                  '`!=` é gerado a partir de `==` (C++20)',
                ],
                [
                  '<=>  (C++20)',
                  '`auto operator<=>(const T&) const = default;`',
                  'gera `<`, `<=`, `>`, `>=` (e `==` se `= default`)',
                ],
                [
                  '<<  (impressão)',
                  'não membro: `std::ostream& operator<<(std::ostream&, const T&)`',
                  'devolve o `ostream` para encadear',
                ],
                [
                  '[]',
                  'membro: `T& operator[](std::size_t)` (e versão `const`)',
                  'acesso por índice',
                ],
                ['()', 'membro', 'objeto "função" (functor)'],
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
          titulo: 'Um tipo de valor completo: Dinheiro',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <compare>\n#include <iostream>\n\nclass Dinheiro {\npublic:\n    constexpr Dinheiro() = default;\n    constexpr explicit Dinheiro(long long centavos) : centavos_(centavos) {}\n\n    constexpr long long centavos() const { return centavos_; }\n\n    constexpr Dinheiro& operator+=(Dinheiro o) { centavos_ += o.centavos_; return *this; }\n    constexpr Dinheiro& operator-=(Dinheiro o) { centavos_ -= o.centavos_; return *this; }\n\n    friend constexpr Dinheiro operator+(Dinheiro a, Dinheiro b) { return a += b; }\n    friend constexpr Dinheiro operator-(Dinheiro a, Dinheiro b) { return a -= b; }\n\n    friend constexpr auto operator<=>(const Dinheiro&, const Dinheiro&) = default;   // C++20: ==, <, >, ...\n\n    friend std::ostream& operator<<(std::ostream& os, Dinheiro d) {\n        return os << "R$ " << d.centavos_ / 100 << \',\'\n                  << (d.centavos_ % 100 < 10 ? "0" : "") << d.centavos_ % 100;\n    }\nprivate:\n    long long centavos_ = 0;\n};\n\nint main() {\n    Dinheiro a{1050}, b{250};                  // R$ 10,50 e R$ 2,50\n    std::cout << a + b << "\\n";                // R$ 13,00\n    std::cout << (a > b) << "\\n";              // 1 (verdadeiro)\n    std::cout << (a == Dinheiro{1050}) << "\\n"; // 1\n}',
              legenda:
                'Dinheiro em **centavos inteiros**, sem erros de decimais. O construtor é `explicit` (impede `Dinheiro d = 5;`), e `operator+` é implementado a partir de `+=`, evitando duplicar a lógica. Atenção: este exemplo **não trata valores negativos** na impressão. Conferindo: 1050 + 250 = 1300 → "R$ 13,00". Exemplo não compilado aqui.',
            },
          ],
        },
        {
          titulo: 'Membro ou não membro?',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Operador', 'Preferência', 'Por quê'],
              linhas: [
                ['=, [], (), ->', '**membro** (obrigatório)', 'a linguagem exige'],
                ['+=, -=, ++, --', 'membro', 'alteram o objeto'],
                [
                  '+, -, *, / e comparações',
                  '**não membro** (amigo se precisar)',
                  'permitem conversão simétrica nos dois lados',
                ],
                ['<<, >>', '**não membro**', 'o objeto à esquerda é o `ostream`, não o seu tipo'],
              ],
              legenda:
                'Com `friend` dentro da classe, a função é **não membro**, mas pode acessar o interior, e é encontrada pela busca dependente de argumentos (ADL).',
            },
          ],
        },
        {
          titulo: 'Comparação com <=> (C++20)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                'struct Versao {\n    int maior = 0, menor = 0, correcao = 0;\n    auto operator<=>(const Versao&) const = default;   // compara campo a campo, na ordem declarada\n};\n\nVersao a{1, 2, 3}, b{1, 10, 0};\n// a < b  → true (2 < 10 no segundo campo)\n// a == b → false',
              legenda:
                '`= default` gera comparação **lexicográfica** pelos membros, na **ordem de declaração**. Se a ordem natural for outra, escreva o operador à mão.',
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
          titulo: 'Vetor 2D com operadores',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <cmath>\n#include <iostream>\n\nstruct Vec2 {\n    double x = 0, y = 0;\n\n    Vec2& operator+=(const Vec2& o) { x += o.x; y += o.y; return *this; }\n    Vec2& operator*=(double k) { x *= k; y *= k; return *this; }\n    double comprimento() const { return std::sqrt(x * x + y * y); }\n    bool operator==(const Vec2&) const = default;\n};\n\nVec2 operator+(Vec2 a, const Vec2& b) { return a += b; }\nVec2 operator*(Vec2 v, double k)       { return v *= k; }\nVec2 operator*(double k, Vec2 v)       { return v *= k; }     // k * v também funciona\n\nint main() {\n    Vec2 a{3, 4}, b{1, 2};\n    Vec2 c = a + b * 2.0;                  // (3,4) + (2,4) = (5,8)\n    std::cout << c.x << "," << c.y << "\\n";          // 5,8\n    std::cout << a.comprimento() << "\\n";            // 5   (3-4-5)\n}',
              legenda:
                'Conferindo: `b * 2` = (2,4); `a + (2,4)` = (5,8); o comprimento de (3,4) é √25 = 5. Exemplo não compilado aqui.',
            },
          ],
        },
        {
          titulo: 'Operador de indexação com versão const',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                'class Matriz {\npublic:\n    Matriz(std::size_t l, std::size_t c) : c_(c), d_(l * c) {}\n    double& operator()(std::size_t i, std::size_t j)       { return d_[i * c_ + j]; }\n    const double& operator()(std::size_t i, std::size_t j) const { return d_[i * c_ + j]; }\nprivate:\n    std::size_t c_;\n    std::vector<double> d_;\n};\n\nMatriz m(2, 3);\nm(1, 2) = 7.5;               // usa a versão não const\nconst Matriz& r = m;\ndouble v = r(1, 2);          // usa a versão const',
              legenda:
                'Duas versões (**const** e **não const**) permitem ler de objetos constantes e escrever nos demais. Em C++23, `operator[]` aceita vários índices.',
            },
          ],
        },
        {
          titulo: 'Roteiro para criar um tipo de valor',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina o significado',
                  texto: 'O que o tipo representa? Quais operações fazem sentido?',
                },
                {
                  titulo: 'Guarde o estado mais simples',
                  texto: 'Centavos inteiros em vez de decimais; membros RAII.',
                },
                {
                  titulo: 'Aplique a regra do zero',
                  texto: 'Cópia e destruição geradas automaticamente.',
                },
                { titulo: 'Implemente `+=` primeiro', texto: 'Depois `+` a partir dele.' },
                {
                  titulo: 'Comparações com `<=>` ou `==`',
                  texto: 'Coerentes com a igualdade do tipo.',
                },
                { titulo: 'Torne conversões `explicit`', texto: 'Evita surpresas silenciosas.' },
                {
                  titulo: 'Teste os limites',
                  texto: 'Zero, negativos, máximos, igualdade e ordem.',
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
                'Tipos de valor bem feitos (`Dinheiro`, `Data`, `Distancia`, `CPF`, `Temperatura`) **eliminam classes inteiras de erros**: não dá para somar metros com segundos nem passar um CPF onde se espera um telefone. É a ideia de **tipos fortes** (*strong types*). Bibliotecas como `<chrono>` (durações e datas) e `std::string_view` seguem esse modelo, e o hábito de criar tipos pequenos e precisos é marca de código de alta qualidade.',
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
                '**Significado surpreendente:** `operator+` que subtrai, `operator<<` que apaga algo. Siga o sentido óbvio.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**`==` inconsistente com `<`:** quebra contêineres e algoritmos ordenados.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Sobrecarregar `&&`, `||` e `,`:** perde o curto-circuito e a ordem de avaliação.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer o operador de atribuição / cópia** em classes que gerenciam recursos (regra do zero evita).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Operador `+` que altera um dos operandos.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**`operator=` que não trata auto-atribuição** (`a = a`) com ponteiros crus.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Conversões implícitas excessivas:** `operator double()` sem `explicit` abre portas para comparações sem sentido.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Igualdade de decimais:** um tipo com `double` e `==` herda todos os problemas de comparação exata. Prefira comparações com tolerância nomeadas (`proximo(a, b, eps)`).',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma classe `Preco` guardava um `double` e comparava com `==`. Duas notas com "10,10 + 20,20" e "30,30" **nunca eram iguais** por erro de arredondamento binário, e a conciliação falhava para alguns pedidos. Trocar o campo para **centavos inteiros** e comparar com `<=>` resolveu. Sempre que um tipo de valor representar dinheiro, **exatidão** vem antes de conveniência.',
            },
          ],
        },
        {
          titulo: 'Por dentro: ADL, ordenação fraca e <=>',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **busca dependente de argumentos (ADL)** faz o compilador procurar operadores nos **namespaces dos tipos dos argumentos**; por isso, defina `operator<<` no **mesmo namespace** do seu tipo. O C++20 introduziu o **operador nave espacial** `<=>` e as categorias `std::strong_ordering`, `std::weak_ordering` e `std::partial_ordering`: a última descreve tipos como `double`, onde `NaN` não é comparável a nada. Contêineres ordenados (`std::map`, `std::set`) exigem **ordenação fraca estrita** (irreflexiva, transitiva): comparadores inconsistentes causam **comportamento indefinido**. Para usar o tipo como chave de `std::unordered_map`, é preciso também especializar `std::hash`, e o hash deve ser **consistente com a igualdade**. Por fim, **literais definidos pelo usuário** (`operator""_kg`) permitem escrever `5_kg`, combinando-se bem com tipos fortes.',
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
                ['Operadores', 'sentido óbvio e consistente'],
                ['Membro x não membro', '+= membro; + e << não membros'],
                ['<=>', 'gera as comparações (C++20)'],
                ['Tipo de valor', 'copiável, comparável, imprimível'],
                ['Dinheiro', 'centavos inteiros'],
                ['explicit', 'evita conversões silenciosas'],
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
                  'O que é um tipo de valor?',
                  'um tipo que se comporta como int ou string: copiável, atribuível e comparável sem surpresas',
                ],
                [
                  'Por que implementar + a partir de +=?',
                  'para não duplicar a lógica e manter consistência',
                ],
                [
                  'O que faz operator<=> = default?',
                  'gera a comparação campo a campo e os operadores relacionais',
                ],
                [
                  'Por que operator<< é não membro?',
                  'porque o objeto à esquerda é o ostream, não o seu tipo',
                ],
                [
                  'Por que não usar double para dinheiro?',
                  'porque decimais binários não representam valores exatos como 0,10',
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
                'Próxima aula: **C++: templates**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
