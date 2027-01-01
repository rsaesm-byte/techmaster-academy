import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'cpp.m02.a01',
  resumo:
    'C++ ponteiros e memória: endereços, operador &, ponteiros e desreferência, nullptr, pilha e heap, new e delete, vazamentos, ponteiros soltos, double delete, aritmética de ponteiros, const com ponteiros, arrays e decaimento, referências versus ponteiros e ferramentas de detecção.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Todo dado mora em um endereço',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada variável ocupa um lugar na memória, identificado por um **endereço**. Um **ponteiro** é uma variável que **guarda um endereço**: em vez do dado, ele sabe **onde o dado está**. Isso permite compartilhar objetos sem copiá-los, criar estruturas dinâmicas (listas, árvores) e controlar o tempo de vida dos dados. Também é a fonte dos erros mais temidos do C++: usar um endereço **inválido** ou **esquecido** pode travar o programa ou abrir brechas de segurança.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Um ponteiro é um **cartão com o endereço de uma casa**. Com o cartão você chega à casa (desreferenciar) e pode mexer nos móveis. Se a casa foi demolida e você ainda tem o cartão, ir até lá é um desastre: é o **ponteiro solto** (*dangling pointer*). Cartão em branco (`nullptr`) significa "não aponta para casa nenhuma".',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Símbolo', 'Nome', 'Significado', 'Exemplo'],
              linhas: [
                ['&x', 'endereço de', 'onde x mora', 'int* p = &x;'],
                ['*p', 'desreferência', 'o dado para onde p aponta', '*p = 10;'],
                ['p->campo', 'seta', 'acessa membro por ponteiro', 'p->nome'],
                ['nullptr', 'ponteiro nulo', 'não aponta para nada', 'int* p = nullptr;'],
                ['new / delete', 'alocação / liberação', 'cria/destrói no heap', 'delete p;'],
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
          titulo: 'Ponteiros na prática',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <iostream>\n\nint main() {\n    int x = 42;\n    int* p = &x;                 // p guarda o endereço de x\n\n    std::cout << x << "\\n";      // 42\n    std::cout << *p << "\\n";     // 42   (desreferência: o valor em x)\n    *p = 100;                    // altera x através do ponteiro\n    std::cout << x << "\\n";      // 100\n\n    int* nada = nullptr;\n    if (nada) { /* nunca executa: ponteiro nulo é falso */ }\n    // *nada = 1;                // comportamento indefinido (desreferenciar nulo)\n}',
              legenda:
                'Os endereços reais (como `0x7ffd...`) variam a cada execução; o que importa é a relação entre `p`, `&x` e `*p`. Exemplo não compilado neste ambiente.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Declaração', 'Leitura', 'Pode mudar o dado?', 'Pode mudar o endereço?'],
              linhas: [
                ['int* p', 'ponteiro para int', 'sim', 'sim'],
                ['const int* p', 'ponteiro para int **constante**', 'não', 'sim'],
                ['int* const p', 'ponteiro **constante** para int', 'sim', 'não'],
                ['const int* const p', 'ambos constantes', 'não', 'não'],
              ],
              legenda:
                'Leia **da direita para a esquerda**: `const int* p` = "p é ponteiro para int const".',
            },
          ],
        },
        {
          titulo: 'Pilha e heap',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Característica', 'Pilha (stack)', 'Heap (memória dinâmica)'],
              linhas: [
                [
                  'Quem gerencia',
                  'automático (entra e sai do escopo)',
                  'você (ou RAII/ponteiros inteligentes)',
                ],
                ['Velocidade', 'muito rápida', 'mais lenta (busca de espaço)'],
                [
                  'Tamanho',
                  'limitado (cerca de 1 a 8 MB por thread)',
                  'limitado pela memória do sistema',
                ],
                ['Tempo de vida', 'até o fim do bloco', 'até ser liberada'],
                ['Exemplo', 'int x = 5;', 'new int(5)'],
                [
                  'Erro típico',
                  'estouro de pilha (recursão infinita, arrays enormes)',
                  'vazamento, ponteiro solto',
                ],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                'void exemplo() {\n    int local = 7;                 // PILHA: some ao fim da função\n    int* dinamico = new int(7);    // HEAP: continua vivo até o delete\n    int* vetor = new int[5];       // HEAP: array dinâmico\n\n    delete dinamico;               // libera 1 objeto\n    delete[] vetor;                // libera array (note os colchetes)\n}',
              legenda:
                '`new` ↔ `delete`; `new[]` ↔ `delete[]`. Misturar é comportamento indefinido. Hoje, evite `new`/`delete` diretos: use `std::vector`, `std::make_unique` e `std::make_shared` (próximas aulas).',
            },
          ],
        },
        {
          titulo: 'Arrays, aritmética e referências',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                'int a[4] = {10, 20, 30, 40};\nint* p = a;                        // o array "decai" para ponteiro ao primeiro elemento\nstd::cout << *(p + 2) << "\\n";     // 30  (aritmética: avança 2 ELEMENTOS, não 2 bytes)\nstd::cout << p[2] << "\\n";         // 30  (mesma coisa)\n// *(p + 4) = 0;                   // fora do limite: comportamento indefinido\n\nint x = 5;\nint& r = x;                        // referência: apelido de x, não pode ser nula nem reatribuída\nr = 9;                             // x agora vale 9',
              legenda:
                'Referências são **mais seguras** (não nulas, sempre válidas se o objeto existe); ponteiros são **mais flexíveis** (podem ser nulos, reapontados, aritmética). Prefira **referências** quando o objeto sempre existe.',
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
          titulo: 'Os erros clássicos, lado a lado',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Erro', 'Exemplo', 'Consequência'],
              linhas: [
                ['Vazamento (leak)', '`new` sem `delete`', 'memória cresce até travar'],
                [
                  'Ponteiro solto',
                  'usar `p` depois de `delete p`',
                  'lê/escreve em memória que não é mais sua',
                ],
                ['Delete duplo', '`delete p; delete p;`', 'corrompe o heap, falha de segurança'],
                [
                  'Desreferência nula',
                  '`*p` com `p == nullptr`',
                  'falha de segmentação (travamento)',
                ],
                ['Fora dos limites', '`a[10]` em array de 4', 'lê ou corrompe memória vizinha'],
                ['Ponteiro não inicializado', '`int* p; *p = 1;`', 'escreve em endereço aleatório'],
                [
                  'Retornar endereço de local',
                  '`return &x;` de variável local',
                  'ponteiro solto imediato',
                ],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                'int* ruim() {\n    int local = 5;\n    return &local;               // ERRO: "local" morre ao fim da função\n}\n\nvoid boa_pratica() {\n    int* p = new int(10);\n    // ... usa p ...\n    delete p;\n    p = nullptr;                 // evita uso acidental e delete duplo\n}',
              legenda:
                '`delete nullptr;` é seguro (não faz nada), e anular o ponteiro após liberar é uma defesa simples, embora **a defesa melhor seja não ter `delete` manual**.',
            },
          ],
        },
        {
          titulo: 'Simulando a memória em Python puro (ideia)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# "memória" = lista; ponteiro = índice; None = nullptr\nmemoria = [0] * 8\nproximo_livre = 0\n\ndef novo(valor):\n    global proximo_livre\n    endereco = proximo_livre\n    memoria[endereco] = valor\n    proximo_livre += 1\n    return endereco              # o "ponteiro" é o endereço\n\np = novo(42)\nprint(memoria[p])                # 42  (desreferência)\nmemoria[p] = 100                 # *p = 100\nprint(memoria[p])                # 100',
              legenda:
                'A analogia mostra que ponteiro é **um número que indexa a memória**. No C++ real, o sistema operacional e o alocador cuidam disso, e **nada impede** de usar um índice inválido, o que é o problema. Exemplo didático, não executado aqui.',
            },
          ],
        },
        {
          titulo: 'Roteiro para trabalhar com ponteiros com segurança',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Prefira não usar ponteiros crus',
                  texto: '`vector`, `string`, referências, ponteiros inteligentes.',
                },
                { titulo: 'Se usar, inicialize', texto: '`nullptr` ou um endereço válido.' },
                { titulo: 'Defina quem é o dono', texto: 'Quem cria é quem libera? Documente.' },
                { titulo: 'Verifique antes de desreferenciar', texto: '`if (p)`.' },
                { titulo: 'Zere ao liberar', texto: '`p = nullptr;`.' },
                {
                  titulo: 'Teste com sanitizers',
                  texto: '`-fsanitize=address,undefined` e Valgrind.',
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
                'Falhas de memória estão por trás de **cerca de 70% das vulnerabilidades graves** relatadas por grandes empresas de software em seus produtos em C e C++ (números divulgados por Microsoft e pelo projeto Chromium). Por isso, o C++ moderno **evita ponteiros crus**, e há movimentos de adoção de linguagens com garantias de memória. Conhecer ponteiros a fundo continua essencial: eles estão em **bibliotecas, drivers, jogos e qualquer código legado**.',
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
                '**`new` sem `delete`** em algum caminho (principalmente em retornos antecipados e exceções).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Misturar `new[]` com `delete`** (ou `new` com `delete[]`).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Usar o ponteiro depois de liberar** ou depois de o `vector` realocar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Dois "donos" do mesmo ponteiro:** ambos liberam, e o segundo `delete` corrompe a memória.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Retornar ponteiro ou referência para variável local.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Aritmética de ponteiros além do fim do array** (mesmo só formar o ponteiro fora do intervalo "um depois do fim" já é UB).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Comparar ponteiros de objetos diferentes** com `<` e `>`: resultado não especificado.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Ponteiros em `memcpy`/`memset` com objetos complexos** (com `std::string`, por exemplo) quebram invariantes. Em C++, copie com construtores e algoritmos.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um serviço rodava normalmente por dias e depois travava com "falha de segmentação". O código guardava ponteiros para objetos dentro de um `std::vector`; quando o vetor **crescia e realocava**, os ponteiros guardados ficavam apontando para memória antiga. Em testes pequenos, nunca realocava. A solução foi guardar **índices** (ou usar `std::deque`/ponteiros inteligentes). O **AddressSanitizer** mostra "heap-use-after-free" e as linhas exatas, em segundos.',
            },
          ],
        },
        {
          titulo: 'Por dentro: a memória de um processo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um processo vê um **espaço de endereços virtual** dividido em regiões: **código** (instruções, somente leitura), **dados** (globais e estáticas), **heap** (cresce para endereços maiores) e **pilha** (uma por thread, cresce em direção oposta). O **sistema operacional** mapeia endereços virtuais em memória física por **páginas**; acessar um endereço não mapeado causa a **falha de segmentação**. O `new` chama o **alocador** (como `malloc`), que gerencia blocos livres e pode **fragmentar** a memória. Mitigações modernas (ASLR, canários de pilha, DEP/NX) dificultam a exploração, mas não eliminam os erros. O **alinhamento** (dados em endereços múltiplos do seu tamanho) e o **cache** influenciam muito o desempenho: dados contíguos são mais rápidos que ponteiros espalhados.',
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
                ['Ponteiro', 'guarda um endereço; * desreferencia'],
                ['nullptr', 'não aponta para nada'],
                ['Pilha x heap', 'automática x manual'],
                ['new/delete', 'new[] com delete[]'],
                ['Erros', 'leak, dangling, delete duplo, nulo'],
                ['Preferir', 'vector, referências, ponteiros inteligentes'],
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
                ['O que é um ponteiro?', 'uma variável que guarda o endereço de outro dado'],
                [
                  'Qual a diferença entre pilha e heap?',
                  'a pilha é automática e rápida; o heap é manual e dura até ser liberado',
                ],
                ['O que é um ponteiro solto?', 'um ponteiro para memória que já foi liberada'],
                [
                  'Por que anular o ponteiro após o delete?',
                  'para evitar uso acidental e delete duplo',
                ],
                [
                  'Quando usar referência em vez de ponteiro?',
                  'quando o objeto sempre existe e não precisa ser reapontado',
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
                'Próxima aula: **C++: classes, construtores e destrutores**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
