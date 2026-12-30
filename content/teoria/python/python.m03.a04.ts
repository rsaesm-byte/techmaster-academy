import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'python.m03.a04',
  resumo:
    'Reaproveitar e especializar classes: herança, super(), polimorfismo, classes abstratas, composição (preferida em muitos casos) e dataclasses para escrever classes de dados com muito menos código.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Relações entre classes',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Classes raramente vivem sozinhas: um Gerente **é um** Funcionário; um Carro **tem um** Motor. A primeira relação (**é um**) modela-se com **herança**; a segunda (**tem um**) com **composição**. Saber escolher entre elas é uma das habilidades mais importantes do design orientado a objetos.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Regra prática famosa: **prefira composição à herança**. Herança cria um acoplamento forte entre classe-mãe e filha; composição monta comportamentos combinando peças independentes, e é mais flexível e fácil de testar.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Herança', texto: 'Uma classe filha reaproveita e estende a classe mãe.' },
                {
                  termo: 'Polimorfismo',
                  texto: 'Objetos diferentes respondem ao mesmo método de formas diferentes.',
                },
                { termo: 'Composição', texto: 'Uma classe contém objetos de outras classes.' },
                {
                  termo: 'dataclass',
                  texto: 'Decorador que gera __init__, __repr__ e __eq__ a partir dos atributos.',
                },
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
          titulo: 'Herança e super()',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'class Funcionario:\n    def __init__(self, nome, salario):\n        self.nome = nome\n        self.salario = salario\n    def bonus(self):\n        return self.salario * 0.05\n\nclass Gerente(Funcionario):\n    def __init__(self, nome, salario, equipe):\n        super().__init__(nome, salario)   # reaproveita o __init__ da mãe\n        self.equipe = equipe\n    def bonus(self):                       # sobrescreve\n        return self.salario * 0.10 + 100 * len(self.equipe)\n\ng = Gerente("Ana", 8000, ["Bia", "Caio"])\nprint(g.bonus())   # 1000.0',
              legenda:
                '`super()` chama o método da classe mãe. `Gerente` herda tudo e redefine o que for diferente.',
            },
          ],
        },
        {
          titulo: 'Polimorfismo e "duck typing"',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'class Cachorro:\n    def falar(self): return "Au"\nclass Gato:\n    def falar(self): return "Miau"\n\nfor animal in [Cachorro(), Gato()]:\n    print(animal.falar())     # cada um responde à sua maneira',
              legenda:
                'Em Python, basta o objeto ter o método: "se anda como pato e grasna como pato, é um pato". Não é preciso parentesco entre as classes.',
            },
          ],
        },
        {
          titulo: 'Composição',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'class Motor:\n    def ligar(self): return "vruum"\n\nclass Carro:\n    def __init__(self):\n        self.motor = Motor()      # Carro TEM um Motor\n    def ligar(self):\n        return self.motor.ligar()\n\nprint(Carro().ligar())',
              legenda:
                'Trocar o motor por um elétrico exige mudar só uma linha, sem mexer em uma árvore de heranças.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Pergunta', 'Se a resposta for sim'],
              linhas: [
                ['X **é um tipo de** Y, em todos os contextos?', 'herança é razoável'],
                ['X **usa** ou **contém** Y?', 'composição'],
                [
                  'Quero só reaproveitar código de Y?',
                  'composição ou função auxiliar, não herança',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Dataclasses',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'from dataclasses import dataclass, field\n\n@dataclass\nclass Produto:\n    nome: str\n    preco: float\n    tags: list[str] = field(default_factory=list)\n\np = Produto("Caneta", 2.5)\nprint(p)                      # Produto(nome="Caneta", preco=2.5, tags=[])\nprint(p == Produto("Caneta", 2.5))   # True\n\n@dataclass(frozen=True, order=True)\nclass Ponto:\n    x: int\n    y: int',
              legenda:
                '`@dataclass` escreve `__init__`, `__repr__` e `__eq__` por você. `frozen=True` torna imutável; `order=True` permite ordenar.',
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
          titulo: 'Classes abstratas: um contrato obrigatório',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'from abc import ABC, abstractmethod\n\nclass Pagamento(ABC):\n    @abstractmethod\n    def pagar(self, valor): ...\n\nclass Pix(Pagamento):\n    def pagar(self, valor):\n        return f"Pix de R$ {valor:.2f} enviado"\n\nclass Cartao(Pagamento):\n    def pagar(self, valor):\n        return f"Cartão debitado em R$ {valor:.2f}"\n\ndef finalizar(compra, forma: Pagamento):\n    print(forma.pagar(compra))\n\nfinalizar(120, Pix())\n# Pagamento() direto gera TypeError: classe abstrata',
              legenda:
                'A função `finalizar` funciona com qualquer forma de pagamento que cumpra o contrato.',
            },
          ],
        },
        {
          titulo: 'Quando usar dataclass',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Situação', 'Escolha'],
              linhas: [
                ['Registro com campos e poucos métodos (DTO)', 'dataclass'],
                ['Muita lógica e comportamento', 'classe comum'],
                [
                  'Dados vindos de fora que precisam de validação',
                  'Pydantic (veja a aula de FastAPI)',
                ],
                ['Estrutura imutável pequena', 'dataclass(frozen=True) ou NamedTuple'],
              ],
            },
          ],
        },
        {
          titulo: 'Herança múltipla e MRO',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Python permite herdar de mais de uma classe. A ordem em que os métodos são procurados é a **MRO** (*method resolution order*), que você consulta com `Classe.__mro__`. É útil para *mixins* (pequenas classes que agregam um comportamento, como `LogMixin`), mas aumenta a complexidade. Use com moderação.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Um `LogMixin` que acrescenta um método `registrar()` pode ser combinado a qualquer classe (`class Pedido(LogMixin, Base)`), sem que `Pedido` precise "ser" um tipo de log. É herança usada para **agregar capacidades**, não para modelar parentesco, e é o uso mais saudável de herança múltipla.',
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
                '**Herdar só para reaproveitar código.** Se "Pilha" herda de "Lista" apenas para usar `append`, ela passa a expor operações que quebram a ideia de pilha. Prefira composição.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer `super().__init__()`.** A classe mãe não inicializa seus atributos e o programa falha adiante com `AttributeError`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Hierarquias profundas.** Cinco níveis de herança são quase impossíveis de entender. Raramente passe de dois ou três.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Lista mutável como padrão em dataclass.** `tags: list = []` é erro (ValueError); use `field(default_factory=list)`.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Violar o contrato da mãe** (princípio de substituição de Liskov): uma filha deve poder ser usada onde a mãe é esperada. Se `Quadrado` herda de `Retangulo` mas quebra a regra de alterar largura e altura de forma independente, o design está errado.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Pergunte "é um?" antes de herdar; na dúvida, componha.',
                'Use classes abstratas ou protocolos (`typing.Protocol`) para definir contratos.',
                'Use dataclasses para dados; deixe a lógica complexa para classes comuns ou funções.',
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
                ['Herança', '"é um"; super() chama a mãe'],
                ['Sobrescrever', 'redefinir o método na filha'],
                ['Polimorfismo', 'mesmo método, comportamentos diferentes'],
                ['Composição', '"tem um": objetos dentro de objetos'],
                ['ABC', 'contrato com métodos abstratos'],
                ['dataclass', 'gera __init__, __repr__, __eq__'],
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
                ['Gerente herda de Funcionario: qual relação?', '"é um" (herança)'],
                ['Para que serve super()?', 'chamar o método da classe mãe'],
                ['Como declarar lista com padrão em dataclass?', 'field(default_factory=list)'],
                ['Por que preferir composição?', 'menos acoplamento e mais flexibilidade'],
                [
                  'O que é duck typing?',
                  'usar objetos pelo comportamento (métodos), não pelo tipo',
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
                'Faça os exercícios e os desafios.',
                'Próxima aula: **biblioteca padrão (json, datetime, collections, re)**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
