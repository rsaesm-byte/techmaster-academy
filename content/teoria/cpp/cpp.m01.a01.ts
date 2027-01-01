import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'cpp.m01.a01',
  resumo:
    'C++ primeiro programa: linguagem compilada, etapas de compilação (pré-processador, compilador, ligador), g++ e flags, main, iostream, namespace std, tipos fundamentais, sizeof, tipos de largura fixa, auto, comportamento indefinido e inicialização.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Uma linguagem que conversa direto com a máquina',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **C++** é uma linguagem **compilada**, de **tipagem estática** e de **alto desempenho**: o código-fonte é traduzido, **antes de rodar**, para instruções de máquina específicas do computador. Ela dá **controle fino** sobre memória e recursos, e por isso é usada em **jogos, sistemas operacionais, navegadores, bancos de dados, sistemas embarcados, finanças de alta frequência e motores gráficos**. O preço desse controle é a responsabilidade: o compilador confia que você sabe o que faz, e erros sutis podem virar **comportamento indefinido**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Python é como **dirigir um carro automático com instrutor ao lado** (o interpretador cuida de muita coisa). C++ é **pilotar um carro de corrida com câmbio manual**: mais velocidade e controle, mas você mesmo precisa trocar as marchas, e um erro de embreagem não perdoa.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Aspecto', 'C++', 'Python'],
              linhas: [
                ['Execução', 'compilado para código de máquina', 'interpretado (bytecode)'],
                [
                  'Tipos',
                  'estáticos, verificados na compilação',
                  'dinâmicos, verificados na execução',
                ],
                [
                  'Memória',
                  'manual ou por RAII/ponteiros inteligentes',
                  'coletor de lixo automático',
                ],
                ['Desempenho', 'muito alto', 'moderado'],
                ['Erros comuns', 'memória, comportamento indefinido', 'tipos em tempo de execução'],
                ['Uso típico', 'jogos, sistemas, embarcados', 'automação, dados, web'],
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
          titulo: 'Do código ao programa',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Etapa', 'Ferramenta', 'O que faz'],
              linhas: [
                [
                  '1. Pré-processamento',
                  'pré-processador',
                  'resolve `#include` e `#define`, gerando texto expandido',
                ],
                [
                  '2. Compilação',
                  'compilador (g++, clang++, MSVC)',
                  'traduz C++ em código de montagem (verifica a sintaxe e os tipos)',
                ],
                ['3. Montagem', 'assembler', 'gera arquivos-objeto (.o / .obj)'],
                ['4. Ligação', 'ligador (linker)', 'junta objetos e bibliotecas em um executável'],
              ],
              legenda:
                'Erros de **sintaxe e tipos** surgem na compilação; erros de **símbolos não encontrados** (`undefined reference`) surgem na **ligação**.',
            },
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'g++ -std=c++20 -Wall -Wextra -pedantic -o ola ola.cpp     # compila e liga\n./ola                                                     # executa (Linux/macOS)\n# -std=c++20  escolhe a versão do padrão\n# -Wall -Wextra -pedantic  ligam avisos importantes: LEIA os avisos\n# -g  inclui informação para depurador | -O2  otimiza (use em versão final)',
              legenda:
                'Comandos de exemplo (GCC). No Windows, o executável é `ola.exe`; com MSVC, a linha de comando é diferente. Não executado neste ambiente.',
            },
          ],
        },
        {
          titulo: 'Hello World',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <iostream>          // traz as ferramentas de entrada e saída\n\nint main() {                  // ponto de entrada: o programa começa aqui\n    std::cout << "Olá, mundo!\\n";\n    return 0;                 // 0 = sucesso (opcional em main)\n}',
              legenda:
                '`std::cout` é a saída padrão e `<<` "envia" o texto. `\\n` quebra a linha. `std::` indica o **namespace** da biblioteca padrão. Evite `using namespace std;` em cabeçalhos: pode causar conflitos de nomes.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Elemento', 'Significado'],
              linhas: [
                ['#include <...>', 'inclui um cabeçalho da biblioteca padrão'],
                ['int main()', 'função principal; devolve um inteiro ao sistema'],
                ['{ }', 'bloco de código'],
                [';', 'termina uma instrução'],
                ['std::cout / std::cin', 'saída / entrada padrão'],
                ['//  e  /* */', 'comentários'],
              ],
            },
          ],
        },
        {
          titulo: 'Tipos fundamentais',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Uso', 'Tamanho típico'],
              linhas: [
                ['bool', 'verdadeiro/falso', '1 byte'],
                ['char', 'um caractere (ou um byte)', '1 byte'],
                ['int', 'inteiro comum', '4 bytes'],
                ['long long', 'inteiro grande', '8 bytes (mínimo 64 bits)'],
                ['float', 'decimal de precisão simples', '4 bytes'],
                ['double', 'decimal de precisão dupla (padrão para decimais)', '8 bytes'],
                ['std::size_t', 'tamanhos e índices (sem sinal)', '8 bytes em sistemas de 64 bits'],
                ['std::string', 'texto', 'varia'],
              ],
              legenda:
                'Os tamanhos **dependem da plataforma**. Para largura garantida, use `<cstdint>`: `std::int32_t`, `std::uint64_t` etc.',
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
          titulo: 'Variáveis, auto e sizeof',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <iostream>\n#include <string>\n\nint main() {\n    int idade = 30;                 // inicialize SEMPRE\n    double preco{19.90};            // inicialização com chaves (impede conversões perigosas)\n    bool ativo = true;\n    char letra = \'A\';\n    std::string nome = "Ana";\n    auto total = idade * preco;     // o compilador deduz o tipo (double)\n\n    std::cout << nome << " tem " << idade << " anos\\n";\n    std::cout << "total = " << total << "\\n";\n    std::cout << "int ocupa " << sizeof(int) << " bytes\\n";   // geralmente 4\n    return 0;\n}',
              legenda:
                'Saída esperada: `Ana tem 30 anos`, `total = 597` e o tamanho do `int`. Código de exemplo, não compilado neste ambiente.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Prefira `{}` na inicialização: `int x{3.7};` **não compila** (conversão que perde informação), enquanto `int x = 3.7;` passa e vira 3 sem avisar.',
            },
          ],
        },
        {
          titulo: 'Roteiro para o primeiro programa',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Instale um compilador',
                  texto: 'GCC, Clang ou MSVC; ou use um site de compilador online para testar.',
                },
                { titulo: 'Escreva o código', texto: 'Salve com extensão `.cpp`.' },
                { titulo: 'Compile com avisos', texto: '`-Wall -Wextra`.' },
                {
                  titulo: 'Corrija os erros do primeiro para o último',
                  texto: 'Um erro cascata muitos outros.',
                },
                { titulo: 'Execute e teste', texto: 'Compare o resultado com o esperado.' },
                { titulo: 'Versione', texto: 'Guarde no Git desde o início.' },
              ],
            },
          ],
        },
        {
          titulo: 'Lendo mensagens de erro',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Mensagem (exemplo)', 'Causa provável'],
              linhas: [
                ["expected ';' before ...", 'faltou ponto e vírgula na linha anterior'],
                [
                  "'cout' was not declared / not a member of 'std'",
                  'faltou `#include <iostream>` ou `std::`',
                ],
                ["undefined reference to 'funcao'", 'função declarada, mas não definida/ligada'],
                [
                  'invalid conversion / narrowing conversion',
                  'tipos incompatíveis; conversão com perda',
                ],
                ['warning: unused variable', 'variável não usada: apague ou use'],
              ],
              legenda:
                'Comece sempre pelo **primeiro erro**: os seguintes costumam ser consequência dele.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Aprender C++ ensina **como o computador realmente funciona**: memória, tipos, custo de cada operação. Isso melhora também seu uso de outras linguagens. É diferencial em vagas de **sistemas, jogos, IoT, robótica, finanças e bibliotecas de alto desempenho** (muitas ferramentas de Python, como NumPy e PyTorch, têm núcleo em C/C++).',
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
                '**Variável não inicializada:** `int x; std::cout << x;` lê lixo (comportamento indefinido).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ignorar avisos do compilador:** muitos apontam bugs reais.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`using namespace std;` em cabeçalhos:** polui todos os arquivos que o incluírem.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Confundir `=` e `==`** em condições.' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer o ponto e vírgula depois de `}` de uma classe/struct.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Supor tamanhos de tipos:** `int` nem sempre tem 4 bytes. Use tipos de largura fixa quando importar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Misturar versões do padrão** sem querer: o código C++20 pode não compilar com `-std=c++11`.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Comportamento indefinido (UB):** o padrão não define o que ocorre (acessar fora do limite, estouro de inteiro com sinal, ler variável não inicializada). O programa pode "funcionar", travar ou, pior, **funcionar errado só em outra máquina**.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um programa de testes imprimia resultados corretos no computador do desenvolvedor, mas errados no servidor. Havia uma variável `int total;` **sem valor inicial**: no computador dele, a memória por acaso continha zero; no servidor, lixo. Ligar `-Wall -Wextra` apontaria o problema na hora. **Inicialize sempre**, e **leia os avisos**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o padrão, os compiladores e a regra "as-if"',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O C++ é definido por um **padrão ISO** com versões a cada três anos (C++11, 14, 17, 20, 23...), cada uma trazendo recursos novos (`auto`, lambdas, ponteiros inteligentes, módulos, conceitos). Há vários compiladores (**GCC**, **Clang**, **MSVC**), e o código portável segue o padrão. Pela regra **"as-if"**, o compilador pode reorganizar e eliminar código desde que o **comportamento observável** seja o mesmo, e por isso `-O2` produz programas muito mais rápidos, e por isso também o UB é perigoso: o otimizador assume que ele **nunca ocorre** e pode remover verificações que dependiam dele. Ferramentas como **Compiler Explorer** mostram o assembly gerado e ajudam a entender o custo do código.',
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
                ['Compilação', 'pré-processar, compilar, montar, ligar'],
                ['main', 'ponto de entrada'],
                ['Tipos', 'int, double, bool, char, string'],
                ['Inicializar', 'sempre; prefira {}'],
                ['Avisos', '-Wall -Wextra: leia'],
                ['UB', 'evite: resultado imprevisível'],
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
                  'Quais as etapas da compilação em C++?',
                  'pré-processamento, compilação, montagem e ligação',
                ],
                ['O que faz #include?', 'insere o conteúdo de um cabeçalho no arquivo'],
                [
                  'Por que inicializar variáveis?',
                  'para evitar ler lixo da memória (comportamento indefinido)',
                ],
                [
                  'O que é comportamento indefinido?',
                  'situação em que o padrão não define o resultado',
                ],
                [
                  'Qual a vantagem de inicializar com chaves?',
                  'impede conversões que perdem informação',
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
                'Próxima aula: **C++: variáveis, operadores e entrada de dados**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
