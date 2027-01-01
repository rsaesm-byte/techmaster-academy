import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ml-python.m01.a05',
  resumo:
    'Agrupamento k-means: aprendizado não supervisionado, centros, atribuição, recálculo, convergência, escolha de k, método do cotovelo, inércia, escala, inicialização, limitações',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Descobrir grupos sem gabarito',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Nas aulas anteriores, cada exemplo tinha uma **resposta conhecida** (o rótulo). No **aprendizado não supervisionado**, não há rótulos: o objetivo é **descobrir estrutura** nos dados. O **agrupamento (clustering)** reúne exemplos parecidos em grupos, sem que ninguém diga quais são os grupos.',
            },
            {
              tipo: 'texto',
              texto:
                'O **k-means** é o algoritmo de agrupamento mais conhecido. Você escolhe **quantos grupos (k)** quer e ele encontra **k centros**, de modo que cada ponto pertença ao centro mais próximo.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Imagine espalhar **k pontos de encontro** em uma cidade e pedir que cada pessoa vá ao mais próximo. Depois, cada ponto de encontro se move para o **centro** das pessoas que chegaram a ele. Repetindo, os pontos se acomodam nos bairros naturais.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Supervisionado', 'Não supervisionado'],
              linhas: [
                ['Tem rótulos', 'não tem rótulos'],
                ['Prever uma resposta conhecida', 'descobrir padrões e grupos'],
                ['Regressão, classificação', 'agrupamento, redução de dimensão'],
                ['Mede-se com o gabarito', 'avalia-se pela utilidade e coesão'],
              ],
              legenda:
                'Agrupar é uma **exploração**: o resultado precisa ser interpretado por pessoas.',
            },
          ],
        },
        {
          titulo: 'Onde é usado',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**Marketing:** segmentar clientes por comportamento de compra.',
                '**Documentos:** organizar textos por assunto.',
                '**Imagens:** reduzir o número de cores (quantização).',
                '**TI:** agrupar logs ou chamados parecidos para achar problemas recorrentes.',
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
          titulo: 'Os dois passos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O algoritmo repete dois passos até os centros pararem de mudar: **(1) atribuição**: cada ponto vai para o centro **mais próximo** (normalmente pela distância euclidiana); **(2) atualização**: cada centro passa a ser a **média** dos pontos do seu grupo.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Rodada', 'Centros', 'Grupo A', 'Grupo B'],
              linhas: [
                ['Início', '0 e 5', '1, 2', '3, 10, 11, 12'],
                ['Após atualizar', '1,5 e 9', '1, 2, 3', '10, 11, 12'],
                ['Após atualizar', '2 e 11', '1, 2, 3', '10, 11, 12'],
              ],
              legenda: 'Na terceira rodada nada muda: o algoritmo **convergiu**.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'pontos = [1, 2, 3, 10, 11, 12]\ncentros = [0.0, 5.0]\nfor _ in range(5):\n    grupos = [[], []]\n    for p in pontos:\n        d = [abs(p - c) for c in centros]\n        grupos[d.index(min(d))].append(p)\n    centros = [sum(g) / len(g) for g in grupos]\nprint(centros)   # [2.0, 11.0]',
              legenda: 'A função **index(min(...))** devolve a posição do centro mais próximo.',
            },
          ],
        },
        {
          titulo: 'Escolhendo k',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O k-means **não descobre** o número de grupos: você o informa. Uma técnica comum é o **método do cotovelo**: calcula-se a **inércia** (soma das distâncias ao quadrado de cada ponto ao seu centro) para vários valores de k e procura-se o ponto em que o ganho de aumentar k fica pequeno, formando um "cotovelo" no gráfico. O conhecimento do problema também conta: quantos segmentos a empresa consegue tratar de forma diferente?',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                '**Normalize as variáveis** antes de agrupar. Se uma coluna está em milhares e outra em unidades, a distância será dominada pela primeira.',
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
          titulo: 'Agrupando clientes',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Escolha as variáveis',
                  texto: 'Por exemplo, frequência de compra e valor médio.',
                },
                { titulo: 'Normalize', texto: 'Coloque as variáveis em escalas comparáveis.' },
                { titulo: 'Teste vários k', texto: 'Compare a inércia no método do cotovelo.' },
                {
                  titulo: 'Rode e interprete',
                  texto: 'Olhe o perfil médio de cada grupo e dê nomes.',
                },
                { titulo: 'Valide com pessoas', texto: 'Os grupos fazem sentido para o negócio?' },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def inercia(pontos, centros):\n    total = 0\n    for p in pontos:\n        total += min((p - c) ** 2 for c in centros)\n    return total\n\npontos = [1, 2, 3, 10, 11, 12]\nprint(inercia(pontos, [2, 11]))   # 4',
              legenda: 'Com centros 2 e 11 a inércia é **4**: (1+0+1) para cada grupo.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Faça **uma rodada à mão** com pontos [1, 2, 9, 10] e centros iniciais 0 e 5.',
                'Explique por que o **k-means** é chamado de não supervisionado.',
                'Diga **duas variáveis** que você usaria para segmentar usuários de um aplicativo.',
                'Calcule a **inércia** dos pontos [1, 3, 8, 10] com centros 2 e 9.',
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
              texto: '**Não normalizar** e deixar uma variável dominar a distância.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Acreditar que os grupos são "verdade"**: o algoritmo sempre devolve k grupos, mesmo em dados sem estrutura.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar k-means com formas estranhas**: ele funciona melhor com grupos mais ou menos esféricos e de tamanhos parecidos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Rodar uma vez só**: o resultado depende do sorteio dos centros iniciais.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Grupos são **hipóteses** para explorar, não conclusões. Valide-os com conhecimento do negócio antes de agir.',
            },
          ],
        },
        {
          titulo: 'Por dentro: convergência e inicialização',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A cada rodada, a inércia **não aumenta**, então o algoritmo sempre converge, mas pode parar em um **mínimo local**: uma solução boa, não a melhor. Por isso se executa o algoritmo **várias vezes** com inicializações diferentes e se escolhe o resultado de menor inércia. A variante **k-means++** escolhe centros iniciais bem espalhados, o que melhora a qualidade e acelera a convergência. Para grupos de formato irregular ou com ruído, alternativas como **DBSCAN** ou **agrupamento hierárquico** podem funcionar melhor.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é k-means?** Algoritmo que agrupa pontos em k grupos pela proximidade aos centros.',
                '**Quais os dois passos?** Atribuir ao centro mais próximo e recalcular os centros como médias.',
                '**Como escolher k?** Método do cotovelo e conhecimento do problema.',
                '**Por que normalizar?** Para que nenhuma variável domine a distância.',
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
                'Em equipes de dados, o agrupamento costuma ser uma **etapa exploratória**: antes de montar campanhas ou modelos, descobrem-se perfis de clientes ou padrões de uso. A parte mais valiosa é **interpretar e nomear** cada grupo ("compradores frequentes de baixo valor", "clientes dormentes") e transformar em ações. Em TI, agrupar mensagens de erro parecidas ajuda a identificar as causas mais frequentes de incidentes e a priorizar correções.',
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
                ['Não supervisionado', 'aprende sem rótulos'],
                ['k-means', 'agrupa em k grupos pelo centro mais próximo'],
                ['Dois passos', 'atribuir e recalcular centros'],
                ['Inércia', 'soma das distâncias ao quadrado aos centros'],
                ['Cotovelo', 'ajuda a escolher k'],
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
                ['O k-means descobre o valor de k?', 'não, você o informa'],
                ['Por que rodar várias vezes?', 'o resultado depende dos centros iniciais'],
                ['Quando ele falha?', 'grupos de formato irregular'],
                ['O que fazer antes?', 'normalizar as variáveis'],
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
                'Você concluiu **Machine Learning com Python**: regressão, gradiente descendente, avaliação honesta, métricas de classificação e agrupamento.',
                'Pratique ajustando uma reta a dados seus e **avaliando com treino e teste** separados.',
                'Refaça os desafios de código e revise as **cartas de revisão**.',
                'Próxima disciplina da jornada: **LLMs e RAG na prática**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
