import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'llm-rag.m01.a01',
  resumo:
    'Tokens e janela de contexto: token, tokenização, limite de contexto, orçamento de tokens, histórico, truncamento, resumo, custo, latência, saída máxima, instruções de sistema',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O modelo lê tokens, não palavras',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **modelo de linguagem (LLM)** não enxerga o texto como nós. Antes de processar, o texto é quebrado em **tokens**: pedaços que podem ser uma palavra inteira, parte dela, um número ou um sinal de pontuação. A palavra "computador" pode virar um ou mais tokens, dependendo do modelo. O modelo **recebe tokens** e **produz tokens**, um de cada vez.',
            },
            {
              tipo: 'texto',
              texto:
                'O modelo só consegue considerar um número limitado de tokens de uma vez: a **janela de contexto**. Nela cabem tudo o que você envia (instruções, histórico da conversa, documentos, a pergunta) **e** a resposta que o modelo vai gerar. Passou do limite, algo precisa ficar de fora.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'A janela de contexto é como a **mesa de trabalho** de uma pessoa: cabe uma quantidade limitada de papéis. Para abrir um documento novo, é preciso tirar outro da mesa.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Parte do contexto', 'Exemplo', 'Quem define'],
              linhas: [
                [
                  'Instruções de sistema',
                  '"Responda em português, de forma objetiva"',
                  'a aplicação',
                ],
                ['Histórico', 'as mensagens anteriores da conversa', 'a conversa'],
                [
                  'Documentos ou trechos',
                  'manual, política, e-mail colado',
                  'o usuário ou o sistema',
                ],
                ['Pergunta atual', '"Como faço a troca?"', 'o usuário'],
                ['Resposta', 'o texto gerado', 'o modelo, dentro de um limite'],
              ],
              legenda: 'Tudo isso **divide o mesmo espaço**.',
            },
          ],
        },
        {
          titulo: 'Por que isso importa',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**Limite:** conversas longas e documentos grandes podem não caber.',
                '**Custo:** muitos serviços cobram por token processado.',
                '**Velocidade:** mais tokens, mais tempo de resposta.',
                '**Qualidade:** contexto cheio de informação irrelevante pode piorar a resposta.',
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
          titulo: 'Contando e orçando tokens',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Não existe uma conversão exata entre palavras e tokens, pois cada modelo tem seu **tokenizador**. Uma regra prática é que um token costuma equivaler a algo entre **três e quatro letras** em textos comuns, e que o português tende a gastar **um pouco mais** de tokens que o inglês. Para decisões importantes, use a **ferramenta de contagem** do próprio fornecedor do modelo.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def tokens(texto):\n    # contagem aproximada: uma palavra ~ um token\n    return len(texto.split())\n\nprint(tokens("como ordenar uma lista"))   # 4',
              legenda:
                'Contar palavras é só uma **aproximação**; serve para montar o raciocínio de orçamento.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Item', 'Tokens (exemplo)'],
              linhas: [
                ['Instruções de sistema', '200'],
                ['Documento colado', '3000'],
                ['Histórico', '1500'],
                ['Pergunta', '50'],
                ['Reserva para a resposta', '1000'],
              ],
              legenda:
                'Some tudo e compare com o limite: o que passar precisa ser **cortado ou resumido**.',
            },
          ],
        },
        {
          titulo: 'Estratégias quando não cabe',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Estratégia', 'Como funciona', 'Risco'],
              linhas: [
                [
                  'Manter as mais recentes',
                  'descarta as mensagens antigas',
                  'perde o contexto do começo',
                ],
                [
                  'Resumir o antigo',
                  'substitui o histórico por um resumo curto',
                  'o resumo pode omitir detalhes',
                ],
                [
                  'Recuperar só o relevante',
                  'busca trechos úteis em vez de enviar tudo (RAG)',
                  'a busca pode falhar',
                ],
                ['Dividir a tarefa', 'processa em partes e combina', 'mais etapas e custo'],
              ],
              legenda: 'A escolha depende de **o que não pode ser esquecido** na tarefa.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Coloque as **instruções mais importantes** no início e repita o essencial perto da pergunta: em contextos longos, o modelo pode dar **menos atenção** ao que está no meio.',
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
          titulo: 'Cabendo na janela',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina o limite',
                  texto: 'Verifique a janela do modelo e reserve espaço para a resposta.',
                },
                {
                  titulo: 'Conte os componentes',
                  texto: 'Instruções, histórico, documentos e pergunta.',
                },
                {
                  titulo: 'Priorize',
                  texto: 'O que é indispensável? O que pode ser resumido ou cortado?',
                },
                {
                  titulo: 'Corte do mais antigo',
                  texto: 'Mantenha as mensagens mais recentes primeiro.',
                },
                {
                  titulo: 'Teste',
                  texto: 'Confira se a resposta ainda tem as informações necessárias.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def caber(mensagens, limite):\n    usadas, total = [], 0\n    for m in reversed(mensagens):      # do mais recente ao mais antigo\n        t = len(m.split())\n        if total + t > limite:\n            break\n        usadas.append(m)\n        total += t\n    return list(reversed(usadas))\n\nhist = ["ola tudo bem", "preciso de ajuda com a planilha", "como somar a coluna b"]\nprint(caber(hist, 9))',
              legenda:
                'O laço percorre **do fim para o começo** e para quando o limite é atingido, mantendo as mensagens mais recentes.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Estime os **tokens** de um e-mail de 120 palavras e de um manual de 20 páginas.',
                'Monte um **orçamento** para uma janela de 8000 tokens com documento, histórico e resposta.',
                'Explique uma situação em que **resumir** o histórico é melhor que cortá-lo.',
                'Escreva **instruções de sistema** de três linhas para um assistente de suporte.',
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
                '**Esquecer de reservar espaço para a resposta**: o texto pode ser cortado no meio.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Enviar tudo "por garantia"**: aumenta custo e tempo, e pode piorar a qualidade.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Cortar o começo da conversa** e perder uma instrução importante dada lá.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Colar dados sensíveis** no contexto sem necessidade: o texto enviado sai do seu controle.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Um modelo **não "lembra"** de conversas anteriores por conta própria: ele só conhece o que está no contexto enviado agora.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que existe um limite',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Os modelos atuais usam um mecanismo de **atenção**, que compara cada token com os demais do contexto. O custo computacional **cresce com o tamanho do contexto**, e a memória também. Por isso há um limite prático, e janelas muito grandes exigem técnicas de engenharia caras. Mesmo quando o limite é alto, a qualidade pode variar: informações no **meio** de contextos enormes tendem a ser aproveitadas pior. Projetar bem o contexto (pouco, relevante e bem organizado) costuma dar resultado melhor que enchê-lo.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é um token?** Um pedaço de texto processado pelo modelo.',
                '**O que é janela de contexto?** O limite de tokens que o modelo considera de uma vez, incluindo a resposta.',
                '**O que fazer quando não cabe?** Cortar o antigo, resumir ou recuperar só o relevante.',
                '**O modelo lembra de conversas passadas?** Não, só do que está no contexto.',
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
                'Ao criar um assistente para uma equipe, a primeira decisão é **o que vai no contexto**. Em suporte, por exemplo, pode ser o texto do chamado, as últimas interações e o trecho relevante de uma base de conhecimento. Medir o **consumo de tokens** por atendimento ajuda a prever custos e a identificar prompts desnecessariamente longos. Também é uma boa prática **registrar** o que foi enviado ao modelo, respeitando a privacidade, para poder investigar respostas ruins.',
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
                ['Token', 'pedaço de texto processado pelo modelo'],
                ['Janela de contexto', 'limite de tokens, entrada mais saída'],
                ['Orçamento', 'instruções + histórico + documentos + pergunta + resposta'],
                ['Quando não cabe', 'cortar o antigo, resumir ou recuperar o relevante'],
                ['Atenção', 'instruções importantes no início e perto da pergunta'],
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
                ['Palavra é igual a token?', 'não, é só uma aproximação'],
                ['A resposta também ocupa a janela?', 'sim'],
                ['O modelo guarda memória entre chamadas?', 'não, só o que é reenviado'],
                ['Por que não enviar tudo?', 'custo, lentidão e possível perda de qualidade'],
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
                'Próxima aula: **Embeddings e similaridade de significado**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
