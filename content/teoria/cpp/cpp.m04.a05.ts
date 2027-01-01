import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'cpp.m04.a05',
  resumo:
    'Projeto final em C++: gerenciador de tarefas de linha de comando, requisitos, arquitetura em camadas, classes Tarefa, Repositorio e Servico, STL, persistência em arquivo, tratamento de erros, CMake, testes, sanitizers, documentação, versionamento e roteiro de entrega.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Juntar tudo em um programa que você pode mostrar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O projeto final reúne o que o curso ensinou: **tipos e funções**, **classes com RAII**, **STL e lambdas**, **tratamento de erros**, **CMake**, **testes** e **sanitizers**. A proposta é construir um **gerenciador de tarefas de linha de comando** (`tarefas add`, `tarefas list`, `tarefas done`, `tarefas remove`), com os dados **salvos em arquivo**. É pequeno o bastante para terminar, e completo o bastante para entrar no **portfólio** (repositório no GitHub, README, testes e CI).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Fazer um projeto final é **montar um móvel com todas as ferramentas aprendidas**: você já sabe usar cada uma, mas só ao montar descobre **a ordem**, os encaixes que não fecham e a importância de medir duas vezes. O resultado é a prova de que você **sabe construir**, e não apenas **sabe a teoria**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Requisito', 'Critério de pronto'],
              linhas: [
                [
                  'Adicionar tarefa com título e prioridade (1 a 3)',
                  'aparece na listagem com um id único',
                ],
                ['Listar (todas, pendentes ou concluídas), ordenadas', 'ordem por prioridade e id'],
                ['Marcar como concluída', 'estado salvo'],
                ['Remover', 'id inexistente gera erro claro'],
                ['Persistir em arquivo', 'dados sobrevivem ao fechar o programa'],
                ['Entrada inválida não derruba o programa', 'mensagens úteis, código de saída ≠ 0'],
                ['Testes automatizados da lógica', '`ctest` verde, também com sanitizers'],
                ['Build com CMake e README', 'qualquer pessoa compila seguindo o README'],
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
          titulo: 'Arquitetura em camadas',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                '   main.cpp  (interface de linha de comando: lê argumentos, mostra resultados)\n      │  chama\n      ▼\n   Servico   (regras: validar título, prioridade; escolher ordem)\n      │  usa\n      ▼\n   Repositorio  (guarda e recupera Tarefas; esconde se é memória ou arquivo)\n      │  usa\n      ▼\n   Tarefa (dados + invariantes)           Armazenamento (arquivo de texto)',
              legenda:
                'Cada camada conhece **apenas a de baixo**. Assim, trocar o arquivo por um banco de dados altera só o repositório, e testar o serviço não exige arquivos.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Classe', 'Responsabilidade', 'Conceitos do curso'],
              linhas: [
                [
                  'Tarefa',
                  'id, título, prioridade, concluída; invariantes',
                  'classes, construtor valida, `const`',
                ],
                [
                  'Repositorio',
                  'guarda tarefas, busca por id',
                  '`std::vector`/`map`, algoritmos, exceções ou `expected`',
                ],
                ['Servico', 'regras e casos de uso', 'composição, tratamento de erros'],
                ['Armazenamento', 'ler/gravar arquivo', 'RAII (`ifstream`/`ofstream`), parsing'],
                ['main', 'interface com o usuário', '`argc/argv`, códigos de saída'],
              ],
            },
          ],
        },
        {
          titulo: 'Núcleo do código',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '// include/tarefas/tarefa.hpp\n#pragma once\n#include <stdexcept>\n#include <string>\n\nclass Tarefa {\npublic:\n    Tarefa(int id, std::string titulo, int prioridade = 2, bool concluida = false)\n        : id_(id), titulo_(std::move(titulo)), prioridade_(prioridade), concluida_(concluida) {\n        if (titulo_.empty()) throw std::invalid_argument("título vazio");\n        if (prioridade_ < 1 || prioridade_ > 3) throw std::invalid_argument("prioridade deve ser 1..3");\n    }\n    int id() const { return id_; }\n    const std::string& titulo() const { return titulo_; }\n    int prioridade() const { return prioridade_; }\n    bool concluida() const { return concluida_; }\n    void concluir() { concluida_ = true; }\nprivate:\n    int id_;\n    std::string titulo_;\n    int prioridade_;\n    bool concluida_;\n};\n\n// include/tarefas/repositorio.hpp\n#pragma once\n#include <optional>\n#include <vector>\n#include "tarefa.hpp"\n\nclass Repositorio {\npublic:\n    const Tarefa& adicionar(std::string titulo, int prioridade) {\n        tarefas_.emplace_back(proximo_id_++, std::move(titulo), prioridade);\n        return tarefas_.back();\n    }\n    bool concluir(int id) {\n        if (auto* t = buscar(id)) { t->concluir(); return true; }\n        return false;\n    }\n    bool remover(int id) {\n        auto it = std::remove_if(tarefas_.begin(), tarefas_.end(), [id](const Tarefa& t) { return t.id() == id; });\n        bool achou = it != tarefas_.end();\n        tarefas_.erase(it, tarefas_.end());\n        return achou;\n    }\n    std::vector<Tarefa> listar(bool so_pendentes) const {\n        std::vector<Tarefa> r;\n        for (const auto& t : tarefas_) if (!so_pendentes || !t.concluida()) r.push_back(t);\n        std::sort(r.begin(), r.end(), [](const Tarefa& a, const Tarefa& b) {\n            return a.prioridade() != b.prioridade() ? a.prioridade() < b.prioridade() : a.id() < b.id();\n        });\n        return r;\n    }\n    std::size_t tamanho() const { return tarefas_.size(); }\nprivate:\n    Tarefa* buscar(int id) {\n        for (auto& t : tarefas_) if (t.id() == id) return &t;\n        return nullptr;\n    }\n    std::vector<Tarefa> tarefas_;\n    int proximo_id_ = 1;\n};',
              legenda:
                'Esqueleto **didático** (falta `#include <algorithm>` e `<string>` no repositório, e a persistência). Note: a prioridade 1 é a **mais urgente**. O `buscar` devolve ponteiro **não proprietário** (nulo = não achou). Não compilado neste ambiente: o primeiro passo do projeto é **compilar e corrigir**.',
            },
          ],
        },
        {
          titulo: 'Persistência em arquivo',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                "// formato: um registro por linha, campos separados por TAB:\n//   id \\t prioridade \\t concluida(0/1) \\t título\n// Exemplo:  1\\t2\\t0\\tEstudar C++\n\nvoid salvar(const std::string& caminho, const std::vector<Tarefa>& ts) {\n    std::ofstream out(caminho, std::ios::trunc);                 // RAII: fecha sozinho\n    if (!out) throw std::runtime_error(\"não foi possível gravar em \" + caminho);\n    for (const auto& t : ts)\n        out << t.id() << '\\t' << t.prioridade() << '\\t' << t.concluida() << '\\t' << t.titulo() << '\\n';\n}",
              legenda:
                'Títulos **não podem conter TAB ou quebra de linha**: valide na entrada (ou use um formato com escape, como JSON). Para evitar arquivos corrompidos em falhas, **grave num arquivo temporário e renomeie** no fim.',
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
          titulo: 'Plano de entrega em etapas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Etapa', 'Entrega', 'Verificação'],
              linhas: [
                [
                  '1. Esqueleto',
                  'pastas, CMake, `main` que imprime "ok"',
                  '`cmake --build` compila',
                ],
                ['2. Tarefa e testes', 'classe `Tarefa` + 5 testes', '`ctest` verde'],
                [
                  '3. Repositório',
                  'adicionar, concluir, remover, listar + testes',
                  'testes de limites (id inexistente, lista vazia)',
                ],
                [
                  '4. Interface',
                  '`argc/argv` para os comandos',
                  'ajuda (`--help`) e mensagens de erro',
                ],
                [
                  '5. Persistência',
                  'salvar/carregar arquivo',
                  'teste de ida e volta (gravar → ler → igual)',
                ],
                ['6. Qualidade', 'sanitizers, `clang-tidy`, `-Wall -Wextra`', 'zero avisos'],
                ['7. Entrega', 'README, CI, *tag* v1.0', 'outra pessoa compila e roda'],
                [
                  '8. Extras (opcionais)',
                  'datas de vencimento, busca por texto, JSON, cores no terminal',
                  'um por vez, com testes',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Interface de linha de comando (esboço)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                'int main(int argc, char** argv) {\n    std::vector<std::string> args(argv + 1, argv + argc);\n    if (args.empty() || args[0] == "--help") { imprimir_ajuda(); return 0; }\n\n    try {\n        Repositorio repo = carregar(caminho_padrao());\n        const std::string& cmd = args[0];\n        if (cmd == "add" && args.size() >= 2) {\n            int prio = args.size() >= 3 ? std::stoi(args[2]) : 2;\n            const auto& t = repo.adicionar(args[1], prio);\n            std::cout << "criada #" << t.id() << "\\n";\n        } else if (cmd == "list") {\n            for (const auto& t : repo.listar(false))\n                std::cout << (t.concluida() ? "[x] " : "[ ] ") << t.id() << " (p" << t.prioridade() << ") " << t.titulo() << "\\n";\n        } else if (cmd == "done" && args.size() == 2) {\n            if (!repo.concluir(std::stoi(args[1]))) { std::cerr << "id não encontrado\\n"; return 2; }\n        } else {\n            std::cerr << "comando inválido\\n"; imprimir_ajuda(); return 1;\n        }\n        salvar(caminho_padrao(), repo.listar(false));\n    } catch (const std::exception& e) {\n        std::cerr << "erro: " << e.what() << "\\n";\n        return 1;\n    }\n}',
              legenda:
                'Convenção de saída: **0** = sucesso, **diferente de 0** = erro (útil em scripts). `std::stoi` lança exceção com entrada inválida: o `catch` converte em mensagem. Esboço, não compilado aqui.',
            },
          ],
        },
        {
          titulo: 'Testes mínimos do projeto',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Teste', 'Garante'],
              linhas: [
                ['título vazio lança `invalid_argument`', 'invariante da `Tarefa`'],
                ['prioridade 0 e 4 lançam', 'faixa de valores'],
                ['`listar` ordena por prioridade e depois por id', 'regra de negócio'],
                ['`concluir` com id inexistente devolve `false`', 'erro tratado'],
                ['`remover` reduz o tamanho em 1', 'efeito correto'],
                ['gravar e carregar preserva todos os campos', 'persistência'],
                ['arquivo corrompido (linha incompleta) gera erro claro', 'robustez'],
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
                'Um projeto como este, **no GitHub**, com **README, testes, CI e sanitizers**, mostra a recrutadores que você domina o **ciclo completo**: pensar a arquitetura, escrever C++ moderno, testar e entregar. Um bom README tem: **o que faz**, **como compilar e rodar**, **exemplos de uso**, **como testar** e **decisões de projeto** (por que `vector` e não `map`; por que arquivo de texto).',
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
          titulo: 'Armadilhas do projeto',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Escopo gigante:** tentar fazer interface gráfica, banco de dados e nuvem de uma vez. Termine a versão simples primeiro.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Tudo em `main.cpp`:** impossível de testar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Sem testes até o fim:** os defeitos se acumulam. Escreva os testes **junto** com cada etapa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Formato de arquivo sem validação:** um arquivo editado à mão derruba o programa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Gravar direto no arquivo final:** uma falha no meio deixa dados corrompidos. Use arquivo temporário e renomeie.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ids reaproveitados** após remover: use um contador crescente (e salve o próximo id).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ignorar os sanitizers até a "entrega":** corrija a cada etapa.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Código copiado sem entender** (de tutoriais ou de IA) é um risco no portfólio. Use ferramentas e referências, mas **seja capaz de explicar cada linha** numa entrevista.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um candidato mostrou um gerenciador de tarefas em C++ em uma entrevista. O que mais impressionou **não foi a quantidade de recursos**: foi o **README claro**, os **testes passando no CI**, o uso de `-fsanitize` e uma seção "decisões e limitações" admitindo o que **não** fazia (sem concorrência, sem criptografia dos dados). Mostrar **julgamento e honestidade técnica** vale mais do que um projeto grande e frágil.',
            },
          ],
        },
        {
          titulo: 'Por dentro: para onde crescer depois do projeto',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Extensões naturais, com objetivos de aprendizado diferentes: **JSON** (`nlohmann::json`) para o armazenamento e interoperabilidade; **SQLite** (biblioteca em C) para persistência real com SQL, usando RAII para as conexões; **CLI11** ou **cxxopts** para argumentos; **fmt** (e `std::format`, C++20) para formatação; **datas** com `<chrono>`; **servidor HTTP** (cpp-httplib, Boost.Beast, Crow) expondo a lógica como API; **interface gráfica** (Qt, Dear ImGui); e **concorrência** (sincronização de acesso, tarefas assíncronas). Cada extensão ensina a **integrar bibliotecas externas** (gerenciadores de pacotes, CMake) e a manter a arquitetura em camadas: se a lógica está no `Servico`, trocar a interface (CLI → web → GUI) não mexe nas regras. Para aprofundar a linguagem, leia as **C++ Core Guidelines**, estude **Effective Modern C++** (Meyers) e acompanhe as novidades do padrão (C++23 e C++26).',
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
                ['Arquitetura', 'interface → serviço → repositório → tarefa'],
                ['Persistência', 'arquivo de texto com RAII; gravar e renomear'],
                ['Erros', 'exceções na entrada; códigos de saída'],
                ['Qualidade', 'CMake, testes, sanitizers, CI'],
                ['Entrega', 'README, tag v1.0'],
                ['Escopo', 'pequeno e completo antes de crescer'],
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
                  'Por que separar a lógica da interface?',
                  'para testar e trocar a interface sem alterar as regras',
                ],
                [
                  'Como evitar corromper o arquivo ao gravar?',
                  'gravando em arquivo temporário e renomeando ao final',
                ],
                [
                  'O que um bom README deve ter?',
                  'o que faz, como compilar e rodar, exemplos, como testar e decisões de projeto',
                ],
                [
                  'Por que rodar sanitizers durante o projeto?',
                  'para pegar erros de memória e de comportamento indefinido o quanto antes',
                ],
                [
                  'Qual o primeiro passo ao receber o esqueleto de código?',
                  'compilar, corrigir os erros e escrever os testes',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Parabéns e próximos passos',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Você concluiu a teoria de **C++**, dos fundamentos ao projeto profissional.',
                'Monte o gerenciador de tarefas em etapas, com testes e sanitizers desde o começo, e publique no GitHub com um README claro.',
                'Próximo passo natural: **Infraestrutura**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
