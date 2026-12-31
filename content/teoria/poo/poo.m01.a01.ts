import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'poo.m01.a01',
  resumo:
    'Classes e objetos: o que é programação orientada a objetos, classe como molde, objeto como instância, atributos, métodos, construtor, self/this, estado e comportamento, atributos de classe e de instância.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Organizar o código como coisas do mundo real',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Na **programação orientada a objetos (POO)**, em vez de espalhar variáveis e funções soltas, agrupamos **dados** e **comportamentos** em unidades chamadas **objetos**. Um objeto `Chamado` guarda título, solicitante e status (dados) e sabe se fechar ou mudar de prioridade (comportamentos). O código passa a refletir o problema real, fica mais fácil de entender, reutilizar e manter.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Uma **classe** é a **forma de bolo** e os **objetos** são os bolos. A forma define o formato; cada bolo assado dela é um objeto próprio, com seu sabor (dados) diferente. Uma só classe pode gerar milhares de objetos.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Classe', texto: 'Molde que define atributos e métodos.' },
                { termo: 'Objeto (instância)', texto: 'Exemplar criado a partir da classe.' },
                { termo: 'Atributo', texto: 'Dado que o objeto guarda (estado).' },
                { termo: 'Método', texto: 'Função que o objeto sabe executar (comportamento).' },
                { termo: 'Construtor', texto: 'Método especial que prepara o objeto ao criá-lo.' },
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
          titulo: 'Sua primeira classe',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'class Chamado:\n    def __init__(self, titulo, solicitante, prioridade=3):   # construtor\n        self.titulo = titulo                                 # atributos\n        self.solicitante = solicitante\n        self.prioridade = prioridade\n        self.aberto = True\n\n    def fechar(self):                                        # método\n        self.aberto = False\n\n    def descricao(self):\n        estado = "aberto" if self.aberto else "fechado"\n        return f"{self.titulo} ({self.solicitante}) - {estado}"\n\n\nc1 = Chamado("Instalar certificado", "Ana", prioridade=2)\nc2 = Chamado("Trocar mouse", "Bruno")\nc1.fechar()\nprint(c1.descricao())    # Instalar certificado (Ana) - fechado\nprint(c2.descricao())    # Trocar mouse (Bruno) - aberto',
              legenda:
                '`self` é o próprio objeto sobre o qual o método foi chamado. Cada objeto tem seus atributos, independentes dos outros.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Linguagem', 'Construtor', 'Referência ao objeto', 'Criar objeto'],
              linhas: [
                ['Python', '`__init__`', '`self`', '`Chamado(...)`'],
                ['Java', 'método com o nome da classe', '`this`', '`new Chamado(...)`'],
                ['C#', 'método com o nome da classe', '`this`', '`new Chamado(...)`'],
                ['JavaScript', '`constructor`', '`this`', '`new Chamado(...)`'],
              ],
              legenda: 'A ideia é a mesma em todas; muda a sintaxe.',
            },
          ],
        },
        {
          titulo: 'Estado e comportamento',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'O que é', 'Exemplo em `Chamado`'],
              linhas: [
                [
                  'Estado',
                  'valores dos atributos em um momento',
                  '`aberto = True`, `prioridade = 2`',
                ],
                ['Comportamento', 'o que o objeto faz', '`fechar()`, `descricao()`'],
                ['Identidade', 'cada objeto é distinto, mesmo com dados iguais', '`c1 is not c2`'],
              ],
            },
          ],
        },
        {
          titulo: 'Atributos de instância e de classe',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'class Chamado:\n    total_criados = 0                 # atributo de CLASSE (compartilhado)\n\n    def __init__(self, titulo):\n        self.titulo = titulo          # atributo de INSTÂNCIA (um por objeto)\n        Chamado.total_criados += 1\n\nChamado("a"); Chamado("b")\nprint(Chamado.total_criados)          # 2',
              legenda:
                'Atributo de classe é compartilhado por todos os objetos; use para contadores e constantes.',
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
          titulo: 'Como achar as classes de um problema',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Descreva o problema em texto',
                  texto: '"O técnico atende chamados de solicitantes de um setor."',
                },
                {
                  titulo: 'Sublinhe os substantivos',
                  texto: 'técnico, chamado, solicitante, setor: candidatos a classes.',
                },
                {
                  titulo: 'Sublinhe os verbos',
                  texto: 'atender, fechar, abrir: candidatos a métodos.',
                },
                { titulo: 'Liste o que cada um precisa saber', texto: 'atributos de cada classe.' },
                {
                  titulo: 'Comece simples',
                  texto: 'Implemente uma classe, teste, e só então acrescente as outras.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Métodos que protegem o estado',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'class Conta:\n    def __init__(self, saldo=0):\n        self.saldo = saldo\n\n    def depositar(self, valor):\n        if valor <= 0:\n            raise ValueError("Valor deve ser positivo")\n        self.saldo += valor\n\n    def sacar(self, valor):\n        if valor > self.saldo:\n            raise ValueError("Saldo insuficiente")\n        self.saldo -= valor',
              legenda: 'Regras de negócio ficam dentro da classe: quem usa não precisa repeti-las.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Sem classe, cada tela do sistema precisaria conferir o saldo antes de sacar. Com a classe, a regra mora em **um** lugar e vale para todas.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Frameworks e sistemas corporativos (Java, C#, Python, JavaScript moderno) são organizados em classes. Ler um código desconhecido começa por perguntar: quais são as classes principais, o que cada uma guarda e que operações oferece? Com essa visão, você navega por um sistema de milhares de linhas sem se perder. Ao propor mudanças, também fica mais fácil dizer **onde** elas pertencem.',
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
                '**Esquecer o `self`** nos métodos em Python (ou o `this` em outras linguagens) e perder o acesso aos atributos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Classe "faz-tudo"** (Deus-objeto): mistura cadastro, e-mail, relatório e banco. Cada classe deve ter um propósito claro.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir atributo de classe com de instância**: mudar um atributo compartilhado afeta todos os objetos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Valores mutáveis como padrão** (`def __init__(self, itens=[])`): a mesma lista é compartilhada entre objetos. Use `None` e crie dentro.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Nomes:** classe no singular e com inicial maiúscula (`Chamado`); métodos com verbos (`fechar`, `calcular_total`).',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Imagine automatizar o atendimento de chamados. Sem classes, haveria dicionários e listas soltos e funções que recebem um monte de parâmetros. Com classes, `Chamado`, `Tecnico` e `Fila` conversam: `fila.proximo()` devolve um `Chamado`, `tecnico.atender(chamado)` o altera. O script fica legível quase como uma frase e é fácil acrescentar um novo comportamento, como registrar o tempo de atendimento, em um único lugar.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o que acontece ao criar um objeto',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando você escreve `Chamado("a")`, a linguagem **reserva memória** para o novo objeto, **liga** esse objeto à sua classe (para encontrar os métodos) e **chama o construtor**, passando o objeto como `self`. A variável guarda uma **referência** a esse objeto, e não uma cópia. Por isso `b = a` faz as duas variáveis apontarem para o mesmo objeto, e alterar por uma é visto pela outra. Quando nenhuma referência resta, o coletor de lixo libera a memória.',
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
                ['Classe', 'molde com atributos e métodos'],
                ['Objeto', 'instância da classe'],
                ['Construtor', 'prepara o objeto ao criar'],
                ['`self` / `this`', 'o próprio objeto'],
                ['Classe x instância', 'atributo compartilhado x próprio'],
                ['Referência', 'variável aponta para o objeto'],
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
                  'a classe é o molde; o objeto é um exemplar dele',
                ],
                ['O que faz o construtor?', 'inicializa o estado do objeto'],
                ['O que é `self`?', 'a referência ao próprio objeto'],
                ['Atributo de classe é de quem?', 'compartilhado por todos os objetos'],
                ['O que é um objeto "faz-tudo"?', 'classe com responsabilidades demais'],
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
                'Próxima aula: **Encapsulamento**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
