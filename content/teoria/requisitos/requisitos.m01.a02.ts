import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'requisitos.m01.a02',
  resumo:
    'Elicitação de requisitos: entrevista, questionário, observação, oficina, análise de documentos, protótipo, perguntas abertas, conhecimento tácito, vieses, resumo e validação',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Descobrir não é só perguntar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Elicitação** é o trabalho de **descobrir** o que as pessoas precisam, e isso vai além de anotar pedidos. As pessoas nem sempre sabem explicar o que fazem, confundem necessidade com solução e esquecem exceções. Por isso o analista usa **várias técnicas** e **devolve o que entendeu** para confirmação.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em um **detetive**: ouve vários relatos, visita o local, compara versões e só então monta a história. O analista faz o mesmo com o trabalho das pessoas.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Técnica', 'Forte em', 'Limite'],
              linhas: [
                [
                  'Entrevista',
                  'profundidade com uma pessoa',
                  'alcança poucos; depende da memória e da franqueza',
                ],
                [
                  'Questionário',
                  'muitas pessoas, rápido',
                  'respostas rasas; não permite aprofundar',
                ],
                [
                  'Observação',
                  'ver o trabalho real',
                  'leva tempo; pessoas se comportam diferente se observadas',
                ],
                [
                  'Oficina',
                  'decidir em grupo',
                  'exige boa condução para não dominarem as vozes mais altas',
                ],
                [
                  'Protótipo',
                  'validar telas e fluxos',
                  'pode gerar expectativa de que "já está pronto"',
                ],
                [
                  'Análise de documentos',
                  'conhecer regras e sistemas atuais',
                  'documentos podem estar desatualizados',
                ],
              ],
              legenda: 'Combine técnicas para **cruzar informações**.',
            },
          ],
        },
        {
          titulo: 'O que as pessoas não dizem',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Parte do conhecimento é **tácita**: as pessoas fazem sem perceber ("eu sempre confiro esse campo antes"). Só a **observação** e perguntas como "me mostra como você faz" trazem isso à tona.',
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
          titulo: 'Perguntas abertas e fechadas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Exemplo', 'Quando usar'],
              linhas: [
                ['Aberta', 'Como você registra um chamado hoje?', 'descobrir, entender contexto'],
                ['Fechada', 'Você usa planilha?', 'confirmar fatos'],
                ['De aprofundamento', 'Por que esse passo existe?', 'achar a causa'],
                [
                  'De exemplo',
                  'Me conta o último caso em que deu errado.',
                  'trazer situações reais',
                ],
              ],
              legenda: 'Comece com abertas; use fechadas para confirmar.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const perguntas = [\n  "Como voce registra um chamado hoje?",\n  "Voce usa planilha?",\n  "Quais sao as maiores dificuldades?",\n  "Por que esse passo existe?",\n];\nconst inicios = ["Como", "Quais", "Por que", "O que", "Quando"];\nconst abertas = perguntas.filter((p) => inicios.some((i) => p.startsWith(i)));\nconsole.log(abertas.length + " de " + perguntas.length + " sao abertas");',
              legenda: 'Um roteiro com **maioria de perguntas abertas** rende mais descobertas.',
            },
          ],
        },
        {
          titulo: 'Cuidados com vieses',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**Perguntas indutoras** ("você não acha que o relatório é ruim?") sugerem a resposta.',
                '**Viés de quem fala mais**: ouça também os que falam pouco.',
                '**Confirmar o que já se acredita**: busque evidências contrárias.',
                '**Jargão**: use as palavras da pessoa, não as da TI.',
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
          titulo: 'Roteiro de entrevista',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Apresente o objetivo',
                  texto: 'Diga para que serve a conversa e quanto tempo dura.',
                },
                { titulo: 'Comece pelo contexto', texto: 'Função, rotina e ferramentas usadas.' },
                {
                  titulo: 'Peça exemplos reais',
                  texto: 'Casos recentes, inclusive os problemáticos.',
                },
                { titulo: 'Aprofunde', texto: 'Pergunte por quê até chegar à causa.' },
                { titulo: 'Resuma e confirme', texto: 'Repita o que entendeu e peça correções.' },
                {
                  titulo: 'Combine os próximos passos',
                  texto: 'O que será feito e quando você volta.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Objetivo: entender como os chamados são abertos hoje (FICTÍCIO)\n1) Como você recebe um pedido de ajuda?\n2) Quais informações você precisa para resolver?\n3) O que acontece quando faltam dados?\n4) Quais relatórios você consulta e para quê?',
              legenda:
                'Cada pergunta leva a **informações de requisitos**: fluxo, dados, exceções e relatórios.',
            },
          ],
        },
        {
          titulo: 'Exercício para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Escreva **cinco perguntas abertas** para entrevistar um bibliotecário.',
                'Planeje como **observar** o atendimento de um balcão por 30 minutos: o que anotar?',
                'Monte uma **oficina** de 1 hora para decidir os campos de um cadastro: agenda e regras.',
                'Reescreva três perguntas **indutoras** em perguntas neutras.',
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
              texto: '**Ir à entrevista sem roteiro** e sair sem as informações principais.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Falar mais do que ouvir.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Aceitar a solução pedida** sem entender o problema.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Não registrar nem validar**: semanas depois ninguém lembra o que foi combinado.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Trate as informações com **sigilo**: conversas com pessoas podem envolver dados da empresa e opiniões sensíveis.',
            },
          ],
        },
        {
          titulo: 'Por dentro: protótipos como ferramenta de elicitação',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Mostrar uma **tela desenhada** (mesmo em papel) faz as pessoas reagirem: "aqui falta o campo X", "esse passo não existe no meu processo". Protótipos de **baixa fidelidade** são baratos e estimulam críticas; os de **alta fidelidade** se parecem com o produto final e servem para testar usabilidade. Deixe claro que protótipo **não é o sistema pronto**, para não gerar expectativas erradas de prazo.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**Que técnicas de elicitação você conhece?** Entrevista, questionário, observação, oficina, protótipo e análise de documentos.',
                '**Como lidar com pedidos conflitantes?** Levar as partes a uma conversa com critérios de valor e decidir com quem tem autoridade.',
                '**O que fazer se o usuário não sabe o que quer?** Observar, prototipar e testar ideias pequenas.',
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
                'Antes de uma entrevista importante, vale **ensaiar**: peça a um colega para fazer o papel do entrevistado e treine perguntas abertas, silêncios e resumos. Depois da conversa, escreva as anotações **no mesmo dia**, enquanto a memória está fresca, e marque o que ficou em dúvida para a próxima rodada. Registre também **quem disse o quê**, pois diferenças entre pessoas da mesma área costumam revelar regras escondidas ou processos informais que ninguém documentou.',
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
                ['Elicitação', 'descobrir necessidades reais'],
                ['Técnicas', 'entrevista, questionário, observação, oficina, protótipo'],
                ['Perguntas', 'abertas primeiro, fechadas para confirmar'],
                ['Tácito', 'o que as pessoas fazem sem saber explicar'],
                ['Validação', 'resumir e confirmar'],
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
                ['Qual técnica revela o conhecimento tácito?', 'observação'],
                ['Por que resumir ao final?', 'para confirmar o entendimento'],
                ['Pergunta indutora é boa?', 'não, sugere a resposta'],
                ['Um protótipo é o sistema pronto?', 'não'],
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
                'Próxima aula: **Escrevendo bons requisitos**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
