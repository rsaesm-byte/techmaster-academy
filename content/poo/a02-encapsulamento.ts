import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const o02 = montar({
  id: 'poo.m01.a02',
  titulo: 'Encapsulamento',
  objetivo: 'Proteger o estado interno de um objeto e expor apenas uma interface segura.',
  pre: ['poo.m01.a01'],
  min: 30,
  diag: mc(
    'Qual problema ocorre se qualquer código puder alterar o saldo de uma conta diretamente?',
    'Valores inválidos, como saldo negativo, entram sem validação',
    [
      [
        'O programa fica mais rápido, pois qualquer código acessa o saldo direto',
        'A velocidade não é o ponto: o risco é de dados inválidos.',
      ],
      [
        'O saldo some da memória quando outro código tenta modificá-lo',
        'O dado não some; ele pode ficar errado sem validação.',
      ],
    ],
    'Encapsulamento = proteger dados e validar as mudanças.',
  ),
  simples: {
    titulo: 'A caixa-preta segura',
    texto:
      '**Encapsulamento** é esconder os detalhes internos e permitir o acesso só por uma **interface** (os métodos públicos).\n\n```\nclass Conta {\n  #saldo = 0;\n  depositar(v) {\n    if (v > 0) this.#saldo += v;\n  }\n  sacar(v) {\n    if (v > this.#saldo) return false;\n    this.#saldo -= v;\n    return true;\n  }\n  get saldo() { return this.#saldo; }\n}\n```\n\n- `#saldo` é **privado**: só a classe o acessa.\n- Os métodos **validam** antes de mudar.\n- O `get` permite ler sem permitir escrever.',
    essencial:
      'Esconda o estado (#privado) e exponha métodos que validam. Assim o objeto nunca fica em estado inválido.',
    guiado:
      'Para encapsular:\n1. Torne os atributos privados (#).\n2. Crie métodos para as operações permitidas.\n3. Valide as regras dentro desses métodos.\n4. Ofereça getters para leitura.\n5. Exponha o mínimo possível.',
    tecnico:
      'Campos `#privados` são aplicados pela linguagem: acessar de fora é um erro de sintaxe. Antes deles, usava-se a convenção `_nome`, que não protege de verdade. Encapsular cria **invariantes**: regras que sempre valem (saldo ≥ 0). Também facilita mudar a implementação interna sem quebrar quem usa. Em Java e C# existem `private`, `protected` e `public`; Python usa convenção com `_` e `__`.',
  },
  analogia: {
    titulo: 'Caixa eletrônico',
    texto:
      'Você não mexe no cofre do caixa eletrônico. Usa botões (a interface): sacar, depositar, ver saldo. Por trás, a máquina confere senha e saldo. Se o cofre ficasse aberto, qualquer um poderia errar ou fraudar.',
    limites: 'Encapsular não é esconder por esconder: é garantir que as regras sejam respeitadas.',
  },
  demo: {
    titulo: 'O saldo protegido',
    instrucoes:
      'Execute: o saque maior que o saldo é recusado. Tente acessar conta.#saldo de fora e veja o erro (apague a linha depois).',
    simulacao: {
      tipo: 'js',
      codigo:
        'class Conta {\n  #saldo = 100;\n  sacar(valor) {\n    if (valor > this.#saldo) {\n      console.log("Saque recusado:", valor);\n      return false;\n    }\n    this.#saldo -= valor;\n    console.log("Saque ok:", valor);\n    return true;\n  }\n  get saldo() {\n    return this.#saldo;\n  }\n}\nconst c = new Conta();\nc.sacar(30);\nc.sacar(500);\nconsole.log("Saldo:", c.saldo);',
    },
  },
  tecnica: {
    titulo: 'Getters e setters',
    texto:
      '**get:** lê um valor calculado ou protegido.\n**set:** altera passando por validação.\nUm setter pode recusar valores inválidos: `set idade(v) { if (v < 0) throw new Error("inválido"); this.#idade = v; }`.\nSem setter, o atributo é somente leitura.',
  },
  diagrama: {
    titulo: 'Acesso ao estado',
    nos: [
      { forma: 'inicio', texto: 'Código externo quer mudar o saldo' },
      { forma: 'passo', texto: 'Chama o método público sacar()' },
      { forma: 'decisao', texto: 'A regra permite?' },
      { forma: 'fim', texto: 'Sim: altera o #saldo. Não: recusa e nada muda' },
    ],
    descricao: 'Só o método toca no dado privado.',
  },
  exemplo: {
    titulo: 'Idade válida',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'class Pessoa {\n  #idade = 0;\n  set idade(v) {\n    if (v >= 0) this.#idade = v;\n  }\n  get idade() {\n    return this.#idade;\n  }\n}\nconst p = new Pessoa();\np.idade = -5;\nconsole.log(p.idade);',
    },
    comentarios: [
      { linha: 3, texto: 'O setter valida antes de gravar.' },
      { linha: 10, texto: 'Valor inválido é ignorado e a idade continua 0.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'class Conta {\n  #saldo = 100;\n  sacar(v) {\n    if (v > this.#saldo) return false;\n    this.#saldo -= v;\n    return true;\n  }\n  get saldo() {\n    return this.#saldo;\n  }\n}\nconst c = new Conta();\nc.sacar(30);\nc.sacar(100);\nconsole.log(c.saldo);',
      ['70'],
      'O saque de 30 passa (saldo 70); o de 100 é recusado.',
      [{ resposta: '0', feedback: 'O segundo saque foi recusado.' }],
    ),
    mc(
      'O que significa um campo privado (#)?',
      'Só o código dentro da classe pode acessá-lo',
      [
        [
          'É criptografado na memória, para ninguém conseguir ler o valor',
          'Privado controla o acesso, e não criptografa nada.',
        ],
        [
          'Fica oculto no console e some das ferramentas de depuração',
          'O controle é de acesso, não de visualização.',
        ],
      ],
      'Privado restringe quem acessa.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'class Conta {\n  #saldo = 100;\n  sacar(v) {\n    if (v > this.#saldo) return false;\n    this.#saldo -= v;\n    return true;\n  }\n}\nconst c = new Conta();\nconsole.log(c.sacar(150));',
      ['false'],
      '150 é maior que o saldo: o saque é recusado e o método devolve false.',
      [{ resposta: 'true', feedback: 'Só devolve true se o saque for aceito.' }],
    ),
    mc(
      'Qual é o principal benefício do encapsulamento?',
      'Garantir que o objeto nunca fique em estado inválido',
      [
        [
          'Deixar o código mais curto, pois reduz a quantidade de atributos',
          'Costuma até aumentar um pouco o código.',
        ],
        [
          'Evitar o uso de classes, concentrando a lógica em funções soltas',
          'Encapsular é um recurso das próprias classes.',
        ],
      ],
      'Pense em invariantes.',
    ),
  ],
  desafio: programaJs(
    'Escreva saldoFinal(operacoes): comece com saldo 0 e aplique cada operação (positivo é depósito, negativo é saque). Um saque que deixaria o saldo negativo deve ser recusado (ignorado). Devolva o saldo final. Use uma classe com campo privado.',
    'function saldoFinal(operacoes) {\n  // seu código aqui\n}',
    'function saldoFinal(operacoes) {\n  class Conta {\n    #saldo = 0;\n    aplicar(v) {\n      if (this.#saldo + v < 0) return;\n      this.#saldo += v;\n    }\n    get saldo() {\n      return this.#saldo;\n    }\n  }\n  const c = new Conta();\n  for (const v of operacoes) c.aplicar(v);\n  return c.saldo;\n}',
    'saldoFinal',
    [
      { argumentos: [[100, -30, -100, 50]], esperado: 120 },
      { argumentos: [[]], esperado: 0 },
      { argumentos: [[-5]], esperado: 0 },
      { argumentos: [[10, -10]], esperado: 0 },
    ],
    [
      'Antes de somar, confira se o resultado ficaria negativo.',
      'A regra fica dentro do método da classe.',
    ],
    'A validação dentro do método impede o estado inválido.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Encapsulamento', 'Esconder o estado e expor uma interface'],
        ['Campo privado', 'Só a própria classe acessa'],
        ['Getter', 'Lê um valor de forma controlada'],
        ['Invariante', 'Regra que sempre deve valer'],
      ],
      'Conceitos de proteção de dados.',
    ),
    completar(
      'Complete: o prefixo de um campo privado em JavaScript.',
      'class Conta {\n  ___saldo = 0;\n}',
      [{ aceitas: ['#'], feedback: 'O # torna o campo privado.' }],
      'Sem ele o campo é público.',
    ),
  ],
  explique: {
    enunciado: 'Explique o que é encapsulamento e por que ele ajuda a evitar erros.',
    modelo:
      'Encapsulamento esconde o estado interno do objeto e só permite mudá-lo por métodos públicos, que validam as regras. Assim o objeto nunca fica em estado inválido (como saldo negativo) e a implementação pode mudar sem quebrar quem o usa.',
    rubrica: [
      'Definiu encapsulamento',
      'Citou campos privados e métodos que validam',
      'Explicou o benefício (estado sempre válido)',
    ],
  },
  resumo: [
    'Estado privado, interface pública.',
    'Métodos validam as regras.',
    'Getters leem; setters validam.',
    'Menos exposição, menos bugs.',
  ],
  cards: [
    ['O que é encapsulamento?', 'Esconder o estado e expor uma interface.'],
    ['Como tornar um campo privado em JS?', 'Prefixo #.'],
    ['O que é uma invariante?', 'Regra que sempre vale para o objeto.'],
    ['Para que serve um getter?', 'Ler um valor de forma controlada.'],
  ],
  conexoes: {
    disciplinas: [
      'Cibersegurança: princípio do menor privilégio, expor o mínimo.',
      'Modelagem e Projeto de Bancos de Dados: restrições de integridade protegem o estado dos dados.',
      'Engenharia de Software: baixo acoplamento.',
    ],
    profissional: 'Boas APIs e bibliotecas escondem os detalhes e deixam só o essencial à mostra.',
  },
  extra: {
    contexto:
      'Encapsulamento significa **proteger os dados do objeto** e permitir mudá-los apenas por regras bem definidas. Evita que qualquer parte do programa deixe o objeto em um estado inválido.',
    fundamentos:
      '**Ideia:** esconder os detalhes internos e expor uma **interface pública** simples. Analogia: você usa o volante e os pedais, sem mexer no motor.\n\n**Modificadores de acesso**\n- **`private`:** só a própria classe.\n- **`protected`:** classe e filhas.\n- **`public`:** qualquer um.\n- (Python usa convenção `_atributo`.)\n\n**Getters e setters:** métodos de leitura e escrita que podem **validar**.\n`setSaldo` rejeita valor negativo; melhor ainda: métodos com sentido de negócio (`depositar`, `sacar`) em vez de "setSaldo".\n\n**Invariantes:** regras que sempre devem valer (saldo ≥ 0). O encapsulamento permite **garanti-las em um único lugar**.\n\n**Benefícios**\n1. **Segurança** dos dados.\n2. **Manutenção:** mude a implementação interna sem quebrar quem usa.\n3. **Menos acoplamento.**\n4. **Código mais legível:** usa-se o que o objeto *faz*, não como ele é por dentro.\n\n**Erro comum:** deixar todos os atributos públicos e getters/setters automáticos para tudo (encapsulamento só de fachada).\n\n**Objetos imutáveis:** sem setters; seguros e simples (ex.: `Dinheiro`, `Data`).',
    casos:
      '**Caso 1 — saldo negativo.**\nCom atributo público, qualquer código faz `conta.saldo = -500`. Com `private` e `sacar()`, a regra é aplicada.\n\n**Caso 2 — mudar a implementação.**\nTrocar a lista interna por outra estrutura sem alterar quem usa a classe.\n\n**Caso 3 — setters demais.**\nSe qualquer um altera tudo, há pouca proteção. Exponha só o necessário.',
  },
});
