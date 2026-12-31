import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ux.m01.a05',
  resumo:
    'Prototipação (baixa, média e alta fidelidade), ferramentas, fluxos e telas, teste de usabilidade (roteiro, tarefas, moderação, métricas SUS e taxa de sucesso), análise de resultados e iteração com priorização.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Errar barato, aprender cedo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Construir o produto completo para só depois descobrir que as pessoas não entendem é o jeito mais caro de aprender. A **prototipação** cria **versões simplificadas** da solução (de um desenho no papel a uma tela clicável) e o **teste de usabilidade** coloca essas versões diante de pessoas reais para ver **onde elas tropeçam**. O ciclo é: **desenhar, testar, aprender, corrigir**. Quanto antes e mais barato o erro for encontrado, melhor.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Protótipo',
                  texto: 'Simulação da solução para testar ideias antes de construir.',
                },
                {
                  termo: 'Fidelidade',
                  texto: 'O quanto o protótipo se parece com o produto final.',
                },
                { termo: 'Tarefa de teste', texto: 'Cenário que a pessoa deve cumprir sem ajuda.' },
                { termo: 'Iteração', texto: 'Corrigir o desenho com base no que foi observado.' },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O objetivo do teste **não é provar que o design está bom**, e sim **descobrir o que está ruim**. Quem testa para ouvir elogios aprende pouco. Quando uma pessoa erra, o problema está no design, não na pessoa.',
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
          titulo: 'Níveis de fidelidade',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Nível', 'Aparência', 'Quando usar', 'Custo'],
              linhas: [
                [
                  'Baixa (papel, esboço)',
                  'rabiscos, caixas e setas',
                  'ideias iniciais, estrutura e fluxo',
                  'minutos, quase zero',
                ],
                [
                  'Média (wireframe digital)',
                  'telas em cinza, sem identidade visual',
                  'conteúdo, layout e navegação',
                  'horas',
                ],
                [
                  'Alta (protótipo clicável)',
                  'cores, textos reais e interação',
                  'validar detalhes, testar com público, apresentar',
                  'dias',
                ],
              ],
              legenda:
                'Comece sempre pelo **menor nível que responde à sua pergunta**. Polir cedo demais faz as pessoas discutirem cores em vez do fluxo.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Ferramentas comuns: papel e caneta, quadros digitais, **Figma** (também há opções gratuitas e de código aberto, como o Penpot). Em muitos casos, um protótipo em **HTML e CSS simples** já é suficiente, e você reaproveita parte do código.',
            },
          ],
        },
        {
          titulo: 'Planejando um teste de usabilidade',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Elemento', 'Conteúdo'],
              linhas: [
                [
                  'Objetivo',
                  'o que queremos aprender (ex.: as pessoas conseguem criar um pedido?)',
                ],
                ['Participantes', '5 pessoas do público real, com perfis variados'],
                ['Tarefas', '2 a 5 cenários realistas, sem entregar o caminho'],
                [
                  'Roteiro do moderador',
                  'introdução, perguntas iniciais, tarefas, perguntas finais',
                ],
                ['Métricas', 'taxa de sucesso, tempo, erros, satisfação'],
                ['Registro', 'anotações, gravação (com consentimento) e um observador'],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Tarefa (cenário, sem dar a resposta):\n"Você precisa trocar o teclado de uma sala de reunião que parou de funcionar.\n Mostre como você pediria isso neste sistema."\n\nObserve, sem ajudar:\n  - por onde a pessoa começou?\n  - onde hesitou, voltou ou clicou errado?\n  - o que ela disse em voz alta?\n\nPergunte no fim:\n  - o que foi mais difícil?  - o que esperava encontrar e não encontrou?',
              legenda: 'Descreva o **objetivo**, nunca o caminho; observe e anote.',
            },
          ],
        },
        {
          titulo: 'Métricas de usabilidade',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Métrica', 'O que mede', 'Referência'],
              linhas: [
                ['Taxa de sucesso', '% de tarefas concluídas', 'acima de 80% é bom sinal'],
                ['Tempo na tarefa', 'eficiência', 'compare com uma meta'],
                ['Número de erros', 'dificuldades', 'e cada tipo de erro, qualitativamente'],
                [
                  'SUS (*System Usability Scale*)',
                  'satisfação em 10 perguntas, de 0 a 100',
                  'média de mercado em torno de 68',
                ],
                [
                  'Satisfação (CSAT) e esforço (CES)',
                  'opinião sobre a tarefa',
                  'perguntas únicas após a tarefa',
                ],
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
          titulo: 'Um teste completo em seis passos',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Prepare o protótipo',
                  texto: 'Só as telas necessárias para as tarefas, com dados realistas.',
                },
                {
                  titulo: 'Escreva as tarefas',
                  texto: 'Cenários com contexto; sem palavras que apareçam na tela.',
                },
                {
                  titulo: 'Recrute e agende',
                  texto: '5 pessoas do público, sessões de 30 a 45 minutos.',
                },
                {
                  titulo: 'Conduza com "pensar em voz alta"',
                  texto: 'Peça que a pessoa fale o que pensa; não ajude nem defenda o design.',
                },
                {
                  titulo: 'Registre os problemas',
                  texto: 'Cada problema, quantas pessoas o tiveram e a gravidade.',
                },
                {
                  titulo: 'Priorize e corrija',
                  texto: 'Gravidade alta e muitas pessoas primeiro; teste de novo.',
                },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Mantenha as pessoas **tranquilas**: "estamos testando o produto, não você; não existe resposta errada". E obtenha o **consentimento** para anotar ou gravar.',
            },
          ],
        },
        {
          titulo: 'Classificando os problemas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Gravidade', 'Definição', 'Ação'],
              linhas: [
                ['4 - Crítico', 'impede concluir a tarefa', 'corrigir antes do lançamento'],
                ['3 - Grave', 'causa grande dificuldade ou atraso', 'corrigir no próximo ciclo'],
                ['2 - Moderado', 'causa dificuldade leve, tem contorno', 'planejar'],
                ['1 - Cosmético', 'incômodo menor', 'corrigir se sobrar tempo'],
              ],
              legenda:
                'Cruze a gravidade com a **frequência** (quantas pessoas): um problema grave que 4 em 5 tiveram vem antes de um moderado que 1 teve.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Equipes de produto fazem **testes quinzenais**: toda semana ou a cada duas, 3 a 5 pessoas testam o que está em desenho ou desenvolvimento, e o time inteiro assiste a pelo menos uma sessão. Ver uma pessoa real travar em uma tela que você achava óbvia muda mais opiniões do que qualquer relatório. Em ambientes corporativos de TI, os próprios colaboradores internos são o público: pedir a três pessoas de áreas diferentes que tentem abrir um chamado em um novo portal já revela muito.',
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
                '**Ajudar durante o teste.** Se você explica, não descobre o problema. Anote a dificuldade e deixe a pessoa tentar; só intervenha se ela travar de vez.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Tarefas que entregam a resposta** ("clique em Solicitações e abra um novo pedido"). Use cenários e o vocabulário da pessoa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Testar com quem projetou** ou com colegas que conhecem o produto.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Defender o design.** Qualquer "mas está ali!" encerra a conversa. Registre e agradeça.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Testar uma vez só.** O valor está no ciclo: testar, corrigir, testar de novo.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Dados pessoais no protótipo e na gravação.** Use dados fictícios; guarde as gravações com segurança, só pelo tempo necessário, conforme a LGPD.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que "pensar em voz alta" funciona',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando a pessoa narra o que vê, o que espera e o que a confunde, você acessa o **raciocínio** por trás dos cliques, não só o resultado. Frases como "achei que esse botão salvava" mostram o **modelo mental** dela e, por consequência, o que o desenho prometeu e não cumpriu. A técnica tem limites: falar em voz alta pode **alterar** o comportamento (as pessoas ficam mais cuidadosas), por isso também se medem tempo e erros em testes sem narração, quando o foco for eficiência.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Teste cedo, com baixa fidelidade, e repita a cada versão.',
                'Registre o que viu (comportamento) separado do que interpreta (hipótese).',
                'Compartilhe vídeos curtos e frases reais com o time para gerar empatia.',
              ],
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
                ['Fidelidade', 'baixa, média e alta; comece pela menor útil'],
                ['Teste', 'cenários sem dar a resposta; observar sem ajudar'],
                ['Amostra', 'cerca de 5 pessoas por rodada'],
                ['Métricas', 'sucesso, tempo, erros e SUS'],
                ['Priorização', 'gravidade vezes frequência'],
                ['Ciclo', 'testar, corrigir e testar de novo'],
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
                ['Qual o objetivo do teste de usabilidade?', 'descobrir problemas do design'],
                [
                  'Por que não ajudar a pessoa no teste?',
                  'você deixaria de descobrir onde ela trava',
                ],
                ['O que é o SUS?', 'questionário de 10 perguntas que mede a usabilidade percebida'],
                [
                  'Quando usar protótipo de baixa fidelidade?',
                  'no início, para validar estrutura e fluxo',
                ],
                [
                  'Como priorizar problemas?',
                  'combine a gravidade com a quantidade de pessoas afetadas',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Parabéns e próximos passos',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Você concluiu a teoria de **UX/UI Design**.',
                'Pratique escolhendo uma tela do seu app (por exemplo, a que o seu Kanban ou as salas usam) e peça a três pessoas que cumpram uma tarefa nela, observando sem ajudar.',
                'Próximos passos: **Estruturas de dados** e **Bancos de dados**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
