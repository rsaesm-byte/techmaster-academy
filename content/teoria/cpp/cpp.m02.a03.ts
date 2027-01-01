import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'cpp.m02.a03',
  resumo:
    'C++ RAII e memória dinâmica: aquisição de recursos na inicialização, destrutores como limpeza, regra dos três, cinco e zero, cópia rasa e profunda, unique_ptr, make_unique, lock_guard, arquivos, segurança diante de exceções e propriedade de recursos.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Quem abre, fecha: automaticamente',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**RAII** (*Resource Acquisition Is Initialization*) é a ideia mais importante do C++ moderno: **todo recurso** (memória, arquivo, trava, conexão) é **possuído por um objeto**. O recurso é adquirido no **construtor** e liberado no **destrutor**; como o destrutor roda **automaticamente** ao fim do escopo (inclusive quando ocorre uma exceção), o recurso **nunca vaza**. Você não precisa lembrar de chamar `delete`, `close` ou `unlock`.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É a **luz que apaga sozinha ao sair do cômodo** (sensor de presença): você não precisa lembrar de desligar, e mesmo que saia correndo (exceção), ela apaga. Compare com o interruptor manual (`new`/`delete`): basta um esquecimento para a luz ficar acesa a noite toda.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Recurso', 'Objeto RAII da biblioteca padrão', 'Liberação automática de'],
              linhas: [
                [
                  'Memória dinâmica',
                  '`std::unique_ptr`, `std::shared_ptr`, `std::vector`, `std::string`',
                  '`delete`',
                ],
                ['Arquivo', '`std::ifstream`, `std::ofstream`', '`close`'],
                [
                  'Trava (mutex)',
                  '`std::lock_guard`, `std::scoped_lock`, `std::unique_lock`',
                  '`unlock`',
                ],
                ['Threads', '`std::jthread` (C++20)', '`join`'],
                ['Seu recurso', 'uma classe sua com destrutor', 'o que você definir'],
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
          titulo: 'O problema do código manual',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                'void processar() {\n    int* dados = new int[1000];\n    if (!validar()) {\n        return;                  // VAZOU! saiu sem delete[]\n    }\n    usar(dados);                 // se lançar exceção, VAZOU também\n    delete[] dados;\n}\n\n// com RAII:\nvoid processar_seguro() {\n    std::vector<int> dados(1000);     // vector cuida da memória\n    if (!validar()) return;           // libera sozinho\n    usar(dados.data());               // exceção? também libera\n}',
              legenda:
                'Cada caminho de saída da função (retorno, exceção) é uma chance de vazamento no código manual. Com RAII, **todos** os caminhos limpam: o destrutor roda no desempilhamento da pilha (*stack unwinding*).',
            },
          ],
        },
        {
          titulo: 'Cópia rasa x profunda: a regra dos três/cinco/zero',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                'class BufferRuim {                 // NÃO FAÇA: gerencia memória à mão sem cópia correta\n    int* dados_;\n    std::size_t n_;\npublic:\n    explicit BufferRuim(std::size_t n) : dados_(new int[n]{}), n_(n) {}\n    ~BufferRuim() { delete[] dados_; }\n};\n\nBufferRuim a(10);\nBufferRuim b = a;                  // cópia RASA: b.dados_ == a.dados_ (mesmo endereço)\n// no fim, a e b chamam delete[] no MESMO ponteiro → DELETE DUPLO (comportamento indefinido)',
              legenda:
                'O compilador gera uma **cópia membro a membro**, que apenas copia o **ponteiro**. Dois objetos passam a "possuir" o mesmo bloco.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Regra', 'O que diz'],
              linhas: [
                [
                  'Regra dos três (C++98)',
                  'se você precisa de destrutor, cópia ou atribuição de cópia **personalizados**, provavelmente precisa dos **três**',
                ],
                [
                  'Regra dos cinco (C++11)',
                  'inclui também o construtor e a atribuição de **movimento**',
                ],
                [
                  '**Regra do zero** (preferida)',
                  '**não escreva nenhum**: componha a classe só com membros RAII (`vector`, `string`, `unique_ptr`), e o compilador gera tudo certo',
                ],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                'class Buffer {                      // REGRA DO ZERO: nenhum destrutor/cópia manual\n    std::vector<int> dados_;\npublic:\n    explicit Buffer(std::size_t n) : dados_(n) {}\n    std::size_t tamanho() const { return dados_.size(); }\n};\n\nBuffer a(10);\nBuffer b = a;                       // cópia PROFUNDA automática (vector copia os elementos)',
              legenda:
                'Basta trocar o ponteiro cru por `std::vector` (ou `unique_ptr`) para a classe ficar **correta por construção**.',
            },
          ],
        },
        {
          titulo: 'unique_ptr: dono único',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <memory>\n\nauto p = std::make_unique<int>(42);     // aloca e embrulha\nstd::cout << *p << "\\n";                // 42\n// delete automático ao fim do escopo\n\n// std::unique_ptr<int> q = p;          // ERRO: não pode copiar (dono único)\nstd::unique_ptr<int> q = std::move(p);   // transfere a posse; p fica nulo\n// agora q possui o int; p == nullptr',
              legenda:
                '`unique_ptr` **não pode ser copiado**, só **movido**: a posse é exclusiva e explícita no código. Custo de execução praticamente zero. Detalhes na aula de ponteiros inteligentes.',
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
          titulo: 'Seu próprio objeto RAII',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <cstdio>\n#include <stdexcept>\n\nclass Arquivo {\npublic:\n    explicit Arquivo(const char* caminho, const char* modo = "r")\n        : f_(std::fopen(caminho, modo)) {\n        if (!f_) throw std::runtime_error("não foi possível abrir o arquivo");\n    }\n    ~Arquivo() { if (f_) std::fclose(f_); }       // SEMPRE fecha\n\n    Arquivo(const Arquivo&) = delete;              // sem cópia: um só dono\n    Arquivo& operator=(const Arquivo&) = delete;\n\n    std::FILE* get() const { return f_; }\nprivate:\n    std::FILE* f_;\n};\n\nvoid ler() {\n    Arquivo a{"dados.txt"};         // abre\n    // ... usa a.get() ...         // se lançar exceção, o destrutor fecha\n}                                   // fecha aqui',
              legenda:
                'Na prática, use `std::ifstream` (já é RAII). O exemplo mostra o **padrão** para recursos de bibliotecas em C (arquivos, sockets, handles). Exemplo não compilado aqui.',
            },
          ],
        },
        {
          titulo: 'Travas e escopos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <mutex>\n\nstd::mutex m;\nint contador = 0;\n\nvoid incrementar() {\n    std::lock_guard<std::mutex> trava(m);   // trava aqui\n    ++contador;\n}                                           // destrava aqui, mesmo se houver exceção',
              legenda:
                'Esquecer de destravar um mutex é fonte clássica de **travamentos** (*deadlocks*). O `lock_guard` torna isso impossível.',
            },
          ],
        },
        {
          titulo: 'Roteiro para migrar código manual para RAII',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Ache cada `new`, `fopen`, `lock`',
                  texto: 'Cada aquisição manual de recurso.',
                },
                {
                  titulo: 'Troque por um objeto RAII',
                  texto: '`vector`, `string`, `unique_ptr`, `ifstream`, `lock_guard`.',
                },
                { titulo: 'Apague os `delete`/`close`/`unlock`', texto: 'O destrutor cuida.' },
                {
                  titulo: 'Aplique a regra do zero',
                  texto: 'Remova destrutores e cópias manuais.',
                },
                {
                  titulo: 'Se precisar de um tipo seu',
                  texto: 'Destrutor + cópia/movimento (ou `= delete`).',
                },
                { titulo: 'Teste com sanitizers', texto: 'Confirme que não há vazamentos.' },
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
                'RAII é o que diferencia o C++ moderno do "C com classes". Equipes experientes consideram `new`/`delete` **em código de aplicação** um sinal de alerta na revisão. As **C++ Core Guidelines** (Stroustrup e Sutter) dedicam seções inteiras a isso ("R: Gerenciamento de recursos"). Entender RAII também ajuda em outras linguagens: `with` do Python, `using` do C#, `try-with-resources` do Java e `defer` do Go resolvem o mesmo problema.',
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
                '**Gerenciar `new`/`delete` à mão** quando existe um contêiner ou ponteiro inteligente.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Classe com ponteiro cru e cópia padrão:** cópia rasa e delete duplo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Lançar exceção no destrutor:** destrutores são `noexcept` por padrão; uma exceção durante o desempilhamento termina o programa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Dois `unique_ptr` para o mesmo ponteiro cru** (`unique_ptr<int> a(p), b(p);`): delete duplo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Guardar o ponteiro cru de `get()`** além da vida do `unique_ptr`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Temporário sem nome:** `std::lock_guard<std::mutex>(m);` cria e destrói **na hora**. Dê um nome à variável.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Recurso adquirido fora de um objeto** entre duas operações que podem lançar exceção: vazamento.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**RAII não protege** de usar um objeto já movido ou de manter referências a ele depois de destruído. Respeite o **tempo de vida** dos objetos.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um serviço abria uma conexão com o banco no início de uma função e a fechava no fim. Numa rota de erro (validação falhava no meio), a função retornava mais cedo e **a conexão nunca fechava**. Depois de alguns milhares de erros, o banco **recusava novas conexões** e o serviço parava. Embrulhar a conexão em um objeto com destrutor (um *guard*) eliminou o problema para **todas** as saídas, presentes e futuras.',
            },
          ],
        },
        {
          titulo: 'Por dentro: desempilhamento, noexcept e garantias de exceção',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando uma exceção é lançada, o programa **desempilha** (*stack unwinding*): sai de cada escopo e chama os destrutores dos objetos locais em ordem inversa, até achar um `catch`. Por isso o RAII funciona com exceções. A biblioteca padrão descreve **garantias**: **básica** (nada vaza, invariantes preservados), **forte** (a operação é "tudo ou nada") e **sem lançamento** (`noexcept`). O idioma **copiar e trocar** (*copy-and-swap*) implementa a atribuição com garantia forte. Operações de **movimento** devem ser `noexcept` para que contêineres como `std::vector` as usem ao realocar (em vez de copiar). Em alguns contextos (sistemas embarcados, núcleos), exceções são desligadas, e usam-se códigos de erro, mas o **RAII continua valendo**.',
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
                ['RAII', 'adquire no construtor, libera no destrutor'],
                ['Regra do zero', 'use membros RAII; sem destrutor/cópia manuais'],
                ['Cópia rasa', 'copia o ponteiro: delete duplo'],
                ['unique_ptr', 'dono único; só movimento'],
                ['lock_guard', 'trava no escopo'],
                ['Exceções', 'destrutores rodam no desempilhamento'],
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
                  'O que é RAII?',
                  'vincular a vida de um recurso à de um objeto: adquire no construtor e libera no destrutor',
                ],
                [
                  'Por que a cópia rasa é um problema?',
                  'dois objetos passam a liberar o mesmo bloco de memória',
                ],
                [
                  'O que diz a regra do zero?',
                  'componha a classe com membros RAII e não escreva destrutor nem cópia manuais',
                ],
                [
                  'Por que o RAII funciona com exceções?',
                  'porque os destrutores rodam no desempilhamento',
                ],
                ['Um unique_ptr pode ser copiado?', 'não, apenas movido'],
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
                'Próxima aula: **C++: herança e funções virtuais**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
