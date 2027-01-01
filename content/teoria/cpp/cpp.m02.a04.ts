import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'cpp.m02.a04',
  resumo:
    'C++ herança e polimorfismo: herança pública, é-um, classes base e derivadas, funções virtuais, override e final, classes abstratas, destrutor virtual, fatiamento de objetos, ponteiros e referências polimórficas, vtable, composição versus herança e dynamic_cast.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Tratar coisas diferentes de forma uniforme',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **herança** permite criar uma classe (**derivada**) a partir de outra (**base**), reaproveitando e especializando seu comportamento. O ganho real não é reaproveitar código, e sim o **polimorfismo**: escrever código que opera sobre a **base** (`Forma`) e, em tempo de execução, executa a versão **correta** de cada **derivada** (`Circulo`, `Retangulo`). Em C++, isso exige as funções **`virtual`** e o acesso por **ponteiro ou referência** à base.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Uma **tomada universal**: o aparelho (código cliente) só conhece o formato da tomada (a interface `Forma`). Você pode ligar qualquer plugue compatível (`Circulo`, `Quadrado`), e cada um faz o que sabe. Para somar a área de uma lista de formas, o código não precisa saber de que tipo cada uma é.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Termo', 'Significado'],
              linhas: [
                ['Classe base', 'a mais geral (`Forma`)'],
                ['Classe derivada', 'a especializada (`Circulo : public Forma`)'],
                ['`virtual`', 'permite que a derivada substitua o comportamento'],
                ['`override`', 'declara a intenção de substituir (o compilador confere)'],
                ['`= 0` (pura)', 'sem implementação na base: a classe vira **abstrata**'],
                ['`final`', 'proíbe novas substituições ou derivações'],
                ['Polimorfismo', 'mesma chamada, comportamento conforme o tipo real'],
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
          titulo: 'Um exemplo clássico',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <iostream>\n#include <memory>\n#include <numbers>\n#include <vector>\n\nclass Forma {                                       // interface abstrata\npublic:\n    virtual ~Forma() = default;                     // destrutor VIRTUAL (essencial)\n    virtual double area() const = 0;                // pura: toda derivada deve implementar\n    virtual std::string nome() const { return "forma"; }\n};\n\nclass Circulo : public Forma {\npublic:\n    explicit Circulo(double r) : r_(r) {}\n    double area() const override { return std::numbers::pi * r_ * r_; }\n    std::string nome() const override { return "círculo"; }\nprivate:\n    double r_;\n};\n\nclass Retangulo : public Forma {\npublic:\n    Retangulo(double l, double a) : l_(l), a_(a) {}\n    double area() const override { return l_ * a_; }\n    std::string nome() const override { return "retângulo"; }\nprivate:\n    double l_, a_;\n};\n\nint main() {\n    std::vector<std::unique_ptr<Forma>> formas;\n    formas.push_back(std::make_unique<Circulo>(1.0));\n    formas.push_back(std::make_unique<Retangulo>(2.0, 3.0));\n\n    for (const auto& f : formas)\n        std::cout << f->nome() << ": " << f->area() << "\\n";\n    // círculo: 3.14159 ; retângulo: 6\n}',
              legenda:
                '`f->area()` chama a versão do **tipo real** do objeto (**ligação dinâmica**). O vetor guarda `unique_ptr<Forma>` (ponteiros), pois o polimorfismo exige ponteiro ou referência. Conferindo: π × 1² ≈ 3,14159 e 2 × 3 = 6. Exemplo não compilado aqui.',
            },
          ],
        },
        {
          titulo: 'Por que o destrutor virtual é obrigatório',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                'class Base { public: ~Base() { /* sem virtual */ } };\nclass Derivada : public Base {\n    int* dados_ = new int[100];\npublic:\n    ~Derivada() { delete[] dados_; }\n};\n\nBase* p = new Derivada;\ndelete p;      // chama só ~Base(): ~Derivada() NUNCA roda → VAZAMENTO (e comportamento indefinido)',
              legenda:
                'Se uma classe tem funções virtuais, **declare o destrutor `virtual`** (ou `protected` não virtual, em casos especiais). Com `= default`, nada de custo extra além da tabela virtual.',
            },
          ],
        },
        {
          titulo: 'Fatiamento (slicing)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                'void imprimir(Forma f) { /* ERRO de projeto: recebe por VALOR */ }\n// Passar um Circulo para essa função "fatia" o objeto: copia só a parte Forma,\n// perde os dados e o comportamento da derivada. (E Forma é abstrata: nem compila.)\n\nvoid imprimir_certo(const Forma& f) { std::cout << f.nome() << "\\n"; }   // referência: preserva o tipo real',
              legenda:
                '**Sempre** passe objetos polimórficos por **referência** ou **ponteiro**, nunca por valor.',
            },
          ],
        },
        {
          titulo: 'Herança x composição',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Critério', 'Herança (é-um)', 'Composição (tem-um)'],
              linhas: [
                ['Relação', 'Circulo **é uma** Forma', 'Carro **tem um** Motor'],
                ['Acoplamento', 'forte', 'fraco'],
                ['Flexibilidade', 'fixa em tempo de compilação', 'pode trocar o componente'],
                [
                  'Quando usar',
                  'quando a derivada pode substituir a base em **todos** os contextos (princípio de Liskov)',
                  'na maioria dos casos de reutilização',
                ],
              ],
              legenda:
                'Regra de ouro: **prefira composição à herança**; use herança para **interfaces polimórficas**.',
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
          titulo: 'Interfaces e testes com substitutos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                'class Notificador {                          // interface\npublic:\n    virtual ~Notificador() = default;\n    virtual void enviar(const std::string& mensagem) = 0;\n};\n\nclass NotificadorEmail : public Notificador {\npublic:\n    void enviar(const std::string& m) override { /* envia por e-mail */ }\n};\n\nclass NotificadorFalso : public Notificador {   // para testes: só guarda o que "enviou"\npublic:\n    void enviar(const std::string& m) override { enviadas.push_back(m); }\n    std::vector<std::string> enviadas;\n};\n\nvoid alertar(Notificador& n, const std::string& texto) { n.enviar("ALERTA: " + texto); }',
              legenda:
                'O código que usa `Notificador&` **não sabe** se é e-mail, SMS ou um substituto de teste. Isso permite **testar sem enviar mensagens reais** e trocar a implementação sem alterar o cliente. Exemplo não compilado aqui.',
            },
          ],
        },
        {
          titulo: 'Como funciona por baixo (ideia em Python)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# "tabela virtual": cada tipo tem um dicionário nome_do_método → função\ndef area_circulo(obj):    return 3.14159 * obj["r"] ** 2\ndef area_retangulo(obj):  return obj["l"] * obj["a"]\n\nVTABLE = {"circulo": {"area": area_circulo}, "retangulo": {"area": area_retangulo}}\n\nformas = [("circulo", {"r": 1.0}), ("retangulo", {"l": 2.0, "a": 3.0})]\nfor tipo, dados in formas:\n    print(tipo, VTABLE[tipo]["area"](dados))     # circulo 3.14159 | retangulo 6.0',
              legenda:
                'No C++ real, cada objeto polimórfico carrega um **ponteiro oculto (vptr)** para a **vtable** do seu tipo; a chamada virtual faz uma consulta nessa tabela. Exemplo didático, não executado aqui.',
            },
          ],
        },
        {
          titulo: 'Roteiro para desenhar uma hierarquia',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Pergunte: é realmente um "é-um"?',
                  texto: 'Se a derivada não pode substituir a base em tudo, use composição.',
                },
                {
                  titulo: 'Defina uma interface pequena',
                  texto: 'Poucas funções virtuais puras, com contrato claro.',
                },
                { titulo: 'Destrutor virtual', texto: 'Sempre na base polimórfica.' },
                {
                  titulo: 'Use `override` em toda substituição',
                  texto: 'O compilador acusa assinaturas erradas.',
                },
                { titulo: 'Passe por referência ou ponteiro', texto: 'Nunca por valor.' },
                { titulo: 'Teste com substitutos', texto: 'Uma classe falsa valida o cliente.' },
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
                'Interfaces polimórficas aparecem em **plugins, drivers, motores de jogos (entidades), sistemas de renderização, parsers e frameworks**. Hoje, muitos projetos preferem alternativas **sem herança** quando possível: **templates e conceitos** (polimorfismo estático, sem custo de execução), **`std::variant`** e `std::function`. A escolha depende de quanto de flexibilidade em tempo de execução é necessária.',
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
                '**Destrutor não virtual em base polimórfica:** vazamento e comportamento indefinido.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer `override`:** uma pequena diferença na assinatura (um `const` a menos) cria uma **nova** função em vez de substituir a antiga, e a chamada polimórfica não funciona.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Fatiamento:** passar ou guardar objetos da hierarquia por valor.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Chamar virtual no construtor ou destrutor:** a versão chamada é a da classe em construção, não a da derivada final.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Herança só para reaproveitar código** (a "pilha herda de vetor"): expõe operações que quebram o invariante.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Hierarquias profundas** (5 ou mais níveis): difíceis de entender e modificar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`dynamic_cast` em excesso:** sinal de que a interface base está incompleta.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Herança múltipla** e **herança virtual** (problema do "diamante") existem, mas trazem complexidade: use interfaces puras (sem dados) se precisar de múltiplas bases.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma equipe tinha `class Cesta : public Lista` para reaproveitar `adicionar` e `remover`. Depois, alguém chamou `inserirNoMeio` (herdado) e quebrou a regra de negócio "itens por ordem de chegada". A relação **não era "é-um"**: uma cesta *usa* uma lista. Trocar a herança por **composição** (`Lista itens_;` privado, com métodos próprios) resolveu e protegeu o invariante.',
            },
          ],
        },
        {
          titulo: 'Por dentro: vtable, custo e alternativas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma chamada virtual custa uma **indireção** (ler o `vptr`, consultar a vtable, saltar) e **impede a inserção do corpo da função** (*inlining*) quando o compilador não conhece o tipo real, o que pode pesar em laços muito quentes. Há também **perda de localidade de cache** quando objetos de tipos diferentes ficam espalhados por ponteiros. Técnicas de desempenho usam **dados orientados a estrutura** (por exemplo, arrays separados por tipo) em vez de vetores de ponteiros polimórficos. O qualificador `final` ajuda o compilador a **desvirtualizar** chamadas. Alternativas: **CRTP** e **templates** (polimorfismo estático), **`std::variant` + `std::visit`** (conjunto fechado de tipos), e **apagamento de tipo** (*type erasure*, como `std::function`), que dá polimorfismo **sem herança** na interface pública.',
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
                ['Polimorfismo', 'mesma chamada, comportamento conforme o tipo real'],
                ['virtual / override', 'substituição; confira com override'],
                ['Classe abstrata', 'tem função virtual pura (= 0)'],
                ['Destrutor virtual', 'obrigatório na base polimórfica'],
                ['Fatiamento', 'não passar por valor'],
                ['Composição', 'preferida à herança'],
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
                  'O que faz uma função virtual?',
                  'permite que a versão da classe derivada seja chamada através de ponteiro ou referência à base',
                ],
                [
                  'Para que serve override?',
                  'pedir ao compilador que confirme que a função realmente substitui uma virtual da base',
                ],
                [
                  'Por que a base precisa de destrutor virtual?',
                  'para que a destruição por ponteiro da base chame o destrutor da derivada',
                ],
                [
                  'O que é fatiamento?',
                  'perder a parte derivada ao copiar um objeto para o tipo da base',
                ],
                [
                  'Quando preferir composição?',
                  'quando a relação é tem-um ou a derivada não pode substituir a base em todos os contextos',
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
                'Próxima aula: **C++: sobrecarga de operadores e tipos de valor**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
