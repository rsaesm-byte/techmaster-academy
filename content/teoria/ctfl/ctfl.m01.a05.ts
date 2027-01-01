import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ctfl.m01.a05',
  resumo:
    'Técnicas de caixa-preta no CTFL 4.0: partição de equivalência, análise de valor limite com dois e três valores, tabela de decisão, transição de estado, cobertura, casos de teste, capítulo 4 com 11 questões',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Testar pela especificação',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'As técnicas de **caixa-preta** derivam casos de teste da **especificação**, sem olhar o código. O capítulo 4 é o **maior do exame (11 questões)** e reúne muitas questões de aplicação (K3), em que você precisa **calcular** casos e cobertura. Dominá-lo é o caminho mais curto para a aprovação.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em **testar uma máquina de refrigerante** sem abrir a máquina: você escolhe moedas válidas, inválidas, valores nos limites e sequências de operações.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Técnica', 'Quando usar', 'Produto'],
              linhas: [
                [
                  'Partição de equivalência',
                  'entradas agrupáveis em faixas',
                  'um valor por partição',
                ],
                ['Valor limite', 'faixas ordenadas', 'valores na borda'],
                ['Tabela de decisão', 'combinações de condições', 'uma regra por coluna'],
                [
                  'Transição de estado',
                  'comportamento depende do histórico',
                  'estados e transições',
                ],
              ],
              legenda: 'Escolha a técnica pelo **tipo de regra**, e não por preferência.',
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
          titulo: 'Partição de equivalência e valor limite',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Na **partição de equivalência**, dividem-se as entradas em grupos que o sistema trata do mesmo jeito; basta **um valor por partição**. A **cobertura** é o número de partições testadas dividido pelo total. O **valor limite** testa as bordas, onde os erros se concentram.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Regra fictícia', 'Partições', 'Limites'],
              linhas: [
                [
                  'idade de 18 a 65 é válida (2 valores)',
                  'menor que 18; de 18 a 65; maior que 65',
                  '17, 18, 65, 66',
                ],
                ['mesma regra (3 valores)', 'as mesmas três partições', '17, 18, 19, 64, 65, 66'],
              ],
              legenda:
                'Em **2 valores**, testa-se o limite e o vizinho da partição adjacente; em **3 valores**, o limite e os dois vizinhos.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function valido(idade) {\n  return idade >= 18 && idade <= 65;\n}\nconst limites2 = [17, 18, 65, 66];\nlimites2.forEach((i) => console.log(i, valido(i)));\n// 17 false, 18 true, 65 true, 66 false',
              legenda:
                'Os quatro valores cobrem as duas bordas; um erro como `>` no lugar de `>=` seria pego pelo 18.',
            },
          ],
        },
        {
          titulo: 'Tabela de decisão e transição de estado',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **tabela de decisão** lista condições e ações; cada coluna é uma **regra**. A cobertura é a proporção de regras viáveis testadas. Já a **transição de estado** modela estados, eventos e transições; coberturas típicas: **todos os estados**, **transições válidas** e **todas as transições** (incluindo inválidas).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Condição / ação', 'R1', 'R2', 'R3', 'R4'],
              linhas: [
                ['cliente fiel', 'S', 'S', 'N', 'N'],
                ['compra acima de 100', 'S', 'N', 'S', 'N'],
                ['desconto de 10%', 'X', '', 'X', ''],
                ['frete grátis', 'X', 'X', '', ''],
              ],
              legenda:
                'Quatro regras com duas condições binárias; remova as **impossíveis** antes de medir a cobertura.',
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
          titulo: 'Exercício resolvido de cobertura',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Liste as partições',
                  texto: 'Menor que 18, de 18 a 65, maior que 65: **3 partições**.',
                },
                { titulo: 'Escolha um valor por partição', texto: 'Por exemplo 10, 30 e 70.' },
                {
                  titulo: 'Calcule a cobertura',
                  texto: 'Se você testou 10 e 30, cobriu 2 de 3, ou cerca de **67%**.',
                },
                {
                  titulo: 'Acrescente limites',
                  texto: 'Inclua 17, 18, 65, 66 para o valor limite de 2 valores.',
                },
                {
                  titulo: 'Confira a quantidade',
                  texto: 'Pergunte se a questão pede 2 ou 3 valores.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Estados: Aberto, Pago, Enviado, Entregue\nTransições válidas: Aberto->Pago, Pago->Enviado, Enviado->Entregue\nCobertura de estados: 4 casos de sequência cobrem os 4 estados\nCobertura de transições válidas: 3 transições para 100%',
              legenda:
                'Conte **estados** e **transições** separadamente: a prova gosta de misturar.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Uma regra aceita notas de **0 a 10**. Monte as partições e os valores limite de 2 e de 3 valores.',
                'Faça uma **tabela de decisão** para um desconto com duas condições.',
                'Desenhe os estados de um **pedido** e conte as transições válidas.',
                'Calcule a **cobertura de partições** se você testou 3 de 5.',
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
          titulo: 'Armadilhas comuns',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: 'Confundir **2 valores** e **3 valores** no valor limite.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: 'Contar como "regras" combinações **impossíveis** na tabela de decisão.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                'Testar **só transições válidas** e esquecer que "todas as transições" inclui as inválidas.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Leia sempre **de que cobertura** a questão fala (partição, limite, regra, estado ou transição).',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que os limites acham defeitos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Erros de programação se concentram em comparações: `<` no lugar de `<=`, contagem que começa em zero ou um, arredondamentos. Esses erros só aparecem perto da borda, por isso os valores limite têm alto poder de detecção com poucos casos. A partição reduz o número de casos sem perder variedade de comportamento.',
            },
          ],
        },
        {
          titulo: 'Para a prova',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Capítulo 4: **11 questões**, com parte delas em nível K3 (aplicar).',
                'Pratique **contas de cobertura** até fazer de cabeça.',
                'Ao ler a questão, **desenhe** a faixa e marque os limites.',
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
                'Essas técnicas reduzem o teste de milhares de combinações a um conjunto defensável. Em uma entrevista, descrever como você partiria um campo de formulário em classes e escolheria bordas mostra método, e não tentativa e erro. Documentar a técnica usada em cada caso ajuda quem revisa a qualidade do conjunto de testes. Outro hábito útil é anotar, ao lado de cada caso, **qual partição ou limite** ele representa e **qual resultado esperado** foi derivado da especificação. Assim, quando o requisito mudar, fica fácil achar os casos afetados, e quando um defeito escapar, você consegue verificar se faltou uma partição ou se o caso existia e não foi executado.',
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
                ['Partição', 'um valor por grupo equivalente'],
                ['Limite 2 valores', 'borda e vizinho da partição adjacente'],
                ['Limite 3 valores', 'borda e os dois vizinhos'],
                ['Tabela de decisão', 'regras em colunas; cobertura das viáveis'],
                ['Transição de estado', 'estados, eventos e transições'],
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
                ['Cobertura de partições 3 de 5?', '60%'],
                ['Quantas regras em 2 condições binárias?', '4 combinações'],
                ['Qual técnica usa histórico?', 'transição de estado'],
                ['A caixa-preta olha o código?', 'não, a especificação'],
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
                'Próxima aula: **Caixa-branca, experiência e colaboração**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
