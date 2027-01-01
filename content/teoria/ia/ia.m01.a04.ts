import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ia.m01.a04',
  resumo:
    'Redes neurais: neurônio artificial, pesos, viés (bias), soma ponderada, funções de ativação ReLU sigmoide tanh, camadas de entrada ocultas e saída, perda, gradiente, descida do gradiente, taxa de aprendizado, épocas, lotes, retropropagação, CNN, RNN, Transformers, overfitting, caixa-preta.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Um neurônio que pesa fatores',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **neurônio artificial** faz uma conta simples: **multiplica cada entrada por um peso**, **soma tudo**, adiciona um **viés** (*bias*) e passa o resultado por uma **função de ativação**. Uma **rede neural** é um conjunto de neurônios organizados em **camadas**. O **treino** é o processo de **ajustar os pesos** para **reduzir o erro** nas previsões. Não há "mágica": é aritmética repetida milhões de vezes.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Para decidir se vai ao parque, você **pesa fatores**: o **sol** (muito importante), os **amigos** (importante) e a **distância** (pouco). Cada fator tem um **peso**. Se a soma passar de um limite, você vai. Um neurônio é exatamente isso, e o **treino** é **aprender quais pesos** levam às melhores decisões.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Parte', 'Função'],
              linhas: [
                ['Entradas (x)', 'os dados que chegam'],
                ['Pesos (w)', 'importância de cada entrada; **são aprendidos**'],
                ['Viés (b)', 'ajuste do ponto de disparo'],
                ['Ativação', 'introduz **não linearidade** (ReLU, sigmoide, tanh)'],
                ['Saída', 'o resultado do neurônio'],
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
          titulo: 'O neurônio em código',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Um neurônio com ativação sigmoide (dados FICTÍCIOS)\nfrom math import exp\n\ndef sigmoide(z): return 1 / (1 + exp(-z))\n\ndef neuronio(entradas, pesos, vies):\n    z = sum(x * w for x, w in zip(entradas, pesos)) + vies\n    return sigmoide(z)\n\n# sol, amigos, distância (0 a 1); pesos: sol e amigos pesam a favor; distância pesa contra\npesos = [2.0, 1.5, -1.0]\nprint("Dia bonito com amigos, perto:  ", round(neuronio([1, 1, 0.1], pesos, -1.5), 2))\nprint("Dia feio, sem amigos, longe:   ", round(neuronio([0, 0, 0.9], pesos, -1.5), 2))',
              legenda:
                'Saída perto de **1** = "vale ir"; perto de **0** = "não vale". **Treinar** é achar pesos que deem boas respostas para muitos exemplos.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Camada', 'Papel'],
              linhas: [
                ['**Entrada**', 'recebe os dados brutos'],
                [
                  '**Ocultas**',
                  'extraem padrões cada vez mais abstratos (bordas → formas → objetos)',
                ],
                ['**Saída**', 'entrega a resposta (classe ou número)'],
              ],
              legenda:
                'Mais camadas = mais **capacidade** e mais **risco de overfitting**, além de exigir mais dados e poder de cálculo.',
            },
          ],
        },
        {
          titulo: 'Como a rede aprende',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'Ideia'],
              linhas: [
                ['**Função de perda**', 'mede o erro da previsão'],
                ['**Gradiente**', 'indica em que direção cada peso deve mudar para reduzir o erro'],
                ['**Taxa de aprendizado**', 'tamanho do passo de cada ajuste'],
                ['**Época**', 'uma passada completa pelos dados'],
                ['**Lote (batch)**', 'pedaço dos dados processado de uma vez'],
                ['**Retropropagação**', 'calcula os gradientes da saída até a entrada'],
              ],
              legenda:
                'Sem ativações **não lineares**, várias camadas equivaleriam a uma só: a não linearidade é o que permite à rede **aprender formas complexas**.',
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
          titulo: 'Roteiro: treinar uma rede pequena',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Prepare os dados',
                  texto: 'Limpe, normalize e separe em treino, validação e teste.',
                },
                { titulo: 'Escolha a arquitetura', texto: 'Poucas camadas para começar.' },
                {
                  titulo: 'Defina a perda e o otimizador',
                  texto: 'Por exemplo, entropia cruzada e descida do gradiente.',
                },
                {
                  titulo: 'Treine por algumas épocas',
                  texto: 'Acompanhe a perda no treino e na validação.',
                },
                {
                  titulo: 'Observe o overfitting',
                  texto: 'Validação piorando enquanto o treino melhora.',
                },
                {
                  titulo: 'Ajuste hiperparâmetros',
                  texto: 'Taxa de aprendizado, tamanho, regularização.',
                },
                { titulo: 'Avalie no teste', texto: 'Uma vez, ao final.' },
                { titulo: 'Documente', texto: 'Dados, configuração e resultados.' },
              ],
            },
          ],
        },
        {
          titulo: 'Um passo de aprendizado (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Aprendendo UM peso por descida do gradiente (dados FICTÍCIOS): queremos y = 2 * x\ndados = [(1, 2), (2, 4), (3, 6)]\nw, taxa = 0.0, 0.05\n\nfor epoca in range(1, 6):\n    grad = sum(2 * (w * x - y) * x for x, y in dados) / len(dados)   # derivada do erro quadrático\n    w -= taxa * grad\n    erro = sum((w * x - y) ** 2 for x, y in dados) / len(dados)\n    print(f"época {epoca}: w={w:.3f} erro={erro:.3f}")',
              legenda:
                'O peso **w** vai se aproximando de **2** e o erro **cai**. Redes grandes fazem o mesmo com **milhões** de pesos.',
            },
          ],
        },
        {
          titulo: 'Arquiteturas conhecidas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Arquitetura', 'Bom para'],
              linhas: [
                ['MLP (densa)', 'dados tabulares simples'],
                ['**CNN**', 'imagens e vídeo'],
                ['**RNN/LSTM**', 'sequências (historicamente)'],
                ['**Transformer**', 'texto, áudio, imagens; base dos LLMs'],
                ['Autoencoder', 'compressão e detecção de anomalias'],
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
                'Hoje, poucas pessoas treinam redes do zero: é comum **reutilizar modelos pré-treinados** e **ajustá-los** (*transfer learning*). Mesmo assim, entender **pesos, perda e overfitting** ajuda a **usar, avaliar e depurar** IA, e a **conversar com especialistas**.',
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
              texto: '**Rede grande demais** para poucos dados.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Não normalizar** entradas.' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Taxa de aprendizado ruim**: muito alta diverge; muito baixa demora.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Olhar só o erro de treino.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Tratar a rede como infalível**: ela é uma **caixa-preta** difícil de interpretar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ignorar o custo**: treinar grandes modelos gasta energia e dinheiro.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Redes podem ser enganadas** por pequenas perturbações (ataques adversariais) e **memorizar dados sensíveis**. Em aplicações críticas, use **supervisão humana**, testes de robustez e cuidados de privacidade.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma equipe treinou uma CNN para reconhecer **defeitos em peças**. No treino, 99%; na fábrica, 70%. O motivo: as fotos de treino tinham **iluminação uniforme**, e a linha real tinha **sombras**. Com **aumento de dados** (variar brilho e ângulo) e **fotos reais**, o desempenho **se aproximou** do de laboratório.',
            },
          ],
        },
        {
          titulo: 'Por dentro: retropropagação, otimizadores e regularização',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **retropropagação** aplica a **regra da cadeia** para calcular o gradiente da perda em relação a **cada peso**, da saída à entrada. Os **otimizadores** (SGD, **Adam**, RMSprop) usam esses gradientes com **momento** e **taxas adaptativas**. **Inicialização dos pesos** (Xavier/He) e **normalização em lote** estabilizam o treino. Contra overfitting: **regularização L2**, **dropout** (desliga neurônios aleatoriamente), **parada antecipada** (*early stopping*) e **aumento de dados**. **Funções de ativação**: ReLU (simples e eficiente), sigmoide e tanh (saturam), **softmax** (probabilidades de várias classes). Os **Transformers** usam **atenção** para ponderar quais partes da entrada importam para cada saída, e escalam bem em **GPUs/TPUs**. O **treino** exige dados, **computação** e boas práticas de **reprodutibilidade** (sementes, versionamento). **Interpretabilidade** (mapas de saliência, SHAP, análise de neurônios) tenta explicar as decisões. Modelos maiores mostram **leis de escala**: desempenho melhora de forma previsível com **mais dados, parâmetros e computação**, com rendimentos decrescentes e custos crescentes.',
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
                ['Neurônio', 'soma ponderada + viés + ativação'],
                ['Camadas', 'entrada, ocultas, saída'],
                ['Treino', 'ajustar pesos para reduzir o erro (gradiente)'],
                ['Hiperparâmetros', 'taxa de aprendizado, camadas, épocas, lote'],
                ['Overfitting', 'dropout, early stopping, mais dados'],
                ['Arquiteturas', 'CNN (imagens), Transformer (texto)'],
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
                  'O que um neurônio artificial calcula?',
                  'a soma ponderada das entradas mais o viés, passada por uma função de ativação',
                ],
                [
                  'O que são pesos?',
                  'valores que indicam a importância de cada entrada e são ajustados no treino',
                ],
                [
                  'Para que serve a função de ativação não linear?',
                  'para permitir que a rede aprenda formas complexas, e não apenas retas',
                ],
                [
                  'O que faz o gradiente?',
                  'indica em que direção mudar cada peso para reduzir o erro',
                ],
                [
                  'Por que redes são chamadas de caixas-pretas?',
                  'porque é difícil explicar por que tomaram cada decisão',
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
                'Próxima aula: **IA generativa e uso responsável**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
