import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'engsoft.m01.a04',
  resumo:
    'Requisitos e histórias de usuário: requisitos funcionais e não funcionais, levantamento, histórias (formato Como/Quero/Para), critérios de aceitação (Dado/Quando/Então), INVEST, priorização MoSCoW e backlog.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Entender antes de construir',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A maior causa de projetos que falham não é código ruim, é **construir a coisa errada**. **Requisitos** descrevem o que o sistema deve fazer e com que qualidade. Levantá-los exige conversar com quem usa o sistema, observar o trabalho real e transformar pedidos vagos ("quero um relatório melhor") em necessidades claras e testáveis.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pedir requisitos ao usuário é como o **médico fazendo anamnese**: o paciente diz "estou mal", e a conversa cuidadosa revela o que realmente dói, desde quando, e o que o paciente espera do tratamento.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Pergunta', 'Exemplos'],
              linhas: [
                [
                  'Funcional',
                  'o que o sistema **faz**?',
                  'permitir abrir chamado; enviar e-mail ao fechar',
                ],
                [
                  'Não funcional',
                  '**como** deve ser?',
                  'responder em até 2 s; suportar 500 usuários; disponibilidade de 99,9%; seguir a LGPD',
                ],
                [
                  'Regra de negócio',
                  'que regra da empresa vale?',
                  'chamado crítico exige atendimento em 1 h',
                ],
                [
                  'Restrição',
                  'o que limita a solução?',
                  'precisa rodar no SQL Server já existente',
                ],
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
          titulo: 'História de usuário',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma **história de usuário** descreve uma necessidade do ponto de vista de quem a tem, em uma frase, e é um **convite à conversa**, não um contrato detalhado.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Como   <tipo de usuário>\nQuero  <fazer algo>\nPara   <alcançar um benefício>\n\nExemplo:\nComo solicitante,\nquero acompanhar o andamento do meu chamado,\npara não precisar ligar para a TI perguntando.',
              legenda:
                'O "para" é a parte mais importante: revela o objetivo e permite achar soluções melhores.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Letra (INVEST)', 'Boa história é...', 'Significado'],
              linhas: [
                ['I', 'Independente', 'pode ser feita sem depender de outra'],
                ['N', 'Negociável', 'os detalhes se conversam'],
                ['V', 'Valiosa', 'entrega valor a alguém'],
                ['E', 'Estimável', 'o time consegue estimar o tamanho'],
                ['S', 'Pequena (Small)', 'cabe em uma sprint'],
                ['T', 'Testável', 'dá para saber se está pronta'],
              ],
            },
          ],
        },
        {
          titulo: 'Critérios de aceitação',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Os **critérios de aceitação** definem **quando a história está pronta**. O formato **Dado / Quando / Então** (Gherkin) é claro e pode até virar teste automatizado.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Cenário: solicitante acompanha chamado aberto\n  Dado que existe um chamado aberto por Ana com status "Em atendimento"\n  Quando Ana abre a página "Meus chamados"\n  Então ela vê o chamado com o status "Em atendimento" e o nome do técnico\n\nCenário: chamado de outra pessoa não aparece\n  Dado que Bruno abriu um chamado\n  Quando Ana abre "Meus chamados"\n  Então o chamado de Bruno não é exibido',
              legenda:
                'Cenários de erro e de exceção também devem aparecer, não apenas o caminho feliz.',
            },
          ],
        },
        {
          titulo: 'Priorização',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Método', 'Como funciona'],
              linhas: [
                ['MoSCoW', "Must (precisa), Should (deveria), Could (poderia), Won't (não agora)"],
                ['Valor x esforço', 'faz-se primeiro o que dá muito valor com pouco esforço'],
                ['Kano', 'separa itens básicos, de desempenho e de encantamento'],
                ['Custo do atraso', 'prioriza o que perde mais valor a cada semana sem entregar'],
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
          titulo: 'Do pedido vago à história pronta',
          blocos: [
            { tipo: 'texto', texto: 'Pedido: "Preciso de um painel de chamados."' },
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Pergunte "para quê?"',
                  texto: 'Para o gestor decidir a escala da equipe da manhã.',
                },
                {
                  titulo: 'Descubra quem e como usa',
                  texto: 'O gestor, toda segunda de manhã, no celular.',
                },
                {
                  titulo: 'Quebre em histórias pequenas',
                  texto:
                    'Ver o total de chamados abertos por setor; filtrar por período; exportar para planilha.',
                },
                {
                  titulo: 'Escreva critérios de aceitação',
                  texto:
                    'Dados atualizados a cada 15 minutos; mostra o setor e a idade do chamado.',
                },
                {
                  titulo: 'Priorize',
                  texto: 'A primeira entrega é só o total por setor: já ajuda na decisão.',
                },
              ],
            },
            {
              tipo: 'tabela',
              cabecalho: ['História', 'Prioridade (MoSCoW)'],
              linhas: [
                ['Ver chamados abertos por setor', 'Must'],
                ['Filtrar por período', 'Should'],
                ['Exportar para planilha', 'Could'],
                ['Painel em tempo real', "Won't (por ora)"],
              ],
            },
          ],
        },
        {
          titulo: 'Requisitos não funcionais que sempre valem a pergunta',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Qualidade', 'Pergunta', 'Exemplo de requisito'],
              linhas: [
                [
                  'Desempenho',
                  'qual a rapidez esperada?',
                  'abrir a lista em até 2 s com 10 mil chamados',
                ],
                ['Segurança', 'quem pode ver o quê?', 'só o gestor vê chamados de outros setores'],
                [
                  'Disponibilidade',
                  'quanto pode ficar fora?',
                  'até 4 h de indisponibilidade por mês',
                ],
                [
                  'Usabilidade',
                  'quem usa e em que dispositivo?',
                  'funciona no celular, em tela pequena',
                ],
                ['Privacidade', 'há dados pessoais?', 'mascarar CPF para quem não precisa'],
                ['Manutenção', 'quem vai manter?', 'código documentado e com testes'],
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
                'Quem trabalha no suporte tem uma vantagem enorme em requisitos: conhece de perto os problemas reais dos usuários. Transformar o que se ouve nos chamados em histórias bem escritas ("como colaborador, quero redefinir minha senha sozinho, para não esperar a TI") é uma forma de contribuir com a evolução dos sistemas, e um passo natural rumo a funções de análise e desenvolvimento.',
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
                '**Aceitar a solução como se fosse o requisito** ("quero um botão azul aqui"): pergunte qual problema resolve.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Requisitos vagos** ("rápido", "fácil de usar", "seguro"): sem número ou critério, ninguém sabe quando está pronto.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Histórias gigantes (épicos)** na sprint: quebre até caberem em poucos dias.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ignorar os não funcionais** até o sistema ficar lento ou vazar dados.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Documento de requisitos congelado e esquecido**: requisitos mudam; mantenha o backlog vivo.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Escopo que cresce sem controle** (*scope creep*): cada pedido novo deve ser avaliado, priorizado e, se entrar, deve tirar algo ou mover o prazo.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um gestor pediu "um relatório que mostre tudo". Depois de três perguntas, descobriu-se que ele só olhava dois números: chamados vencidos e tempo médio de resposta por setor. A primeira entrega foi uma tabela simples com esses dois números, pronta em dois dias, no lugar de um painel de três semanas que, no fim, ninguém usaria. Perguntar "para quê?" economizou muito esforço.',
            },
          ],
        },
        {
          titulo: 'Por dentro: técnicas de levantamento',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Há várias formas de descobrir requisitos, e as melhores combinam algumas: **entrevistas** (aprofundam), **observação do trabalho real** (revela o que as pessoas não dizem), **questionários** (alcançam muitos), **análise de documentos e sistemas atuais** (mostram o que já existe), **protótipos** (provocam reações concretas) e **workshops** (alinham várias áreas). Protótipos, em especial, são poderosos: mostrar uma tela desenhada em 10 minutos gera feedback melhor do que páginas de descrição, pois as pessoas reagem melhor ao concreto do que ao abstrato.',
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
                ['Funcional / não funcional', 'o que faz / como deve ser'],
                ['História', 'Como, Quero, Para'],
                ['INVEST', 'independente, negociável, valiosa, estimável, pequena, testável'],
                ['Critérios', 'Dado, Quando, Então'],
                ['MoSCoW', "Must, Should, Could, Won't"],
                ['Pergunte', '"para quê?"'],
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
                  'Qual a diferença entre requisito funcional e não funcional?',
                  'o que o sistema faz contra como ele deve se comportar',
                ],
                ['Qual o formato de uma história?', 'Como (quem), Quero (o quê), Para (por quê)'],
                [
                  'Para que servem os critérios de aceitação?',
                  'definir quando a história está pronta',
                ],
                ['O que o "S" do INVEST pede?', 'que a história seja pequena'],
                [
                  'Por que perguntar "para quê"?',
                  'revela o problema real e permite soluções melhores',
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
                'Próxima aula: **Qualidade, revisão e CI/CD**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
