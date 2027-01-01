import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ml-python.m01.a02',
  resumo:
    'Gradiente descendente: função de erro, parâmetros, derivada, gradiente, taxa de aprendizagem, convergência, divergência, épocas, mínimo local, gradiente estocástico, normalização',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Aprender por tentativa e correção',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Na aula anterior havia uma **fórmula pronta** para a reta. Na maioria dos modelos de aprendizado de máquina não existe fórmula assim; o computador precisa **aprender por tentativa**. O método mais usado é o **gradiente descendente**: começa com um palpite para os parâmetros, mede o erro, dá um pequeno passo na direção que **diminui** o erro e repete muitas vezes.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Imagine estar no alto de um morro com **neblina**, querendo chegar ao vale. Você não vê o vale, mas sente a inclinação sob os pés. A cada passo, desce na direção mais inclinada. Esse é o gradiente descendente.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Termo', 'Significado', 'Analogia'],
              linhas: [
                ['Parâmetro (w)', 'o número que o modelo ajusta', 'a posição no morro'],
                ['Erro (perda)', 'quão errado o modelo está', 'a altura do terreno'],
                ['Gradiente', 'direção e intensidade da subida do erro', 'a inclinação sob os pés'],
                ['Taxa de aprendizagem', 'tamanho de cada passo', 'o comprimento da passada'],
                ['Época', 'uma passagem completa pelos dados', 'uma rodada de passos'],
              ],
              legenda: 'Descer o erro é o mesmo que **melhorar o modelo**.',
            },
          ],
        },
        {
          titulo: 'Por que importa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O gradiente descendente treina desde modelos simples até **redes neurais com bilhões de parâmetros**. A ideia central é a mesma: ajustar parâmetros para reduzir uma medida de erro. Entender o método em um único parâmetro já dá a intuição para todos os outros.',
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
          titulo: 'Um parâmetro, um passo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Considere o modelo `ŷ = w·x` e o erro médio `média((w·x - y)²)`. A **derivada** desse erro em relação a `w` é o **gradiente**: `média(2·x·(w·x - y))`. O passo de atualização é `w = w - taxa × gradiente`. Se o gradiente é negativo, `w` sobe; se é positivo, `w` desce.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'xs = [1, 2]\nys = [2, 4]\nw = 0.0\ntaxa = 0.1\nfor passo in range(4):\n    g = sum(2 * x * (w * x - y) for x, y in zip(xs, ys)) / len(xs)\n    w = w - taxa * g\n    print(passo + 1, w)',
              legenda:
                'Começando em 0, os valores de w são **1,0; 1,5; 1,75; 1,875**: cada passo reduz pela metade a distância até o valor ideal, **2**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Passo', 'w antes', 'gradiente', 'w depois'],
              linhas: [
                ['1', '0', '-10', '1,0'],
                ['2', '1,0', '-5', '1,5'],
                ['3', '1,5', '-2,5', '1,75'],
              ],
              legenda:
                'O gradiente **diminui** conforme chegamos perto do mínimo, e os passos ficam menores sozinhos.',
            },
          ],
        },
        {
          titulo: 'A taxa de aprendizagem',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'É o hiperparâmetro mais importante. **Pequena demais**: o aprendizado é lento. **Adequada**: converge rápido. **Grande demais**: o passo ultrapassa o mínimo e o erro **oscila ou explode** (divergência). Com a taxa 0,5 no exemplo acima, w vai de 0 para 5, depois para -2,5 e se afasta cada vez mais do valor ideal.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Um bom hábito é **acompanhar a curva de erro** a cada época. Se ela desce suavemente, ótimo; se sobe ou oscila, **reduza a taxa**.',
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
          titulo: 'Treinando com repetição',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Escolha o modelo e o erro',
                  texto: 'Por exemplo, reta e erro quadrático médio.',
                },
                {
                  titulo: 'Inicialize os parâmetros',
                  texto: 'Um valor inicial qualquer, como zero ou aleatório pequeno.',
                },
                {
                  titulo: 'Calcule o gradiente',
                  texto: 'Derivada do erro em relação a cada parâmetro.',
                },
                { titulo: 'Atualize', texto: 'Subtraia taxa vezes gradiente.' },
                {
                  titulo: 'Repita',
                  texto: 'Até o erro parar de diminuir ou atingir um limite de épocas.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def treinar(xs, ys, taxa, epocas):\n    w = 0.0\n    for _ in range(epocas):\n        g = sum(2 * x * (w * x - y) for x, y in zip(xs, ys)) / len(xs)\n        w -= taxa * g\n    return w\n\nprint(round(treinar([1, 2], [2, 4], 0.1, 50), 3))   # perto de 2.0\nprint(treinar([1, 2], [2, 4], 0.5, 10))               # diverge: numero enorme',
              legenda:
                'A mesma função com duas taxas mostra a diferença entre **convergir** e **divergir**.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Faça **dois passos à mão** para xs = [1], ys = [3], w = 0 e taxa 0,1.',
                'Explique o que acontece com o gradiente quando w está **muito longe** do ideal e quando está **perto**.',
                'Teste **três taxas** (0,01; 0,1; 0,6) e compare o erro final.',
                'Descreva em uma frase o que é uma **época**.',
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
              texto: '**Taxa grande demais**: o erro cresce em vez de diminuir. Diminua a taxa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Parar cedo demais** e concluir que o modelo não aprende.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Dados em escalas muito diferentes** (idade em anos e renda em milhares): o gradiente fica desequilibrado. Normalize as entradas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer o sinal**: o passo é **subtrair** o gradiente. Somar faz o erro subir.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Em problemas complexos existem **mínimos locais** e regiões planas. Variações do método (com momento, taxas adaptativas) ajudam a lidar com isso.',
            },
          ],
        },
        {
          titulo: 'Por dentro: lotes e gradiente estocástico',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Calcular o gradiente com **todos** os dados a cada passo é caro quando há milhões de exemplos. No **gradiente estocástico (SGD)** o passo usa **um exemplo** ou um **pequeno lote (mini-batch)** sorteado. O gradiente fica ruidoso, mas muito mais barato, e na média aponta na direção certa. Esse ruído até ajuda a escapar de regiões ruins. Hoje, quase todo treinamento usa **mini-batches** e otimizadores derivados do gradiente descendente.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é gradiente descendente?** Método que ajusta parâmetros dando passos contra o gradiente do erro.',
                '**O que é taxa de aprendizagem?** O tamanho do passo.',
                '**O que acontece se for grande demais?** Pode divergir.',
                '**O que é uma época?** Uma passagem completa pelos dados de treino.',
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
                'Ao treinar modelos, o profissional acompanha **gráficos de perda** por época e ajusta a taxa de aprendizagem como um dos primeiros botões. Bibliotecas de aprendizado profundo automatizam o cálculo do gradiente, mas o raciocínio é o mesmo deste exemplo de um parâmetro. Quem entende o que acontece por baixo consegue **diagnosticar** um treino que não converge, escolher taxas razoáveis e explicar o comportamento do modelo para outras pessoas.',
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
                ['Gradiente descendente', 'reduz o erro dando passos contra o gradiente'],
                ['Atualização', 'w = w - taxa × gradiente'],
                ['Taxa de aprendizagem', 'tamanho do passo'],
                ['Divergência', 'taxa grande demais faz o erro crescer'],
                ['Época', 'uma passagem completa pelos dados'],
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
                ['O que o gradiente indica?', 'a direção em que o erro mais sobe'],
                ['Por que subtrair?', 'para ir na direção em que o erro diminui'],
                ['O que é SGD?', 'gradiente com exemplos ou lotes pequenos'],
                ['Por que normalizar?', 'para equilibrar as escalas das entradas'],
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
                'Próxima aula: **Treino, teste e overfitting**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
