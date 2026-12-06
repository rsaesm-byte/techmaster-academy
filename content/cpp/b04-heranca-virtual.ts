import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cx09 = montar({
  id: 'cpp.m02.a04',
  titulo: 'C++: herança e funções virtuais',
  objetivo:
    'Usar herança, virtual e override para obter polimorfismo, e conhecer destrutores virtuais.',
  pre: ['cpp.m02.a03'],
  min: 30,
  diag: mc(
    'Qual palavra permite que uma classe filha reescreva um método e seja chamada por um ponteiro da base?',
    'virtual, na declaração do método da base',
    [
      ['static, que fixa o método na classe', 'static não é sobrescrito.'],
      ['inline, que sugere substituir a chamada pelo corpo', 'inline é otimização.'],
    ],
    'virtual ativa o polimorfismo.',
    0,
  ),
  simples: {
    titulo: 'Famílias de classes',
    texto:
      '```\nclass Animal {\npublic:\n    explicit Animal(std::string nome) : nome_(std::move(nome)) {}\n    virtual ~Animal() = default;\n    virtual std::string som() const { return "..."; }\nprotected:\n    std::string nome_;\n};\n\nclass Cachorro : public Animal {\npublic:\n    using Animal::Animal;\n    std::string som() const override { return "Au!"; }\n};\n\nstd::unique_ptr<Animal> a = std::make_unique<Cachorro>("Rex");\nstd::cout << a->som();   // Au!\n```\n\n- **public** na herança mantém a relação "é um".\n- **virtual / override** especializam.\n- **Destrutor virtual** é obrigatório em bases polimórficas.\n- **Classe abstrata:** `virtual double area() const = 0;` (virtual pura).\n- **Fatiamento (slicing):** copiar um filho por valor para a base perde a parte do filho: use ponteiros ou referências.\n- **final** impede herança ou sobrescrita.\n\nPrefira **composição** quando a relação for "tem um".',
    essencial:
      'virtual permite escolher o método pelo tipo real do objeto; o destrutor da base precisa ser virtual.',
    guiado:
      'Ao herdar:\n1. Confirme a relação "é um".\n2. Marque virtual na base.\n3. Use override.\n4. Faça o destrutor virtual.',
    tecnico:
      'O polimorfismo usa a **tabela virtual (vtable)**: cada objeto polimórfico guarda um ponteiro para ela, com pequeno custo. Sem **destrutor virtual**, apagar um filho via ponteiro da base é **UB**. **Herança múltipla** existe, mas traz o problema do diamante (herança virtual). Hierarquias profundas são frágeis: prefira interfaces pequenas e composição. **std::variant** e **std::visit** são alternativas sem herança.',
  },
  analogia: {
    titulo: 'Árvore genealógica',
    texto:
      'Os filhos herdam traços dos pais, mas cada um tem seu jeito. Pedir a qualquer filho que "fale" produz a fala de cada um.',
    limites: 'Pessoas herdam genes; classes herdam código por decisão do programador.',
  },
  demo: {
    titulo: 'Sons diferentes',
    instrucoes: 'Equivale a métodos sobrescritos.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C++: virtual / override\nclass Animal { som() { return "..."; } }\nclass Cachorro extends Animal { som() { return "Au!"; } }\nclass Gato extends Animal { som() { return "Miau!"; } }\nfor (const a of [new Cachorro(), new Gato(), new Animal()]) console.log(a.som());',
    },
  },
  tecnica: {
    titulo: 'Palavras-chave',
    texto: '- : public Base.\n- virtual e override.\n- = 0: virtual pura.\n- final.',
  },
  diagrama: {
    titulo: 'Chamada polimórfica',
    nos: [
      { forma: 'inicio', texto: 'Ponteiro do tipo Animal*' },
      { forma: 'passo', texto: 'Aponta para um Cachorro' },
      { forma: 'passo', texto: 'Chama som()' },
      { forma: 'fim', texto: 'Executa o override do Cachorro' },
    ],
    descricao: 'O tipo real decide.',
  },
  exemplo: {
    titulo: 'Herança com override',
    codigo: {
      linguagem: 'cpp',
      fonte:
        'class Cachorro : public Animal {\npublic:\n    std::string som() const override { return "Au!"; }\n};',
    },
    comentarios: [
      { linha: 1, texto: 'Herda publicamente de Animal.' },
      { linha: 3, texto: 'override pede ao compilador conferir a assinatura.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'std::unique_ptr<Animal> a = std::make_unique<Cachorro>("Rex");\nstd::cout << a->som();',
      ['Au!'],
      'O método virtual do Cachorro é executado.',
      [{ resposta: '...', feedback: 'Isso seria sem virtual.' }],
      [],
      'cpp',
    ),
    mc(
      'Por que a classe base polimórfica precisa de destrutor virtual?',
      'Para destruir corretamente o objeto filho pelo ponteiro da base',
      [
        ['Para permitir que o programa compile sem avisos', 'O motivo é correção.'],
        ['Para que o objeto ocupe menos memória', 'Não reduz memória.'],
      ],
      'Sem isso, apagar via base é UB.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que é uma função virtual pura?',
      'virtual double area() const = 0;',
      [
        'função sem implementação na base',
        'torna a classe abstrata',
        'obriga as filhas a implementar',
      ],
      'Obriga as classes concretas a implementar.',
      [],
      [],
      'cpp',
    ),
    mc(
      'O que é fatiamento (slicing)?',
      'Perder a parte do filho ao copiar um objeto por valor para a base',
      [
        ['Dividir um vector em partes menores para processar', 'Isso não é slicing.'],
        ['Remover elementos de uma string pelo meio', 'Não se relaciona a herança.'],
      ],
      'Use ponteiros ou referências.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva totalAreas(formas): cada forma é {tipo, a, b}; "circulo" usa raio a (área pi*a*a) e "retangulo" usa lados a e b (área a*b). Devolva a soma arredondada para 2 casas.',
    'function totalAreas(formas) {\n  // seu código aqui\n}',
    'function totalAreas(formas) {\n  let t = 0;\n  for (const f of formas) t += f.tipo === "circulo" ? Math.PI * f.a * f.a : f.a * f.b;\n  return Math.round(t * 100) / 100;\n}',
    'totalAreas',
    [
      { argumentos: [[{ tipo: 'retangulo', a: 2, b: 3 }]], esperado: 6 },
      { argumentos: [[]], esperado: 0 },
      { argumentos: [[{ tipo: 'circulo', a: 1, b: 0 }]], esperado: 3.14 },
      {
        argumentos: [
          [
            { tipo: 'retangulo', a: 1, b: 1 },
            { tipo: 'circulo', a: 1, b: 0 },
          ],
        ],
        esperado: 4.14,
      },
    ],
    ['Escolha a fórmula pelo tipo.', 'Some e arredonde no fim.'],
    'Com polimorfismo, cada classe calcula sua própria área.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['virtual', 'Permite sobrescrever'],
        ['override', 'Confere a sobrescrita'],
        ['= 0', 'Virtual pura'],
        ['final', 'Impede herdar ou sobrescrever'],
      ],
      'Herança em C++.',
    ),
    completar(
      'Complete a sobrescrita.',
      'std::string som() const ___ { return "Au!"; }',
      [{ aceitas: ['override'], feedback: 'Declara a intenção de sobrescrever.' }],
      'Oito letras.',
      'cpp',
    ),
  ],
  explique: {
    enunciado: 'Explique polimorfismo com um exemplo.',
    modelo:
      'Polimorfismo é tratar objetos de classes diferentes pela interface da base, e cada um executa seu comportamento. Um Animal* pode apontar para um Cachorro ou um Gato, e som() produz o som de cada um.',
    rubrica: ['Definiu polimorfismo', 'Citou a base comum', 'Deu exemplo'],
  },
  resumo: [
    'Herança reaproveita código.',
    'virtual e override.',
    'Destrutor virtual na base.',
    'Evite slicing.',
  ],
  cards: [
    ['Reescrever?', 'override.'],
    ['Abstrata?', '= 0.'],
    ['Destrutor?', 'virtual.'],
    ['Impedir herança?', 'final.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: SOLID.',
      'Java: herança e polimorfismo.',
      'C#: virtual e override.',
    ],
    profissional: 'Motores de jogos e frameworks usam polimorfismo intensamente.',
  },
  extra: {
    contexto:
      'Herança e funções virtuais permitem tratar objetos de tipos diferentes de modo uniforme, com cada um agindo à sua maneira. Em C++, esquecer um detalhe (como o destrutor virtual) causa vazamentos sutis.',
    fundamentos:
      '**Herança:** `class Circulo : public Forma { ... };` (herança pública = "é um").\n- Construtor da base primeiro; destrutor da base por último.\n- `protected`: acessível às filhas.\n\n**Funções virtuais e polimorfismo**\n- Base: `virtual double area() const = 0;` (`= 0` torna **pura**; a classe vira **abstrata**).\n- Filha: `double area() const override { ... }`. **`override`** faz o compilador verificar; **`final`** impede novas sobrescritas.\n- Chamando por ponteiro/referência para a base, executa-se a versão do **objeto real** (tabela virtual, *vtable*).\n\n**Destrutor virtual**\n`virtual ~Forma() = default;` **obrigatório** em classes base polimórficas: sem ele, `delete` por ponteiro da base **não** destrói a parte da filha (comportamento indefinido).\n\n**Fatiamento (object slicing):** copiar uma filha para uma variável do tipo base por **valor** descarta a parte da filha e o polimorfismo. Use ponteiros/referências.\n\n**Contêineres de objetos polimórficos:** `std::vector<std::unique_ptr<Forma>>`.\n\n**`dynamic_cast`:** converte com verificação em tempo de execução (precisa de ao menos uma virtual).\n\n**Herança x composição:** prefira composição quando não for claramente "é um". **Interfaces** em C++ = classes abstratas só com virtuais puras.',
    casos:
      '**Caso 1 — lista de formas.**\n`std::vector<std::unique_ptr<Forma>>` com círculos e retângulos; um laço soma `f->area()`.\n\n**Caso 2 — sem destrutor virtual.**\n`Forma* f = new Circulo(...); delete f;` não chama o destrutor de `Circulo`, vazando recursos.\n\n**Caso 3 — fatiamento.**\n`Forma f = circulo;` perde a parte do círculo e `f.area()` não é a do círculo.',
  },
});
