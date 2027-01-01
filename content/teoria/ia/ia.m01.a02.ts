import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ia.m01.a02',
  resumo:
    'Classificando por vizinhança k-NN: distância euclidiana, vizinho mais próximo, voto de k vizinhos, escolha do k, escala dos dados, normalização, aprendizado preguiçoso, maldição da dimensionalidade, regressão com k-NN, validação cruzada, árvores KD, empates, vantagens e limites.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Diga-me com quem andas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **k-NN** (*k-nearest neighbors*, k vizinhos mais próximos) é um dos algoritmos mais intuitivos de ML: para classificar um **ponto novo**, ele olha os **k exemplos mais próximos** já conhecidos e **decide pelo voto** da maioria. Não há "treino" complicado: o algoritmo **guarda os exemplos** e, na hora de prever, **mede distâncias**. Por isso é um ótimo primeiro contato com ML.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como escolher um restaurante: você **pergunta a 5 amigos** que moram perto de você e têm gostos parecidos. Se **4 de 5** recomendam o mesmo lugar, você vai nele. Os "**vizinhos**" são as pessoas mais **parecidas** com você, e o **k** é quantos amigos você consulta.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Passo', 'O que acontece'],
              linhas: [
                ['1', 'guarda todos os exemplos com seus rótulos'],
                ['2', 'recebe um ponto novo'],
                ['3', 'calcula a **distância** até cada exemplo'],
                ['4', 'escolhe os **k mais próximos**'],
                ['5', 'a classe **mais frequente** entre eles vence'],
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
          titulo: 'Distância e escala',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **distância euclidiana** entre dois pontos é a "linha reta": raiz da soma dos quadrados das diferenças em cada variável. Quando as variáveis têm **escalas muito diferentes** (ex.: idade de 0 a 100 e salário de 0 a 20.000), a de **maior escala domina** o cálculo. Por isso é comum **normalizar** os dados (por exemplo, trazer tudo para 0 a 1).',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# k-NN do zero (dados FICTÍCIOS): classificar frutas por peso (g) e textura (0 = lisa, 10 = áspera)\nfrom math import dist\nfrom collections import Counter\n\nexemplos = [((150, 1), "maçã"), ((170, 2), "maçã"), ((140, 1), "maçã"),\n            ((130, 8), "laranja"), ((160, 9), "laranja"), ((120, 7), "laranja")]\n\ndef knn(ponto, k=3):\n    vizinhos = sorted(exemplos, key=lambda e: dist(ponto, e[0]))[:k]\n    votos = Counter(rotulo for _, rotulo in vizinhos)\n    return votos.most_common(1)[0][0], [r for _, r in vizinhos]\n\nprint(knn((145, 2)))   # perto das maçãs\nprint(knn((135, 8)))   # perto das laranjas',
              legenda:
                'Sem biblioteca alguma: **calcular distâncias, ordenar e votar**. Experimente mudar o **k** e os pontos.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Sempre normalize** antes de usar k-NN com variáveis em escalas diferentes. Sem isso, o algoritmo acaba "olhando" quase só a variável de números maiores.',
            },
          ],
        },
        {
          titulo: 'Escolhendo o k',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['k', 'Efeito'],
              linhas: [
                ['**k = 1**', 'segue cada ruído: muito sensível a exemplos atípicos (overfitting)'],
                ['**k pequeno**', 'fronteira complexa e irregular'],
                [
                  '**k muito grande**',
                  'ignora detalhes locais, tende à classe majoritária (underfitting)',
                ],
                ['**k ímpar**', 'evita empates em duas classes'],
              ],
              legenda:
                'Escolha o k **testando em dados separados** (ou por **validação cruzada**), e não "a olho".',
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
          titulo: 'Roteiro: aplicar k-NN em um problema',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Escolha as features',
                  texto: 'Só variáveis que façam sentido para "ser parecido".',
                },
                { titulo: 'Limpe os dados', texto: 'Trate valores ausentes e erros de digitação.' },
                {
                  titulo: 'Normalize as escalas',
                  texto: 'Mesma faixa para todas as variáveis numéricas.',
                },
                { titulo: 'Separe treino e teste', texto: 'Por exemplo, 80% e 20%.' },
                { titulo: 'Teste vários valores de k', texto: '1, 3, 5, 7, 9...' },
                { titulo: 'Compare a métrica no teste', texto: 'Acurácia, precisão, recall.' },
                { titulo: 'Analise os erros', texto: 'Quais casos errou e por quê?' },
                { titulo: 'Decida se o k-NN basta', texto: 'Ou se outro modelo é mais adequado.' },
              ],
            },
          ],
        },
        {
          titulo: 'Testando o k (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Comparando k no conjunto de teste (dados FICTÍCIOS e pequenos)\nfrom math import dist\nfrom collections import Counter\n\ntreino = [((1,1),"A"),((1,2),"A"),((2,1),"A"),((2,2),"A"),((8,8),"B"),((8,9),"B"),((9,8),"B"),((3,3),"B")]  # (3,3) é um ponto atípico\nteste  = [((2,3),"A"),((1,3),"A"),((9,9),"B"),((8,7),"B")]\n\ndef prever(p, k):\n    viz = sorted(treino, key=lambda e: dist(p, e[0]))[:k]\n    return Counter(r for _, r in viz).most_common(1)[0][0]\n\nfor k in (1, 3, 5):\n    acertos = sum(prever(p, k) == r for p, r in teste)\n    print(f"k={k}: {acertos}/{len(teste)} acertos")',
              legenda:
                'O ponto atípico (3,3) confunde **k = 1**. Um k maior **suaviza** o efeito do ruído.',
            },
          ],
        },
        {
          titulo: 'Vantagens e limites',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Vantagem', 'Limite'],
              linhas: [
                ['simples de entender e implementar', '**lento** na previsão com muitos exemplos'],
                ['não exige treino', 'usa **muita memória** (guarda tudo)'],
                [
                  'funciona bem com fronteiras irregulares',
                  'sensível a **escala** e a **variáveis irrelevantes**',
                ],
                [
                  'serve também para regressão (média dos vizinhos)',
                  'sofre com **muitas dimensões**',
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
                'O k-NN é usado como **linha de base**, em **sistemas de recomendação** ("usuários parecidos com você") e em **busca por similaridade**. A ideia de **"achar o que é parecido"** reaparece em **embeddings** e **RAG** nos modelos de linguagem modernos.',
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
              texto: '**Esquecer de normalizar** as variáveis.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Incluir features irrelevantes**: elas distorcem as distâncias.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Escolher k olhando o conjunto de teste** repetidamente (vazamento).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Usar com milhões de exemplos** sem índices ou busca aproximada.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Ignorar empates.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Tratar variáveis categóricas como números** sem cuidado (ex.: cor 1, 2, 3).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Dados pessoais** guardados no k-NN ficam **dentro do modelo**. Aplique a **minimização** e a **anonimização** quando possível.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um time de suporte quis sugerir **soluções de chamados antigos** parecidos com o novo. Com **k-NN sobre vetores de texto**, o sistema encontrou os **5 chamados mais similares**. O ganho veio de **limpar os textos** e **normalizar** os vetores, e não de algoritmos sofisticados.',
            },
          ],
        },
        {
          titulo: 'Por dentro: dimensionalidade, índices e métricas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O k-NN é um **aprendizado preguiçoso** (*lazy*): toda a computação acontece **na previsão**. Para acelerar, usam-se **árvores KD**, **ball trees** e **busca aproximada** (ANN, como HNSW e LSH). A **maldição da dimensionalidade** faz com que, em **muitas variáveis**, as distâncias entre pontos **se tornem quase iguais**, e "vizinho" perde o sentido; remediam-se **reduzindo dimensões** (PCA) e **selecionando features**. Outras **métricas de distância** incluem **Manhattan**, **Minkowski**, **cosseno** (comum em texto) e **Hamming** (dados binários). É possível **ponderar os votos pela distância**, dando mais peso aos vizinhos próximos. **Em regressão**, o k-NN devolve a **média** (ou mediana) dos vizinhos. A escolha de **k** e da **métrica** é feita por **validação cruzada**. Em problemas de **classes desbalanceadas**, a maioria domina o voto: use **pesos** ou reamostragem. Apesar da simplicidade, o k-NN é **competitivo em dados pequenos e bem preparados**.',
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
                ['Ideia', 'classificar pelo voto dos k mais próximos'],
                ['Distância', 'euclidiana (reta); normalize as escalas'],
                ['k', 'pequeno = ruído; grande = suaviza demais; teste em dados separados'],
                ['Tipo', 'aprendizado preguiçoso: guarda dados e calcula na previsão'],
                ['Limites', 'lento, sensível à escala e a muitas dimensões'],
                ['Usos', 'linha de base, recomendação, busca por similaridade'],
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
                  'Como o k-NN decide a classe de um ponto novo?',
                  'pelo voto da maioria entre os k exemplos mais próximos',
                ],
                [
                  'Por que normalizar os dados?',
                  'para que variáveis de escala maior não dominem a distância',
                ],
                ['O que acontece com k = 1?', 'o modelo segue cada ruído e tende a sobreajustar'],
                [
                  'Por que o k-NN é chamado de preguiçoso?',
                  'porque não treina: só guarda os dados e calcula na hora de prever',
                ],
                ['Como escolher bem o k?', 'testando em dados separados ou com validação cruzada'],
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
                'Próxima aula: **Avaliando modelos**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
