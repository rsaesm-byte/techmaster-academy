import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'prompt.m01.a03',
  resumo:
    'Clareza e especificidade: números, público, critério de sucesso, delimitação, palavras vagas, escopo, exemplo antes e depois, definição de bom, perguntas de esclarecimento',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O caminho mais comum',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando o pedido é vago, o modelo escolhe o **caminho mais comum**: um texto genérico que serve para muita gente e para ninguém em particular. Para guiar a resposta, torne o pedido **específico**. Clareza não é sinônimo de comprimento: é **tirar as dúvidas** que o modelo teria.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pedir "uma casa bonita" a um arquiteto produz perguntas. Pedir "uma casa de dois quartos, térrea, com varanda, para um terreno de 10 por 20" produz um projeto. O modelo não pergunta: **chuta**. Por isso cabe a você especificar.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Elemento', 'Em vez de', 'Escreva'],
              linhas: [
                ['Número', '"algumas ideias"', '"5 ideias"'],
                ['Tamanho', '"um texto curto"', '"até 100 palavras"'],
                ['Público', '"explique bem"', '"para iniciantes"'],
                ['Critério de sucesso', '"faça algo bom"', '"deve caber em um slide"'],
                ['Escopo', '"fale sobre redes"', '"fale só de Wi-Fi doméstico"'],
              ],
              legenda:
                'Cada elemento elimina uma **decisão** que o modelo tomaria por conta própria.',
            },
          ],
        },
        {
          titulo: 'Palavras vagas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Termos como **"algo"**, **"bom"**, **"legal"**, **"melhor"**, **"interessante"** e **"profissional"** não dizem nada sem definição. O que é "bom" para você? Curto? Detalhado? Persuasivo? Formal? **Escreva essa definição** no prompt.',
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
          titulo: 'Antes e depois',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Antes:  "Faça um texto bom sobre nosso produto."\nDepois: "Escreva um parágrafo de 80 palavras sobre o app,\n         para donos de pequenas lojas, com tom amigável\n         e uma chamada para teste grátis."',
              legenda:
                'O "depois" define **tamanho**, **público**, **tom** e **objetivo**: quatro decisões que antes ficavam com o modelo.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Técnica', 'Como aplicar', 'Exemplo'],
              linhas: [
                ['Quantificar', 'use números', '"3 opções", "em 5 linhas"'],
                [
                  'Definir público',
                  'diga para quem',
                  '"para a diretoria", "para crianças de 10 anos"',
                ],
                [
                  'Critério de sucesso',
                  'como saberá que ficou bom',
                  '"precisa caber em uma página"',
                ],
                [
                  'Delimitar escopo',
                  'diga o que inclui e o que não inclui',
                  '"só o ano de 2026, sem projeções"',
                ],
                ['Dar referência', 'aponte um padrão a seguir', '"no estilo de um manual curto"'],
              ],
              legenda: 'Use as técnicas **combinadas**, só quanto for necessário.',
            },
          ],
        },
        {
          titulo: 'Excesso de especificidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Também existe o extremo oposto: dezenas de regras pequenas, muitas vezes **contraditórias**, que tornam a resposta rígida ou confusa. O equilíbrio é especificar **o que realmente importa** para o seu resultado e deixar liberdade no resto. Em caso de dúvida, comece com menos regras e **acrescente conforme os resultados**.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Quando não tiver certeza do que quer, **peça ao modelo que pergunte**: "Antes de responder, faça até 3 perguntas para esclarecer o que falta." É uma forma prática de descobrir o que você não especificou.',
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
          titulo: 'Tornando um pedido específico',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Identifique as palavras vagas',
                  texto: '"Bom", "curto", "interessante", "melhor".',
                },
                { titulo: 'Defina cada uma', texto: 'O que significa isso no seu caso?' },
                { titulo: 'Acrescente números', texto: 'Quantidade, tamanho, prazo.' },
                { titulo: 'Informe o público', texto: 'Quem vai ler ou usar?' },
                { titulo: 'Teste e ajuste', texto: 'Compare a resposta com o que você esperava.' },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Vago:\n  "Crie um treinamento legal sobre senhas."\n\nEspecífico:\n  "Crie um roteiro de treinamento de 15 minutos sobre senhas\n   para colaboradores não técnicos. Inclua 3 exemplos práticos,\n   1 quiz de 5 perguntas e linguagem simples, sem jargões."',
              legenda:
                'O resultado pode ser **avaliado**: dá para conferir os 15 minutos, os 3 exemplos e as 5 perguntas.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Reescreva "Me dê dicas de estudo" com **número, público e formato**.',
                'Liste **cinco palavras vagas** que você costuma usar em pedidos.',
                'Defina o que é "**um bom resumo**" para o seu trabalho.',
                'Escreva um pedido com **escopo delimitado**, dizendo o que fica de fora.',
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
                '**Confundir detalhe com clareza**: um prompt enorme e confuso não é específico, é ruidoso.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer o critério de sucesso**: sem ele não há como avaliar se a resposta serve.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Números irreais**: "resuma 200 páginas em 1 linha" obriga o modelo a omitir o essencial.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Especificar o óbvio e esquecer o crucial**: gaste palavras no que muda o resultado.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Se a tarefa é ambígua por natureza, **diga isso** e peça opções ou perguntas, em vez de forçar uma resposta única.',
            },
          ],
        },
        {
          titulo: 'Por dentro: suposições do modelo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada vez que falta uma informação, o modelo faz uma **suposição**, geralmente a mais frequente nos textos que viu. Ao pedir "um e-mail para o cliente", ele supõe um tom comercial genérico, um cliente sem problema específico, um tamanho médio. Se você especifica, cada suposição é **substituída por um fato seu**. Um bom exercício é pedir: "Liste as suposições que você fez ao responder", revelando o que faltou no seu prompt.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**Como tornar um pedido específico?** Com números, público, critério de sucesso e escopo.',
                '**Por que evitar "bom" e "legal"?** São subjetivos; defina-os.',
                '**Há excesso de especificidade?** Sim, regras demais confundem.',
                '**Como descobrir o que falta?** Pedir ao modelo que faça perguntas.',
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
                'No trabalho, pedidos claros reduzem **idas e vindas**: em vez de cinco tentativas, duas. Em equipes, vale escrever o **critério de aceite** do resultado antes de pedir ("o e-mail deve ter até 6 linhas e um prazo"), assim como em projetos de software. Isso também ajuda na **revisão**: quem confere a resposta sabe exatamente o que verificar.  Um hábito útil é guardar os pedidos que deram certo junto com o resultado obtido: com o tempo você forma uma coleção de **padrões pessoais** e passa a acertar de primeira com mais frequência, sem depender de tentativa e erro.',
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
                ['Vago', 'o modelo escolhe o caminho mais comum'],
                ['Específico', 'números, público, critério, escopo'],
                ['Palavras vagas', 'algo, bom, legal, melhor: defina-as'],
                ['Excesso', 'regras demais também atrapalham'],
                ['Perguntas', 'peça ao modelo que esclareça o que falta'],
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
                ['O que é critério de sucesso?', 'como saber se a resposta serve'],
                ['Delimitar escopo?', 'dizer o que inclui e o que fica de fora'],
                ['Como ver as suposições?', 'pedir que o modelo as liste'],
                ['Clareza exige texto longo?', 'não, exige informação certa'],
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
                'Próxima aula: **Exemplos: zero-shot e few-shot**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
