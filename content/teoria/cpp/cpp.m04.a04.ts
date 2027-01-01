import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'cpp.m04.a04',
  resumo:
    'C++ testes e sanitizers: testes unitários, GoogleTest e Catch2, asserções, fixtures, ctest, AddressSanitizer, UndefinedBehaviorSanitizer, ThreadSanitizer, Valgrind, análise estática com clang-tidy, cobertura, fuzzing e integração contínua.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Provar que funciona e caçar o que não aparece',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em C++, muitos erros **não aparecem** na compilação nem nos testes comuns: acessos fora dos limites, uso de memória liberada, estouro de inteiros, corridas de dados. O programa pode "funcionar" e ainda estar **errado**. Duas famílias de ferramentas atacam isso: os **testes automatizados** (verificam o **comportamento esperado**) e os **sanitizers** e analisadores (detectam **erros de memória e de comportamento indefinido** durante a execução). Usados juntos, em **integração contínua**, formam a rede de segurança de um projeto sério.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Os **testes** são o **checklist do piloto** (os comportamentos esperados). Os **sanitizers** são **sensores no motor**: não sabem o que você queria, mas disparam o alarme quando algo anormal acontece (uma peça solta, uma vibração). É preciso dos dois.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Ferramenta', 'Detecta', 'Como ativar'],
              linhas: [
                [
                  'AddressSanitizer (ASan)',
                  'estouro de buffer, uso após liberar, vazamentos, ...',
                  '`-fsanitize=address`',
                ],
                [
                  'UndefinedBehaviorSanitizer (UBSan)',
                  'estouro de inteiro com sinal, deslocamentos inválidos, nulos, ...',
                  '`-fsanitize=undefined`',
                ],
                [
                  'ThreadSanitizer (TSan)',
                  'corridas de dados',
                  '`-fsanitize=thread` (não combina com ASan)',
                ],
                [
                  'MemorySanitizer (MSan)',
                  'leitura de memória não inicializada (Clang)',
                  '`-fsanitize=memory`',
                ],
                [
                  'Valgrind (memcheck)',
                  'erros de memória, sem recompilar',
                  '`valgrind --leak-check=full ./app`',
                ],
                [
                  'clang-tidy / cppcheck',
                  'problemas por análise do código-fonte',
                  '`clang-tidy arquivo.cpp`',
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
          titulo: 'Testes com GoogleTest',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '// tests/tarefa_test.cpp\n#include <gtest/gtest.h>\n#include <tarefas/tarefa.hpp>\n\nTEST(Tarefa, NasceNaoConcluida) {\n    Tarefa t{1, "Estudar C++"};\n    EXPECT_FALSE(t.concluida());\n    EXPECT_EQ(t.titulo(), "Estudar C++");\n}\n\nTEST(Tarefa, ConcluirMudaEstado) {\n    Tarefa t{1, "Estudar C++"};\n    t.concluir();\n    EXPECT_TRUE(t.concluida());\n}\n\nTEST(Tarefa, TituloVazioLancaExcecao) {\n    EXPECT_THROW(Tarefa(1, ""), std::invalid_argument);\n}\n\nclass RepositorioTeste : public ::testing::Test {          // fixture: preparação comum\nprotected:\n    void SetUp() override { repo.adicionar("A"); repo.adicionar("B"); }\n    Repositorio repo;\n};\n\nTEST_F(RepositorioTeste, ContaTarefas) { EXPECT_EQ(repo.tamanho(), 2u); }',
              legenda:
                '`EXPECT_*` registra a falha e **continua**; `ASSERT_*` **interrompe** o teste. `TEST_F` usa uma *fixture* com preparação (`SetUp`) e limpeza (`TearDown`). Exemplo não compilado aqui.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Asserção', 'Verifica'],
              linhas: [
                ['EXPECT_EQ(a, b)', 'a == b'],
                ['EXPECT_NE / LT / LE / GT / GE', 'outras comparações'],
                ['EXPECT_TRUE / FALSE', 'condição booleana'],
                ['EXPECT_NEAR(a, b, eps)', 'decimais com tolerância'],
                ['EXPECT_THROW(expr, Tipo)', 'lança a exceção esperada'],
                ['EXPECT_NO_THROW(expr)', 'não lança'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                '**Catch2** é outra biblioteca popular: `TEST_CASE("nome") { REQUIRE(t.concluida() == false); }`, com sintaxe mais enxuta e seções (`SECTION`).',
            },
          ],
        },
        {
          titulo: 'Sanitizers na prática',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <vector>\nint main() {\n    std::vector<int> v(3, 0);\n    v[5] = 1;                 // fora do limite: UB (heap-buffer-overflow)\n    int* p = new int(7);\n    delete p;\n    return *p;                // uso após liberar (heap-use-after-free)\n}\n// g++ -std=c++20 -g -fsanitize=address,undefined exemplo.cpp -o exemplo && ./exemplo\n// ASan imprime: "ERROR: AddressSanitizer: heap-buffer-overflow ... " com a pilha de chamadas e a linha',
              legenda:
                'Sem sanitizer, esse programa pode **parecer funcionar**. Com ASan, ele **para no primeiro erro** e mostra o tipo, o endereço e a **linha**. Exemplo de código com erros **de propósito**, não executado aqui.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Mensagem do ASan', 'Significa'],
              linhas: [
                ['heap-buffer-overflow', 'leu/escreveu além de um bloco do heap'],
                ['stack-buffer-overflow', 'idem, na pilha'],
                ['heap-use-after-free', 'usou memória já liberada'],
                ['stack-use-after-return / scope', 'usou variável local fora do escopo'],
                ['double-free', 'liberou duas vezes'],
                ['detected memory leaks (LeakSanitizer)', 'memória alocada e nunca liberada'],
              ],
            },
          ],
        },
        {
          titulo: 'Análise estática, cobertura e fuzzing',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Técnica', 'O que faz'],
              linhas: [
                [
                  'clang-tidy',
                  'sugere correções (modernização, bugs, desempenho); configurável por `.clang-tidy`',
                ],
                ['cppcheck', 'analisador estático independente'],
                ['-Wall -Wextra -Wconversion', 'avisos do compilador'],
                [
                  'Cobertura (gcov / lcov / llvm-cov)',
                  'mostra **quais linhas** os testes executaram',
                ],
                [
                  'Fuzzing (libFuzzer, AFL++)',
                  'gera entradas **aleatórias e guiadas** para achar travamentos',
                ],
                ['clang-format', 'padroniza o estilo do código'],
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
          titulo: 'Integrando ao CMake',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                '# opção para ligar sanitizers\noption(ENABLE_SANITIZERS "Compila com ASan e UBSan" OFF)\nif(ENABLE_SANITIZERS AND CMAKE_CXX_COMPILER_ID MATCHES "GNU|Clang")\n  add_compile_options(-fsanitize=address,undefined -fno-omit-frame-pointer -g)\n  add_link_options(-fsanitize=address,undefined)\nendif()\n\n# uso:\n#   cmake -S . -B build-san -DENABLE_SANITIZERS=ON -DCMAKE_BUILD_TYPE=Debug\n#   cmake --build build-san -j && ctest --test-dir build-san --output-on-failure',
              legenda:
                'Rode os **testes com sanitizers**: os testes exercitam o código, e os sanitizers apontam os erros ocultos. Em Windows (MSVC), o ASan existe (`/fsanitize=address`), mas outros variam. Configuração de exemplo, não executada aqui.',
            },
          ],
        },
        {
          titulo: 'Fluxo de CI (GitHub Actions, resumido)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'name: ci\non: [push, pull_request]\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - name: Configurar\n        run: cmake -S . -B build -DCMAKE_BUILD_TYPE=Debug -DENABLE_SANITIZERS=ON\n      - name: Compilar\n        run: cmake --build build -j\n      - name: Testar\n        run: ctest --test-dir build --output-on-failure',
              legenda:
                'O CI roda a cada *push*: se compilar falhar, um teste quebrar ou um sanitizer apontar erro, **o PR não passa**. As versões das *actions* mudam com o tempo; confira a atual na documentação.',
            },
          ],
        },
        {
          titulo: 'Roteiro para testar bem',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Escreva testes pequenos e focados',
                  texto: 'Um comportamento por teste; nomes que descrevem.',
                },
                {
                  titulo: 'Cubra o feliz, o erro e os limites',
                  texto: 'Vazio, zero, máximo, inválido.',
                },
                {
                  titulo: 'Isole dependências',
                  texto: 'Use substitutos (fakes) para arquivos, rede, relógio.',
                },
                {
                  titulo: 'Rode com sanitizers',
                  texto: 'ASan+UBSan em todo CI; TSan em testes de concorrência.',
                },
                {
                  titulo: 'Corrija a **causa**, não o sintoma',
                  texto: 'Leia a pilha do sanitizer de baixo para cima.',
                },
                { titulo: 'Meça cobertura para achar buracos', texto: 'Não como meta de 100%.' },
                {
                  titulo: 'Adicione um teste a cada bug corrigido',
                  texto: 'Para ele nunca mais voltar (regressão).',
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
                'Empresas de software de infraestrutura (navegadores, bancos de dados, sistemas operacionais) **rodam sanitizers e fuzzers continuamente**: grande parte das vulnerabilidades de memória descobertas hoje vem desse trabalho. Quem demonstra hábito de **escrever testes** e **ligar `-fsanitize`** em um projeto pessoal se destaca em processos seletivos de C++.',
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
                '**Testes que dependem uns dos outros** ou de ordem, relógio, rede, arquivos reais.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Testar a implementação** (nomes privados) em vez do **comportamento público**.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ignorar os avisos** do compilador e do sanitizer ("depois eu vejo").',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Combinar ASan com TSan** no mesmo binário: incompatíveis. Faça builds separados.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Sanitizers em produção** sem avaliar custo: ASan deixa o programa 2× mais lento e usa muito mais memória. Use em testes e CI.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Supor que "sem erros no ASan" é prova de correção:** ele só vê o que **foi executado**.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Perseguir 100% de cobertura** com testes sem asserções: a linha foi executada, mas nada foi verificado.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Falsos positivos** existem, mas são raros em ASan e UBSan. Antes de suprimir um aviso, **entenda** por que ele ocorre.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma biblioteca de leitura de arquivos passava todos os testes, mas **travava** com certos arquivos reais. Um **fuzzer** (gerando entradas mutadas) achou, em minutos, um arquivo de 12 bytes que fazia o ASan reportar `heap-buffer-overflow`: o código confiava no campo "tamanho" do cabeçalho do arquivo, sem conferir se havia bytes suficientes. Corrigiu-se a verificação e **o arquivo malicioso virou um teste de regressão**. Bugs de borda raramente aparecem em testes escritos "à mão".',
            },
          ],
        },
        {
          titulo: 'Por dentro: como os sanitizers funcionam',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **ASan** substitui o alocador e **instrumenta cada acesso à memória**: mantém uma **memória-sombra** (*shadow memory*) em que cada 8 bytes da aplicação têm 1 byte descrevendo se são acessíveis; antes de cada leitura ou escrita, o código inserido consulta a sombra. Cercas de **zonas vermelhas** (*redzones*) em volta de cada bloco e uma **quarentena** de blocos liberados fazem estouros e usos após a liberação serem detectados. O **UBSan** insere verificações para operações específicas (estouro de `int` com sinal, divisão por zero, deslocamento inválido, desreferência nula). O **TSan** monitora os acessos e as sincronizações, e usa **relógios vetoriais** para saber se dois acessos têm uma relação "acontece antes". O **Valgrind** executa o programa numa máquina virtual, sem recompilar, porém **20 a 50 vezes mais lento**. Em segurança, existem ainda **mitigações de hardware** (como ARM MTE) e **bibliotecas endurecidas** (`_GLIBCXX_ASSERTIONS`, `-D_FORTIFY_SOURCE=2`, `-fstack-protector-strong`) para builds de produção.',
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
                ['Testes', 'GoogleTest/Catch2; EXPECT x ASSERT; fixtures'],
                ['ASan', 'memória: overflow, use-after-free, leaks'],
                ['UBSan', 'comportamento indefinido'],
                ['TSan', 'corridas de dados'],
                ['CI', 'compila, testa, sanitiza a cada push'],
                ['Regressão', 'um teste para cada bug corrigido'],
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
                  'Qual a diferença entre EXPECT e ASSERT?',
                  'EXPECT registra a falha e continua; ASSERT interrompe o teste',
                ],
                [
                  'O que o AddressSanitizer detecta?',
                  'erros de memória como estouro de buffer, uso após liberar e vazamentos',
                ],
                [
                  'Por que rodar os testes com sanitizers?',
                  'para que os testes exercitem o código e os sanitizers revelem erros ocultos',
                ],
                ['Por que não combinar ASan e TSan?', 'porque são incompatíveis no mesmo binário'],
                [
                  'O que é fuzzing?',
                  'gerar entradas aleatórias e guiadas para encontrar travamentos e falhas',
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
                'Próxima aula: **Projeto final: gerenciador de tarefas em C++**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
