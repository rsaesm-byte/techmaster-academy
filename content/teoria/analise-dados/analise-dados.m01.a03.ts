import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'analise-dados.m01.a03',
  resumo:
    'Estatística descritiva: média, mediana, moda, amplitude, variância, desvio-padrão, quartis, intervalo interquartil, outliers, assimetria, distribuição normal, percentis, resumo de cinco números e uso correto de cada medida.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Resumir muitos números em poucos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **estatística descritiva** resume um conjunto de números por **medidas de tendência central** (onde ficam os valores típicos) e **de dispersão** (quanto eles variam). Ninguém lê 10 mil linhas, mas todos entendem "a mediana é 3,5 horas, e 90% dos casos ficam abaixo de 8". Escolher a medida certa evita conclusões enganosas.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Imagine **dez pessoas em um bar** com renda parecida, e **um bilionário** que entra. A **média** da renda dispara, e ninguém ali ficou mais rico. A **mediana** praticamente não muda. A média é sensível ao extremo; a mediana é **robusta**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Medida', 'Como obter', 'Quando usar'],
              linhas: [
                ['Média', 'soma ÷ quantidade', 'dados simétricos, sem extremos'],
                [
                  'Mediana',
                  'valor central dos dados ordenados',
                  'dados assimétricos ou com extremos (rendas, tempos)',
                ],
                ['Moda', 'valor mais frequente', 'categorias e dados discretos'],
                ['Amplitude', 'máximo − mínimo', 'visão rápida, sensível a extremos'],
                ['Desvio-padrão', 'raiz da variância', 'dispersão em torno da média'],
                [
                  'Quartis e IQR',
                  '25%, 50%, 75% e a diferença Q3 − Q1',
                  'dispersão robusta e detecção de outliers',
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
          titulo: 'Média, mediana e moda na prática',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Salários (em mil R$) de 9 pessoas, ordenados:\n  2 ; 2,5 ; 3 ; 3 ; 3,5 ; 4 ; 4,5 ; 5 ; 40\n\nMédia   = (2 + 2,5 + 3 + 3 + 3,5 + 4 + 4,5 + 5 + 40) / 9 = 67,5 / 9 = 7,5\nMediana = 5º valor (o do meio de 9) = 3,5\nModa    = 3  (aparece duas vezes)\n\nO "40" arrasta a média para 7,5 - valor que NINGUÉM ali ganha, quase.\nA mediana (3,5) descreve melhor o caso típico.',
              legenda:
                'Mediana: se a quantidade é **ímpar**, é o valor do meio; se **par**, é a média dos dois centrais.',
            },
          ],
        },
        {
          titulo: 'Dispersão: desvio-padrão e quartis',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Dados: 4, 6, 8, 10, 12          Média = 8\nDesvios em relação à média: -4, -2, 0, +2, +4\nQuadrados:                  16,  4, 0,  4, 16   → soma = 40\n\nVariância (populacional)  = 40 / 5 = 8        Desvio-padrão = √8 ≈ 2,83\nVariância (amostral)      = 40 / 4 = 10       Desvio-padrão ≈ 3,16\n(amostra: divide-se por n−1)',
              legenda:
                'O **desvio-padrão** está na mesma unidade dos dados. Em dados aproximadamente normais, cerca de **68%** ficam a ±1 desvio da média e **95%** a ±2.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Medida', 'Definição'],
              linhas: [
                ['Q1 (1º quartil)', '25% dos dados estão abaixo'],
                ['Q2 (mediana)', '50% abaixo'],
                ['Q3 (3º quartil)', '75% abaixo'],
                ['IQR', 'Q3 − Q1: a faixa dos 50% centrais'],
                ['Percentil 90', '90% dos dados estão abaixo'],
                ['Resumo de cinco números', 'mínimo, Q1, mediana, Q3, máximo (base do boxplot)'],
              ],
            },
          ],
        },
        {
          titulo: 'Outliers pela regra do IQR',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Dados: 2 ; 2,5 ; 3 ; 3 ; 3,5 ; 4 ; 4,5 ; 5 ; 40   (n = 9)\nMetade inferior (sem a mediana): 2 ; 2,5 ; 3 ; 3    → Q1 = (2,5 + 3) / 2 = 2,75\nMetade superior (sem a mediana): 4 ; 4,5 ; 5 ; 40   → Q3 = (4,5 + 5) / 2 = 4,75\nIQR = 4,75 − 2,75 = 2\n\nLimite inferior = Q1 − 1,5 × IQR = 2,75 − 3 = −0,25\nLimite superior = Q3 + 1,5 × IQR = 4,75 + 3 =  7,75\n\nQualquer valor fora de [−0,25 ; 7,75] é candidato a outlier → o 40.',
              legenda:
                'Existem **métodos diferentes** de calcular quartis; ferramentas distintas podem dar resultados ligeiramente diferentes. O importante é ser **consistente**.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Um outlier é um **valor atípico**, e não necessariamente um erro. Pode ser um erro de digitação, um caso real raro ou o achado mais importante.',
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
          titulo: 'Estatísticas em JavaScript',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const media = (v) => v.reduce((a, b) => a + b, 0) / v.length;\n\nfunction mediana(v) {\n  const s = [...v].sort((a, b) => a - b);\n  const m = Math.floor(s.length / 2);\n  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;\n}\n\nfunction desvioPadraoAmostral(v) {\n  const mu = media(v);\n  const soma = v.reduce((a, x) => a + (x - mu) ** 2, 0);\n  return Math.sqrt(soma / (v.length - 1));\n}\n\nfunction quartis(v) {\n  const s = [...v].sort((a, b) => a - b);\n  const m = Math.floor(s.length / 2);\n  const inferior = s.slice(0, m);\n  const superior = s.slice(s.length % 2 ? m + 1 : m);\n  return { q1: mediana(inferior), q3: mediana(superior) };\n}\n\nfunction outliers(v) {\n  const { q1, q3 } = quartis(v);\n  const iqr = q3 - q1;\n  return v.filter((x) => x < q1 - 1.5 * iqr || x > q3 + 1.5 * iqr);\n}\n\nconst dados = [2, 2.5, 3, 3, 3.5, 4, 4.5, 5, 40];\nconsole.log(media(dados), mediana(dados)); // 7.5  3.5\nconsole.log(outliers(dados));              // [40]',
              legenda:
                'Os resultados batem com o cálculo manual acima. Código de exemplo, não executado neste ambiente.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Sempre mostre **média e mediana juntas**: se forem muito diferentes, há assimetria ou outliers, e isso já é uma descoberta.',
            },
          ],
        },
        {
          titulo: 'Roteiro para resumir uma variável',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Veja o histograma',
                  texto: 'A forma da distribuição orienta a escolha das medidas.',
                },
                { titulo: 'Calcule média e mediana', texto: 'Compare as duas.' },
                { titulo: 'Calcule dispersão', texto: 'Desvio-padrão e IQR.' },
                { titulo: 'Procure outliers', texto: 'Pela regra do IQR e pelo bom senso.' },
                { titulo: 'Investigue cada um', texto: 'Erro, caso raro ou achado?' },
                {
                  titulo: 'Reporte com contexto',
                  texto: 'Quantidade de dados, período, unidades.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Interpretando tempos de atendimento',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Medida', 'Valor', 'Leitura'],
              linhas: [
                ['Mediana', '2 h', 'metade dos chamados leva até 2 h'],
                ['Média', '7,7 h', 'puxada por poucos chamados muito longos'],
                ['P90', '7 h', '90% terminam em até 7 h'],
                ['Máximo', '60 h', 'um chamado excepcional: investigar'],
                ['IQR', '1 h', 'os 50% centrais variam pouco'],
              ],
              legenda:
                'Tempos de espera costumam ter **cauda longa** (muitos curtos, poucos muito longos): por isso mediana e percentis descrevem melhor que a média. Dados fictícios.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em relatórios de TI, escolher a medida certa muda a conclusão. Dizer "tempo médio de 5 h" para um serviço em que 90% dos casos levam 1 h, e 3% levam 100 h, é enganoso. Mostrar **mediana, percentil 90 e extremos** é mais fiel e permite agir sobre **a cauda**, onde está a insatisfação.',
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
              texto: '**Usar só a média** em dados assimétricos (rendas, tempos, preços).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Média das médias:** média de grupos de tamanhos diferentes não é a média geral.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Descartar outliers sem investigar.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir desvio-padrão populacional e amostral:** na dúvida, dados de uma amostra usam n−1.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Calcular média de dados ordinais** (nota 1 a 5) como se fossem medidas exatas: mediana e distribuição são mais seguras.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Comparar grupos de tamanhos muito diferentes** sem informar o n.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Esquecer as unidades.**' },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**O paradoxo de Simpson:** uma tendência que aparece em cada grupo pode inverter quando os grupos são juntados. Sempre olhe os dados **por segmento**.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Duas equipes tinham **média** de 4 h por chamado. A gestão considerou-as iguais. A **mediana** da equipe A era 4 h (todos os chamados entre 3 e 5 h); a da equipe B era 1 h, mas ela resolvia 5% dos casos em 60 h. Uma equipe era **previsível**, a outra tinha **casos graves esquecidos**. Olhar a dispersão e a cauda mostrou onde intervir.',
            },
          ],
        },
        {
          titulo: 'Por dentro: distribuições e quando a média funciona',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **distribuição normal** (sino) tem média, mediana e moda iguais e é simétrica; muitas medidas naturais se aproximam dela. Pelo **teorema central do limite**, as **médias de amostras grandes** tendem a ser normais, mesmo que os dados originais não sejam, o que sustenta boa parte da inferência estatística. Dados de **tempo**, **renda** e **tamanho de arquivos** costumam seguir distribuições **assimétricas** (log-normal, exponencial), em que a média engana. Uma saída comum é **transformar** os dados (por exemplo, com logaritmo) ou usar medidas **robustas** (mediana, IQR, MAD). Saber olhar a **forma** dos dados antes de calcular é uma das habilidades mais importantes.',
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
                ['Média', 'sensível a extremos'],
                ['Mediana', 'robusta; valor central'],
                ['Desvio-padrão', 'dispersão em torno da média'],
                ['Quartis e IQR', 'dispersão robusta'],
                ['Outlier (regra do IQR)', 'fora de Q1−1,5·IQR e Q3+1,5·IQR'],
                ['Percentis', 'mostram a cauda'],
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
                  'Quando a mediana é melhor que a média?',
                  'quando há assimetria ou valores extremos',
                ],
                ['Como se calcula o IQR?', 'Q3 menos Q1'],
                [
                  'Qual a regra do IQR para outliers?',
                  'valores abaixo de Q1−1,5·IQR ou acima de Q3+1,5·IQR',
                ],
                ['O que o desvio-padrão mede?', 'a dispersão dos dados em torno da média'],
                ['Todo outlier é erro?', 'não: pode ser um caso real ou um achado importante'],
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
                'Próxima aula: **Agrupar e agregar: o GROUP BY na prática**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
