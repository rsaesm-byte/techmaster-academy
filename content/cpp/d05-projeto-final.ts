import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cx20 = montar({
  id: 'cpp.m04.a05',
  titulo: 'Projeto final: gerenciador de tarefas em C++',
  objetivo:
    'Planejar e entregar uma aplicação de linha de comando com classes, STL, testes, CMake e boas práticas.',
  pre: ['cpp.m04.a04'],
  min: 45,
  diag: mc(
    'Qual é a melhor ordem para começar o projeto?',
    'Definir o domínio e as regras, escrever os testes e só então a interface',
    [
      ['Criar primeiro o menu e deixar as regras para o fim', 'Regras guiam o resto.'],
      ['Escrever tudo em um único arquivo main.cpp gigante', 'Dificulta testes e manutenção.'],
    ],
    'Domínio, testes e interface.',
    0,
  ),
  simples: {
    titulo: 'Juntando tudo',
    texto:
      '**Projeto:** um **gerenciador de tarefas** de linha de comando, com persistência em arquivo.\n\n1. **Domínio:** `Tarefa` (id, título, status, prioridade) e `GerenciadorDeTarefas`, com `std::vector<Tarefa>`.\n2. **Regras:** título obrigatório; só se conclui uma tarefa aberta; ids únicos.\n3. **Erros:** exceções para o inesperado e `std::optional` para buscas.\n4. **STL e lambdas:** `std::find_if`, `std::sort` por prioridade, `std::count_if`.\n5. **Recursos:** RAII para o arquivo e ponteiros inteligentes quando necessário.\n6. **Persistência:** salvar e ler um arquivo de texto ou JSON.\n7. **CLI:** comandos `adicionar`, `listar`, `concluir`, `remover`.\n8. **Build e testes:** CMake com GoogleTest e CTest.\n9. **Qualidade:** `-Wall -Wextra`, clang-tidy e sanitizers na CI.\n10. **Documentação:** README com como compilar, testar e usar.\n\n**Entrega esperada:** repositório limpo, testes verdes, sem avisos e sem erros de sanitizers.',
    essencial: 'Domínio, STL, RAII, testes e CMake formam um projeto completo e moderno.',
    guiado:
      'Roteiro:\n1. Modele o domínio.\n2. Escreva regras e testes.\n3. Adicione a CLI e a persistência.\n4. Rode sanitizers e documente.',
    tecnico:
      'Aplique a **Regra do Zero** e prefira valores a ponteiros. Separe a **lógica** da **entrada e saída** para testar sem terminal. Use **`std::filesystem`** para caminhos e **`std::format`** (C++20) para textos. Trate **entrada inválida** do usuário. Considere uma **biblioteca** (`add_library`) com o domínio e um executável fino. Revise com **Pull Requests** e CI.',
  },
  analogia: {
    titulo: 'Obra com planta',
    texto:
      'Primeiro a planta (domínio), depois a fundação (regras e testes), as paredes (STL e RAII) e o acabamento (CLI, documentação e CI).',
    limites: 'Uma obra tem fim; o software evolui, e os testes protegem as mudanças.',
  },
  demo: {
    titulo: 'Priorizando tarefas',
    instrucoes: 'Equivale a ordenar por prioridade, como o sort com lambda.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C++: std::sort com lambda\nconst peso = { ALTA: 3, MEDIA: 2, BAIXA: 1 };\nconst fila = [{ id: 1, p: "BAIXA" }, { id: 2, p: "ALTA" }, { id: 3, p: "MEDIA" }];\nconsole.log(fila.sort((a, b) => peso[b.p] - peso[a.p]).map((t) => t.id));',
    },
  },
  tecnica: {
    titulo: 'Entrega',
    texto:
      '- Domínio e regras testados.\n- Build com CMake.\n- Sem avisos nem erros de sanitizers.\n- README e CI.',
  },
  diagrama: {
    titulo: 'Do plano ao programa',
    nos: [
      { forma: 'inicio', texto: 'Modelar o domínio' },
      { forma: 'passo', texto: 'Regras e testes' },
      { forma: 'passo', texto: 'CLI e persistência' },
      { forma: 'fim', texto: 'Sanitizers, README e CI' },
    ],
    descricao: 'Cada etapa apoia a seguinte.',
  },
  exemplo: {
    titulo: 'Regra de conclusão',
    codigo: {
      linguagem: 'cpp',
      fonte:
        'void concluir(int id) {\n    auto it = std::find_if(tarefas_.begin(), tarefas_.end(),\n        [id](const Tarefa& t) { return t.id == id; });\n    if (it == tarefas_.end()) throw std::out_of_range("id inexistente");\n    it->concluir();\n}',
    },
    comentarios: [
      { linha: 2, texto: 'Busca a tarefa com lambda.' },
      { linha: 4, texto: 'Lança se não existir.' },
      { linha: 5, texto: 'Delega a regra à tarefa.' },
    ],
  },
  guiado: [
    prever(
      'O que acontece ao concluir um id que não existe?',
      'gerenciador.concluir(999);',
      ['lança out_of_range', 'exceção', 'out_of_range'],
      'A busca não acha e lança a exceção.',
      [],
      [],
      'cpp',
    ),
    mc(
      'Por que separar a lógica da entrada e saída?',
      'Para poder testar a lógica sem depender do terminal',
      [
        ['Para o programa compilar em menos tempo sempre', 'Não é o objetivo.'],
        ['Para evitar que o programa use classes', 'Classes continuam.'],
      ],
      'Lógica pura é testável.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual algoritmo da STL acha o primeiro elemento que atende a uma condição?',
      'std::find_if(...)',
      ['find_if', 'std::find_if'],
      'find_if recebe um predicado.',
      [],
      [],
      'cpp',
    ),
    mc(
      'Para que serve o README do projeto?',
      'Explicar como compilar, testar e usar o programa',
      [
        ['Guardar senhas e chaves de acesso do projeto', 'Segredos não vão no README.'],
        ['Substituir os testes automatizados do projeto', 'Não substitui testes.'],
      ],
      'Porta de entrada do repositório.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva resumoTarefas(tarefas): cada tarefa tem status "aberta" ou "concluida"; devolva {abertas, concluidas} com as contagens.',
    'function resumoTarefas(tarefas) {\n  // seu código aqui\n}',
    'function resumoTarefas(tarefas) {\n  let abertas = 0, concluidas = 0;\n  for (const t of tarefas) { if (t.status === "concluida") concluidas++; else abertas++; }\n  return { abertas, concluidas };\n}',
    'resumoTarefas',
    [
      {
        argumentos: [[{ status: 'aberta' }, { status: 'concluida' }, { status: 'aberta' }]],
        esperado: { abertas: 2, concluidas: 1 },
      },
      { argumentos: [[]], esperado: { abertas: 0, concluidas: 0 } },
      { argumentos: [[{ status: 'concluida' }]], esperado: { abertas: 0, concluidas: 1 } },
    ],
    ['Use dois contadores.', 'Devolva o objeto com as duas chaves.'],
    'É o count_if da STL aplicado duas vezes.',
  ),
  rec: [
    associar(
      'Associe a etapa ao objetivo.',
      [
        ['Domínio', 'Modelar entidades e regras'],
        ['Testes', 'Proteger contra regressões'],
        ['Sanitizers', 'Achar bugs de memória e UB'],
        ['CI', 'Verificar a cada mudança'],
      ],
      'Etapas do projeto.',
    ),
    completar(
      'Complete o enum.',
      'enum class Status { Aberta, ___ };',
      [{ aceitas: ['Concluida'], feedback: 'Estado final da tarefa.' }],
      'Completa o ciclo.',
      'cpp',
    ),
  ],
  explique: {
    enunciado: 'Resuma como construir o gerenciador de tarefas.',
    modelo:
      'Modelo o domínio com classes e regras, uso a STL e lambdas, trato erros com exceções e optional, garanto recursos com RAII, escrevo testes com GoogleTest, construo com CMake, rodo sanitizers e documento no README com CI.',
    rubrica: ['Citou domínio e STL', 'Citou RAII e testes', 'Citou CMake, sanitizers e CI'],
  },
  resumo: [
    'Domínio e regras primeiro.',
    'Testes protegem a evolução.',
    'STL, RAII e CMake organizam o projeto.',
    'Sanitizers, README e CI fecham a entrega.',
  ],
  cards: [
    ['Primeiro passo?', 'Modelar o domínio.'],
    ['Buscar?', 'find_if.'],
    ['Memória?', 'RAII.'],
    ['Build?', 'CMake.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: arquitetura, testes e CI.',
      'Estruturas de Dados: contêineres.',
      'Sistemas Operacionais: arquivos e processos.',
    ],
    profissional:
      'Um projeto em C++ completo, testado e documentado é um excelente item de portfólio.',
  },
  extra: {
    contexto:
      'O projeto final reúne tudo: classes, RAII, STL, exceções, arquivos, CMake e testes em um programa completo. Projetos pequenos e **bem acabados** são o melhor portfólio.',
    fundamentos:
      '**Objetivo:** gerenciador de tarefas em linha de comando (adicionar, listar, concluir, remover, salvar em arquivo).\n\n**Planejamento (de dentro para fora)**\n1. **Modelo:** `Tarefa` (id, título, concluída, prazo) com invariantes (título não vazio).\n2. **Lógica:** `GerenciadorTarefas` com `std::vector<Tarefa>` ou `std::map<int, Tarefa>`; métodos `adicionar`, `concluir`, `remover`, `listar`.\n3. **Persistência:** ler/gravar arquivo (texto simples, CSV ou JSON) com tratamento de erro e RAII.\n4. **Interface:** `main` com menu e leitura validada.\n5. **Testes:** cada método do gerenciador, incluindo erros.\n6. **Build:** CMake, avisos ligados, sanitizers.\n\n**Boas práticas**\n- Separe **lógica** (testável) de **entrada/saída**.\n- `const` e referências onde couber; sem `new/delete` diretos.\n- Mensagens de erro claras; entradas inválidas não derrubam o programa.\n- Commits pequenos e README com instruções de build.\n\n**Extensões:** prioridades, busca/filtro com lambdas, ordenação com `std::ranges`, categorias com `enum class`, testes de arquivo corrompido.\n\n**Pronto quando:** compila sem avisos, testes passam, sanitizers limpos e outra pessoa consegue rodar seguindo o README.',
    casos:
      '**Caso 1 — fluxo.**\nAdicionar → listar → concluir → salvar → reabrir o programa e ver os dados.\n\n**Caso 2 — arquivo corrompido.**\nLinha inválida no arquivo: o carregador avisa a linha e segue, sem travar.\n\n**Caso 3 — evolução.**\nPara outro formato de saída (JSON), só a camada de persistência muda, graças à separação de responsabilidades.',
  },
});
