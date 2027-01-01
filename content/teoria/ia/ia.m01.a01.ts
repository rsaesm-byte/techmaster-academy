import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ia.m01.a01',
  resumo:
    'O que é IA e aprendizado de máquina: IA, ML, aprendizado profundo, modelo, parâmetros, features, rótulo, supervisionado, não supervisionado, por reforço, classificação, regressão, agrupamento, dados de treino, viés, IA simbólica, quando usar ML, linha de base.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Programar regras × aprender com dados',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Na programação tradicional, a pessoa **escreve as regras** e o computador as executa. No **aprendizado de máquina (ML)**, a pessoa entrega **exemplos** (dados) e o computador **descobre as regras** sozinho, ajustando um **modelo**. A **inteligência artificial (IA)** é o campo mais amplo: qualquer técnica que faz máquinas executarem tarefas que normalmente exigiriam inteligência humana. O ML é **uma parte** da IA, e o **aprendizado profundo** (*deep learning*) é uma parte do ML baseada em **redes neurais** com muitas camadas.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É a diferença entre **entregar uma receita** e **ensinar a cozinhar**. Na programação, você escreve cada passo da receita. No ML, você mostra **centenas de pratos prontos** (e se estão bons ou ruins) e o sistema **aprende a reconhecer** o que faz um prato bom.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'O que é', 'Exemplo'],
              linhas: [
                [
                  'IA',
                  'campo amplo: máquinas que executam tarefas "inteligentes"',
                  'assistentes, jogos, robôs',
                ],
                [
                  'Aprendizado de máquina',
                  'aprender regras a partir de dados',
                  'detectar spam, prever vendas',
                ],
                [
                  'Aprendizado profundo',
                  'ML com redes neurais de muitas camadas',
                  'reconhecer imagens e voz, LLMs',
                ],
                [
                  'IA simbólica',
                  'regras e lógica escritas por pessoas',
                  'sistemas especialistas, regras de negócio',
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
          titulo: 'Tipos de aprendizado',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Como aprende', 'Exemplo'],
              linhas: [
                [
                  '**Supervisionado**',
                  'com exemplos **rotulados** (entrada + resposta correta)',
                  'classificar e-mails como spam ou não spam; prever preço',
                ],
                [
                  '**Não supervisionado**',
                  'sem rótulos; **encontra estruturas** sozinho',
                  'agrupar clientes parecidos',
                ],
                [
                  '**Por reforço**',
                  'tentativa e erro com **recompensas**',
                  'jogar xadrez, controlar robôs',
                ],
              ],
              legenda:
                'O supervisionado se divide em **classificação** (prever uma **categoria**) e **regressão** (prever um **número**).',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Classificação muito simples "aprendendo" um limite a partir de exemplos (dados FICTÍCIOS)\n# Entrada: número de links no e-mail. Rótulo: 1 = spam, 0 = normal.\nexemplos = [(0, 0), (1, 0), (1, 0), (2, 0), (6, 1), (8, 1), (9, 1), (12, 1)]\n\n# "Treino": escolher o corte que mais acerta nos exemplos\nmelhor_corte, melhor_acertos = None, -1\nfor corte in range(0, 14):\n    acertos = sum((links >= corte) == bool(rotulo) for links, rotulo in exemplos)\n    if acertos > melhor_acertos:\n        melhor_corte, melhor_acertos = corte, acertos\n\nprint(f"Regra aprendida: spam se links >= {melhor_corte} ({melhor_acertos}/{len(exemplos)} acertos)")',
              legenda:
                'Ninguém escreveu o número do corte: ele **saiu dos dados**. É a essência do aprendizado supervisionado, em miniatura.',
            },
          ],
        },
        {
          titulo: 'Vocabulário essencial',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Termo', 'Significa'],
              linhas: [
                ['**Modelo**', 'função com **parâmetros** ajustados no treino'],
                ['**Features**', 'variáveis de entrada (ex.: idade, nº de links)'],
                ['**Rótulo (label)**', 'a resposta esperada em cada exemplo'],
                ['**Treino**', 'etapa em que o modelo ajusta os parâmetros'],
                ['**Inferência**', 'usar o modelo treinado para prever'],
                [
                  '**Dados de treino e teste**',
                  'um para aprender, outro para avaliar honestamente',
                ],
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
          titulo: 'Roteiro: decidir se um problema pede ML',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina o objetivo em uma frase',
                  texto: '"Prever se o chamado será escalado."',
                },
                {
                  titulo: 'Tente uma regra simples primeiro',
                  texto: 'Se uma regra resolve, ML é exagero.',
                },
                {
                  titulo: 'Verifique os dados',
                  texto: 'Há exemplos suficientes, representativos e rotulados?',
                },
                {
                  titulo: 'Defina a métrica de sucesso',
                  texto: 'Acurácia, precisão, recall, custo do erro.',
                },
                {
                  titulo: 'Crie uma linha de base',
                  texto: 'O resultado de uma regra simples ou do "chute".',
                },
                {
                  titulo: 'Treine e compare',
                  texto: 'O modelo supera a linha de base de forma clara?',
                },
                {
                  titulo: 'Avalie com dados de teste',
                  texto: 'Nunca com os mesmos dados do treino.',
                },
                { titulo: 'Monitore depois de publicar', texto: 'Os dados do mundo mudam.' },
              ],
            },
          ],
        },
        {
          titulo: 'Quando usar e quando evitar ML',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Use ML quando...', 'Evite ML quando...'],
              linhas: [
                [
                  'as regras são **difíceis de escrever** (reconhecer rostos, voz)',
                  'uma **regra simples** resolve',
                ],
                [
                  'as regras **mudam** com o tempo (fraudes)',
                  'faltam **dados** ou são de baixa qualidade',
                ],
                [
                  'há **muitos dados** históricos',
                  'o **erro tem custo muito alto** sem supervisão humana',
                ],
                [
                  'um resultado "bom o bastante" já agrega valor',
                  'é preciso **explicar cada decisão** com precisão jurídica',
                ],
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
                'Boa parte do trabalho com ML (**60 a 80%**) está em **coletar, limpar e entender dados**, e não em escolher algoritmos. Quem domina **perguntas certas**, **métricas** e **riscos** é mais útil do que quem só conhece a "ferramenta da moda". Em **suporte de TI**, o ML aparece em **classificação de chamados**, **detecção de anomalias** e **assistentes**.',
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
                '**Achar que IA "entende" como uma pessoa**: modelos reconhecem **padrões estatísticos**.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Usar ML onde uma regra bastava.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Treinar com dados ruins** ("lixo entra, lixo sai").',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Avaliar com os mesmos dados do treino.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ignorar viés**: o modelo aprende os vieses dos dados.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confiar cegamente** em uma saída sem supervisão humana em decisões importantes.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Correlação não é causalidade.** Um modelo pode achar que "guarda-chuvas causam chuva" porque aparecem juntos. Antes de agir, pergunte **por que** o padrão existe.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma empresa treinou um modelo para **priorizar currículos** com base nos contratados do passado. Como **a maioria dos contratados era de um único perfil**, o modelo **aprendeu a preferir esse perfil**, repetindo o viés. O problema não estava no algoritmo, e sim **nos dados e na ausência de avaliação por grupos**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: funções, parâmetros e generalização',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **modelo** é uma **função** f(x; θ), em que **x** são as features e **θ** os parâmetros. O **treino** procura os θ que **minimizam uma função de perda** (o erro médio nos exemplos). O objetivo não é decorar os exemplos, e sim **generalizar**: funcionar em **dados novos**. Isso leva ao **equilíbrio entre viés e variância**: modelos simples demais **subajustam** (*underfitting*), e modelos complexos demais **sobreajustam** (*overfitting*). Os dados são divididos em **treino, validação e teste**. O **aprendizado semissupervisionado** e o **autosupervisionado** (base dos LLMs) usam **rótulos criados a partir dos próprios dados**. Problemas comuns: **desbalanceamento de classes**, **deriva de dados** (*data drift*), **vazamento de dados** e **falta de representatividade**. Na prática, **MLOps** cuida de versionar dados e modelos, **monitorar** qualidade e **retreinar**. **IA simbólica** e **ML** se misturam em **sistemas híbridos**: regras para o que é claro, modelos para o que é difuso.',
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
                ['IA × ML × DL', 'IA ⊃ ML ⊃ aprendizado profundo'],
                ['Programar × aprender', 'regras escritas × regras aprendidas de exemplos'],
                ['Tipos', 'supervisionado (rótulos), não supervisionado, reforço'],
                ['Classificação × regressão', 'categoria × número'],
                ['Antes de usar ML', 'tente regra simples e defina a linha de base'],
                ['Risco', 'dados ruins e enviesados geram modelos ruins e enviesados'],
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
                  'O que diferencia ML da programação tradicional?',
                  'no ML as regras são aprendidas dos dados, e não escritas à mão',
                ],
                [
                  'O que é aprendizado supervisionado?',
                  'aprender com exemplos que têm a resposta correta (rótulo)',
                ],
                [
                  'Qual a diferença entre classificação e regressão?',
                  'classificação prevê categorias; regressão prevê números',
                ],
                [
                  'Por que criar uma linha de base?',
                  'para saber se o modelo realmente supera uma solução simples',
                ],
                [
                  'Por que o modelo pode repetir preconceitos?',
                  'porque aprende dos dados, que podem ser enviesados',
                ],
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
                'Próxima aula: **Classificando por vizinhança (k-NN)**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
