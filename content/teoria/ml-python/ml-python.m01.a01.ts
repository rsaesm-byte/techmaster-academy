import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ml-python.m01.a01',
  resumo:
    'Regressão linear: reta y = a·x + b, inclinação, intercepto, mínimos quadrados, resíduos, erro quadrático médio, R², correlação não é causa, extrapolação, outliers',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Resumir uma relação com uma reta',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Muitas vezes duas grandezas **andam juntas**: horas de estudo e nota, área de um imóvel e preço, temperatura e consumo de energia. A **regressão linear simples** resume essa relação com uma **reta**: `y = a·x + b`. Com ela, dá para **explicar** a relação e **prever** o valor de y para um x novo.',
            },
            {
              tipo: 'texto',
              texto:
                'A **inclinação** `a` diz **quanto y muda** quando x aumenta uma unidade. O **intercepto** `b` é o valor de y quando x vale zero. Em um modelo de notas, `a = 0,6` significa que cada hora a mais de estudo está associada a 0,6 ponto a mais, em média.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Imagine espalhar pontos sobre uma folha e esticar um **barbante** entre eles. A reta de regressão é a posição do barbante que fica, no conjunto, **o mais perto possível de todos os pontos**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Elemento', 'Símbolo', 'Significado'],
              linhas: [
                ['Variável de entrada', 'x', 'o que usamos para prever (horas de estudo)'],
                ['Variável de saída', 'y', 'o que queremos prever (nota)'],
                ['Inclinação', 'a', 'variação de y para cada unidade de x'],
                ['Intercepto', 'b', 'valor de y quando x = 0'],
                ['Resíduo', 'y - ŷ', 'diferença entre o valor real e o previsto'],
              ],
              legenda: 'Aprender um modelo linear é **encontrar os valores de a e b**.',
            },
          ],
        },
        {
          titulo: 'Onde aparece',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**Negócios:** previsão de vendas a partir de investimento em propaganda.',
                '**Engenharia:** relação entre carga e deformação de um material.',
                '**Saúde:** relação entre dose e resposta em faixas controladas.',
                '**TI:** estimar o tempo de resposta de um servidor conforme o número de usuários.',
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
          titulo: 'Mínimos quadrados',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Qual é a "melhor" reta? A resposta clássica é a que **minimiza a soma dos erros ao quadrado**. Para cada ponto, calcula-se o **resíduo** (real menos previsto), eleva-se ao quadrado (para que erros positivos e negativos não se cancelem e erros grandes pesem mais) e somam-se todos. A reta de menor soma é a escolhida.',
            },
            {
              tipo: 'texto',
              texto:
                'Para uma única variável, existe uma fórmula direta: **a = Σ(x - x̄)(y - ȳ) / Σ(x - x̄)²** e **b = ȳ - a·x̄**, em que x̄ e ȳ são as médias.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'xs = [1, 2, 3, 4, 5]\nys = [2, 4, 5, 4, 5]\nmx = sum(xs) / len(xs)\nmy = sum(ys) / len(ys)\nnum = sum((x - mx) * (y - my) for x, y in zip(xs, ys))\nden = sum((x - mx) ** 2 for x in xs)\na = num / den\nb = my - a * mx\nprint(a, b)',
              legenda:
                'Aqui as médias são 3 e 4, o numerador vale 6 e o denominador 10: **a = 0,6** e **b = 2,2**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['x', 'y real', 'y previsto (0,6x + 2,2)', 'resíduo'],
              linhas: [
                ['1', '2', '2,8', '-0,8'],
                ['2', '4', '3,4', '0,6'],
                ['3', '5', '4,0', '1,0'],
                ['4', '4', '4,6', '-0,6'],
                ['5', '5', '5,2', '-0,2'],
              ],
              legenda:
                'A soma dos resíduos é zero; a soma dos **quadrados** é o que o método minimiza.',
            },
          ],
        },
        {
          titulo: 'Avaliando o ajuste',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **erro quadrático médio (MSE)** é a média dos resíduos ao quadrado; sua raiz (**RMSE**) volta à unidade original de y. O **R²** indica a fração da variação de y explicada pelo modelo: vale entre 0 e 1 em casos comuns, e quanto mais perto de 1, melhor o ajuste.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Correlação não é causa.** Vendas de sorvete e afogamentos sobem juntas no verão, mas um não causa o outro: há uma terceira variável, o calor.',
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
          titulo: 'Ajustando uma reta passo a passo',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Organize os dados', texto: 'Duas listas do mesmo tamanho: xs e ys.' },
                { titulo: 'Calcule as médias', texto: 'x̄ e ȳ.' },
                {
                  titulo: 'Calcule o numerador e o denominador',
                  texto: 'Somas dos produtos dos desvios e dos quadrados dos desvios de x.',
                },
                {
                  titulo: 'Obtenha a e b',
                  texto: 'Divida e use as médias para achar o intercepto.',
                },
                {
                  titulo: 'Confira os resíduos',
                  texto: 'Olhe se há padrões ou pontos muito distantes.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def ajustar(xs, ys):\n    mx = sum(xs) / len(xs)\n    my = sum(ys) / len(ys)\n    a = sum((x - mx) * (y - my) for x, y in zip(xs, ys)) / sum((x - mx) ** 2 for x in xs)\n    return a, my - a * mx\n\na, b = ajustar([1, 2, 3, 4], [3, 5, 7, 9])\nprint(a, b)          # 2.0 1.0\nprint(a * 10 + b)    # previsao para x = 10: 21.0',
              legenda: 'Dados perfeitamente lineares dão resíduos zero: **a = 2** e **b = 1**.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Calcule **a** e **b** para xs = [1, 2, 3] e ys = [2, 4, 6] e interprete cada um.',
                'Para xs = [0, 1, 2] e ys = [1, 3, 5], preveja o valor de y em **x = 10**.',
                'Explique por que elevamos os resíduos ao **quadrado**.',
                'Dê **um exemplo** em que duas variáveis se correlacionam sem uma causar a outra.',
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
              texto:
                '**Extrapolar demais**: a reta vale na faixa dos dados. Prever a nota para 100 horas de estudo diárias não faz sentido.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ignorar outliers**: um único ponto muito fora da curva pode puxar a reta inteira.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Supor linearidade sem olhar os dados**: se a relação é curva, a reta será um mau modelo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Confundir correlação com causa** e tomar decisões erradas.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Um R² alto **não garante** que o modelo seja útil em dados novos. Avalie também em dados separados (próxima aula).',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que quadrados e não valores absolutos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Usar o quadrado do erro tem duas vantagens: torna a função de erro **suave e fácil de derivar**, o que permite achar o mínimo com álgebra (ou, como veremos, com gradiente), e **penaliza mais os erros grandes**. A desvantagem é a **sensibilidade a outliers**: um erro de 10 conta 100, enquanto dez erros de 1 contam 10. Existem alternativas mais robustas, como o erro absoluto, mas o de mínimos quadrados continua sendo o ponto de partida por sua simplicidade e propriedades estatísticas.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é regressão linear?** Um modelo que relaciona entradas e uma saída numérica por uma reta.',
                '**O que significam a e b?** Inclinação e intercepto.',
                '**O que a regressão minimiza?** A soma dos erros ao quadrado.',
                '**Correlação implica causa?** Não.',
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
                'A regressão linear é a **linha de base** de muitos problemas reais: antes de testar modelos complexos, ajusta-se uma reta para ter um valor de comparação. Se um modelo sofisticado não supera a reta, não vale o custo extra. Em projetos, o mais importante é **entender os dados**: visualizar um gráfico de dispersão, procurar valores estranhos e conversar com quem conhece o negócio. Em bibliotecas como o scikit-learn, o ajuste é uma chamada de função, mas quem entende a conta feita à mão interpreta melhor os resultados e percebe quando algo está errado.',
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
                ['Reta', 'y = a·x + b'],
                ['Inclinação (a)', 'quanto y muda por unidade de x'],
                ['Intercepto (b)', 'valor de y quando x = 0'],
                ['Mínimos quadrados', 'minimiza a soma dos resíduos ao quadrado'],
                ['R²', 'fração da variação explicada pelo modelo'],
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
                ['Fórmula de a?', 'Σ(x - x̄)(y - ȳ) / Σ(x - x̄)²'],
                ['Fórmula de b?', 'ȳ - a·x̄'],
                ['O que é resíduo?', 'real menos previsto'],
                ['Por que cuidado ao extrapolar?', 'a reta só vale na faixa dos dados'],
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
                'Próxima aula: **Gradiente descendente: aprender por passos**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
