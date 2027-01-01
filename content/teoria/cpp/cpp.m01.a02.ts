import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'cpp.m01.a02',
  resumo:
    'C++ variáveis, operadores e entrada: operadores aritméticos, divisão inteira, resto, truncamento, estouro de inteiros, conversões, precedência, incremento, operadores compostos, comparação de decimais, cin, getline, falha de leitura e cin.ignore.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Contas, tipos e o que o computador realmente calcula',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'As operações em C++ parecem simples, mas **dependem do tipo** dos operandos. `7 / 2` entre inteiros dá **3** (a divisão **trunca**); `7 / 2.0` dá **3,5**. Inteiros têm **faixa limitada**: passar do máximo causa **estouro** (em tipos com sinal, é **comportamento indefinido**). E ler dados do teclado com `cin` pode **falhar** se o usuário digitar algo inesperado. Entender esses detalhes evita os bugs mais comuns de iniciantes.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O inteiro é como um **hodômetro de carro**: com 5 dígitos, depois de 99999 volta a 00000. O hodômetro não "sabe" que deu a volta, apenas continua contando; o seu programa também não avisa.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Operador', 'Significado', 'Exemplo', 'Resultado'],
              linhas: [
                ['+  -  *', 'soma, subtração, multiplicação', '3 * 4', '12'],
                ['/', 'divisão (inteira se ambos inteiros)', '7 / 2', '3'],
                ['/', 'divisão decimal', '7 / 2.0', '3.5'],
                ['%', 'resto (só inteiros)', '7 % 2', '1'],
                ['++  --', 'incrementa / decrementa', 'i++', 'i + 1'],
                ['+=  -=  *=  /=', 'atribuição composta', 'x += 5', 'x = x + 5'],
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
          titulo: 'Divisão inteira e resto',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <iostream>\n\nint main() {\n    std::cout << 7 / 2 << "\\n";        // 3    (trunca para zero)\n    std::cout << -7 / 2 << "\\n";       // -3   (não é -4)\n    std::cout << 7 % 2 << "\\n";        // 1\n    std::cout << -7 % 2 << "\\n";       // -1   (o sinal segue o dividendo)\n    std::cout << 7 / 2.0 << "\\n";      // 3.5\n    std::cout << static_cast<double>(7) / 2 << "\\n";   // 3.5 (conversão explícita)\n    // 7 / 0   → comportamento indefinido (inteiros)   | 7.0 / 0 → inf (decimais)\n}',
              legenda:
                'Desde o C++11, a divisão inteira **sempre trunca em direção a zero**, e `(a / b) * b + a % b == a`. Exemplo não executado aqui.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Uso do resto %', 'Exemplo'],
              linhas: [
                ['Par ou ímpar', 'n % 2 == 0'],
                ['Ciclo (relógio)', '(hora + 5) % 24'],
                ['Último dígito', 'n % 10'],
                ['Divisibilidade', 'n % 3 == 0'],
              ],
            },
          ],
        },
        {
          titulo: 'Estouro e conversões',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <climits>\n#include <cstdint>\n#include <iostream>\n\nint main() {\n    std::cout << INT_MAX << "\\n";                 // 2147483647 (para int de 32 bits)\n    unsigned int u = 0;\n    u = u - 1;                                      // sem sinal: dá a volta, definido\n    std::cout << u << "\\n";                        // 4294967295\n    // int x = INT_MAX; x = x + 1;                  // COM sinal: comportamento indefinido!\n\n    double d = 3.99;\n    int i = static_cast<int>(d);                    // 3 (trunca; não arredonda)\n    std::cout << i << "\\n";\n}',
              legenda:
                '**Sem sinal** (`unsigned`): estouro é definido (aritmética módulo 2ⁿ). **Com sinal**: é UB. Para arredondar, use `std::round`.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Faixa típica (32 bits)'],
              linhas: [
                ['int', '−2.147.483.648 a 2.147.483.647'],
                ['unsigned int', '0 a 4.294.967.295'],
                ['long long', 'cerca de ±9,2 × 10¹⁸'],
                ['float', '~7 dígitos significativos'],
                ['double', '~15 a 16 dígitos significativos'],
              ],
            },
          ],
        },
        {
          titulo: 'Precedência e decimais',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Prioridade', 'Operadores'],
              linhas: [
                ['1ª (maior)', '( ) , ++ -- (sufixo), !'],
                ['2ª', '* / %'],
                ['3ª', '+ -'],
                ['4ª', '< <= > >='],
                ['5ª', '== !='],
                ['6ª', '&&'],
                ['7ª', '||'],
                ['8ª (menor)', '= += -= ...'],
              ],
              legenda: 'Na dúvida, use **parênteses**: o código fica claro para quem lê.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Decimais não são exatos:** `0.1 + 0.2 == 0.3` é **falso**. Compare com uma tolerância: `std::abs(a - b) < 1e-9`.',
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
          titulo: 'Lendo dados com cin e getline',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <iostream>\n#include <limits>\n#include <string>\n\nint main() {\n    int idade{};\n    std::cout << "Idade: ";\n    if (!(std::cin >> idade)) {                 // falhou? (ex.: o usuário digitou "abc")\n        std::cout << "Entrada inválida\\n";\n        return 1;\n    }\n    std::cin.ignore(std::numeric_limits<std::streamsize>::max(), \'\\n\');   // descarta o resto da linha\n\n    std::string nome;\n    std::cout << "Nome completo: ";\n    std::getline(std::cin, nome);               // lê a linha inteira, com espaços\n\n    std::cout << nome << ", " << idade << " anos\\n";\n}',
              legenda:
                '`cin >> x` para no espaço e **deixa o `\\n` no buffer**; sem o `ignore`, o `getline` seguinte leria uma linha vazia. Exemplo não compilado neste ambiente.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Para entrada **robusta**, leia a linha inteira com `getline` e depois converta (`std::stoi`, tratando exceções ou verificando com `std::from_chars`).',
            },
          ],
        },
        {
          titulo: 'Média sem perder os decimais',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <iostream>\n\nint main() {\n    int soma = 17, n = 4;\n    std::cout << soma / n << "\\n";                       // 4     (truncou 4,25)\n    std::cout << static_cast<double>(soma) / n << "\\n";  // 4.25  (correto)\n\n    int soma2 = 18;                                        // 18 / 4 = 4,5\n    std::cout << soma2 / n << "\\n";                      // 4     (truncou)\n    std::cout << (soma2 + n / 2) / n << "\\n";            // 5     (arredondado: (18+2)/4 = 5)\n}',
              legenda:
                'Conferindo à mão: 17/4 = 4,25; 18/4 = 4,5 e, somando meio divisor antes de dividir, (18+2)/4 = 5. O truque `(a + b/2) / b` arredonda **inteiros positivos** para o mais próximo. Exemplo não executado aqui.',
            },
          ],
        },
        {
          titulo: 'Roteiro para ler e calcular com segurança',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Defina os tipos', texto: 'Inteiro, decimal, texto.' },
                { titulo: 'Leia com verificação', texto: 'Teste se `cin` funcionou.' },
                { titulo: 'Limpe o buffer', texto: '`cin.ignore(...)` antes de `getline`.' },
                { titulo: 'Valide as faixas', texto: 'Idade negativa? Divisor zero?' },
                { titulo: 'Converta explicitamente', texto: '`static_cast<double>`.' },
                { titulo: 'Teste os limites', texto: '0, 1, negativo, o máximo do tipo.' },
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
                'Erros numéricos já causaram **prejuízos reais**: o foguete Ariane 5 (1996) foi perdido por uma **conversão de decimal de 64 bits para inteiro de 16 bits** que estourou. Em sistemas financeiros, usa-se **inteiros em centavos** ou tipos decimais exatos, e não `double`. Por isso, escolher o tipo e validar a faixa são práticas básicas de engenharia.',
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
              texto: '**Dividir inteiros esperando decimal:** `1 / 2` é 0. Converta um dos lados.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Estouro silencioso** ao multiplicar inteiros grandes (ex.: `int` com 100000 * 100000). Use `long long`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**`==` entre decimais:** compare com tolerância.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Misturar `signed` e `unsigned`:** `-1 < 1u` é falso, porque -1 vira um número enorme.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`cin >> x` sem conferir o sucesso:** após uma falha, `x` e o fluxo ficam em estado ruim.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer o `ignore` antes de `getline`.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir prefixo e sufixo:** `a = i++` usa o valor antigo; `a = ++i`, o novo.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Dinheiro:** nunca use `float`/`double` para valores monetários. Guarde centavos em inteiro (`long long`) ou use biblioteca de decimais.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um sistema calculava o total de um pedido como `int total = quantidade * preco_centavos;`. Para uma compra grande (50.000 unidades a 99.999 centavos), o produto passou de **4,9 bilhões**, estourou o `int` e virou um valor **negativo**; o sistema registrou "reembolso". A correção foi usar `long long` e **validar a faixa**. Estouros costumam aparecer só em **dados reais grandes**, nunca nos testes pequenos.',
            },
          ],
        },
        {
          titulo: 'Por dentro: complemento de dois e conversões aritméticas usuais',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Inteiros com sinal são representados em **complemento de dois**: o bit mais alto indica o sinal, e `-1` é "todos os bits 1". Por isso, converter `-1` para `unsigned` dá o maior valor possível. Em operações com tipos diferentes, o C++ aplica as **conversões aritméticas usuais**: tipos menores que `int` são **promovidos** a `int`; entre `int` e `unsigned`, o **com sinal vira sem sinal**; entre inteiro e decimal, o inteiro vira decimal. Esses automatismos explicam resultados que parecem absurdos. Ferramentas ajudam: `-Wconversion` e `-Wsign-compare` avisam; o **UBSan** (`-fsanitize=undefined`) detecta estouros com sinal em tempo de execução; e `std::numeric_limits<T>` informa os limites de cada tipo.',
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
                ['Divisão inteira', 'trunca; 7/2 = 3'],
                ['Resto %', 'sinal segue o dividendo'],
                ['Estouro', 'com sinal = UB; sem sinal = volta'],
                ['Decimais', 'não comparar com =='],
                ['cin', 'conferir sucesso e limpar buffer'],
                ['Conversão', 'static_cast explícito'],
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
                ['Quanto é 7 / 2 com inteiros?', '3, pois a divisão inteira trunca'],
                [
                  'O que é estouro de inteiro com sinal?',
                  'comportamento indefinido quando o resultado passa da faixa',
                ],
                [
                  'Por que usar cin.ignore antes de getline?',
                  'para descartar o \\n que o cin >> deixou no buffer',
                ],
                [
                  'Como comparar dois decimais?',
                  'verificando se a diferença é menor que uma tolerância',
                ],
                [
                  'Por que não usar double para dinheiro?',
                  'porque decimais binários não representam valores como 0,1 com exatidão',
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
                'Próxima aula: **C++: condicionais e switch**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
