import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'engsoft.m02.a02',
  resumo:
    'Diagrama de classes UML: classes, atributos, métodos, visibilidade, associação, multiplicidade, agregação, composição, herança, interfaces e dependência, e como o diagrama se traduz em código.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'A planta das classes',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **diagrama de classes** da UML mostra as **classes** de um sistema, o que cada uma guarda e faz, e **como se relacionam**. É a "planta" que o programador consulta antes de escrever o código e que o time usa para discutir o projeto em um quadro branco. Ele não precisa ser exaustivo: o valor está em mostrar as **ideias principais** do domínio.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É o **organograma de uma empresa**, mas para o código: quais cargos (classes) existem, o que cada um sabe e faz, e quem se reporta a quem (relacionamentos).',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                '┌───────────────────────┐\n│       Chamado         │   ← nome da classe\n├───────────────────────┤\n│ - id : int            │   ← atributos (- privado, + público, # protegido)\n│ - titulo : string     │\n│ - aberto : bool       │\n├───────────────────────┤\n│ + fechar() : void     │   ← métodos\n│ + descricao() : string│\n└───────────────────────┘',
              legenda: 'Três compartimentos: nome, atributos e métodos.',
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
          titulo: 'Relacionamentos entre classes',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Relacionamento', 'Notação', 'Significado', 'Exemplo'],
              linhas: [
                [
                  'Associação',
                  'linha simples',
                  'uma classe conhece a outra',
                  'Solicitante — Chamado',
                ],
                [
                  'Agregação',
                  'losango vazio',
                  '"tem um", a parte existe sozinha',
                  'Departamento ◇— Funcionário',
                ],
                [
                  'Composição',
                  'losango cheio',
                  '"é composto de", a parte morre com o todo',
                  'Pedido ◆— ItemDePedido',
                ],
                [
                  'Herança (generalização)',
                  'seta com ponta vazada',
                  '"é um"',
                  'Gerente ▷ Funcionário',
                ],
                [
                  'Realização',
                  'seta tracejada com ponta vazada',
                  'implementa uma interface',
                  'Email ⇢ Notificador',
                ],
                ['Dependência', 'seta tracejada', 'usa temporariamente', 'Relatório ⇢ Formatador'],
              ],
              legenda:
                'Na dúvida entre agregação e composição, pergunte: se o "todo" for apagado, a "parte" ainda faz sentido? Se não, é composição.',
            },
          ],
        },
        {
          titulo: 'Multiplicidade',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Notação', 'Leitura'],
              linhas: [
                ['`1`', 'exatamente um'],
                ['`0..1`', 'zero ou um (opcional)'],
                ['`*` ou `0..*`', 'zero ou muitos'],
                ['`1..*`', 'um ou muitos'],
                ['`2..5`', 'de dois a cinco'],
              ],
              legenda:
                'Lida nos dois sentidos: "um Cliente faz 0..* Pedidos" e "um Pedido pertence a 1 Cliente".',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Cliente 1 ──────── 0..* Pedido 1 ◆────── 1..* ItemDePedido 0..* ─────── 1 Produto',
              legenda:
                'Os números junto de cada classe dizem quantas instâncias participam daquele lado.',
            },
          ],
        },
        {
          titulo: 'Do diagrama ao código',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['No diagrama', 'No código (Python)'],
              linhas: [
                ['classe', '`class Pedido:`'],
                ['atributo `- itens : List`', '`self._itens = []`'],
                ['método `+ total() : float`', '`def total(self): ...`'],
                ['herança `Gerente ▷ Funcionario`', '`class Gerente(Funcionario):`'],
                [
                  'composição Pedido ◆ Item',
                  'o pedido cria e guarda os itens (`self._itens.append(Item(...))`)',
                ],
                [
                  'associação 0..* Pedidos',
                  '`self.pedidos = []` no Cliente (ou só a referência no Pedido)',
                ],
                ['interface', 'classe abstrata (`ABC`) ou protocolo'],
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
          titulo: 'Modelando uma mini loja',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'from abc import ABC, abstractmethod\n\nclass Produto:\n    def __init__(self, nome, preco):\n        self.nome, self.preco = nome, preco\n\nclass ItemDePedido:                      # parte de Pedido (composição)\n    def __init__(self, produto, quantidade):\n        self.produto, self.quantidade = produto, quantidade\n    def subtotal(self):\n        return self.produto.preco * self.quantidade\n\nclass Pedido:\n    def __init__(self, cliente):\n        self.cliente = cliente           # associação 1\n        self._itens = []                 # composição 1..*\n    def adicionar(self, produto, quantidade):\n        self._itens.append(ItemDePedido(produto, quantidade))\n    def total(self):\n        return sum(i.subtotal() for i in self._itens)\n\nclass Cliente:\n    def __init__(self, nome):\n        self.nome = nome\n        self.pedidos = []                # associação 0..*\n\nclass Desconto(ABC):                     # interface\n    @abstractmethod\n    def aplicar(self, valor): ...\n\nclass DescontoPercentual(Desconto):      # realização\n    def __init__(self, pct): self.pct = pct\n    def aplicar(self, valor): return valor * (1 - self.pct / 100)',
              legenda: 'Cada elemento do diagrama tem um correspondente direto no código.',
            },
          ],
        },
        {
          titulo: 'Como desenhar um bom diagrama',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Comece pelos substantivos do domínio',
                  texto: 'Cliente, Pedido, Produto, Chamado...',
                },
                {
                  titulo: 'Adicione só o essencial',
                  texto: 'Atributos e métodos relevantes para a discussão, não todos.',
                },
                {
                  titulo: 'Ligue as classes e anote a multiplicidade',
                  texto: 'É onde mais se descobrem dúvidas de regra de negócio.',
                },
                {
                  titulo: 'Revise com quem conhece o negócio',
                  texto: '"Um pedido pode ter zero itens?" "Um chamado pode ter vários técnicos?"',
                },
                {
                  titulo: 'Mantenha-o vivo',
                  texto:
                    'Atualize quando o código mudar, ou jogue fora: diagrama desatualizado é pior que nenhum.',
                },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Ferramentas como **PlantUML** e **Mermaid** transformam texto em diagrama e podem ser versionadas no Git junto com o código.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O diagrama de classes é usado com mais frequência em **conversas de projeto** e **documentação de arquitetura** do que como um grande documento. Para quem chega a um sistema legado, gerar o diagrama a partir do código (muitas IDEs fazem) acelera a compreensão: de repente, ficam claras as classes centrais e as ligações entre elas. E, em entrevistas técnicas de desenvolvimento, saber desenhar e explicar um diagrama simples de classes é frequentemente cobrado.',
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
                '**Diagrama com tudo:** dezenas de classes e todos os atributos viram um mural ilegível. Faça diagramas por assunto.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Herança demais:** se não há "é um", use associação ou composição.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Confundir agregação com composição** e a ordem de vida dos objetos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer a multiplicidade**, perdendo as regras (um pedido sem itens é válido?).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Modelar o banco de dados** e chamar de diagrama de classes: são visões diferentes (classes, de comportamento; ER, de dados).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Não é fim em si mesmo:** o objetivo é entender e comunicar o projeto, e não preencher o diagrama.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ao planejar um sistema de reserva de salas, a equipe desenhou `Sala`, `Reserva`, `Usuario` e `Recurso` (projetor, videoconferência). Ao anotar a multiplicidade, surgiu o debate: "uma reserva pode ter várias salas?", "um usuário pode ter reservas sobrepostas?", "o projetor é da sala ou é reservado separado?". Em meia hora de quadro branco, resolveram dúvidas que, descobertas no código, custariam dias de retrabalho.',
            },
          ],
        },
        {
          titulo: 'Por dentro: UML hoje',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A UML nasceu nos anos 1990 com 14 tipos de diagramas, e a prática mostrou que **poucos** são usados no dia a dia: classes, sequência, casos de uso, atividades e, às vezes, implantação. O diagrama de **sequência** (que mostra mensagens entre objetos ao longo do tempo) é o melhor complemento do de classes: um mostra a **estrutura**, o outro o **comportamento**. Em times ágeis, a regra é "modele o suficiente para pensar e conversar", e não "documente tudo antes de programar".',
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
                ['Classe', 'nome, atributos, métodos'],
                ['Visibilidade', '+ público, - privado, # protegido'],
                ['Composição', 'todo e parte morrem juntos'],
                ['Herança', '"é um"'],
                ['Multiplicidade', '1, 0..1, *, 1..*'],
                ['Uso', 'pensar e conversar sobre o projeto'],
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
                ['O que mostra um diagrama de classes?', 'as classes e como se relacionam'],
                [
                  'Qual a diferença entre agregação e composição?',
                  'na composição a parte não existe sem o todo',
                ],
                ['O que significa `0..*`?', 'zero ou muitos'],
                ['Como se representa herança?', 'seta com ponta vazada para a classe base'],
                ['Qual diagrama mostra o comportamento ao longo do tempo?', 'o de sequência'],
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
                'Próxima aula: **Arquitetura de software**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
