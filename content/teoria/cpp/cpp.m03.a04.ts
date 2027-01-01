import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'cpp.m03.a04',
  resumo:
    'C++ ponteiros inteligentes: unique_ptr, shared_ptr, weak_ptr, make_unique e make_shared, contagem de referências, ciclos, deleters personalizados, propriedade exclusiva e compartilhada, ponteiros não proprietários e como passar a funções.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Posse explícita da memória, sem delete manual',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Os **ponteiros inteligentes** (`<memory>`) são objetos que **se comportam como ponteiros** (`*p`, `p->`), mas **liberam o recurso sozinhos**, aplicando RAII. Eles expressam **quem é o dono** do objeto: **um único dono** (`unique_ptr`), **vários donos** (`shared_ptr`) ou **apenas observador** (`weak_ptr`). No C++ moderno, **`new` e `delete` raramente aparecem** no código de aplicação.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                '**`unique_ptr`** é ter **a única chave** de um armário: só você abre, e ao sair você o devolve. **`shared_ptr`** é um **armário com várias cópias da chave**: ele só é desmontado quando **a última** chave é devolvida. **`weak_ptr`** é um **recado** "o armário existe, se ainda estiver lá", sem ficar com a chave: você pergunta antes de usar.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Propriedade', 'Copiável?', 'Custo', 'Use quando'],
              linhas: [
                [
                  '`unique_ptr<T>`',
                  'exclusiva',
                  'não (só movimento)',
                  'praticamente zero',
                  '**padrão**',
                ],
                [
                  '`shared_ptr<T>`',
                  'compartilhada (contagem)',
                  'sim',
                  'contagem atômica + bloco de controle',
                  'vários donos de verdade',
                ],
                [
                  '`weak_ptr<T>`',
                  'observação (sem posse)',
                  'sim',
                  'pequeno',
                  'quebrar ciclos e caches',
                ],
                [
                  'ponteiro/referência crua',
                  '**sem posse**',
                  'sim',
                  'zero',
                  'só acessar, sem se responsabilizar',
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
          titulo: 'unique_ptr',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <memory>\n#include <iostream>\n\nstruct Sensor {\n    explicit Sensor(int id) : id(id) { std::cout << "cria " << id << "\\n"; }\n    ~Sensor() { std::cout << "destrói " << id << "\\n"; }\n    int id;\n};\n\nstd::unique_ptr<Sensor> criar(int id) {\n    return std::make_unique<Sensor>(id);          // retorno por valor: movimento/elisão\n}\n\nint main() {\n    auto a = criar(1);                            // cria 1\n    auto b = std::move(a);                        // posse passa para b; a == nullptr\n    if (!a) std::cout << "a está vazio\\n";\n    b.reset();                                    // destrói 1 aqui\n    std::cout << "fim\\n";\n}\n// Saída: cria 1 | a está vazio | destrói 1 | fim',
              legenda:
                'Prefira **`std::make_unique`** (C++14): é mais curto e seguro com exceções. O objeto é destruído quando o último `unique_ptr` sai do escopo ou é `reset()`. Exemplo não compilado aqui.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Membro', 'Efeito'],
              linhas: [
                ['*p, p->', 'acessa o objeto'],
                ['p.get()', 'ponteiro cru (sem transferir a posse)'],
                ['p.release()', 'abre mão da posse e devolve o ponteiro cru'],
                ['p.reset(novo)', 'destrói o atual e assume o novo'],
                ['std::move(p)', 'transfere a posse'],
                ['if (p)', 'testa se não é nulo'],
              ],
            },
          ],
        },
        {
          titulo: 'shared_ptr e weak_ptr',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                'auto s1 = std::make_shared<Sensor>(7);\nstd::cout << s1.use_count() << "\\n";    // 1\n{\n    auto s2 = s1;                        // copia: contagem 2\n    std::cout << s1.use_count() << "\\n"; // 2\n}                                        // s2 sai de escopo: contagem volta a 1\nstd::weak_ptr<Sensor> w = s1;            // observa, sem contar como dono\nif (auto vivo = w.lock()) {              // tenta virar shared_ptr temporário\n    std::cout << "ainda existe: " << vivo->id << "\\n";\n}\ns1.reset();                              // última posse: destrói\nstd::cout << w.expired() << "\\n";        // 1 (verdadeiro): expirou',
              legenda:
                'A contagem de referências é **atômica** (seguro entre threads), mas o **objeto apontado** continua exigindo sincronização própria. Use `make_shared`: uma só alocação para objeto e contador.',
            },
          ],
        },
        {
          titulo: 'Ciclos de referência',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                'struct No {\n    std::shared_ptr<No> proximo;     // A → B\n    std::weak_ptr<No>   anterior;    // B → A  (fraco: não conta)\n};\n// Se "anterior" também fosse shared_ptr, A e B se manteriam vivos mutuamente\n// para sempre: contagens nunca chegariam a zero (VAZAMENTO).',
              legenda:
                'Dois `shared_ptr` que se apontam formam um **ciclo**, e nenhum é destruído. Quebre o ciclo com **`weak_ptr`** (a direção "de volta" ou "pai").',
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
          titulo: 'Como passar ponteiros inteligentes a funções',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Intenção', 'Assinatura', 'Quem chama'],
              linhas: [
                [
                  'Só usar o objeto (não importa quem é o dono)',
                  '`void f(Sensor& s)` ou `void f(const Sensor& s)`',
                  '`f(*p)`',
                ],
                ['Aceitar "nenhum" também', '`void f(Sensor* s)`', '`f(p.get())`'],
                [
                  '**Assumir a posse** (consumir)',
                  '`void f(std::unique_ptr<Sensor> s)`',
                  '`f(std::move(p))`',
                ],
                [
                  'Guardar uma cópia da posse compartilhada',
                  '`void f(std::shared_ptr<Sensor> s)`',
                  '`f(sp)`',
                ],
                ['Pode reapontar o ponteiro', '`void f(std::unique_ptr<Sensor>& p)`', 'raro'],
              ],
              legenda:
                'Regra das *C++ Core Guidelines*: **não passe um `shared_ptr` quando só precisa usar o objeto**: passe `T&`. Passar `const shared_ptr<T>&` só quando a função precisa gerenciar a posse.',
            },
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                'void usar(const Sensor& s) { std::cout << s.id << "\\n"; }     // não precisa saber de posse\nvoid consumir(std::unique_ptr<Sensor> s) { /* destrói ao fim */ }\n\nauto p = std::make_unique<Sensor>(3);\nusar(*p);                       // ok: continua dono\nconsumir(std::move(p));         // transfere a posse; p vira nulo',
              legenda: 'O tipo da assinatura **documenta** a intenção, sem comentários.',
            },
          ],
        },
        {
          titulo: 'Deleter personalizado',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <cstdio>\n\nauto fecha = [](std::FILE* f) { if (f) std::fclose(f); };\nstd::unique_ptr<std::FILE, decltype(fecha)> arquivo(std::fopen("dados.txt", "r"), fecha);\n// o arquivo é fechado automaticamente ao fim do escopo',
              legenda:
                'Um *deleter* ensina o ponteiro inteligente a liberar **qualquer recurso** (arquivos, handles do sistema, objetos de bibliotecas em C).',
            },
          ],
        },
        {
          titulo: 'Roteiro para escolher e usar',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Pergunte: quem é o dono?',
                  texto: 'Um só? Vários? Ninguém (só observa)?',
                },
                {
                  titulo: 'Comece com `unique_ptr`',
                  texto: 'Troque por `shared_ptr` só se houver realmente vários donos.',
                },
                { titulo: 'Crie com `make_unique`/`make_shared`', texto: 'Nunca `new` solto.' },
                { titulo: 'Passe referências para uso', texto: '`T&` quando não envolve posse.' },
                {
                  titulo: 'Quebre ciclos com `weak_ptr`',
                  texto: 'Pai ← filho, caches e observadores.',
                },
                { titulo: 'Cuide de threads', texto: 'Contagem é segura; o objeto não é.' },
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
                'Em revisões de código C++ moderno, `new`/`delete` fora de bibliotecas de baixo nível são **sinal de alerta**. Os ponteiros inteligentes tornam as **regras de posse** visíveis nas assinaturas, e isso facilita manutenção, testes e revisões de segurança. Muitas organizações exigem `unique_ptr` por padrão e justificam o `shared_ptr` por escrito, pois seu uso em excesso esconde o desenho dos dados.',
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
                '**Dois `shared_ptr` criados do mesmo ponteiro cru** (`shared_ptr<T> a(p), b(p);`): duas contagens independentes, delete duplo. Copie o `shared_ptr`, não o ponteiro cru.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`shared_ptr` por toda parte:** custo de contagem atômica, posse difusa e ciclos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ciclos com `shared_ptr`:** vazamento silencioso.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar o objeto após `std::move(p)`:** `p` fica nulo e desreferenciá-lo é comportamento indefinido.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**`get()` guardado depois que o dono morre.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`weak_ptr` sem `lock()`:** nunca desreferencie sem verificar se ainda existe.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Expressões com dois `new` na mesma linha** passadas a funções (em C++ antigo): se uma lançar exceção, a outra vaza. `make_*` evita.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Ponteiro inteligente não conserta um desenho confuso de posse.** Se ninguém sabe quem é o dono, o problema é de projeto, e não de ferramenta.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um sistema de gráficos tinha `Cena` com `shared_ptr<Objeto>`, e cada `Objeto` guardava `shared_ptr<Cena>` para acessar a cena. Ao fechar uma janela, a memória **nunca diminuía**: cena e objetos se seguravam mutuamente. Trocar o ponteiro do objeto para a cena por **`weak_ptr<Cena>`** (ou uma simples referência, já que a cena sempre vive mais que seus objetos) resolveu o vazamento. Ferramentas como o **LeakSanitizer** e `valgrind --leak-check=full` mostram o que ficou vivo.',
            },
          ],
        },
        {
          titulo: 'Por dentro: bloco de controle e custo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um `shared_ptr` guarda **dois ponteiros**: o do objeto e o do **bloco de controle**, que contém a contagem **forte**, a contagem **fraca**, o *deleter* e, no `make_shared`, o próprio objeto (alocação única, mais amigável ao cache). O objeto é destruído quando a contagem forte chega a zero; o **bloco** só é liberado quando a fraca também zera. As atualizações de contagem são **operações atômicas**, mais caras que acessos comuns, especialmente sob **contenção** entre muitos núcleos. O `unique_ptr`, sem deleter com estado, tem o **tamanho de um ponteiro cru** e inclui-se em registros e contêineres sem custo. Há ainda `std::enable_shared_from_this` (para um objeto obter um `shared_ptr` de si mesmo com segurança) e, no C++20, `std::atomic<std::shared_ptr<T>>`. Para estruturas em que a posse é naturalmente em árvore, **`unique_ptr` nos filhos e ponteiro cru ou referência no "pai"** é o desenho mais simples.',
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
                ['unique_ptr', 'dono único; só move'],
                ['shared_ptr', 'vários donos; contagem'],
                ['weak_ptr', 'observa; lock(); quebra ciclos'],
                ['make_unique / make_shared', 'sempre no lugar de new'],
                ['Passagem', 'T& para usar; unique_ptr por valor para consumir'],
                ['Ciclos', 'shared + shared = vazamento'],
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
                ['Qual ponteiro inteligente usar por padrão?', 'std::unique_ptr'],
                [
                  'O que é o weak_ptr?',
                  'um observador que não conta como dono e precisa de lock() para uso',
                ],
                [
                  'Por que make_shared é preferível?',
                  'faz uma alocação só e é mais seguro com exceções',
                ],
                [
                  'Como evitar vazamento por ciclo de shared_ptr?',
                  'usando weak_ptr em uma das direções',
                ],
                [
                  'Como passar um objeto para uma função que apenas o usa?',
                  'por referência (T&), sem envolver a posse',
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
                'Próxima aula: **C++: cópia, movimento e semântica de valor**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
