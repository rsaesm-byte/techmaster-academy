import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'analise-dados.m01.a05',
  resumo:
    'Visualização e comunicação de dados: escolha do gráfico (barras, linhas, dispersão, histograma, boxplot, pizza), correlação de Pearson, correlação versus causalidade, eixos, cores, acessibilidade, gráficos enganosos e narrativa com dados.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Mostrar para que o outro entenda',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma boa visualização permite que o leitor perceba em **segundos** o que levaria minutos numa tabela: qual categoria é maior, como algo muda no tempo, se duas coisas andam juntas. O gráfico certo depende da **pergunta**: comparar, acompanhar uma evolução, ver a distribuição ou relacionar duas variáveis. Já a **narrativa** (*data storytelling*) liga os gráficos a uma conclusão e a uma ação.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O gráfico é a **placa de trânsito** dos dados: deve ser entendido de relance, sem manual. Se o motorista precisar parar e decifrar a placa, ela falhou.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Pergunta', 'Gráfico indicado', 'Evite'],
              linhas: [
                [
                  'Comparar categorias',
                  'barras (horizontais se rótulos longos)',
                  'pizza com muitas fatias',
                ],
                ['Evolução no tempo', 'linhas', 'barras 3D'],
                [
                  'Relação entre duas variáveis numéricas',
                  'dispersão (scatter)',
                  'linhas ligando pontos sem ordem',
                ],
                ['Distribuição de uma variável', 'histograma ou boxplot', 'média sozinha'],
                [
                  'Partes de um todo (poucas)',
                  'barras empilhadas ou pizza com 2 a 4 fatias',
                  'pizza com 10 fatias',
                ],
                ['Muitos números exatos', 'tabela', 'gráfico decorativo'],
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
          titulo: 'Correlação de Pearson',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **correlação** mede o quanto duas variáveis numéricas **variam juntas** de forma **linear**. O coeficiente **r** vai de **−1** (relação linear negativa perfeita) a **+1** (positiva perfeita); **0** indica ausência de relação linear.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'x (horas de treino): 1 2 3 4 5        média x = 3\ny (chamados resolvidos): 2 4 5 4 5     média y = 4\n\ndesvios x: -2 -1  0  1  2\ndesvios y: -2  0  1  0  1\nprodutos:   4  0  0  0  2     soma = 6\nquadrados x: 4 1 0 1 4        soma = 10\nquadrados y: 4 0 1 0 1        soma =  6\n\nr = 6 / √(10 × 6) = 6 / √60 ≈ 0,77   (correlação positiva forte)',
              legenda: 'Fórmula: r = Σ(dx · dy) / √(Σdx² · Σdy²). Dados fictícios.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['|r|', 'Leitura aproximada'],
              linhas: [
                ['0,0 a 0,2', 'muito fraca ou nula'],
                ['0,2 a 0,4', 'fraca'],
                ['0,4 a 0,7', 'moderada'],
                ['0,7 a 0,9', 'forte'],
                ['0,9 a 1,0', 'muito forte'],
              ],
              legenda:
                'Esses limites são convenções; o que é "forte" depende da área. Um gráfico de **dispersão** deve sempre acompanhar o número.',
            },
          ],
        },
        {
          titulo: 'Correlação não é causalidade',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Explicação possível', 'Exemplo'],
              linhas: [
                ['A causa B', 'mais treino → mais chamados resolvidos'],
                ['B causa A', 'mais chamados resolvidos → mais disposição para treinar'],
                [
                  'Uma terceira variável causa ambas (confusão)',
                  'vendas de sorvete e afogamentos sobem juntos: ambos dependem do calor',
                ],
                ['Coincidência', 'séries que subiram no mesmo período sem relação real'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Só **experimentos controlados** (como testes A/B) ou métodos causais bem desenhados sustentam "causa". A correlação **sugere** hipóteses, não as prova.',
            },
          ],
        },
        {
          titulo: 'Princípios de um bom gráfico',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Princípio', 'Prática'],
              linhas: [
                [
                  'Um gráfico, uma mensagem',
                  'título que diz a conclusão: "Chamados de VPN dobraram em março"',
                ],
                ['Eixo de barras começa no zero', 'senão a diferença parece maior do que é'],
                ['Poucas cores, com significado', 'destaque o que importa; cinza para o resto'],
                ['Rótulos diretos e legíveis', 'evite legendas distantes'],
                ['Ordene', 'barras do maior para o menor (exceto categorias com ordem natural)'],
                ['Remova o excesso', 'sem grades pesadas, 3D ou efeitos'],
                [
                  'Acessibilidade',
                  'não depender só de cor (daltonismo): use rótulos, formas, contraste',
                ],
                ['Fonte e período', 'sempre indicar'],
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
          titulo: 'Calculando a correlação em Python',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'from math import sqrt\n\nx = [1, 2, 3, 4, 5]\ny = [2, 4, 5, 4, 5]\n\nmx = sum(x) / len(x)\nmy = sum(y) / len(y)\n\nsoma_xy = sum((a - mx) * (b - my) for a, b in zip(x, y))\nsoma_xx = sum((a - mx) ** 2 for a in x)\nsoma_yy = sum((b - my) ** 2 for b in y)\n\nr = soma_xy / sqrt(soma_xx * soma_yy)\nprint(round(r, 2))   # 0.77',
              legenda:
                'O resultado bate com o cálculo manual (≈ 0,77). Com poucos pontos, **r é instável**: 5 pontos não bastam para concluir nada importante. Código de exemplo, não executado neste ambiente.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Mais dados e **sempre o gráfico de dispersão**: dois conjuntos muito diferentes podem ter o mesmo r (o famoso quarteto de Anscombe).',
            },
          ],
        },
        {
          titulo: 'Do dado à história',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina o público',
                  texto: 'Executivo quer decisão; equipe técnica quer detalhe.',
                },
                {
                  titulo: 'Escolha a mensagem principal',
                  texto: 'Uma frase que o público deve lembrar.',
                },
                {
                  titulo: 'Monte a sequência',
                  texto: 'Contexto → achado → evidência → recomendação.',
                },
                { titulo: 'Escolha o gráfico mais simples', texto: 'Que sustente a mensagem.' },
                { titulo: 'Destaque o que importa', texto: 'Cor, anotação, título.' },
                { titulo: 'Informe limitações', texto: 'Amostra, período, qualidade dos dados.' },
                { titulo: 'Proponha a ação', texto: 'Quem faz o quê, até quando.' },
              ],
            },
          ],
        },
        {
          titulo: 'Exemplo de resumo para a gestão',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'TÍTULO: Chamados de senha caíram 38% após o autoatendimento\nGráfico: linhas semanais, 12 semanas antes e 12 depois, com marca na data de lançamento.\nAchado: média semanal de 210 → 130 chamados (por 1.000 colaboradores).\nRessalva: período inclui férias coletivas (efeito sazonal estimado em 5 a 8 p.p.).\nRecomendação: ampliar para as demais unidades; acompanhar a satisfação.\nFonte: sistema de chamados, jan-jun, após limpeza (duplicatas removidas).',
              legenda:
                'Exemplo fictício. Título com a **conclusão**, evidência, limitação e **ação**.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ferramentas de BI (Power BI, Looker Studio, Tableau, Metabase) e bibliotecas (Matplotlib, Plotly, Chart.js) facilitam criar gráficos, mas **não escolhem a mensagem**. Profissionais que sabem **contar a história** (em poucos slides, com ressalvas honestas) são os que têm suas análises realmente usadas nas decisões.',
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
              texto: '**Concluir causa a partir de correlação.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Eixo truncado em barras:** aumenta artificialmente as diferenças.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Pizza com muitas fatias** ou fatias que não somam 100%.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Gráficos 3D e efeitos:** distorcem a leitura.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Dois eixos Y sem cuidado:** permitem "fabricar" correlações visuais.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Escolher o período que favorece a conclusão** (*cherry picking*).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Cores sem significado** ou que dependem só de vermelho/verde.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Gráficos têm poder de persuasão.** A responsabilidade ética é mostrar os dados com **honestidade**, mesmo quando contrariam a expectativa.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um painel mostrava que equipes com **mais treinamentos** tinham **menos chamados reabertos** (r = −0,6). A gestão quis obrigar todos a treinar mais. Ao investigar, viu-se que as equipes com mais treinamentos eram as **mais experientes e com menos rotatividade**: a experiência explicava os dois fatores. O treinamento podia ajudar, mas **a correlação sozinha não provava**. A decisão foi testar com um **piloto controlado**, comparando equipes similares com e sem o treinamento.',
            },
          ],
        },
        {
          titulo: 'Por dentro: além de Pearson, e do gráfico à decisão',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Pearson só capta relações **lineares**: uma relação em forma de U pode ter r ≈ 0. Para relações monotônicas não lineares ou dados ordinais, usa-se a **correlação de Spearman** (por postos). Outliers distorcem fortemente o r. Para quantificar incerteza, usam-se **intervalos de confiança** e **testes de hipótese** (valor-p), sempre com cuidado para não confundir "estatisticamente significativo" com "importante na prática". Em **ciência de dados**, correlações alimentam **modelos preditivos** (regressão, classificação), e cabe lembrar: um modelo pode **prever** bem sem **explicar** causas. Já as decisões de negócio pedem **experimentos** (testes A/B) e acompanhamento do efeito: o ciclo da análise (aula 1) recomeça com a pergunta "funcionou?".',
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
                ['Gráfico certo', 'barras, linhas, dispersão, histograma'],
                ['Correlação r', '−1 a +1; linear'],
                ['Correlação ≠ causa', 'confusão, coincidência, causa reversa'],
                ['Barras', 'eixo começa no zero'],
                ['Narrativa', 'mensagem, evidência, ressalva, ação'],
                ['Honestidade', 'nunca distorcer para convencer'],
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
                ['Que gráfico mostra evolução no tempo?', 'o gráfico de linhas'],
                ['O que significa r = 0,77?', 'correlação linear positiva forte'],
                [
                  'Por que correlação não prova causa?',
                  'pode haver causa reversa, variável de confusão ou coincidência',
                ],
                [
                  'Por que as barras devem começar no zero?',
                  'para que a altura seja proporcional ao valor',
                ],
                ['O que deve ter um bom título de gráfico?', 'a conclusão ou mensagem principal'],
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
                'Você concluiu a teoria de **Análise de Dados**.',
                'Pratique com um conjunto real (por exemplo, seus chamados): defina uma pergunta, limpe, resuma por grupo e conte a história em um gráfico.',
                'Próximo passo natural: **Python para dados**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
