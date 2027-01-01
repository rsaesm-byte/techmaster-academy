import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'prompt.m02.a01',
  resumo:
    'Raciocínio passo a passo: cadeia de raciocínio, etapas intermediárias, resposta final separada, conferência, custo em tokens, quando usar e quando dispensar, modelos de raciocínio',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Pensar em voz alta',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em problemas de lógica, cálculo ou decisão com várias etapas, o modelo erra menos quando **escreve o caminho** antes de dar a resposta. Essa técnica é chamada de **raciocínio em cadeia** (*chain of thought*). Em vez de saltar direto para a conclusão, o modelo produz etapas intermediárias, e cada etapa escrita ajuda a produzir a seguinte.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Fazer uma conta de cabeça funciona para 2 + 2. Para uma conta longa, o **papel** é mais seguro: cada etapa fica visível e pode ser conferida. O passo a passo é o papel do modelo.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Pedido', 'Resultado típico'],
              linhas: [
                ['"Quanto é o total?"', 'resposta direta, sem mostrar o caminho'],
                [
                  '"Resolva passo a passo e termine com Resposta final:"',
                  'etapas visíveis e uma conclusão fácil de localizar',
                ],
                ['"Resolva e depois confira o resultado"', 'etapas mais uma verificação'],
              ],
              legenda:
                'Mostrar o caminho **permite conferir** onde uma resposta errada saiu do rumo.',
            },
          ],
        },
        {
          titulo: 'Quando usar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A técnica ajuda em **problemas de várias etapas**: cálculos, comparações com regras, planejamento de prazos, diagnósticos com vários sintomas. Em perguntas simples ("qual a capital da França?") ela só acrescenta texto e custo, então pode ser **dispensada**.',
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
          titulo: 'Por que escrever as etapas ajuda',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O modelo gera **um token por vez**, e cada token condiciona os próximos. Ao escrever etapas intermediárias, ele ganha **espaço de cálculo**: o resultado de uma etapa fica no texto e serve de base para a seguinte. Sem isso, ele precisa "adivinhar" o resultado final de uma vez, o que falha mais em contas longas e em lógica encadeada.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Elemento', 'Função', 'Exemplo de pedido'],
              linhas: [
                ['Etapas', 'mostram o caminho', '"Liste os passos do raciocínio"'],
                ['Resposta final', 'separa a conclusão', '"Termine com Resposta final:"'],
                ['Conferência', 'detecta erros', '"Confira o resultado antes de responder"'],
                ['Suposições', 'deixam premissas explícitas', '"Diga o que está assumindo"'],
              ],
              legenda: 'Combine **etapas + resposta final** e, se importante, **conferência**.',
            },
          ],
        },
        {
          titulo: 'Custo e limites',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Escrever etapas custa mais **tokens** e tempo. Por isso use quando o problema pede. Além disso, um raciocínio bem escrito pode estar **errado**: uma etapa falha leva a uma conclusão falha, com aparência convincente. Algumas ferramentas já possuem **modelos de raciocínio** que pensam internamente antes de responder; nesses casos, instruir cada passo nem sempre ajuda e às vezes atrapalha.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Peça sempre uma linha **"Resposta final:"**. Assim você lê só a conclusão quando tiver pressa e consulta as etapas quando precisar conferir.',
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
          titulo: 'Pedindo o passo a passo',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Diga que quer as etapas', texto: '"Resolva passo a passo."' },
                {
                  titulo: 'Peça a resposta final separada',
                  texto: '"Termine com Resposta final: ..."',
                },
                {
                  titulo: 'Peça uma conferência',
                  texto: '"Confira o resultado refazendo a conta de outro jeito."',
                },
                { titulo: 'Revise as etapas', texto: 'Leia o caminho, não apenas a conclusão.' },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Problema (fictício): um curso tem 3 turmas de 24 alunos.\nCada aluno recebe 2 apostilas, e cada apostila custa R$ 5.\nQual o custo total?\n\nPedido: "Resolva passo a passo, termine com Resposta final: e confira."\n\nEtapas esperadas:\n1. Alunos: 3 x 24 = 72\n2. Apostilas: 72 x 2 = 144\n3. Custo: 144 x 5 = 720\nResposta final: R$ 720',
              legenda:
                'Cada etapa é **curta e conferível**. Se alguém trocar 24 por 42, o erro aparece na etapa 1.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Escolha um problema de **três etapas** e peça a solução passo a passo com resposta final.',
                'Compare a resposta **direta** e a resposta **com etapas** para o mesmo problema.',
                'Reescreva um pedido simples **sem** pedir etapas, explicando por que não é necessário.',
                'Peça ao modelo para **conferir** o resultado por um segundo caminho.',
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
                '**Usar sempre**: em perguntas simples, as etapas só aumentam o texto e o custo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confiar nas etapas só porque são bonitas**: um raciocínio claro pode conter um erro de cálculo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ler apenas a conclusão** em problemas importantes: confira o caminho.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Não separar a resposta final**: fica difícil achar a conclusão no meio do texto.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Para **contas exatas** (dinheiro, estoques), use uma calculadora ou uma planilha para conferir. O modelo pode errar aritmética.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o papel dos tokens',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada token gerado entra no contexto e passa a influenciar o restante da resposta. Por isso, escrever "72 alunos" antes de multiplicar por 2 torna o resultado seguinte mais provável de estar certo: o número 72 agora está no texto, e não apenas "implícito". Em modelos de raciocínio, esse processo acontece em uma fase interna, antes da resposta visível. A consequência prática é que, em tarefas de cálculo, pedir **etapas explícitas** é uma forma barata de aumentar a confiabilidade, enquanto em tarefas de estilo ou criatividade ela pouco ajuda.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é raciocínio em cadeia?** Pedir ao modelo etapas intermediárias antes da resposta.',
                '**Quando usar?** Problemas de várias etapas, lógica e cálculo.',
                '**Qual o custo?** Mais tokens e mais tempo.',
                '**Garante correção?** Não, as etapas também podem conter erros.',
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
                'No dia a dia, o passo a passo é útil para **diagnósticos** ("liste as hipóteses e descarte uma a uma"), **estimativas** de prazo e custo, e **comparações** com critérios. Quando a resposta vai para uma decisão, peça também as **suposições** feitas e uma linha final clara. Assim quem revisa consegue discutir o raciocínio, e não apenas aceitar ou recusar o resultado. Lembre de proteger dados: use valores fictícios ou anonimizados ao colar números de trabalho em assistentes.',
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
                ['Raciocínio em cadeia', 'etapas intermediárias antes da resposta'],
                ['Resposta final', 'linha separada com a conclusão'],
                ['Conferência', 'refazer por outro caminho'],
                ['Custo', 'mais tokens e tempo'],
                ['Dispensar', 'em perguntas simples'],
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
                ['Por que etapas ajudam?', 'dão espaço de cálculo ao modelo'],
                ['Etapas bonitas garantem acerto?', 'não'],
                ['Quando dispensar?', 'perguntas simples'],
                ['Como conferir contas exatas?', 'calculadora ou planilha'],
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
                'Próxima aula: **Decomposição e encadeamento de prompts**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
