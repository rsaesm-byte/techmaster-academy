import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'cpp.m04.a03',
  resumo:
    'C++ CMake e organização de projetos: estrutura de pastas, CMakeLists.txt, alvos, bibliotecas e executáveis, include, flags de compilação, build fora do código-fonte, tipos de build, dependências com FetchContent, ctest, presets, gerenciadores de pacotes e boas práticas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Compilar um projeto de verdade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um projeto real tem **dezenas ou milhares de arquivos**. Compilar com `g++ a.cpp b.cpp c.cpp ...` à mão não escala: é preciso saber **o que recompilar** quando algo muda, **onde estão os cabeçalhos**, **quais bibliotecas ligar** e funcionar em **Linux, Windows e macOS**. O **CMake** é o padrão da indústria: você descreve o projeto em `CMakeLists.txt` (**alvos** e suas dependências), e ele **gera** os arquivos do sistema de compilação (Make, Ninja, Visual Studio, Xcode) para cada plataforma.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O CMake é o **arquiteto que desenha a planta** (o `CMakeLists.txt`). Depois, o **empreiteiro** (Make/Ninja) executa a obra, refazendo **só os cômodos alterados**. A mesma planta serve a diferentes empreiteiros e cidades (Windows, Linux, macOS).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'Significado'],
              linhas: [
                ['Alvo (target)', 'algo a construir: executável ou biblioteca'],
                ['`add_executable`', 'define um programa'],
                ['`add_library`', 'define uma biblioteca (estática, dinâmica ou só cabeçalhos)'],
                ['`target_link_libraries`', 'liga um alvo a outro (e herda requisitos)'],
                ['`target_include_directories`', 'onde achar cabeçalhos'],
                [
                  '`PUBLIC` / `PRIVATE` / `INTERFACE`',
                  'quem mais enxerga a configuração: dependentes, só o alvo, só os dependentes',
                ],
                [
                  'Build fora do código-fonte',
                  'os arquivos gerados ficam em `build/`, sem sujar o repositório',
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
          titulo: 'Estrutura de pastas recomendada',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'tarefas/\n├── CMakeLists.txt              ← raiz: projeto e subdiretórios\n├── README.md\n├── .gitignore                  ← ignora build/\n├── include/tarefas/            ← cabeçalhos PÚBLICOS da biblioteca\n│   ├── tarefa.hpp\n│   └── repositorio.hpp\n├── src/                        ← implementação\n│   ├── CMakeLists.txt\n│   ├── tarefa.cpp\n│   ├── repositorio.cpp\n│   └── main.cpp\n└── tests/\n    ├── CMakeLists.txt\n    └── tarefa_test.cpp',
              legenda:
                'Separar a **biblioteca** (lógica) do **executável** (`main.cpp`) permite **testar a lógica** sem rodar o programa. Os cabeçalhos públicos ficam em `include/<projeto>/` para os `#include` ficarem claros (`#include <tarefas/tarefa.hpp>`).',
            },
          ],
        },
        {
          titulo: 'O CMakeLists.txt',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                '# CMakeLists.txt (raiz)\ncmake_minimum_required(VERSION 3.20)\nproject(tarefas VERSION 1.0 LANGUAGES CXX)\n\nset(CMAKE_CXX_STANDARD 20)\nset(CMAKE_CXX_STANDARD_REQUIRED ON)\nset(CMAKE_CXX_EXTENSIONS OFF)                 # evita extensões específicas do compilador\nset(CMAKE_EXPORT_COMPILE_COMMANDS ON)         # para clangd e ferramentas de análise\n\nadd_subdirectory(src)\n\ninclude(CTest)\nif(BUILD_TESTING)\n  add_subdirectory(tests)\nendif()\n\n# src/CMakeLists.txt\nadd_library(tarefas_lib tarefa.cpp repositorio.cpp)\ntarget_include_directories(tarefas_lib PUBLIC ${PROJECT_SOURCE_DIR}/include)\ntarget_compile_options(tarefas_lib PRIVATE\n  $<$<CXX_COMPILER_ID:GNU,Clang>:-Wall -Wextra -Wpedantic>\n  $<$<CXX_COMPILER_ID:MSVC>:/W4>)\n\nadd_executable(tarefas main.cpp)\ntarget_link_libraries(tarefas PRIVATE tarefas_lib)',
              legenda:
                'Os `$<...>` são **expressões geradoras**: aplicam opções conforme o compilador. Exemplo de configuração; não executado neste ambiente.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Visibilidade', 'Quem herda'],
              linhas: [
                ['PRIVATE', 'só o próprio alvo'],
                ['PUBLIC', 'o alvo **e** quem o usar'],
                ['INTERFACE', 'só quem o usar (comum em bibliotecas só de cabeçalhos)'],
              ],
            },
          ],
        },
        {
          titulo: 'Compilando',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'cmake -S . -B build -DCMAKE_BUILD_TYPE=Debug     # configura (gera o sistema de build em build/)\ncmake --build build -j                              # compila, em paralelo\nctest --test-dir build --output-on-failure          # roda os testes\n./build/src/tarefas                                 # executa\n\n# Release (otimizado):\ncmake -S . -B build-rel -DCMAKE_BUILD_TYPE=Release\n# Com sanitizers (próxima aula):\ncmake -S . -B build-asan -DCMAKE_CXX_FLAGS="-fsanitize=address,undefined -g"',
              legenda:
                'Em geradores de vários tipos (Visual Studio), o tipo de build vai na hora de compilar: `cmake --build build --config Release`. Comandos de exemplo (Linux/macOS); não executados aqui.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo de build', 'Flags típicas', 'Uso'],
              linhas: [
                ['Debug', '`-O0 -g`', 'depurar'],
                ['Release', '`-O3 -DNDEBUG`', 'versão final'],
                ['RelWithDebInfo', '`-O2 -g -DNDEBUG`', 'produção com símbolos'],
                ['MinSizeRel', '`-Os`', 'tamanho mínimo'],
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
          titulo: 'Dependências com FetchContent',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                '# tests/CMakeLists.txt\ninclude(FetchContent)\nFetchContent_Declare(\n  googletest\n  GIT_REPOSITORY https://github.com/google/googletest.git\n  GIT_TAG        v1.15.2            # use uma versão FIXA (confirme a atual no repositório)\n)\nFetchContent_MakeAvailable(googletest)\n\nadd_executable(tarefa_test tarefa_test.cpp)\ntarget_link_libraries(tarefa_test PRIVATE tarefas_lib GTest::gtest_main)\n\ninclude(GoogleTest)\ngtest_discover_tests(tarefa_test)',
              legenda:
                '`FetchContent` baixa e compila a dependência junto com o projeto. **Fixe uma versão** (tag ou *hash*), para que a compilação seja reprodutível. A tag acima é um exemplo: confirme a versão atual.',
            },
          ],
        },
        {
          titulo: 'Gerenciadores de pacotes',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Ferramenta', 'Ideia'],
              linhas: [
                [
                  'vcpkg (Microsoft)',
                  'catálogo de bibliotecas; integra com CMake por *toolchain file*',
                ],
                ['Conan', 'gerenciador de pacotes com perfis e binários pré-compilados'],
                [
                  'FetchContent',
                  'baixa o código-fonte na configuração (simples, bom para poucas dependências)',
                ],
                ['`find_package`', 'usa bibliotecas instaladas no sistema'],
              ],
              legenda:
                'Mantenha as dependências **declaradas** no repositório (manifestos `vcpkg.json` ou `conanfile`), e não "instaladas na máquina de alguém".',
            },
          ],
        },
        {
          titulo: 'Presets e automação',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                '// CMakePresets.json (trecho)\n{\n  "version": 6,\n  "configurePresets": [\n    { "name": "debug",   "binaryDir": "build/debug",   "cacheVariables": { "CMAKE_BUILD_TYPE": "Debug" } },\n    { "name": "release", "binaryDir": "build/release", "cacheVariables": { "CMAKE_BUILD_TYPE": "Release" } }\n  ]\n}\n// uso:  cmake --preset debug  &&  cmake --build --preset debug',
              legenda:
                '**Presets** guardam as configurações no repositório, e todos da equipe (e o CI) usam os mesmos comandos. Trecho ilustrativo; confira a versão do esquema suportada pelo seu CMake.',
            },
          ],
        },
        {
          titulo: 'Roteiro para montar o projeto',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Separe biblioteca e executável',
                  texto: 'Lógica testável + `main.cpp` fino.',
                },
                {
                  titulo: 'Escreva o `CMakeLists.txt` raiz',
                  texto: 'Padrão, opções e subdiretórios.',
                },
                {
                  titulo: 'Defina alvos com `target_*`',
                  texto: 'Nada de variáveis globais de flags.',
                },
                { titulo: 'Ative avisos', texto: '`-Wall -Wextra -Wpedantic` (e `/W4` no MSVC).' },
                { titulo: 'Adicione testes com `ctest`', texto: 'Rodando a cada alteração.' },
                { titulo: 'Ignore `build/` no Git', texto: 'E registre os comandos no README.' },
                { titulo: 'Automatize no CI', texto: 'Compilar em Linux e Windows, com testes.' },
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
                'Saber configurar um projeto com CMake é **habilidade básica** em vagas de C++: quase toda biblioteca importante o usa. Um bom `CMakeLists.txt` é **curto, declarativo e baseado em alvos**. Projetos com **CI** (GitHub Actions, GitLab CI) que compilam em várias plataformas, rodam testes e sanitizers a cada *commit* são os mais confiáveis.',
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
                '**Build dentro do código-fonte** (`cmake .`): polui a árvore. Use `-B build`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Comandos globais** (`include_directories`, `add_definitions`, `link_libraries`): afetam tudo. Use `target_*`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`file(GLOB ...)` para listar fontes:** novos arquivos não são notados sem reconfigurar. Liste explicitamente.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Dependências sem versão fixa:** o build de hoje difere do de amanhã.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Misturar tipos de build** no mesmo diretório `build/`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Caminhos absolutos** do seu computador no `CMakeLists.txt`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer de versionar** `CMakeLists.txt` e arquivos de configuração (e versionar `build/`).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Flags de aviso não são enfeite:** compile com `-Wall -Wextra` e trate os avisos. Use `-Werror` **no CI** (e não no desenvolvimento local), para não quebrar builds com novas versões de compilador.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um projeto funcionava no computador do autor, e falhava em outra máquina com "arquivo de cabeçalho não encontrado". O `CMakeLists.txt` usava `include_directories("/home/autor/libs/xyz/include")`, um **caminho absoluto**. A correção foi declarar a dependência com `find_package`/`FetchContent` e ligar o alvo (`target_link_libraries(... xyz::xyz)`), levando os caminhos junto. **"Funciona na minha máquina" não é critério**: o CI numa máquina limpa é o juiz.',
            },
          ],
        },
        {
          titulo: 'Por dentro: geradores, cache e compilação incremental',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O CMake funciona em **duas fases**: **configuração** (lê os `CMakeLists.txt`, avalia opções e grava o **cache** `CMakeCache.txt`) e **geração** (produz o `build.ninja`, o Makefile ou o projeto do IDE). Depois, o **Ninja** ou o **Make** decidem o que recompilar comparando **datas dos arquivos e dependências de cabeçalhos**. Em projetos grandes, o tempo de compilação domina: ajudam **`ccache`** (cache de compilações), **cabeçalhos pré-compilados**, **declarações antecipadas** (*forward declarations*), **menos `#include` em cabeçalhos**, **unity builds** e, no futuro, **módulos C++20**. O **Bazel** e o **Meson** são alternativas ao CMake, com outras filosofias, mas o CMake tem o maior ecossistema.',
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
                ['CMake', 'descreve alvos; gera Make/Ninja/VS'],
                ['Alvos', 'add_executable, add_library, target_*'],
                ['Visibilidade', 'PRIVATE, PUBLIC, INTERFACE'],
                ['Build', 'cmake -S . -B build; cmake --build build'],
                ['Testes', 'ctest; GoogleTest via FetchContent'],
                ['Dependências', 'versões fixas, declaradas'],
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
                  'Para que serve o CMake?',
                  'descrever o projeto e gerar o sistema de compilação para cada plataforma',
                ],
                [
                  'O que significa PUBLIC em target_include_directories?',
                  'o alvo e quem o usar enxergam esse diretório',
                ],
                [
                  'Por que compilar fora do código-fonte?',
                  'para manter o repositório limpo e permitir várias configurações',
                ],
                [
                  'Por que fixar a versão das dependências?',
                  'para que a compilação seja reprodutível',
                ],
                [
                  'Por que separar biblioteca e executável?',
                  'para testar a lógica sem executar o programa',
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
                'Próxima aula: **C++ profissional: testes e sanitizers**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
