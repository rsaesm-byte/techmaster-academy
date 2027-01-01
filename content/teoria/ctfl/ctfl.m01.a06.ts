import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ctfl.m01.a06',
  resumo:
    'Caixa-branca no CTFL 4.0: cobertura de instruções e de decisões, técnicas baseadas em experiência, suposição de erro, teste exploratório, checklist, abordagens baseadas em colaboração, histórias de usuário, critérios de aceite, ATDD',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Testar pela estrutura',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'As técnicas de **caixa-branca** usam a **estrutura interna** (código, fluxo) como base. O programa cobre **cobertura de instruções** e **cobertura de decisões**. A cobertura de instruções conta quantas linhas executáveis foram executadas; a de decisões conta quantos resultados (verdadeiro/falso) de cada decisão foram exercitados.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Imagine um mapa de estradas: passar por **todas as cidades** é cobertura de instruções; passar por **todos os caminhos de cada bifurcação** é cobertura de decisões.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Cobertura', 'Mede', 'Regra de ouro'],
              linhas: [
                [
                  'Instruções',
                  'proporção de instruções executadas',
                  '100% não garante testar todos os desvios',
                ],
                [
                  'Decisões',
                  'proporção de resultados de decisão exercitados',
                  '100% implica 100% de instruções',
                ],
              ],
              legenda:
                'A relação é **em um sentido só**: decisão 100% garante instrução 100%, mas o inverso não vale.',
            },
          ],
        },
        {
          titulo: 'Técnicas baseadas em experiência',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**Suposição de erro**: prever defeitos prováveis com base em experiência e em defeitos passados.',
                '**Teste exploratório**: aprender, projetar e executar ao mesmo tempo, com registro de sessão.',
                '**Baseado em checklist**: roteiro de itens que orienta e padroniza a verificação.',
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
          titulo: 'Calculando cobertura',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'No exame, você recebe um trecho de código ou um fluxograma e uma lista de casos, e calcula a cobertura. O segredo é **anotar quais instruções e quais resultados cada caso exerce**.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def classificar(nota):\n    if nota >= 7:\n        return "aprovado"\n    return "reprovado"\n\n# caso A: nota 8  -> executa o if (verdadeiro) e o return "aprovado"\n# caso B: nota 5  -> pula o if (falso) e executa return "reprovado"\n# só A: instruções 2 de 3 (cerca de 67%), decisões 1 de 2 (50%)\n# A e B: instruções 100% e decisões 100%',
              legenda:
                'Com **um caso** não se cobre tudo; com **dois casos** (um para cada resultado da decisão) atinge-se 100%.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Casos executados', 'Instruções cobertas', 'Decisões cobertas'],
              linhas: [
                ['A (nota 8)', '2 de 3', '1 de 2'],
                ['B (nota 5)', '2 de 3', '1 de 2'],
                ['A e B', '3 de 3', '2 de 2'],
              ],
              legenda:
                'Note que cada caso cobre **parte** das duas coberturas; o conjunto completa.',
            },
          ],
        },
        {
          titulo: 'Colaboração e critérios de aceite',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O programa também trata de abordagens **baseadas em colaboração**. Histórias de usuário seguem os **3 Cs**: **cartão** (descrição curta), **conversação** (detalhamento entre pessoas) e **confirmação** (critérios de aceite). Boas histórias seguem o **INVEST**: independentes, negociáveis, valiosas, estimáveis, pequenas e testáveis. No **ATDD**, os testes de aceite são definidos **antes** da implementação, com o cliente.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Formato de critério', 'Exemplo fictício'],
              linhas: [
                ['Lista de verificação', 'o botão fica desabilitado até preencher e-mail'],
                [
                  'Dado/Quando/Então',
                  'Dado carrinho vazio, Quando abro o pagamento, Então vejo aviso',
                ],
              ],
              legenda: 'Critérios devem ser **verificáveis**: quem lê sabe se passou ou não.',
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
          titulo: 'Praticando',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Numere as instruções',
                  texto: 'Marque cada linha executável no código.',
                },
                { titulo: 'Marque as decisões', texto: 'Cada decisão tem dois resultados.' },
                {
                  titulo: 'Rastreie cada caso',
                  texto: 'Anote instruções e resultados exercitados.',
                },
                { titulo: 'Some a cobertura', texto: 'Una o que os casos cobriram.' },
                {
                  titulo: 'Calcule a porcentagem',
                  texto: 'Cobertas dividido por total, vezes 100.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'História: Como cliente, quero recuperar minha senha\n          para voltar a acessar minha conta.\nCritérios:\n  Dado e-mail cadastrado, Quando peço recuperação,\n    Então recebo um link válido por 30 minutos.\n  Dado e-mail não cadastrado, Quando peço recuperação,\n    Então vejo mensagem neutra, sem revelar se o e-mail existe.',
              legenda: 'Repare que o segundo critério também protege a **segurança**.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Escreva uma função com **duas decisões** e monte casos para 100% de decisões.',
                'Explique por que **100% de instruções** não basta.',
                'Escreva **três critérios de aceite** para "editar perfil".',
                'Liste dois **riscos** do teste exploratório sem registro de sessão.',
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
              texto: 'Achar que **100% de cobertura** significa software sem defeitos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: 'Achar que cobertura de instrução 100% garante **100% de decisão**.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                'Tratar o teste exploratório como **improviso**: ele tem objetivo (carta de teste), tempo e registro.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto: 'Critérios de aceite vagos ("funciona bem") não são verificáveis.',
            },
          ],
        },
        {
          titulo: 'Por dentro: técnicas se complementam',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada técnica tem pontos cegos. A caixa-preta não vê código que ninguém especificou; a caixa-branca não percebe requisitos omitidos; a experiência acha o que nenhuma técnica formal previu, mas depende de quem testa. Bons conjuntos de teste **combinam** as três abordagens e usam a cobertura como indicador de lacunas, e não como meta absoluta.',
            },
          ],
        },
        {
          titulo: 'Para a prova',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'O programa trata **instrução e decisão**: não trate de outras coberturas como se fossem cobradas.',
                'Saiba as **três técnicas de experiência** e quando cada uma é mais útil.',
                'Decore os **3 Cs** e o **INVEST**.',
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
                'Em projetos reais, ferramentas de cobertura apontam linhas que nenhum teste tocou, e o time decide se vale criar testes novos. Sessões exploratórias curtas, com um objetivo claro, costumam achar defeitos de usabilidade e integração que scripts não veem. Registrar o que foi explorado e o que foi achado permite repetir e melhorar a abordagem. Uma boa prática é combinar os dois mundos: deixar a automação cuidar da regressão estável e usar sessões exploratórias nas áreas novas ou de maior risco. Em entrevistas, mostre que você escolhe a técnica pelo risco e pelo objetivo, e que sabe explicar o limite de cada métrica de cobertura sem prometer mais do que ela entrega.',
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
                ['Instruções', 'proporção de instruções executadas'],
                ['Decisões', 'proporção de resultados de decisão'],
                ['Experiência', 'suposição de erro, exploratório, checklist'],
                ['3 Cs', 'cartão, conversação, confirmação'],
                ['ATDD', 'testes de aceite antes do código'],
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
                ['100% de decisão implica instrução 100%?', 'sim'],
                ['100% de instrução implica decisão 100%?', 'não'],
                ['O exploratório tem registro?', 'sim, sessão e notas'],
                ['O que torna um critério bom?', 'ser verificável'],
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
                'Próxima aula: **Gerenciamento de testes**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
