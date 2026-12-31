import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'poo.m01.a05',
  resumo:
    'Composição e bom projeto: relação "tem um", composição sobre herança, agregação, injeção de dependência, princípios SOLID, baixo acoplamento e alta coesão, e sinais de código mal projetado.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Montar com peças em vez de herdar de tudo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Composição** é construir objetos complexos **juntando objetos simples**: um `Carro` **tem um** `Motor`, em vez de **ser um** motor. O objeto principal **delega** parte do trabalho às peças. Em geral, é mais flexível que a herança, porque as peças podem ser **trocadas** (inclusive em tempo de execução) e combinadas livremente. Daí o conselho clássico: **"prefira composição à herança"**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em **brinquedos de encaixe**: você monta o que quiser trocando peças. A herança é como esculpir uma estátua: depois de pronta, mudar uma parte exige refazer boa parte da obra.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['', 'Herança', 'Composição'],
              linhas: [
                ['relação', '"é um"', '"tem um"'],
                ['ligação', 'forte, definida no código', 'fraca, pode mudar na execução'],
                ['reuso', 'herda tudo da base', 'usa só o que precisa'],
                ['combinações', 'explodem em hierarquias', 'combinam-se peças'],
                [
                  'indicada quando',
                  'há especialização verdadeira',
                  'há partes e papéis intercambiáveis',
                ],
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
          titulo: 'Composição em código',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'class Email:\n    def enviar(self, destino, texto):\n        print(f"[e-mail] {destino}: {texto}")\n\nclass SMS:\n    def enviar(self, destino, texto):\n        print(f"[sms] {destino}: {texto}")\n\nclass HorarioComercial:\n    def permitido(self, hora):\n        return 8 <= hora < 18\n\nclass Aviso:\n    def __init__(self, canal, regra):         # recebe as peças de fora\n        self.canal = canal\n        self.regra = regra\n\n    def disparar(self, destino, texto, hora):\n        if self.regra.permitido(hora):\n            self.canal.enviar(destino, texto)\n        else:\n            print("Fora do horário: adiado")\n\naviso = Aviso(SMS(), HorarioComercial())\naviso.disparar("ana", "Chamado fechado", hora=20)',
              legenda:
                '`Aviso` **tem** um canal e uma regra; basta trocar as peças para mudar o comportamento. Isso também é **injeção de dependência**.',
            },
          ],
        },
        {
          titulo: 'Composição, agregação e associação',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Relação', 'Ciclo de vida', 'Exemplo'],
              linhas: [
                ['Composição', 'a parte morre com o todo', 'Pedido e seus Itens'],
                ['Agregação', 'a parte existe sozinha', 'Time e Jogadores'],
                ['Associação', 'apenas se conhecem', 'Professor e Aluno'],
              ],
            },
          ],
        },
        {
          titulo: 'Acoplamento e coesão',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'Significa', 'Objetivo'],
              linhas: [
                [
                  'Acoplamento',
                  'o quanto uma classe depende de outras',
                  '**baixo**: mudanças não se espalham',
                ],
                [
                  'Coesão',
                  'o quanto o conteúdo de uma classe faz parte de um mesmo propósito',
                  '**alta**: uma classe, uma responsabilidade',
                ],
              ],
              legenda: 'Bom projeto = classes coesas e pouco acopladas.',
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
          titulo: 'Os princípios SOLID',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Letra', 'Princípio', 'Em uma frase'],
              linhas: [
                ['S', 'Responsabilidade única', 'uma classe, um motivo para mudar'],
                ['O', 'Aberto/fechado', 'estenda o comportamento sem alterar o código existente'],
                ['L', 'Substituição de Liskov', 'a filha pode substituir a base sem surpresas'],
                [
                  'I',
                  'Segregação de interfaces',
                  'várias interfaces pequenas em vez de uma gigante',
                ],
                ['D', 'Inversão de dependência', 'dependa de abstrações, não de classes concretas'],
              ],
              legenda: 'Não são lei: são **guias**. Aplique quando aliviam um problema real.',
            },
          ],
        },
        {
          titulo: 'Refatorando um "faz-tudo"',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Identifique as responsabilidades',
                  texto:
                    'A classe valida, calcula, grava no banco e envia e-mail: quatro motivos para mudar.',
                },
                {
                  titulo: 'Separe em classes',
                  texto: '`Validador`, `Calculadora`, `RepositorioChamados`, `Notificador`.',
                },
                {
                  titulo: 'Injete as dependências',
                  texto: 'O serviço recebe as peças no construtor.',
                },
                {
                  titulo: 'Teste cada peça isolada',
                  texto: 'Cada uma tem um propósito pequeno e fácil de testar.',
                },
                {
                  titulo: 'Mantenha o comportamento',
                  texto: 'Os testes existentes devem continuar passando durante a refatoração.',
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
                'Em revisões de código, as perguntas mais valiosas são do tipo "essa classe tem mais de um motivo para mudar?", "dá para testar isso sem o banco?", "se trocarmos o provedor, quantos arquivos mudam?". Quem treina esse olhar entrega código que sobrevive a novos requisitos. Para quem atua em automações de TI, o benefício é concreto: scripts organizados em peças pequenas são fáceis de reaproveitar de um problema para outro.',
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
              texto: '**Herdar por comodidade** em vez de compor, gerando hierarquias rígidas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Criar objetos dentro da classe** (`self.canal = SMS()`), o que a prende a uma implementação e atrapalha os testes. Receba de fora.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Superengenharia:** aplicar todos os padrões em um script de 50 linhas. Projete na medida da complexidade.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Acoplamento escondido:** variáveis globais e classes que acessam atributos internos de outras.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Sinais de código mal projetado:** classe com centenas de linhas, métodos com muitos parâmetros, muitos `if` por tipo, mudanças que exigem alterar muitos arquivos.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um script de onboarding de usuários criava a conta, enviava e-mail, registrava no Teams e gravava log, tudo em uma função de 300 linhas. Quando o provedor de e-mail mudou, foi preciso reescrever metade da função. Separado em peças (`CriadorDeConta`, `Notificador`, `Registro`), com as dependências injetadas, a troca do provedor passou a significar escrever uma nova classe de notificação, sem tocar nas outras.',
            },
          ],
        },
        {
          titulo: 'Por dentro: inversão de dependência',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Normalmente, o código de alto nível (a regra de negócio) depende do de baixo nível (o banco, o e-mail). A **inversão de dependência** muda a direção: o alto nível define uma **interface** do que precisa (`RepositorioChamados`), e o baixo nível a **implementa**. Assim, a regra de negócio não conhece o SQL Server; quem conhece é um adaptador que a implementa. Trocar de banco ou usar uma versão falsa nos testes torna-se simples, e é a base de arquiteturas como as "limpas" e "hexagonais".',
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
                ['Composição', '"tem um": junte peças'],
                ['Preferir', 'composição à herança'],
                ['Injeção', 'receba as dependências de fora'],
                ['Acoplamento', 'mantenha baixo'],
                ['Coesão', 'mantenha alta'],
                ['SOLID', 'guias, não leis'],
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
                ['Qual a diferença entre herança e composição?', '"é um" contra "tem um"'],
                [
                  'O que é injeção de dependência?',
                  'receber de fora as peças de que a classe precisa',
                ],
                [
                  'O que significa responsabilidade única?',
                  'uma classe com um só motivo para mudar',
                ],
                [
                  'O que é baixo acoplamento?',
                  'pouca dependência entre classes, mudanças não se espalham',
                ],
                [
                  'Por que não criar dependências dentro da classe?',
                  'prende a uma implementação e atrapalha os testes',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Parabéns e próximos passos',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Você concluiu a teoria de **Programação Orientada a Objetos**.',
                'Pratique transformando um script seu em classes pequenas, com as dependências recebidas pelo construtor.',
                'Próximos passos naturais: **Sistemas Operacionais** e **Engenharia de Software**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
