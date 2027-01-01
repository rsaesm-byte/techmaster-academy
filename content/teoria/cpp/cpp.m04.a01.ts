import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'cpp.m04.a01',
  resumo:
    'C++ exceções e tratamento de erros: try, catch, throw, hierarquia std::exception, captura por referência constante, noexcept, desempilhamento, garantias de segurança de exceções, optional, expected do C++23, códigos de erro, erros lógicos e de execução, e quando usar cada abordagem.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Falhas fazem parte do programa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Arquivos somem, redes caem, usuários digitam bobagens. Um programa profissional **detecta, comunica e trata** essas falhas sem corromper dados nem travar. O C++ oferece várias formas: **exceções** (`throw`/`try`/`catch`), **valores de retorno** que carregam o erro (`std::optional`, `std::expected`, códigos de erro) e **verificações de programação** (`assert`). Escolher a forma certa depende de **quão excepcional** é a falha e de **quem** deve tratá-la.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Uma **exceção** é um **alarme de incêndio**: interrompe tudo, evacua o prédio na ordem certa (desempilhamento, destrutores) e só para quando alguém com autoridade (o `catch`) assume. Um **retorno de erro** é um **recado na mesa**: o chamador precisa ler e decidir. O alarme é ótimo para emergências raras; para o dia a dia, o recado é mais direto.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Abordagem', 'Como funciona', 'Bom para', 'Custo/risco'],
              linhas: [
                [
                  'Exceção',
                  '`throw` e `catch`',
                  'falhas **raras**, que o chamador imediato não sabe tratar',
                  'custo alto só **quando lança**; fluxo menos visível',
                ],
                [
                  '`optional<T>`',
                  'valor ou "nada"',
                  '"pode não existir" (busca sem resultado)',
                  'não diz **por quê**',
                ],
                [
                  '`expected<T,E>` (C++23)',
                  'valor ou erro tipado',
                  'falhas **esperadas** (leitura, validação)',
                  'exige tratar no chamador',
                ],
                [
                  'Código de erro / `std::error_code`',
                  'retorno numérico ou objeto',
                  'código sem exceções, interfaces com C e sistema',
                  'fácil de **ignorar**',
                ],
                [
                  '`assert`',
                  'verificação em desenvolvimento',
                  '**bugs** (pré-condições que nunca deveriam falhar)',
                  'desligado em `-DNDEBUG`',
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
          titulo: 'try, throw, catch',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <iostream>\n#include <stdexcept>\n#include <string>\n\ndouble dividir(double a, double b) {\n    if (b == 0.0) throw std::invalid_argument("divisor zero");\n    return a / b;\n}\n\nint main() {\n    try {\n        std::cout << dividir(10, 4) << "\\n";      // 2.5\n        std::cout << dividir(1, 0) << "\\n";       // lança: o resto do bloco try é pulado\n    } catch (const std::invalid_argument& e) {     // por REFERÊNCIA CONSTANTE\n        std::cerr << "argumento inválido: " << e.what() << "\\n";\n    } catch (const std::exception& e) {            // qualquer exceção padrão\n        std::cerr << "erro: " << e.what() << "\\n";\n    } catch (...) {                                // qualquer outra coisa (último recurso)\n        std::cerr << "erro desconhecido\\n";\n    }\n}',
              legenda:
                'Saída: `2.5` e depois `argumento inválido: divisor zero`. Os `catch` são testados **na ordem**: coloque os mais específicos primeiro. Exemplo não compilado neste ambiente.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Exceção padrão', 'Quando'],
              linhas: [
                ['std::invalid_argument', 'argumento com valor inadequado'],
                ['std::out_of_range', 'índice ou chave fora da faixa (`at()`)'],
                ['std::runtime_error', 'erro detectado só na execução (arquivo, rede)'],
                ['std::logic_error', 'erro de lógica do programador'],
                ['std::bad_alloc', 'falta de memória'],
                ['std::exception', 'base de todas: `what()` devolve a mensagem'],
              ],
            },
          ],
        },
        {
          titulo: 'Exceções próprias e noexcept',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                'class ErroDeConfiguracao : public std::runtime_error {\npublic:\n    ErroDeConfiguracao(const std::string& chave, const std::string& motivo)\n        : std::runtime_error("configuração \'" + chave + "\': " + motivo), chave_(chave) {}\n    const std::string& chave() const { return chave_; }\nprivate:\n    std::string chave_;\n};\n\nvoid carregar() {\n    throw ErroDeConfiguracao("porta", "valor fora de 1..65535");\n}\n\nvoid trocar(int& a, int& b) noexcept {          // promete não lançar\n    int t = a; a = b; b = t;\n}',
              legenda:
                'Derive de `std::exception` (ou subclasses) para que `catch (const std::exception&)` funcione. **`noexcept`** permite otimizações; se uma exceção escapar, o programa **termina** (`std::terminate`).',
            },
          ],
        },
        {
          titulo: 'Garantias de segurança de exceções',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Garantia', 'Promete', 'Exemplo'],
              linhas: [
                ['Sem lançamento (`nothrow`)', 'nunca falha', '`swap`, destrutores, movimentos'],
                [
                  '**Forte**',
                  '"tudo ou nada": se falhar, o estado volta ao de antes',
                  '`vector::push_back` (com movimento `noexcept`)',
                ],
                [
                  '**Básica**',
                  'nada vaza e invariantes se mantêm, mas o estado pode ter mudado',
                  'maioria das operações',
                ],
                ['Nenhuma', 'pode vazar ou corromper', '**evite**'],
              ],
              legenda:
                'O **RAII** é o que torna as garantias possíveis: destrutores liberam recursos durante o desempilhamento.',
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
          titulo: 'Erros esperados com optional e expected',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <charconv>\n#include <optional>\n#include <string_view>\n\nstd::optional<int> para_inteiro(std::string_view s) {\n    int valor{};\n    auto [fim, ec] = std::from_chars(s.data(), s.data() + s.size(), valor);\n    if (ec != std::errc{} || fim != s.data() + s.size()) return std::nullopt;   // não é um inteiro completo\n    return valor;\n}\n\n// uso:\nif (auto n = para_inteiro("42")) { /* *n == 42 */ }\nif (!para_inteiro("42abc")) { /* inválido */ }\nif (!para_inteiro(""))      { /* inválido */ }',
              legenda:
                '`std::from_chars` **não lança** e não aloca, ideal para entrada de usuário (a alternativa `std::stoi` lança exceções). Exemplo não compilado aqui.',
            },
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <expected>          // C++23\n#include <string>\n\nenum class Erro { Vazio, FormatoInvalido, ForaDaFaixa };\n\nstd::expected<int, Erro> ler_porta(const std::string& s) {\n    if (s.empty()) return std::unexpected(Erro::Vazio);\n    int p{};\n    try { p = std::stoi(s); } catch (...) { return std::unexpected(Erro::FormatoInvalido); }\n    if (p < 1 || p > 65535) return std::unexpected(Erro::ForaDaFaixa);\n    return p;\n}\n\n// uso:  if (auto r = ler_porta("8080")) { usa(*r); } else { trata(r.error()); }',
              legenda:
                '`expected<T, E>` carrega **o valor ou o erro**, com tipo. Em compiladores sem C++23, há bibliotecas equivalentes (`tl::expected`, `boost::outcome`). Exemplo não compilado aqui.',
            },
          ],
        },
        {
          titulo: 'Relançando e adicionando contexto',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                'void processar_arquivo(const std::string& caminho) {\n    try {\n        abrir_e_ler(caminho);\n    } catch (const std::exception& e) {\n        throw std::runtime_error("falha ao processar \'" + caminho + "\': " + e.what());   // adiciona contexto\n    }\n}\n\ntry { /* ... */ } catch (const std::exception& e) {\n    registrar(e.what());\n    throw;                     // RELANÇA a mesma exceção (preserva o tipo original)\n}',
              legenda:
                'Use `throw;` (sem argumento) para relançar sem **fatiar** o objeto. Adicionar **contexto** na camada que o conhece torna as mensagens úteis para quem investiga.',
            },
          ],
        },
        {
          titulo: 'Roteiro para tratar erros bem',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Classifique a falha',
                  texto:
                    'É um **bug** (assert), algo **esperado** (expected/optional) ou **excepcional** (exceção)?',
                },
                {
                  titulo: 'Falhe cedo e claro',
                  texto: 'Valide na borda; mensagem com o que, onde e por quê.',
                },
                {
                  titulo: 'Trate onde há o que fazer',
                  texto: 'Quem tem contexto para recuperar ou informar o usuário.',
                },
                { titulo: 'Use RAII', texto: 'Nenhum recurso depende de lembrar de limpar.' },
                {
                  titulo: 'Marque `noexcept` onde cabe',
                  texto: 'Destrutores, movimentos, `swap`.',
                },
                {
                  titulo: 'Registre (log) sem vazar segredos',
                  texto: 'Nada de senhas ou dados pessoais na mensagem.',
                },
                {
                  titulo: 'Teste os caminhos de erro',
                  texto: 'Cada tipo de falha deve ter um teste.',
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
                'Como o programa se comporta **quando algo dá errado** diferencia código amador de profissional. Em serviços, uma falha mal tratada vira **indisponibilidade**; em dados, **corrupção**. Equipes definem **políticas de erro** (por exemplo: exceções para falhas inesperadas; `expected` na camada de entrada; `assert` para invariantes) e as documentam. Em **jogos, sistemas embarcados e finanças de baixa latência**, é comum compilar com `-fno-exceptions` e usar códigos de erro; em **aplicações de negócio**, as exceções costumam simplificar o código.',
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
                '**Capturar por valor:** `catch (std::exception e)` fatia a exceção. Use `const&`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**`catch (...) {}` vazio:** engole o erro e esconde o problema.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Lançar exceção em destrutor:** durante o desempilhamento, termina o programa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar exceções para o fluxo normal** (sair de um laço, "não encontrado" comum): lento e confuso. Use retorno.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`throw` de tipos que não são exceções** (`throw 42;`, `throw "erro"`): ninguém sabe capturar corretamente.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer de tratar `expected`/`optional`:** acessar `*r` sem verificar é comportamento indefinido.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Mensagens vagas** ("erro"): inclua dado e contexto (sem informações sensíveis).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**`noexcept` é uma promessa:** se algo dentro puder lançar (alocar memória, por exemplo) e você marcar `noexcept`, qualquer falha **encerra** o programa. Use onde de fato for garantido.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um programa de importação lia 100 mil linhas e, ao encontrar **uma** linha malformada, lançava uma exceção que **abortava a importação inteira** sem salvar nada. O erro não era excepcional: **dados sujos são esperados**. A correção foi usar `expected` por linha: as válidas eram gravadas e as inválidas, **registradas em um relatório de rejeições**. Resultado: 99,8% importado e uma lista clara do que consertar. A escolha do mecanismo vem do **significado** da falha.',
            },
          ],
        },
        {
          titulo: 'Por dentro: como as exceções são implementadas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Nos compiladores comuns, as exceções usam o modelo de **custo zero no caminho normal**: não há verificações extras quando nada é lançado; em vez disso, o compilador gera **tabelas** que descrevem, para cada ponto do código, **quais destrutores** rodar e **qual `catch`** procurar. Ao lançar, o *runtime* consulta essas tabelas (o que é **lento**, na casa de microssegundos) e desempilha. Por isso lançar é caro, e capturar no fluxo normal é má ideia. O custo pago por antecipação é **tamanho do binário**. O C++23 trouxe `std::expected` e o C++ propõe **exceções determinísticas** (proposta "static exceptions"), buscando custo previsível para sistemas de tempo real. O **`std::stacktrace`** (C++23) permite registrar a pilha de chamadas ao capturar um erro.',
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
                ['try/catch', 'capture por const&; específicos primeiro'],
                ['Hierarquia', 'std::exception e derivadas'],
                ['noexcept', 'promessa; destrutores e movimentos'],
                ['Garantias', 'nothrow, forte, básica'],
                ['Alternativas', 'optional, expected, códigos, assert'],
                ['RAII', 'base da segurança com exceções'],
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
                  'Como capturar uma exceção corretamente?',
                  'por referência constante, com os tipos mais específicos primeiro',
                ],
                [
                  'O que faz throw; sem argumento?',
                  'relança a exceção atual preservando o tipo original',
                ],
                [
                  'Quando usar std::expected em vez de exceção?',
                  'para falhas esperadas, que o chamador imediato deve tratar',
                ],
                [
                  'Por que não lançar exceções em destrutores?',
                  'porque, durante o desempilhamento, isso termina o programa',
                ],
                [
                  'Qual a diferença entre assert e exceção?',
                  'assert detecta bugs em desenvolvimento; exceção trata falhas em execução',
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
                'Próxima aula: **C++ profissional: concorrência**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
