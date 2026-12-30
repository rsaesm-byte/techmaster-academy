import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'matematica.m01.a01',
  resumo:
    'Como resumir uma lista de números: média, mediana, moda, variância e desvio padrão. E, principalmente, quando cada um deles engana.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Resumir para entender',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Diante de milhares de números (notas, salários, tempos de resposta, medidas de um sensor), ninguém consegue ler um por um. A **estatística descritiva** resume o conjunto em poucos números que respondem duas perguntas: **qual é o valor típico?** (medidas de posição) e **o quanto os valores variam?** (medidas de dispersão).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Nenhum número sozinho conta a história inteira. Duas turmas podem ter a mesma média 7, uma com todos tirando perto de 7 e outra com metade tirando 10 e metade tirando 4. Por isso se olha **centro e dispersão juntos**.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Média', texto: 'Soma dos valores dividida pela quantidade.' },
                { termo: 'Mediana', texto: 'O valor do meio quando os dados estão em ordem.' },
                { termo: 'Moda', texto: 'O valor que mais se repete.' },
                {
                  termo: 'Desvio padrão',
                  texto: 'Medida de quanto os valores se afastam, em média, da média.',
                },
                { termo: 'Outlier', texto: 'Valor muito fora do padrão do restante.' },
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
          titulo: 'Medidas de posição',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Medida', 'Como calcular', 'Característica'],
              linhas: [
                [
                  'Média',
                  'somar tudo e dividir por n',
                  'usa todos os valores; sensível a extremos',
                ],
                [
                  'Mediana',
                  'ordenar; pegar o do meio (ou a média dos dois do meio)',
                  'resistente a valores extremos',
                ],
                [
                  'Moda',
                  'o valor mais frequente',
                  'serve também para dados que não são números (cor favorita)',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Salários (em milhares): 2, 2, 3, 3, 100. **Média** = 110 ÷ 5 = **22**. **Mediana** = 3. A média diz "todo mundo ganha cerca de 22 mil", o que é falso; a mediana descreve melhor o caso típico. O 100 é um **outlier** que puxou a média.',
            },
          ],
        },
        {
          titulo: 'Medidas de dispersão',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Medida', 'Fórmula em palavras', 'Unidade'],
              linhas: [
                ['Amplitude', 'maior - menor', 'a mesma dos dados'],
                [
                  'Variância',
                  'média dos quadrados dos desvios (valor - média)²',
                  'unidade ao quadrado',
                ],
                ['Desvio padrão', 'raiz quadrada da variância', 'a mesma dos dados'],
              ],
              legenda: 'O desvio padrão é o mais usado porque volta à unidade original.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Dados: 2, 4, 4, 4, 5, 5, 7, 9. Média = 40 ÷ 8 = 5. Desvios: -3, -1, -1, -1, 0, 0, 2, 4. Quadrados: 9, 1, 1, 1, 0, 0, 4, 16 (soma 32). Variância = 32 ÷ 8 = 4. **Desvio padrão = 2.**',
            },
          ],
        },
        {
          titulo: 'População e amostra',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Se você tem **todos** os dados do grupo (a população), divide a soma dos quadrados por **n**. Se tem só uma **amostra** e quer estimar a população, divide por **n - 1** (correção de Bessel), porque amostras tendem a subestimar a variação real. No exemplo acima, com n - 1: 32 ÷ 7 ≈ 4,57, e o desvio padrão amostral é cerca de 2,14.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Bibliotecas e planilhas costumam oferecer as duas versões (por exemplo, `STDEV.P` e `STDEV.S`). Escolha conforme os dados sejam toda a população ou uma amostra.',
            },
          ],
        },
        {
          titulo: 'Regra empírica da curva normal',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Faixa', 'Fração aproximada dos dados'],
              linhas: [
                ['média ± 1 desvio padrão', '68%'],
                ['média ± 2 desvios padrão', '95%'],
                ['média ± 3 desvios padrão', '99,7%'],
              ],
              legenda: 'Vale para dados com distribuição aproximadamente "em sino" (normal).',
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
          titulo: 'Calculando em JavaScript',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const media = (v) => v.reduce((a, x) => a + x, 0) / v.length;\n\nconst mediana = (v) => {\n  const o = [...v].sort((a, b) => a - b);\n  const m = Math.floor(o.length / 2);\n  return o.length % 2 ? o[m] : (o[m - 1] + o[m]) / 2;\n};\n\nconst desvio = (v) => {\n  const m = media(v);\n  const variancia = v.reduce((a, x) => a + (x - m) ** 2, 0) / v.length;\n  return Math.sqrt(variancia);\n};\n\nconst dados = [2, 4, 4, 4, 5, 5, 7, 9];\nconsole.log(media(dados), mediana(dados), desvio(dados)); // 5 4.5 2',
              legenda:
                'Atenção: `sort` precisa da função de comparação `(a, b) => a - b` para ordenar números.',
            },
          ],
        },
        {
          titulo: 'Como escolher a medida',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Situação', 'Melhor resumo'],
              linhas: [
                ['Dados simétricos, sem extremos', 'média e desvio padrão'],
                [
                  'Dados com outliers (salários, preços de imóveis, tempos de resposta)',
                  'mediana (e percentis)',
                ],
                ['Categorias (marca preferida)', 'moda'],
                [
                  'Comparar variação entre grupos de escalas diferentes',
                  'coeficiente de variação (desvio ÷ média)',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Tempos de resposta de um site (ms): 100, 110, 105, 98, 2500. A média é 582,6, que não representa nenhuma visita real. A mediana, 105, mostra a experiência típica. Engenheiros acompanham ainda o **percentil 95**, que mostra a experiência dos casos lentos.',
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
          titulo: 'Onde as estatísticas enganam',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Média sem dispersão.** Média 7 pode esconder uma turma toda mediana ou uma turma dividida em extremos. Mostre sempre o desvio ou o intervalo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Média de médias.** Média das médias de grupos de tamanhos diferentes não é a média geral; é preciso ponderar pelo tamanho.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ignorar outliers sem investigar.** Podem ser erros (um sensor travado) ou o fato mais importante do conjunto (uma fraude). Investigue antes de remover.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir correlação com causa.** Duas coisas variarem juntas não prova que uma causa a outra.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Gráficos também enganam: eixos cortados e escolhas de escala podem exagerar diferenças pequenas. Verifique sempre a escala.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Visualize os dados (histograma, caixa) antes de resumi-los.',
                'Informe o tamanho da amostra (n) junto com as medidas.',
                'Documente se o desvio é populacional ou amostral.',
              ],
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
                ['Média', 'soma ÷ n; sensível a extremos'],
                ['Mediana', 'valor do meio; robusta'],
                ['Moda', 'mais frequente'],
                ['Desvio padrão', 'raiz da média dos quadrados dos desvios'],
                ['n vs n - 1', 'população vs amostra'],
                ['68-95-99,7', 'regra da curva normal'],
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
                ['Média e mediana de 1, 2, 3, 4, 10?', 'média 4; mediana 3'],
                ['O que acontece com a média se entra um outlier enorme?', 'sobe bastante'],
                ['Qual medida usar para salários?', 'mediana'],
                ['Desvio padrão populacional de 2, 4, 4, 4, 5, 5, 7, 9?', '2'],
                ['Por que dividir por n - 1 em amostras?', 'corrigir a subestimativa da variação'],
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
                'Faça os exercícios e o laboratório de estatística.',
                'Próxima aula: **probabilidade e o teorema de Bayes**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
