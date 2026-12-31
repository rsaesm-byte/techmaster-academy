import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'poo.m01.a02',
  resumo:
    'Encapsulamento: esconder detalhes internos, atributos públicos e privados, getters e setters, propriedades em Python (@property), validação, invariantes e interface mínima de uma classe.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Esconder o motor, mostrar o volante',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Encapsulamento** é manter os **dados de um objeto protegidos** e permitir o acesso apenas por **métodos controlados**. Quem usa a classe conhece a **interface** (o que ela oferece) e não precisa saber **como** funciona por dentro. Isso permite mudar a implementação sem quebrar quem a usa, e impede que o estado do objeto fique inválido.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Você dirige um carro usando **volante e pedais**, sem mexer direto no motor. O fabricante pode trocar o motor por outro e o jeito de dirigir continua o mesmo. O volante e os pedais são a **interface**; o motor é o **detalhe interno**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Visibilidade', 'Significado', 'Java e C#', 'Python (convenção)'],
              linhas: [
                ['Pública', 'qualquer um acessa', '`public`', '`nome`'],
                ['Protegida', 'a classe e suas filhas', '`protected`', '`_nome`'],
                [
                  'Privada',
                  'só a própria classe',
                  '`private`',
                  '`__nome` (renomeia o nome interno)',
                ],
              ],
              legenda:
                'Python não impede o acesso: o sublinhado é um **combinado** entre programadores.',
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
          titulo: 'Sem encapsulamento, o estado quebra',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'class ContaFragil:\n    def __init__(self):\n        self.saldo = 0\n\nc = ContaFragil()\nc.saldo = -99999        # nada impede um estado absurdo\n',
              legenda: 'Qualquer código pode deixar o objeto inválido.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'class Conta:\n    def __init__(self, saldo_inicial=0):\n        self.__saldo = 0                  # privado por convenção forte\n        if saldo_inicial:\n            self.depositar(saldo_inicial)\n\n    @property\n    def saldo(self):                      # leitura permitida\n        return self.__saldo\n\n    def depositar(self, valor):\n        if valor <= 0:\n            raise ValueError("Valor deve ser positivo")\n        self.__saldo += valor\n\n    def sacar(self, valor):\n        if valor > self.__saldo:\n            raise ValueError("Saldo insuficiente")\n        self.__saldo -= valor\n\nc = Conta(100)\nprint(c.saldo)           # 100\nc.sacar(30)\n# c.saldo = 5            # erro: a propriedade não tem setter',
              legenda: 'Só os métodos alteram o saldo, e sempre respeitando as regras.',
            },
          ],
        },
        {
          titulo: 'Getters, setters e propriedades',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Linguagem', 'Como expor um atributo com controle'],
              linhas: [
                ['Java', '`getSaldo()` e `setSaldo(...)`'],
                ['C#', 'propriedades: `public decimal Saldo { get; private set; }`'],
                ['Python', '`@property` e `@saldo.setter`'],
                ['JavaScript', '`get saldo()` e campos privados `#saldo`'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Nem todo atributo precisa de setter. Se ninguém de fora deve alterá-lo diretamente, **não ofereça** o setter: ofereça operações com significado, como `depositar`.',
            },
          ],
        },
        {
          titulo: 'Invariantes',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma **invariante** é uma regra que deve ser sempre verdadeira para o objeto: "o saldo nunca é negativo", "a data de fechamento não é anterior à de abertura". O encapsulamento existe, em grande parte, para **garantir invariantes**: como todo acesso passa por métodos da classe, é nela que as regras são conferidas.',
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
          titulo: 'Setter com validação',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'class Chamado:\n    PRIORIDADES = (1, 2, 3)\n\n    def __init__(self, titulo, prioridade=3):\n        self._titulo = titulo\n        self._prioridade = 3\n        self.prioridade = prioridade        # usa o setter e valida\n\n    @property\n    def prioridade(self):\n        return self._prioridade\n\n    @prioridade.setter\n    def prioridade(self, valor):\n        if valor not in self.PRIORIDADES:\n            raise ValueError(f"Prioridade deve ser uma de {self.PRIORIDADES}")\n        self._prioridade = valor\n\nc = Chamado("Rede caiu", prioridade=1)\nc.prioridade = 2        # ok\nc.prioridade = 9        # ValueError',
              legenda: 'Para quem usa, parece um simples atributo; por dentro, há validação.',
            },
          ],
        },
        {
          titulo: 'Projetando a interface',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Liste o que os outros precisam fazer',
                  texto: 'Por exemplo: depositar, sacar, consultar saldo.',
                },
                {
                  titulo: 'Exponha só isso',
                  texto: 'Cada método público é uma promessa que você precisará manter.',
                },
                {
                  titulo: 'Mantenha o resto privado',
                  texto: 'Detalhes internos podem mudar à vontade.',
                },
                {
                  titulo: 'Prefira operações a setters',
                  texto: '`fechar()` comunica melhor que `aberto = False`.',
                },
                {
                  titulo: 'Documente a interface',
                  texto: 'Nomes claros e comentários curtos sobre regras e erros.',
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
                'Em equipes, o encapsulamento é um **acordo de convivência**: você pode reescrever por dentro uma classe sem avisar ninguém, desde que a interface continue a mesma. Isso reduz bastante o medo de mexer no código. Em bibliotecas públicas, a distinção entre o que é interface (estável) e o que é interno (pode mudar) determina se uma atualização quebra ou não os projetos que a utilizam.',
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
                '**Getters e setters para tudo, mecanicamente**: se cada atributo tem os dois, o encapsulamento é só aparente.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Devolver estruturas internas mutáveis** (a lista de itens): quem recebe pode alterar o estado por fora. Devolva uma cópia ou uma visão somente leitura.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Acessar `_atributo` de outra classe** em Python: funciona, mas quebra o combinado e o código fica frágil.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Validar só na tela:** a regra precisa estar na classe, para valer em qualquer entrada.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Segurança não é encapsulamento:** `private` organiza o código, não protege segredos. Senhas e chaves não devem ficar em atributos "escondidos" do código.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma classe `ListaDeTarefas` guarda os itens em uma lista interna. Se o método `itens()` devolvesse a própria lista, qualquer parte do sistema poderia inserir ou remover tarefas sem passar pelas regras (limite máximo, registro no histórico). Ao devolver `tuple(self._itens)` e oferecer `adicionar()` e `remover()`, a classe mantém o controle. É um pequeno cuidado que previne bugs difíceis de achar, pois o estado só muda em um lugar.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o "private" do Python',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em Python, `__saldo` sofre *name mangling*: o interpretador renomeia internamente para `_Conta__saldo`. Isso evita colisões em heranças e desencoraja o acesso, mas **não** o impede de verdade. Já Java e C# verificam a visibilidade na compilação, e tentar acessar um membro privado de fora gera erro. A filosofia de Python é "somos todos adultos": confia-se na convenção. Em qualquer linguagem, o que realmente protege o código é o **projeto da interface**, não a palavra-chave.',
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
                ['Encapsulamento', 'proteger o estado e expor operações'],
                ['Interface', 'o que a classe oferece'],
                ['Invariante', 'regra sempre verdadeira'],
                ['`@property`', 'acesso controlado em Python'],
                ['Setter', 'só quando fizer sentido'],
                ['Cópia', 'não devolva a lista interna'],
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
                  'Para que serve o encapsulamento?',
                  'proteger o estado e permitir mudar o interior sem quebrar quem usa',
                ],
                ['O que é uma invariante?', 'regra que deve valer sempre para o objeto'],
                ['Em Python, `_x` impede o acesso?', 'não, é uma convenção'],
                [
                  'Por que não devolver a lista interna?',
                  'quem recebe poderia alterar o estado por fora',
                ],
                ['Prefira setters ou operações?', 'operações com significado, como `depositar`'],
              ],
            },
          ],
        },
        {
          titulo: 'Para continuar',
          blocos: [
            {
              tipo: 'lista',
              itens: ['Faça os exercícios e os desafios da aula.', 'Próxima aula: **Herança**.'],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
