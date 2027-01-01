import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'prompt.m01.a01',
  resumo:
    'Como a IA lê o prompt: prompt, instrução, contexto, exemplos, formato, tokens, próxima palavra provável, variação, suposições, janela de contexto, vale para Claude e ChatGPT',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O que é um prompt',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Prompt** é tudo o que você entrega ao modelo de IA para que ele trabalhe: a **instrução** (o que fazer), o **contexto** (o que ele precisa saber), os **exemplos** (se houver) e o **formato** esperado da resposta. Em uma conversa, o prompt inclui também as mensagens anteriores, porque o modelo só tem **o que está escrito**: ele não lê a sua mente, não conhece a sua empresa e não sabe o que você pensou e não disse.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Imagine pedir um serviço a alguém **por escrito**, sem poder conversar depois. Quanto mais claro e completo o bilhete, melhor o resultado. O prompt é esse bilhete.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Parte', 'Pergunta que responde', 'Exemplo'],
              linhas: [
                ['Instrução', 'o que fazer?', '"Revise meu currículo"'],
                ['Contexto', 'em que situação?', '"para vaga de analista de suporte"'],
                ['Exemplos', 'como é o padrão esperado?', 'dois pares de entrada e saída'],
                ['Formato', 'como entregar?', '"3 melhorias em tópicos curtos"'],
              ],
              legenda: 'Quanto mais partes bem preenchidas, menos o modelo precisa **adivinhar**.',
            },
          ],
        },
        {
          titulo: 'Vale para qualquer assistente',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Os princípios desta disciplina servem para **Claude**, **ChatGPT** e outros assistentes. Os detalhes de cada produto mudam (nomes de recursos, limites, modelos disponíveis), mas a lógica é a mesma: o modelo recebe texto, processa e devolve texto. Aprender a **escrever bem o pedido** é uma habilidade que acompanha você entre ferramentas.',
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
          titulo: 'O que acontece por dentro',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Antes de processar, o texto é cortado em **tokens** (pedaços de palavras, números e sinais). O modelo, então, escolhe **um token por vez**, calculando qual continuação é **mais provável** dado tudo o que veio antes. Repetindo esse processo, ele produz frases, listas e até código.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Fato', 'Consequência prática'],
              linhas: [
                ['Só existe o que está no contexto', 'informe dados, público e objetivo'],
                ['A resposta é a continuação mais provável', 'prompt vago gera resposta genérica'],
                [
                  'Há aleatoriedade controlada',
                  'a mesma pergunta pode render respostas diferentes',
                ],
                [
                  'O contexto tem limite de tokens',
                  'textos enormes precisam ser resumidos ou divididos',
                ],
                [
                  'O modelo não sabe o que você não disse',
                  'formato, tamanho e tom precisam ser pedidos',
                ],
              ],
              legenda:
                'Escrever prompts é **reduzir a distância** entre o que você imagina e o que está escrito.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Antes de enviar, releia o prompt como se fosse **outra pessoa** que nunca ouviu falar do seu projeto. Ela entenderia o que fazer?',
            },
          ],
        },
        {
          titulo: 'Vago x claro',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Vago:   "Me ajude com meu currículo."\nClaro:  "Revise meu currículo para vaga de analista de suporte.\n         Aponte 3 melhorias, em tópicos curtos."',
              legenda:
                'O segundo prompt informa **tarefa**, **objetivo**, **quantidade** e **formato**. O modelo não precisa adivinhar nada disso.',
            },
            {
              tipo: 'texto',
              texto:
                'Perceba que o prompt claro **não é necessariamente longo**: é **específico**. Poucas palavras bem escolhidas pesam mais que parágrafos vagos.',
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
          titulo: 'Melhorando um pedido passo a passo',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Diga o objetivo', texto: 'Para que você precisa da resposta?' },
                {
                  titulo: 'Dê o contexto',
                  texto: 'Quem é o público, qual o material, qual a situação.',
                },
                { titulo: 'Peça o formato', texto: 'Lista, tabela, tamanho, tom.' },
                { titulo: 'Envie e avalie', texto: 'A resposta veio perto do que você queria?' },
                {
                  titulo: 'Ajuste e repita',
                  texto: 'Corrija o que faltou no pedido, não apenas reclame do resultado.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Primeira tentativa:\n  "Explique DNS."\n  -> resposta longa e técnica demais\n\nSegunda tentativa:\n  "Explique o que é DNS para um iniciante, em 4 linhas,\n   com uma analogia do dia a dia."\n  -> resposta curta e adequada',
              legenda: 'Cada ajuste **acrescenta uma informação** que estava faltando.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Reescreva "Me ajude com meu trabalho" de forma clara, com **objetivo, contexto e formato**.',
                'Explique por que a mesma pergunta pode gerar **respostas diferentes**.',
                'Liste **três informações** que o modelo não tem sobre você e que poderiam mudar a resposta.',
                'Peça a um assistente a mesma tarefa com um prompt **vago** e um **específico** e compare.',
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
                '**Supor que o modelo "sabe" o contexto**: ele só conhece o que foi escrito na conversa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Prompt vago** e depois frustração com a resposta genérica.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confiar cegamente na resposta**: o modelo pode errar com muita confiança. Confira o que for importante.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Colar dados sensíveis** (senhas, dados pessoais, informações confidenciais de empresas) em assistentes sem autorização.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Use **dados fictícios** em estudos e portfólio. Nunca publique ou cole nomes, sistemas ou dados reais de uma organização.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que a resposta varia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O modelo não escolhe sempre a continuação mais provável: ele **sorteia** entre as mais prováveis, com um grau de aleatoriedade controlado por parâmetros (como a **temperatura**, que veremos adiante). Por isso duas execuções do mesmo prompt podem produzir textos diferentes. Para tarefas que exigem **consistência** (classificações, extração de dados), usa-se aleatoriedade baixa e prompts com **formato fixo**. Para tarefas **criativas**, a variação é desejável.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é um prompt?** A instrução, o contexto e os demais elementos que você entrega ao modelo.',
                '**Por que prompt vago gera resposta genérica?** O modelo escolhe o caminho mais comum quando falta direção.',
                '**O que é um token?** Um pedaço de texto processado pelo modelo.',
                '**Os princípios mudam entre assistentes?** Os detalhes sim; a lógica é a mesma.',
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
                'Na rotina de trabalho, saber pedir bem economiza tempo: rascunhos de e-mails, resumos de reuniões, explicações de erros, revisão de textos e apoio a estudos. O profissional que domina prompts **não depende de truques**: ele sabe **definir o objetivo**, **fornecer contexto**, **pedir o formato** e **verificar o resultado**. Essa competência é transferível e ganha valor à medida que mais processos passam a incluir assistentes de IA.',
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
                ['Prompt', 'instrução + contexto + exemplos + formato'],
                ['Modelo', 'só conhece o que está no contexto'],
                ['Token', 'pedaço de texto; o modelo gera um por vez'],
                ['Vago', 'gera resposta genérica'],
                ['Variação', 'a mesma pergunta pode render respostas diferentes'],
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
                ['O modelo lê a sua mente?', 'não'],
                ['O que fazer quando a resposta é genérica?', 'tornar o pedido mais específico'],
                ['Posso colar dados confidenciais?', 'não, sem autorização'],
                ['Os princípios valem em outros assistentes?', 'sim'],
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
                'Próxima aula: **Anatomia de um bom prompt**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
