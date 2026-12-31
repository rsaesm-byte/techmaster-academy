import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'poo.m01.a03',
  resumo:
    'Herança: classe base e derivada, reaproveitamento, super(), sobrescrita de métodos, relação "é um", hierarquias, herança múltipla, classes abstratas e quando evitar herança.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Reaproveitar o que já existe',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Herança** permite criar uma classe nova (**filha, derivada**) a partir de outra (**mãe, base**), aproveitando seus atributos e métodos e acrescentando ou modificando o que for diferente. Expressa a relação **"é um"**: um `Gerente` **é um** `Funcionario`; um `ChamadoUrgente` **é um** `Chamado`. O código comum fica em um só lugar, na classe base.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em **árvore genealógica**: a criança herda traços dos pais, mas também tem os seus. A classe filha recebe tudo da base e pode **acrescentar** coisas novas ou **substituir** comportamentos.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Funcionario            (nome, salario, calcular_pagamento())\n   ├── Gerente           (+ equipe, bônus)\n   └── Estagiario        (+ horas, calcula diferente)',
              legenda: 'A classe base guarda o que é comum; as filhas, o que é específico.',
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
          titulo: 'Herança em código',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'class Funcionario:\n    def __init__(self, nome, salario):\n        self.nome = nome\n        self.salario = salario\n\n    def pagamento(self):\n        return self.salario\n\n    def __str__(self):\n        return f"{self.nome}: R$ {self.pagamento():.2f}"\n\n\nclass Gerente(Funcionario):\n    def __init__(self, nome, salario, bonus):\n        super().__init__(nome, salario)     # reaproveita o construtor da base\n        self.bonus = bonus\n\n    def pagamento(self):                    # sobrescrita (override)\n        return super().pagamento() + self.bonus\n\n\nclass Estagiario(Funcionario):\n    def __init__(self, nome, valor_hora, horas):\n        super().__init__(nome, 0)\n        self.valor_hora = valor_hora\n        self.horas = horas\n\n    def pagamento(self):\n        return self.valor_hora * self.horas\n\n\nfor f in (Funcionario("Ana", 3000), Gerente("Bruno", 6000, 1500), Estagiario("Caio", 20, 120)):\n    print(f)',
              legenda:
                '`super()` chama a versão da classe base. Cada classe calcula o pagamento do seu jeito.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Linguagem', 'Declarar herança', 'Chamar a base'],
              linhas: [
                ['Python', '`class Gerente(Funcionario):`', '`super().metodo()`'],
                ['Java', '`class Gerente extends Funcionario`', '`super.metodo()`'],
                ['C#', '`class Gerente : Funcionario`', '`base.Metodo()`'],
                ['JavaScript', '`class Gerente extends Funcionario`', '`super.metodo()`'],
              ],
            },
          ],
        },
        {
          titulo: 'Classes abstratas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma **classe abstrata** é uma base que **não deve ser instanciada** diretamente: ela define o que as filhas precisam implementar. `Forma` é abstrata; só faz sentido criar `Circulo` e `Retangulo`, e ambos devem saber calcular `area()`.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'from abc import ABC, abstractmethod\n\nclass Forma(ABC):\n    @abstractmethod\n    def area(self): ...\n\nclass Retangulo(Forma):\n    def __init__(self, l, a):\n        self.l, self.a = l, a\n    def area(self):\n        return self.l * self.a',
              legenda: 'Tentar criar `Forma()` gera erro; `Retangulo(2, 3)` funciona.',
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
          titulo: 'Teste do "é um"',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Pergunta', 'Resposta', 'Decisão'],
              linhas: [
                ['Gerente **é um** Funcionário?', 'sim', 'herança faz sentido'],
                ['Carro **é um** Motor?', 'não', 'o Carro **tem um** Motor: use composição'],
                [
                  'Pilha **é uma** Lista?',
                  'em parte (uma pilha só deveria permitir empilhar/desempilhar)',
                  'cuidado: prefira composição',
                ],
                [
                  'Quadrado **é um** Retângulo?',
                  'na matemática sim, no código gera problemas ao alterar lados',
                  'cuidado: veja o princípio de Liskov',
                ],
              ],
              legenda: 'Se não houver "é um" verdadeiro, **não use herança**.',
            },
          ],
        },
        {
          titulo: 'Fluxo de decisão',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Encontre o comportamento repetido',
                  texto: 'Duas classes com métodos e atributos quase iguais.',
                },
                {
                  titulo: 'Verifique o "é um"',
                  texto: 'A filha realmente é uma versão especializada da base?',
                },
                {
                  titulo: 'Suba o comum para a base',
                  texto: 'Mova atributos e métodos repetidos.',
                },
                {
                  titulo: 'Sobrescreva só o que difere',
                  texto: 'Use `super()` para reaproveitar.',
                },
                {
                  titulo: 'Teste a base e as filhas',
                  texto: 'As filhas devem poder ser usadas onde a base é esperada.',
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
                'Frameworks usam herança o tempo todo: você estende uma classe base (como `Controller`, `Form`, `Exception`) e sobrescreve o que quer personalizar. Criar suas próprias exceções, por exemplo `class ChamadoInvalido(Exception)`, é uma forma segura e comum de usar herança. Em contrapartida, hierarquias profundas e criadas "por reaproveitar" são uma fonte frequente de código difícil de manter, e muitos times as evitam.',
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
                '**Herdar só para reaproveitar código** sem relação "é um": o acoplamento aperta e mudar a base quebra as filhas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Hierarquias profundas** (5 ou 6 níveis): ninguém sabe de qual classe vem cada método.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Sobrescrever mudando o significado**: a filha faz algo que contradiz a base (o "pinguim que não voa" herdando de `Ave.voar()`).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer o `super().__init__()`**: a parte da base fica sem inicializar.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Herança múltipla** (várias bases) existe em Python e C++, mas exige cuidado com a ordem de busca dos métodos (MRO). Java e C# oferecem interfaces no lugar.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em um sistema que envia notificações, existe `Notificacao` com `enviar()`, e as filhas `NotificacaoEmail`, `NotificacaoSMS`. Quando surge o pedido de "e-mail com anexo, em horário comercial, com cópia ao gestor", o time percebe que as combinações explodem: herança de combinações vira uma árvore enorme. A saída costuma ser **composição**: um objeto de notificação que **tem** um canal e **tem** regras de horário e cópia, combináveis. É o tema da última aula deste módulo.',
            },
          ],
        },
        {
          titulo: 'Por dentro: como o método certo é encontrado',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando você chama `gerente.pagamento()`, a linguagem procura o método primeiro na classe do próprio objeto (`Gerente`), depois sobe pela cadeia de bases (`Funcionario`, `object`) até achar. Esse caminho se chama **ordem de resolução** (*MRO* em Python). Por isso a sobrescrita funciona: a versão mais próxima do objeto vence. Em Python, `Gerente.__mro__` mostra essa ordem; é útil para depurar hierarquias.',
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
                ['Herança', 'filha reaproveita a base'],
                ['"É um"', 'teste para decidir'],
                ['`super()`', 'chama a base'],
                ['Override', 'filha substitui um método'],
                ['Classe abstrata', 'base que não se instancia'],
                ['Cuidado', 'hierarquias profundas e herança por conveniência'],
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
                ['O que a herança expressa?', 'a relação "é um"'],
                ['Para que serve `super()`?', 'chamar a versão da classe base'],
                ['O que é sobrescrita?', 'a filha redefine um método da base'],
                ['Quando evitar herança?', 'quando não há "é um" e basta composição'],
                [
                  'O que é classe abstrata?',
                  'base que define o contrato e não pode ser instanciada',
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
                'Próxima aula: **Polimorfismo e interfaces**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
