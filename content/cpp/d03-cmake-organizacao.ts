import { associar, completar, mc, montar, ordenar, prever } from '../fundamentos/montar';

export const cx18 = montar({
  id: 'cpp.m04.a03',
  titulo: 'C++ profissional: CMake e organização de projetos',
  objetivo: 'Organizar um projeto em headers e fontes e construí-lo com CMake e dependências.',
  pre: ['cpp.m04.a02'],
  min: 30,
  diag: mc(
    'Para que serve o CMake?',
    'Descrever o build e gerar os arquivos para o compilador do sistema',
    [
      ['Executar o programa em uma máquina virtual', 'Isso é outra tecnologia.'],
      ['Escrever o código-fonte automaticamente', 'Ele não escreve código.'],
    ],
    'Build multiplataforma.',
    0,
  ),
  simples: {
    titulo: 'Projetos de verdade',
    texto:
      '```\nprojeto/\n  CMakeLists.txt\n  include/loja/conta.hpp\n  src/conta.cpp\n  src/main.cpp\n  tests/conta_test.cpp\n```\n\n**CMakeLists.txt:**\n```\ncmake_minimum_required(VERSION 3.20)\nproject(Loja LANGUAGES CXX)\n\nset(CMAKE_CXX_STANDARD 20)\nset(CMAKE_CXX_STANDARD_REQUIRED ON)\n\nadd_library(loja src/conta.cpp)\ntarget_include_directories(loja PUBLIC include)\ntarget_compile_options(loja PRIVATE -Wall -Wextra)\n\nadd_executable(app src/main.cpp)\ntarget_link_libraries(app PRIVATE loja)\n```\n\n**Construir:**\n```\ncmake -S . -B build\ncmake --build build\n```\n\n- **Header (.hpp):** declarações; **fonte (.cpp):** definições.\n- `#pragma once` evita inclusão dupla.\n- **Alvos (targets):** bibliotecas e executáveis, com dependências claras.\n- **Dependências:** `find_package`, `FetchContent`, **vcpkg** ou **Conan**.\n- **Módulos (C++20)** substituem headers aos poucos.',
    essencial:
      'O CMake descreve o projeto em alvos e gera o build; headers declaram e fontes definem.',
    guiado:
      'Para organizar:\n1. Separe include, src e tests.\n2. Crie um alvo por biblioteca.\n3. Ative os avisos.\n4. Gerencie dependências.',
    tecnico:
      '**Compilação separada**: cada `.cpp` vira um objeto, e o **linker** une tudo; mudar um header recompila quem o inclui. A **ODR** (One Definition Rule) proíbe definições duplicadas. Use **forward declarations** para reduzir dependências. Builds **Debug** e **Release** (`-O2`) diferem; use `CMAKE_BUILD_TYPE`. **Ccache** e **Ninja** aceleram. **clang-tidy** e **clang-format** padronizam e verificam o código.',
  },
  analogia: {
    titulo: 'Planta e canteiro de obras',
    texto:
      'O CMakeLists é a planta que diz o que construir e em que ordem; o compilador é o canteiro que segue a planta.',
    limites: 'A planta é fixa; o CMake gera um canteiro diferente para cada sistema.',
  },
  demo: {
    titulo: 'Ordem de build',
    instrucoes: 'Equivale a resolver a ordem de dependências.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C++: target_link_libraries(app PRIVATE loja)\nconst deps = { app: ["loja"], loja: [] };\nfunction ordem(alvo, vis = []) { for (const d of deps[alvo]) ordem(d, vis); vis.push(alvo); return vis; }\nconsole.log(ordem("app"));',
    },
  },
  tecnica: {
    titulo: 'Peças do CMake',
    texto:
      '- project() e add_executable().\n- add_library().\n- target_link_libraries().\n- find_package().',
  },
  diagrama: {
    titulo: 'Do código ao programa',
    nos: [
      { forma: 'inicio', texto: 'cmake -S . -B build' },
      { forma: 'passo', texto: 'Compila cada .cpp em objeto' },
      { forma: 'passo', texto: 'Liga as bibliotecas' },
      { forma: 'fim', texto: 'Gera o executável' },
    ],
    descricao: 'Dois comandos constroem tudo.',
  },
  exemplo: {
    titulo: 'Alvos',
    codigo: {
      linguagem: 'cpp',
      fonte:
        'add_library(loja src/conta.cpp)\nadd_executable(app src/main.cpp)\ntarget_link_libraries(app PRIVATE loja)',
    },
    comentarios: [
      { linha: 1, texto: 'Biblioteca da loja.' },
      { linha: 2, texto: 'Executável.' },
      { linha: 3, texto: 'O app depende da biblioteca.' },
    ],
  },
  guiado: [
    prever(
      'O que o comando cmake --build build faz?',
      'cmake --build build',
      ['compila o projeto', 'constrói o projeto', 'faz o build'],
      'Executa a compilação gerada pelo CMake.',
      [],
      [],
      'cpp',
    ),
    mc(
      'Qual é a função do #pragma once?',
      'Evitar que o mesmo header seja incluído duas vezes',
      [
        ['Executar o código uma única vez por programa', 'Não executa código.'],
        ['Marcar uma função como a de entrada do programa', 'Isso é main.'],
      ],
      'Protege contra inclusão dupla.',
      0,
    ),
  ],
  indep: [
    prever(
      'Onde ficam as definições das funções, em geral?',
      'conta.hpp e conta.cpp',
      ['no arquivo .cpp', 'no .cpp', 'nos arquivos .cpp'],
      'O header declara; o .cpp define.',
      [],
      [],
      'cpp',
    ),
    mc(
      'Por que ativar -Wall -Wextra no projeto?',
      'Para encontrar problemas comuns ainda na compilação',
      [
        ['Para o executável rodar sempre mais rápido', 'Não afeta a velocidade.'],
        ['Para impedir o uso de bibliotecas externas', 'Não tem essa função.'],
      ],
      'Avisos são uma rede de proteção.',
      1,
    ),
  ],
  desafio: ordenar(
    'Ordene as etapas para construir um projeto com CMake.',
    [
      'Escrever o CMakeLists.txt com os alvos',
      'Configurar com cmake -S . -B build',
      'Compilar com cmake --build build',
      'Executar o programa gerado',
    ],
    'Descrever, configurar, compilar e executar.',
  ),
  rec: [
    associar(
      'Associe o comando ao efeito.',
      [
        ['add_library', 'Cria uma biblioteca'],
        ['add_executable', 'Cria um programa'],
        ['target_link_libraries', 'Declara dependências'],
        ['find_package', 'Procura dependências instaladas'],
      ],
      'CMake.',
    ),
    completar(
      'Complete a versão do padrão.',
      'set(CMAKE_CXX_STANDARD ___)',
      [{ aceitas: ['20'], feedback: 'Escolhe o C++20.' }],
      'Dois dígitos.',
      'cpp',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre header e arquivo de fonte.',
    modelo:
      'O header (.hpp) contém as declarações que outros arquivos incluem, e o arquivo de fonte (.cpp) contém as definições, que são compiladas uma vez e ligadas pelo linker.',
    rubrica: ['Descreveu o header', 'Descreveu o .cpp', 'Citou o linker'],
  },
  resumo: [
    'CMake descreve o build.',
    'Header declara, .cpp define.',
    'Alvos e dependências.',
    'Avisos sempre ligados.',
  ],
  cards: [
    ['Biblioteca?', 'add_library.'],
    ['Programa?', 'add_executable.'],
    ['Evita inclusão dupla?', '#pragma once.'],
    ['Padrão?', 'CMAKE_CXX_STANDARD.'],
  ],
  conexoes: {
    disciplinas: ['Engenharia de Software: build e CI.', 'Java: Maven.', 'C#: dotnet e NuGet.'],
    profissional: 'Projetos C++ reais dependem de um build bem organizado.',
  },
  extra: {
    contexto:
      'Projetos reais têm muitos arquivos, bibliotecas e testes. CMake descreve como compilar tudo de forma **portável**, e uma boa organização torna o projeto fácil de entender e crescer.',
    fundamentos:
      '**Estrutura típica**\n- `include/` (cabeçalhos públicos), `src/` (fontes), `tests/`, `CMakeLists.txt`, `.gitignore`, `README.md`.\n\n**CMake mínimo**\n`cmake_minimum_required(VERSION 3.20)`, `project(App LANGUAGES CXX)`, `set(CMAKE_CXX_STANDARD 20)`, `add_executable(app src/main.cpp src/conta.cpp)`, `target_include_directories(app PRIVATE include)`.\n- **Bibliotecas:** `add_library(nucleo ...)` + `target_link_libraries(app PRIVATE nucleo)`.\n- **Avisos:** `target_compile_options(app PRIVATE -Wall -Wextra)`.\n\n**Compilar fora da árvore (out-of-source):** `cmake -S . -B build` e `cmake --build build`. Apagar `build/` não afeta o código.\n- **Tipos de build:** `-DCMAKE_BUILD_TYPE=Debug` ou `Release`.\n\n**Cabeçalhos:** `#pragma once` ou include guards; inclua só o necessário; **declare** no `.hpp`, **defina** no `.cpp`.\n- Dependências externas: `FetchContent` ou gerenciadores (vcpkg, Conan).\n\n**Organização do código:** uma classe por par `.hpp/.cpp`, nomes de arquivos claros, namespaces para evitar colisões.\n\n**Automatize:** testes com `ctest`, integração contínua rodando build e testes a cada commit.',
    casos:
      '**Caso 1 — adicionar arquivo.**\nNovo `src/relatorio.cpp`? Inclua em `add_executable` (ou use uma biblioteca) e recompile.\n\n**Caso 2 — erro "undefined reference".**\nQuase sempre faltou listar o `.cpp` ou a biblioteca no CMake.\n\n**Caso 3 — Debug x Release.**\nDebug para depurar (sem otimização); Release para medir desempenho.',
  },
});
