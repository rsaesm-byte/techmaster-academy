import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'cpp.m02.a02',
  resumo:
    'C++ classes: class e struct, membros de dados e métodos, encapsulamento, public e private, construtores, lista de inicialização, construtor padrão, destrutores, this, métodos const, membros static, explicit, default e delete, invariantes e separação em cabeçalho e implementação.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Agrupar dados e comportamento',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma **classe** reúne **dados** (membros) e as **operações** que fazem sentido sobre eles (métodos), definindo um **novo tipo**. O objetivo central é o **encapsulamento**: esconder os detalhes internos (`private`) e expor uma interface pequena e segura (`public`), de modo que o objeto **nunca fique num estado inválido**. Os **construtores** garantem que o objeto nasça **válido**; o **destrutor** cuida da limpeza quando ele deixa de existir.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Uma classe é uma **máquina de café com painel**: você aperta botões (interface pública) e não mexe na caldeira (estado interno). A máquina só liga se tiver água (construtor garante as condições) e desliga o aquecimento ao ser desligada da tomada (destrutor).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Elemento', 'Papel'],
              linhas: [
                [
                  'class / struct',
                  'define um tipo; em `class` tudo é `private` por padrão; em `struct`, `public`',
                ],
                ['Membro de dados', 'o estado do objeto (convenção: sufixo `_`, como `saldo_`)'],
                ['Método', 'função que opera sobre o objeto'],
                ['Construtor', 'inicializa o objeto (mesmo nome da classe, sem retorno)'],
                ['Destrutor `~Classe()`', 'limpa ao destruir'],
                ['this', 'ponteiro para o objeto atual'],
                ['const (método)', 'promete não alterar o objeto'],
                ['static', 'pertence à classe, não a cada objeto'],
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
          titulo: 'Uma classe completa',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <stdexcept>\n#include <string>\n\nclass ContaBancaria {\npublic:\n    ContaBancaria(std::string titular, long long saldo_centavos = 0)\n        : titular_(std::move(titular)), saldo_(saldo_centavos) {      // lista de inicialização\n        if (saldo_ < 0) throw std::invalid_argument("saldo inicial negativo");\n    }\n\n    void depositar(long long centavos) {\n        if (centavos <= 0) throw std::invalid_argument("valor deve ser positivo");\n        saldo_ += centavos;\n    }\n\n    bool sacar(long long centavos) {\n        if (centavos <= 0 || centavos > saldo_) return false;      // invariante: saldo nunca negativo\n        saldo_ -= centavos;\n        return true;\n    }\n\n    long long saldo() const { return saldo_; }                     // const: só lê\n    const std::string& titular() const { return titular_; }\n\nprivate:\n    std::string titular_;\n    long long saldo_;               // em centavos (inteiro: evita erros de decimais)\n};',
              legenda:
                'O **invariante** ("o saldo nunca é negativo") é garantido pelos métodos: de fora, é **impossível** violá-lo, pois `saldo_` é privado. Exemplo não compilado neste ambiente.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Uso', 'Resultado'],
              linhas: [
                ['ContaBancaria c{"Ana", 1000};', 'cria com R$ 10,00'],
                ['c.depositar(500);', 'saldo 1500'],
                ['c.sacar(2000);', 'false, saldo mantido (1500)'],
                ['c.saldo_ = -5;', 'erro de compilação: membro privado'],
              ],
            },
          ],
        },
        {
          titulo: 'Construtores em detalhe',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Exemplo', 'Quando'],
              linhas: [
                ['Padrão', '`Classe() = default;`', 'criar sem argumentos'],
                ['Com parâmetros', '`Classe(int x)`', 'criar já com valores'],
                ['De cópia', '`Classe(const Classe&)`', 'copiar um objeto'],
                [
                  'De movimento',
                  '`Classe(Classe&&) noexcept`',
                  '"roubar" recursos de um temporário',
                ],
                ['`explicit`', '`explicit Classe(int)`', 'impedir conversão implícita acidental'],
                ['`= delete`', '`Classe(const Classe&) = delete;`', 'proibir cópia'],
              ],
              legenda:
                'A **lista de inicialização** (`: membro_(valor)`) constrói os membros **diretamente**, em vez de criá-los vazios e atribuir depois. Os membros são inicializados na **ordem em que foram declarados** na classe, não na ordem da lista.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Membros **constantes**, **referências** e objetos sem construtor padrão **só podem ser inicializados pela lista de inicialização**.',
            },
          ],
        },
        {
          titulo: 'static, this e const',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                'class Contador {\npublic:\n    Contador() { ++total_; }\n    ~Contador() { --total_; }\n    static int total() { return total_; }     // método estático: sem objeto\n    Contador& marcar() { ++marcas_; return *this; }   // devolve o próprio objeto: permite encadear\n    int marcas() const { return marcas_; }\nprivate:\n    inline static int total_ = 0;             // C++17: um só para toda a classe\n    int marcas_ = 0;\n};\n\nContador a, b;\na.marcar().marcar();                          // marcas_ de a = 2\n// Contador::total() == 2',
              legenda:
                'Membros `static` existem **uma vez** para a classe toda. `this` é o ponteiro para o objeto atual; `return *this;` permite encadear chamadas.',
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
          titulo: 'Cabeçalho e implementação',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '// conta.hpp  (a INTERFACE)\n#pragma once\n#include <string>\n\nclass ContaBancaria {\npublic:\n    ContaBancaria(std::string titular, long long saldo_centavos = 0);\n    void depositar(long long centavos);\n    bool sacar(long long centavos);\n    long long saldo() const;\nprivate:\n    std::string titular_;\n    long long saldo_;\n};\n\n// conta.cpp  (a IMPLEMENTAÇÃO)\n#include "conta.hpp"\n\nContaBancaria::ContaBancaria(std::string titular, long long saldo_centavos)\n    : titular_(std::move(titular)), saldo_(saldo_centavos) {}\n\nlong long ContaBancaria::saldo() const { return saldo_; }',
              legenda:
                'O cabeçalho (`.hpp`) declara **o que** a classe oferece; o `.cpp` define **como**. `#pragma once` evita incluir o cabeçalho duas vezes. Quem usa a classe só depende do cabeçalho. (Trecho resumido: falta definir `depositar` e `sacar`.)',
            },
          ],
        },
        {
          titulo: 'Destrutor em ação',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <iostream>\n\nclass Registro {\npublic:\n    explicit Registro(std::string nome) : nome_(std::move(nome)) {\n        std::cout << "abre " << nome_ << "\\n";\n    }\n    ~Registro() { std::cout << "fecha " << nome_ << "\\n"; }\nprivate:\n    std::string nome_;\n};\n\nint main() {\n    Registro a{"A"};\n    {\n        Registro b{"B"};\n    }                                // B é destruído aqui\n    Registro c{"C"};\n}\n// Saída: abre A | abre B | fecha B | abre C | fecha C | fecha A\n// (destruição na ordem INVERSA da criação)',
              legenda:
                'Objetos locais são destruídos **ao fim do bloco**, em **ordem inversa** à construção. É a base do **RAII** (próxima aula).',
            },
          ],
        },
        {
          titulo: 'Roteiro para desenhar uma classe',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Defina a responsabilidade', texto: 'Uma classe, um propósito claro.' },
                {
                  titulo: 'Liste o estado e os invariantes',
                  texto: 'O que sempre deve ser verdade?',
                },
                { titulo: 'Esconda os dados', texto: 'Membros `private`; interface mínima.' },
                {
                  titulo: 'Garanta objetos válidos desde a criação',
                  texto: 'Construtor valida e inicializa.',
                },
                { titulo: 'Marque o que não altera como `const`', texto: 'Métodos de consulta.' },
                { titulo: 'Decida cópia e destruição', texto: 'Regra do zero (próxima aula).' },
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
                'Classes bem desenhadas **impedem estados impossíveis** e tornam o código mais seguro: quem usa não consegue criar uma conta com saldo negativo. Em equipes, a **interface pública** é um contrato: o interior pode mudar sem afetar o resto. Princípios como **SOLID** e padrões de projeto partem dessa ideia.',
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
              texto: '**Dados públicos:** qualquer código pode quebrar os invariantes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Getters e setters para tudo:** vazam a estrutura interna. Ofereça **operações com significado** (`sacar`, `depositar`), e não `setSaldo`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Membros não inicializados** em tipos fundamentais: `int x;` na classe guarda lixo. Dê valores padrão (`int x = 0;`).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ordem de inicialização confundida:** vale a ordem de declaração dos membros.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer `const`** nos métodos de consulta: não podem ser chamados em objetos `const`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Construtor de um parâmetro sem `explicit`:** conversões implícitas surpreendentes (`Conta c = 5;`).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Chamar métodos virtuais no construtor/destrutor:** resolve para a versão da classe atual, não da derivada.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Construtores que falham:** lance uma exceção (o objeto não chega a existir). Evite "objetos zumbis" que precisam de um `init()` depois.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma classe `Relatorio` tinha `int paginas;` sem valor inicial e um construtor que só preenchia o título. Em algumas máquinas, `paginas` vinha com lixo, e relatórios saíam com "-1789234 páginas". Atribuir `int paginas_ = 0;` na declaração (ou na lista de inicialização) eliminou o problema. **Todo membro deve nascer com um valor definido.**',
            },
          ],
        },
        {
          titulo: 'Por dentro: layout de objetos e a ordem de construção',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um objeto é, na memória, o conjunto dos seus membros, em ordem de declaração, com **preenchimento** (*padding*) para respeitar o alinhamento. Por isso, reordenar membros (maiores primeiro) pode **reduzir o tamanho** do objeto (`sizeof`). Os métodos não ocupam espaço por objeto: existe uma única cópia do código, e o `this` é passado como argumento oculto. A construção segue a ordem: **classes-base**, **membros** (na ordem de declaração) e só então o **corpo** do construtor; a destruição é o inverso. Se um construtor lança exceção, os membros já construídos são **destruídos automaticamente**, e é isso que torna o RAII seguro. Desde o C++11, existem **construtores delegantes** (um construtor chama outro) e **inicializadores de membro padrão** (`int x = 0;`), que simplificam classes com muitos construtores.',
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
                ['Encapsulamento', 'dados privados; interface pública'],
                ['Construtor', 'garante objeto válido; lista de inicialização'],
                ['Destrutor', 'limpeza; ordem inversa'],
                ['const', 'métodos que não alteram'],
                ['static', 'pertence à classe'],
                ['Invariante', 'sempre verdadeiro após cada método'],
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
                  'Qual a diferença entre class e struct?',
                  'o acesso padrão: private na class e public na struct',
                ],
                [
                  'Para que serve a lista de inicialização?',
                  'construir os membros diretamente e inicializar const e referências',
                ],
                [
                  'Em que ordem os membros são inicializados?',
                  'na ordem em que foram declarados na classe',
                ],
                [
                  'O que é um invariante de classe?',
                  'uma condição que deve valer sempre que o objeto estiver em uso',
                ],
                [
                  'Em que ordem os objetos locais são destruídos?',
                  'na ordem inversa à da construção',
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
                'Próxima aula: **C++: RAII e memória dinâmica**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
