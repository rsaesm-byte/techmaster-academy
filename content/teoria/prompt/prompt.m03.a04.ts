import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'prompt.m03.a04',
  resumo:
    'Parâmetros, janela de contexto e custo: temperatura, limite de tokens, top-p, determinismo, contexto, custo por token, latência, modelo maior ou menor, resumo do histórico, cache',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Botões que mudam o comportamento',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Além do texto do prompt, muitas ferramentas permitem ajustar **parâmetros** que influenciam a resposta. Os mais comuns são a **temperatura** (quanto de variação), o **limite de tokens** da resposta e o tamanho do **contexto** enviado. Eles afetam **qualidade, custo e tempo**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Parâmetro', 'O que faz', 'Quando ajustar'],
              linhas: [
                [
                  'Temperatura',
                  'controla a aleatoriedade',
                  'baixa para extração; maior para ideias',
                ],
                [
                  'Limite de tokens da resposta',
                  'corta a resposta no tamanho máximo',
                  'para controlar custo e tamanho',
                ],
                ['Contexto enviado', 'quanto texto entra no prompt', 'reduza ao essencial'],
                [
                  'Escolha do modelo',
                  'capacidade, velocidade e preço',
                  'modelo pequeno para tarefas simples',
                ],
              ],
              legenda: 'Nem toda ferramenta expõe todos os parâmetros; o conceito é o que importa.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'A temperatura é como o **tempero** da resposta: baixa, resultado previsível e repetível; alta, resultado mais variado e criativo (e mais sujeito a desvios).',
            },
          ],
        },
        {
          titulo: 'Custo e tempo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Muitos serviços cobram por **tokens** (entrada e saída), e textos longos também **demoram mais**. Para usar bem, envie **só o necessário** e peça **respostas no tamanho adequado**.',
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
          titulo: 'Temperatura e consistência',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tarefa', 'Temperatura sugerida', 'Motivo'],
              linhas: [
                ['Extração de dados, classificação', 'baixa', 'respostas consistentes'],
                ['Resumo factual, código', 'baixa a média', 'precisão com alguma fluência'],
                ['Ideias, nomes, textos criativos', 'média a alta', 'mais variedade'],
              ],
              legenda: 'A temperatura **não corrige** erros de fato; ela só muda a variação.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Mesmo com temperatura baixa, as respostas podem variar um pouco. Para automações, **valide** a saída e mantenha **casos de teste**.',
            },
          ],
        },
        {
          titulo: 'Janela de contexto e custo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A janela de contexto limita quanto cabe em uma chamada, somando **prompt, histórico, material e resposta**. Em conversas longas, o histórico cresce e o custo também. Estratégias: **resumir** a conversa antiga, manter apenas **trechos relevantes**, usar **modelos menores** para etapas simples e reservar os maiores para tarefas difíceis.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const precoPorMilTokens = 0.5; // valor fictício\nconst tokensEntrada = 3000;\nconst tokensSaida = 500;\nconst chamadasPorDia = 200;\nconst custoChamada = ((tokensEntrada + tokensSaida) / 1000) * precoPorMilTokens;\nconsole.log("Custo por chamada: " + custoChamada);\nconsole.log("Custo por dia: " + custoChamada * chamadasPorDia);',
              legenda:
                'O exemplo usa um preço **fictício**: o cálculo mostra como o tamanho do prompt e o volume de chamadas se **multiplicam**.',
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
          titulo: 'Reduzindo custo sem perder qualidade',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Meça o uso atual', texto: 'Tokens de entrada e saída por chamada.' },
                {
                  titulo: 'Corte o desnecessário',
                  texto: 'Trechos repetidos, histórico antigo, instruções redundantes.',
                },
                { titulo: 'Limite a resposta', texto: 'Tamanho máximo e formato curto.' },
                { titulo: 'Teste um modelo menor', texto: 'Compare em seus casos de teste.' },
                { titulo: 'Reavalie', texto: 'Confira se a qualidade se manteve.' },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Antes: prompt de 3.000 tokens, resposta de 500.\nDepois: material filtrado (1.200 tokens), resposta limitada a 200.\n\nCusto por chamada cai a menos da metade,\ne a qualidade é conferida nos mesmos 10 casos de teste.',
              legenda: 'A economia só vale se os **testes mostrarem qualidade mantida**.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Indique a **temperatura** adequada para três tarefas diferentes e explique.',
                'Calcule o custo diário com os números fictícios do exemplo, mudando o volume.',
                'Liste **três formas** de reduzir o tamanho do prompt.',
                'Explique quando vale usar um **modelo menor**.',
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
              texto: '**Temperatura alta em tarefas que exigem consistência**.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Enviar tudo "por garantia"**: gasta tokens e dispersa a atenção.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Limite de tokens baixo demais**: a resposta é cortada no meio.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Trocar de modelo sem testar**: a qualidade pode cair em casos específicos.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Preços, limites e nomes de modelos **mudam com frequência**. Consulte a documentação atual do serviço antes de planejar custos.',
            },
          ],
        },
        {
          titulo: 'Por dentro: tokens, temperatura e amostragem',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A cada passo, o modelo calcula uma distribuição de probabilidades sobre os próximos tokens. A **temperatura** reescala essa distribuição: valores baixos concentram a escolha nos tokens mais prováveis, valores altos dão mais chance a alternativas. Outros parâmetros, como **top-p**, limitam o conjunto de candidatos considerados. Quanto ao custo, o tempo de resposta cresce com o número de tokens gerados, e o custo total soma entrada e saída. Um serviço pode ainda oferecer **cache de prompts** para partes repetidas, reduzindo custo e tempo; vale conferir se a ferramenta usada suporta esse recurso.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que a temperatura faz?** Controla a variação das respostas.',
                '**O que é a janela de contexto?** O limite de tokens por chamada.',
                '**Como reduzir custo?** Menos texto, respostas curtas, modelo adequado.',
                '**Baixa temperatura garante fatos corretos?** Não.',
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
                'Em projetos com volume, **custo e latência** entram nos requisitos desde o início. Defina metas (por exemplo, tempo máximo de resposta e custo por atendimento), monitore o uso real e avise quando houver picos. Teste regularmente se modelos menores atendem às tarefas mais simples e reserve modelos maiores para os casos difíceis. Documente os parâmetros usados em cada fluxo para que mudanças sejam rastreáveis. Para decisões de custo, compare sempre **alternativas com os mesmos casos de teste**: modelo menor, prompt mais curto, resposta limitada e cache. Anote a qualidade obtida e o custo por atendimento de cada combinação; muitas vezes a opção mais barata já atende bem às tarefas simples, e o orçamento maior fica reservado às tarefas que realmente precisam de mais capacidade.',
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
                ['Temperatura', 'variação da resposta'],
                ['Limite de tokens', 'tamanho máximo da resposta'],
                ['Contexto', 'somar prompt, histórico, material e resposta'],
                ['Custo', 'tokens de entrada e saída'],
                ['Modelo menor', 'testar para tarefas simples'],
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
                ['Temperatura para extração?', 'baixa'],
                ['Como reduzir custo?', 'cortar texto e limitar respostas'],
                ['Trocar modelo?', 'testar antes'],
                ['Onde ver preços?', 'na documentação atual do serviço'],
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
                'Próxima aula: **Prompts para código**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
