import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'carreira.m01.a02',
  resumo:
    'Custos, margem e ponto de equilíbrio: custos fixos, custos variáveis, preço, margem de contribuição, ponto de equilíbrio, lucro, preço mínimo, simulação de cenários, formação de preço',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Quanto preciso vender para não ter prejuízo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Antes de lançar um produto ou serviço, é essencial saber **quanto precisa vender** para cobrir os custos. Esse ponto é o **ponto de equilíbrio**: abaixo dele há prejuízo, acima dele há lucro. Para calculá-lo, é preciso separar os **custos fixos** (que não dependem do volume) dos **custos variáveis** (que crescem a cada unidade vendida).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'O que é', 'Exemplos (fictícios)'],
              linhas: [
                [
                  'Custo fixo',
                  'não muda com a quantidade vendida',
                  'hospedagem, ferramentas, internet',
                ],
                [
                  'Custo variável',
                  'cresce a cada venda',
                  'taxa da plataforma de pagamento, embalagem',
                ],
                ['Preço', 'valor cobrado por unidade', 'R$ 30 por mês por cliente'],
                ['Margem de contribuição', 'preço menos custo variável', 'R$ 30 − R$ 3 = R$ 27'],
              ],
              legenda:
                'A **margem de contribuição** é o que sobra de cada venda para pagar os custos fixos.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Uma **lanchonete** paga aluguel todo mês (custo fixo) e gasta pão e recheio a cada lanche (custo variável). Só começa a lucrar depois de vender o suficiente para cobrir o aluguel.',
            },
          ],
        },
        {
          titulo: 'A fórmula',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Ponto de equilíbrio (em unidades) = custos fixos ÷ margem de contribuição por unidade.** Com custos fixos de R$ 540 por mês e margem de R$ 27 por cliente, o equilíbrio ocorre com **20 clientes**.',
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
          titulo: 'Calculando passo a passo',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const custosFixos = 540;      // por mês (fictício)\nconst preco = 30;\nconst custoVariavel = 3;\nconst margem = preco - custoVariavel;\nconst equilibrio = Math.ceil(custosFixos / margem);\nconsole.log("Margem por cliente: " + margem);\nconsole.log("Ponto de equilibrio: " + equilibrio + " clientes");',
              legenda:
                'Use **Math.ceil** porque não existe "parte de cliente": arredonda-se para cima.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Clientes', 'Receita', 'Custos totais', 'Resultado'],
              linhas: [
                ['10', 'R$ 300', 'R$ 570', '−R$ 270'],
                ['20', 'R$ 600', 'R$ 600', 'R$ 0'],
                ['30', 'R$ 900', 'R$ 630', '+R$ 270'],
              ],
              legenda:
                'O resultado muda **R$ 27** a cada cliente: exatamente a margem de contribuição.',
            },
          ],
        },
        {
          titulo: 'Preço e cenários',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Se o preço sobe, a margem aumenta e o equilíbrio chega mais cedo, mas o número de clientes dispostos a pagar pode cair. Se os custos fixos aumentam, é preciso vender mais. Simular **cenários** (pessimista, realista, otimista) mostra quanto o negócio resiste a imprevistos.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Inclua nos custos o **seu próprio tempo**. Um negócio que só "fecha a conta" porque você trabalha de graça não é sustentável.',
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
          titulo: 'Calculando o equilíbrio de uma ideia',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Liste os custos fixos mensais',
                  texto: 'Some tudo que se paga mesmo sem vender.',
                },
                {
                  titulo: 'Estime o custo variável por venda',
                  texto: 'Taxas, insumos, suporte por unidade.',
                },
                {
                  titulo: 'Defina o preço',
                  texto: 'Com base no valor entregue e nas alternativas.',
                },
                {
                  titulo: 'Calcule a margem e o equilíbrio',
                  texto: 'Margem = preço − custo variável.',
                },
                {
                  titulo: 'Simule cenários',
                  texto: 'E se o preço cair 20%? E se os custos subirem?',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Cenário pessimista (fictício): preço R$ 24, custo variável R$ 3\nMargem = 21; equilíbrio = 540 / 21 = 25,7  -> 26 clientes\n\nCenário realista: preço R$ 30 -> 20 clientes\nCenário otimista: preço R$ 36 -> margem 33 -> 17 clientes',
              legenda: 'Comparar cenários mostra **o quanto o preço pesa** no equilíbrio.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Calcule o equilíbrio com custos fixos de R$ 800, preço de R$ 40 e custo variável de R$ 8.',
                'Classifique **cinco custos** do seu projeto em fixos e variáveis.',
                'Simule o que acontece se o preço cair 25%.',
                'Explique por que o **tempo do dono** deve entrar nos custos.',
              ],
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
              texto: '**Esquecer custos** (impostos, taxas, suporte, tempo).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Confundir receita com lucro**: receita é o que entra; lucro é o que sobra.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Margem zero ou negativa**: vender mais só aumenta o prejuízo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Preço baseado só no concorrente**, sem conhecer seus custos.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Este conteúdo é educativo, com números fictícios. Decisões reais de negócio e tributação merecem orientação de um **contador ou consultor**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: alavancagem operacional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quanto maior a parte de custos fixos, maior o efeito da **alavancagem**: abaixo do equilíbrio o prejuízo é grande, mas acima dele o lucro cresce rápido, pois cada venda adicional contribui com a margem inteira. Software costuma ter custo variável baixo e fixo relevante (equipe, infraestrutura), por isso o desafio é **chegar ao volume** que cobre os fixos. Já serviços baseados em horas têm custo variável alto (o próprio tempo) e crescimento limitado pela capacidade de trabalho.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é ponto de equilíbrio?** Volume em que receita e custos se igualam.',
                '**Como calcular?** Custos fixos divididos pela margem de contribuição.',
                '**Custo fixo x variável?** Não depende x depende do volume.',
                '**Receita é lucro?** Não.',
              ],
            },
          ],
        },
        {
          titulo: 'Na prática profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Entender custos e margens ajuda em qualquer área: decidir se um projeto interno compensa, justificar a compra de uma ferramenta ou propor melhorias com estimativa de economia. Em TI, é comum comparar o custo de uma solução com o custo do tempo perdido em tarefas manuais. Quem consegue apresentar esses números de forma simples tem mais chances de ter propostas aprovadas. Vale ainda montar uma **planilha simples** com seus custos e preços, para atualizar os números quando algo mudar (aumento de ferramentas, novo imposto, desconto). Assim a decisão de preço deixa de ser um palpite e passa a ser um cálculo que você consegue explicar a outras pessoas.',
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
                ['Custo fixo', 'independe do volume'],
                ['Custo variável', 'cresce a cada venda'],
                ['Margem', 'preço − custo variável'],
                ['Equilíbrio', 'custos fixos ÷ margem'],
                ['Cenários', 'pessimista, realista, otimista'],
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
                ['Receita é lucro?', 'não'],
                ['Equilíbrio com fixos 540 e margem 27?', '20 clientes'],
                ['Por que arredondar para cima?', 'não há fração de cliente'],
                ['Que custo esquecem?', 'o tempo do dono'],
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
                'Próxima aula: **MVP e validação de hipóteses**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
