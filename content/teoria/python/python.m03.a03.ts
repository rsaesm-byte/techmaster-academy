import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'python.m03.a03',
  resumo:
    'Orientação a objetos em Python: classes, objetos, atributos, métodos, __init__, self, __str__ e __repr__, atributos de classe, propriedades e encapsulamento por convenção.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Juntar dados e comportamento',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Até aqui, os dados ficavam em variáveis, listas e dicionários, e o comportamento em funções soltas. A **orientação a objetos** junta os dois: uma **classe** descreve um tipo de coisa (Conta, Aluno, Pedido) com seus **atributos** (dados) e **métodos** (ações); cada **objeto** (ou instância) é uma coisa concreta desse tipo, com seus próprios valores.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'A classe é a **planta da casa**; os objetos são as casas construídas. Todas seguem a mesma planta, mas cada uma tem sua cor, seus móveis e seus moradores.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Classe', texto: 'Molde que define atributos e métodos.' },
                { termo: 'Objeto (instância)', texto: 'Exemplar criado a partir da classe.' },
                {
                  termo: 'self',
                  texto: 'O próprio objeto, recebido como primeiro parâmetro dos métodos.',
                },
                { termo: '__init__', texto: 'Método chamado ao criar o objeto (o "construtor").' },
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
          titulo: 'A primeira classe',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'class Conta:\n    def __init__(self, titular, saldo=0):\n        self.titular = titular       # atributos do objeto\n        self.saldo = saldo\n\n    def depositar(self, valor):\n        if valor <= 0:\n            raise ValueError("valor deve ser positivo")\n        self.saldo += valor\n\n    def sacar(self, valor):\n        if valor > self.saldo:\n            raise ValueError("saldo insuficiente")\n        self.saldo -= valor\n\nc = Conta("Ana", 100)\nc.depositar(50)\nc.sacar(30)\nprint(c.titular, c.saldo)   # Ana 120',
              legenda:
                'Cada objeto tem o seu `saldo`. O método recebe o objeto em `self`, que o Python passa automaticamente.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Ao chamar `c.depositar(50)`, o Python executa `Conta.depositar(c, 50)`. É por isso que todo método declara `self` como primeiro parâmetro.',
            },
          ],
        },
        {
          titulo: 'Representação textual: __str__ e __repr__',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'class Conta:\n    def __init__(self, titular, saldo=0):\n        self.titular, self.saldo = titular, saldo\n    def __str__(self):                 # para pessoas (print)\n        return f"{self.titular}: R$ {self.saldo:.2f}"\n    def __repr__(self):                # para programadores (depuração)\n        return f"Conta({self.titular!r}, {self.saldo!r})"\n\nc = Conta("Ana", 120)\nprint(c)        # Ana: R$ 120.00\nprint([c])      # [Conta(\'Ana\', 120)]',
              legenda:
                'Sem esses métodos, `print(c)` mostra algo como `<Conta object at 0x...>`, que não ajuda ninguém.',
            },
          ],
        },
        {
          titulo: 'Atributos de classe e métodos especiais',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Recurso', 'Exemplo', 'Para que serve'],
              linhas: [
                [
                  'Atributo de classe',
                  'taxa = 0.02 dentro da classe',
                  'valor compartilhado por todos os objetos',
                ],
                ['@classmethod', 'Conta.de_texto("Ana;100")', 'construtores alternativos'],
                [
                  '@staticmethod',
                  'Conta.eh_valor_valido(10)',
                  'função relacionada, que não usa o objeto',
                ],
                [
                  '@property',
                  'c.saldo_formatado',
                  'atributo calculado, usado como se fosse variável',
                ],
                ['__eq__, __lt__', 'c1 == c2, c1 < c2', 'definir comparações'],
                [
                  '__len__, __iter__',
                  'len(obj), for x in obj',
                  'fazer o objeto se comportar como coleção',
                ],
              ],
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
          titulo: 'Propriedades: validação sem mudar a interface',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'class Temperatura:\n    def __init__(self, celsius):\n        self.celsius = celsius\n\n    @property\n    def celsius(self):\n        return self._celsius\n\n    @celsius.setter\n    def celsius(self, valor):\n        if valor < -273.15:\n            raise ValueError("abaixo do zero absoluto")\n        self._celsius = valor\n\n    @property\n    def fahrenheit(self):\n        return self._celsius * 9 / 5 + 32\n\nt = Temperatura(25)\nprint(t.fahrenheit)   # 77.0\nt.celsius = 30        # passa pela validação',
              legenda:
                'Quem usa a classe lê e escreve `t.celsius` como um atributo comum, mas a validação roda por trás.',
            },
          ],
        },
        {
          titulo: 'Encapsulamento por convenção',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Nome', 'Significado'],
              linhas: [
                ['nome', 'público: pode usar à vontade'],
                ['_nome', '"interno": convenção para não mexer de fora'],
                [
                  '__nome',
                  'o Python reescreve o nome (name mangling) para evitar conflitos em subclasses',
                ],
              ],
              legenda:
                'Python não tem `private` rígido: confia em convenções e na responsabilidade de quem programa.',
            },
          ],
        },
        {
          titulo: 'Exemplo: um carrinho de compras',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'class Carrinho:\n    def __init__(self):\n        self.itens = []\n\n    def adicionar(self, nome, preco, qtd=1):\n        self.itens.append({"nome": nome, "preco": preco, "qtd": qtd})\n\n    def total(self):\n        return sum(i["preco"] * i["qtd"] for i in self.itens)\n\nc = Carrinho()\nc.adicionar("Caneta", 2.5, 4)\nc.adicionar("Caderno", 18.9)\nprint(round(c.total(), 2))   # 28.9',
              legenda:
                'Estado (a lista) e comportamento (os métodos) vivem juntos e protegidos em um só lugar.',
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
                '**Esquecer o `self`.** `def depositar(valor)` falha com "takes 1 positional argument but 2 were given". E dentro do método, use `self.saldo`, não só `saldo`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Lista como atributo de classe.** `itens = []` no corpo da classe é **compartilhada** por todos os objetos. Crie a lista dentro do `__init__`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer `__init__`** ou escrevê-lo errado (`__innit__`): os atributos não são criados e o erro aparece mais tarde (`AttributeError`).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Classe usada como saco de funções.** Se não há estado a guardar, uma função ou um módulo basta.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Classes com **muitos atributos e muitas responsabilidades** ("classes deus") viram difíceis de entender. Divida: cada classe deve ter um motivo claro para existir (princípio da responsabilidade única).',
            },
          ],
        },
        {
          titulo: 'Por dentro: tudo é objeto',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em Python, até as classes são objetos. Quando você escreve `class Conta: ...`, cria um objeto do tipo `type`, que pode ser guardado em variáveis, passado a funções e inspecionado (`Conta.__dict__`, `dir(c)`, `vars(c)`). Cada objeto guarda seus atributos em um dicionário interno, por isso é possível acrescentar atributos a qualquer momento (`c.apelido = "x"`). Essa flexibilidade é poderosa, mas vale ter disciplina: declare todos os atributos no `__init__` para o código ser previsível.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Dê nomes de substantivos às classes (`Pedido`) e de verbos aos métodos (`calcular_total`).',
                'Valide os dados na entrada (no `__init__` e nos setters).',
                'Implemente `__repr__` em todas as classes: facilita muito a depuração.',
              ],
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
                ['class', 'define o molde'],
                ['__init__', 'cria os atributos do objeto'],
                ['self', 'o objeto atual, primeiro parâmetro dos métodos'],
                ['__str__ / __repr__', 'texto para pessoas / para programadores'],
                ['@property', 'atributo calculado ou validado'],
                ['Atributos de classe', 'compartilhados; cuidado com mutáveis'],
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
                  'Qual a diferença entre classe e objeto?',
                  'a classe é o molde; o objeto é uma instância',
                ],
                ['Para que serve self?', 'referir-se ao objeto atual'],
                ['Onde criar a lista de itens de cada objeto?', 'dentro do __init__'],
                ['O que o @property permite?', 'usar um método como se fosse atributo'],
                ['Python tem atributos privados de verdade?', 'não, só convenções (_nome)'],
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
                'Faça os exercícios e os desafios.',
                'Próxima aula: **herança, composição e dataclasses**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
