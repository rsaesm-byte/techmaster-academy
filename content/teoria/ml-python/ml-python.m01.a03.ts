import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ml-python.m01.a03',
  resumo:
    'Treino e teste: divisão dos dados, conjunto de validação, overfitting, underfitting, generalização, validação cruzada, vazamento de dados, embaralhamento, semente aleatória, complexidade do modelo',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Decorar não é aprender',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um aluno que **decorou** as respostas da prova anterior vai bem nela, mas mal em uma prova nova. Modelos de aprendizado de máquina podem fazer o mesmo: ficam ótimos nos dados em que treinaram e fracos em dados novos. O que importa é a **generalização**: o desempenho em dados que o modelo **nunca viu**.',
            },
            {
              tipo: 'texto',
              texto:
                'Por isso os dados são divididos em pelo menos duas partes. O **conjunto de treino** é usado para ajustar os parâmetros. O **conjunto de teste** fica **guardado** e só é usado no final, para estimar como o modelo se sairá no mundo real.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O conjunto de teste é a **prova final**: se o aluno já viu as questões durante o estudo, a nota não diz nada sobre o aprendizado.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Conjunto', 'Para que serve', 'Quando usar'],
              linhas: [
                ['Treino', 'ajustar os parâmetros', 'durante o treinamento'],
                [
                  'Validação',
                  'escolher hiperparâmetros e comparar modelos',
                  'durante o desenvolvimento',
                ],
                ['Teste', 'estimar o desempenho final', 'uma única vez, no fim'],
              ],
              legenda: 'Misturar os papéis leva a **resultados otimistas demais**.',
            },
          ],
        },
        {
          titulo: 'Os dois problemas clássicos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Problema', 'Sintoma', 'Causa comum'],
              linhas: [
                [
                  'Overfitting (sobreajuste)',
                  'ótimo no treino, ruim no teste',
                  'modelo complexo demais ou poucos dados',
                ],
                [
                  'Underfitting (subajuste)',
                  'ruim no treino e no teste',
                  'modelo simples demais ou poucas informações',
                ],
              ],
              legenda: 'O objetivo é um modelo **nem simples nem complexo demais**.',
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
          titulo: 'Como dividir',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma divisão comum é **80% treino e 20% teste**, ou 70/15/15 com validação. Antes de dividir, é importante **embaralhar** os dados, se a ordem não tiver significado, e fixar uma **semente aleatória** para que o resultado seja reproduzível. Em dados ao longo do tempo (séries temporais), **não** se embaralha: o treino vem do passado e o teste do futuro.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'dados = list(range(10))\nn = int(len(dados) * 0.8)\ntreino, teste = dados[:n], dados[n:]\nprint(treino)   # [0, 1, 2, 3, 4, 5, 6, 7]\nprint(teste)    # [8, 9]',
              legenda:
                'Este corte simples só é válido se a ordem dos dados **não** carregar informação.',
            },
          ],
        },
        {
          titulo: 'Validação cruzada',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Com poucos dados, uma única divisão pode ser "sortuda" ou "azarada". Na **validação cruzada k-fold**, os dados são divididos em k partes; o modelo é treinado k vezes, cada vez usando uma parte diferente para validar e as demais para treinar. A média dos resultados é uma estimativa **mais estável**.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Compare sempre o erro de **treino** com o de **validação**. Uma grande diferença entre eles é o sinal mais claro de overfitting.',
            },
          ],
        },
        {
          titulo: 'Vazamento de dados',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **vazamento (data leakage)** ocorre quando informação do conjunto de teste (ou do futuro) entra no treino. Exemplos: normalizar os dados **antes** de dividir, usando a média de todos; ter o mesmo cliente em treino e teste; incluir uma variável que só existe depois do evento que se quer prever. O resultado parece excelente, mas desaba em produção.',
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
          titulo: 'Um protocolo honesto de avaliação',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Separe o teste primeiro',
                  texto: 'Antes de qualquer análise, guarde uma parte e não olhe para ela.',
                },
                {
                  titulo: 'Treine com o treino',
                  texto: 'Ajuste os parâmetros só com esses dados.',
                },
                {
                  titulo: 'Compare com a validação',
                  texto: 'Escolha hiperparâmetros sem tocar no teste.',
                },
                { titulo: 'Avalie no teste uma vez', texto: 'Registre o resultado final.' },
                {
                  titulo: 'Compare com uma linha de base',
                  texto: 'Um modelo simples ou uma regra fixa.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import random\n\nrandom.seed(42)\ndados = list(range(10))\nrandom.shuffle(dados)\nn = int(len(dados) * 0.8)\ntreino, teste = dados[:n], dados[n:]\nprint(len(treino), len(teste))   # 8 2',
              legenda:
                'A **semente** fixa garante que todos obtenham a mesma divisão ao repetir o experimento.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Divida **20 exemplos** em 70% treino, 15% validação e 15% teste: quantos em cada?',
                'Descreva um **caso de vazamento** em um modelo de previsão de cancelamento de clientes.',
                'Um modelo tem 99% no treino e 70% no teste: **diagnostique** e proponha duas ações.',
                'Explique por que **não** se embaralha uma série temporal.',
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
                '**Avaliar no mesmo conjunto do treino**: o resultado mede a memória do modelo, não a capacidade de generalizar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar o teste para escolher o modelo** várias vezes: o teste vira parte do treino e perde a validade.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Vazar informação** por normalização ou seleção de variáveis feitas antes da divisão.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Dividir sem cuidado** e ter o mesmo indivíduo nos dois conjuntos.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Resultados muito bons para serem verdade geralmente **são** vazamento ou erro de avaliação. Desconfie e investigue.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o compromisso entre viés e variância',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O erro de um modelo se decompõe, de forma simplificada, em **viés** (erro por suposições simples demais) e **variância** (sensibilidade às particularidades dos dados de treino). Modelos simples têm **viés alto** e variância baixa (underfitting); modelos muito flexíveis têm viés baixo e **variância alta** (overfitting). A curva de erro no teste costuma ter forma de "U" conforme a complexidade cresce: o melhor modelo fica no ponto de equilíbrio. Mais dados, **regularização** e **parada antecipada** ajudam a reduzir a variância.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**Por que separar treino e teste?** Para medir a generalização em dados nunca vistos.',
                '**O que é overfitting?** Ótimo no treino e fraco no teste.',
                '**O que é validação cruzada?** Treinar e validar em várias divisões e tirar a média.',
                '**O que é data leakage?** Informação do teste ou do futuro que vaza para o treino.',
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
                'Em projetos reais, a parte mais difícil costuma ser **construir uma avaliação que represente o mundo real**. O profissional pergunta: os dados de teste se parecem com os que chegarão em produção? Há mudanças ao longo do tempo? Existe risco de vazamento? Documentar o protocolo de avaliação, a semente e as versões dos dados permite **reproduzir** e **auditar** os resultados, algo essencial em ambientes corporativos e regulados.',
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
                ['Treino', 'ajusta os parâmetros'],
                ['Validação', 'escolhe hiperparâmetros'],
                ['Teste', 'estimativa final, usado uma vez'],
                ['Overfitting', 'ótimo no treino, ruim no teste'],
                ['Vazamento', 'informação do teste no treino'],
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
                ['Divisão comum?', '80% treino e 20% teste'],
                ['Para que a semente?', 'reprodutibilidade'],
                ['Quando não embaralhar?', 'em séries temporais'],
                ['O que é k-fold?', 'validação cruzada em k partes'],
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
                'Próxima aula: **Classificação e métricas: precisão e revocação**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
