import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'prompt.m02.a04',
  resumo:
    'Iteração e refinamento: prompt como rascunho, ciclo testar e ajustar, feedback específico, comparar versões, diário de prompts, casos de teste, uma mudança por vez, critérios de avaliação',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Prompt é rascunho',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Raramente o primeiro prompt é o melhor. **Iterar** é o processo natural: você escreve, testa, observa o que saiu do esperado e ajusta. Quem trata o prompt como **rascunho** melhora rápido; quem espera acertar de primeira se frustra.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Afinar um violão: você toca, escuta, gira uma tarraxa e toca de novo. Cada ajuste é pequeno e aponta para um som melhor.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Etapa', 'O que fazer'],
              linhas: [
                ['Testar', 'rodar o prompt com casos reais (fictícios)'],
                ['Observar', 'anotar o que saiu errado ou faltou'],
                ['Ajustar', 'mudar uma coisa por vez'],
                ['Comparar', 'ver se melhorou nos mesmos casos'],
                ['Registrar', 'guardar a versão que funcionou'],
              ],
              legenda: 'O ciclo se repete até atingir o **critério de sucesso** definido.',
            },
          ],
        },
        {
          titulo: 'Feedback específico',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Dizer "não gostei" não orienta. Diga **o que** estava errado e **como** você quer: "a resposta ficou longa; reduza para 4 linhas e mantenha só os passos".',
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
          titulo: 'Um ciclo de refinamento',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Problema observado', 'Ajuste provável'],
              linhas: [
                ['Resposta longa demais', 'definir tamanho em números'],
                ['Tom inadequado', 'indicar público e tom, com exemplo'],
                ['Ignorou uma regra', 'mover a regra para o início e destacá-la'],
                ['Formato irregular', 'dar um exemplo do formato'],
                [
                  'Inventou informação',
                  'mandar usar só o material fornecido e admitir quando não souber',
                ],
              ],
              legenda: 'Cada sintoma tem um **ajuste típico**; comece por eles.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Versão 1: "Resuma o texto."\n  -> longo e sem foco\n\nVersão 2: "Resuma o texto em 3 tópicos para a diretoria."\n  -> melhor, mas com termos técnicos\n\nVersão 3: "Resuma em 3 tópicos para a diretoria, sem termos técnicos."\n  -> adequado',
              legenda: 'Cada versão muda **uma coisa** e resolve um problema observado.',
            },
          ],
        },
        {
          titulo: 'Medindo a melhora',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Para saber se a nova versão é melhor, use **os mesmos casos de teste** e um **critério** claro (por exemplo: "tem até 4 linhas", "não contém termos técnicos", "cita apenas o que está no texto"). Sem critério, a avaliação vira uma impressão e pode enganar.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Mantenha um **diário de prompts**: versão, data, mudança feita e resultado. Quando algo piorar, você volta à versão anterior sem sofrimento.',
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
          titulo: 'Refinando um prompt',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Defina o critério', texto: 'Como saber se a resposta serve?' },
                { titulo: 'Escolha 3 a 5 casos de teste', texto: 'Inclua fáceis e difíceis.' },
                { titulo: 'Rode e anote', texto: 'Compare com o critério, caso a caso.' },
                { titulo: 'Mude uma coisa', texto: 'Aplique o ajuste do sintoma mais importante.' },
                {
                  titulo: 'Rode novamente',
                  texto: 'Confira se melhorou sem piorar os outros casos.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Diário de prompts (exemplo fictício)\nv1  01/03  "Resuma o e-mail."            -> longo, 7 linhas\nv2  02/03  + "em 3 linhas"               -> ok, mas sem data limite\nv3  02/03  + "cite sempre o prazo"       -> ok nos 5 casos',
              legenda: 'O diário mostra **o que mudou e por quê**.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Pegue um prompt seu e faça **três versões**, mudando uma coisa por vez.',
                'Escreva **um feedback vago** e **um específico** para a mesma resposta ruim.',
                'Defina **três critérios** para avaliar resumos de reunião.',
                'Monte um **diário** com duas versões de um prompt e o resultado de cada uma.',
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
              texto: '**Mudar várias coisas de uma vez**: não dá para saber o que melhorou.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Testar com um único caso**: o prompt pode falhar em outros.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Avaliar por impressão**: defina critérios.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Não guardar versões**: perder a que funcionava.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Ajustar para um caso pode **piorar outros**. Sempre rode o conjunto completo de testes.',
            },
          ],
        },
        {
          titulo: 'Por dentro: ajuste e variação',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Como as respostas variam de uma execução para outra, um único resultado bom (ou ruim) não prova nada. O ideal é rodar cada versão **várias vezes** nos mesmos casos e observar a **tendência**. Em sistemas profissionais, cria-se um conjunto de **avaliação** com entradas e saídas esperadas, pontuado manualmente ou por outro modelo com critérios definidos. Ao usar outro modelo como avaliador, é preciso **revisar amostras** manualmente, pois ele também pode errar ou ter preferências próprias.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**Por que iterar?** O primeiro prompt raramente é o melhor.',
                '**Quantas mudanças por vez?** Uma.',
                '**Como medir melhora?** Casos de teste e critérios definidos.',
                '**Para que serve o diário de prompts?** Registrar versões e resultados.',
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
                'Em equipes, prompts são tratados como **artefatos de software**: têm versão, testes, revisão e histórico. Uma alteração pequena pode mudar o comportamento de um fluxo inteiro, por isso há **revisão** antes de publicar e **monitoramento** depois. Guarde exemplos de falhas reais (anonimizados) como casos de teste permanentes, para que o mesmo erro não volte. Outra prática valiosa é revisar periodicamente os prompts em uso: modelos e necessidades mudam, e um prompt que funcionava bem há seis meses pode render resultados piores hoje. Reserve um momento fixo para reavaliar os casos de teste, remover regras que ficaram obsoletas e simplificar o que cresceu demais. Prompts enxutos costumam ser mais fáceis de manter e mais previsíveis do que textos gigantes cheios de remendos.',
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
                ['Iteração', 'testar, observar, ajustar, repetir'],
                ['Uma mudança por vez', 'para saber o que funcionou'],
                ['Critério', 'define o que é bom'],
                ['Diário', 'versão, mudança e resultado'],
                ['Casos de teste', 'mesmo conjunto em cada versão'],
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
                ['Feedback útil?', 'específico: o que e como'],
                ['Um caso basta?', 'não'],
                ['O que fazer se piorou?', 'voltar à versão anterior'],
                ['Por que rodar várias vezes?', 'as respostas variam'],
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
                'Próxima aula: **Delimitadores e estrutura do prompt**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
