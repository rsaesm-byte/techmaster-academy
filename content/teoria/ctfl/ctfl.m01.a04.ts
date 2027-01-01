import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ctfl.m01.a04',
  resumo:
    'Testes estáticos no CTFL 4.0: revisões e análise estática, benefícios, diferenças entre teste estático e dinâmico, processo de revisão, papéis, tipos informal, passo a passo, técnica e inspeção, fatores de sucesso, capítulo 3 com 4 questões',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Achar defeitos sem executar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **teste estático** examina produtos de trabalho **sem executá-los**. Há dois grupos: **revisões**, feitas por pessoas, e **análise estática**, feita por ferramentas. Ele vale para requisitos, histórias, código, planos, modelos e documentação, e por isso pode começar muito antes de existir um programa rodando.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como **revisar a planta** de uma casa antes de levantar as paredes. Achar a porta que não cabe no desenho custa um apagador; achá-la com a parede pronta custa uma marreta.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Aspecto', 'Teste estático', 'Teste dinâmico'],
              linhas: [
                ['Executa o software?', 'não', 'sim'],
                ['Acha', 'defeitos diretamente', 'falhas'],
                ['Exemplos', 'revisão, análise estática', 'execução de casos de teste'],
                ['Quando começa', 'desde os primeiros documentos', 'com algo executável'],
                [
                  'Defeitos típicos',
                  'ambiguidade, omissão, violação de padrão',
                  'erros de lógica e de desempenho',
                ],
              ],
              legenda:
                'Os dois se **complementam**: cada um acha defeitos que o outro tem dificuldade de achar.',
            },
          ],
        },
        {
          titulo: 'Benefícios',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Acha defeitos **cedo**, quando são baratos de corrigir.',
                'Acha defeitos que o teste dinâmico **não** acharia (por exemplo, requisito incompleto).',
                'Melhora a **comunicação** e o entendimento compartilhado.',
                'Reduz retrabalho e custo total de qualidade.',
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
          titulo: 'Processo de revisão',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O processo formal tem cinco atividades e, em revisões mais leves, algumas são simplificadas.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Atividade', 'O que acontece'],
              linhas: [
                ['Planejamento', 'definir escopo, objetivo e critérios de saída'],
                ['Iniciar a revisão', 'distribuir material e explicar o objetivo'],
                ['Revisão individual', 'cada revisor analisa e anota anomalias'],
                ['Comunicação e análise', 'discutir anomalias e decidir o que fazer'],
                ['Correção e relatório', 'corrigir, registrar e medir'],
              ],
              legenda:
                'Repare que a **revisão individual** é o momento em que se acham mais defeitos.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Requisito: "O sistema deve responder rapidamente."\nAnomalia 1: "rapidamente" não é mensurável.\nAnomalia 2: não diz para qual operação nem com que carga.\nAção: reescrever como "a busca responde em até 2 segundos\ncom até 100 usuários simultâneos".',
              legenda:
                'Uma revisão de requisito transforma frases vagas em **critérios verificáveis**.',
            },
          ],
        },
        {
          titulo: 'Papéis e tipos de revisão',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Papel', 'Responsabilidade'],
              linhas: [
                ['Autor', 'cria o produto e corrige os defeitos'],
                ['Gerente', 'decide o que será revisado e provê recursos'],
                ['Facilitador (moderador)', 'conduz as reuniões e media conflitos'],
                ['Líder da revisão', 'assume a responsabilidade geral'],
                ['Revisores', 'analisam e apontam anomalias'],
                ['Redator (escriba)', 'registra as anomalias e decisões'],
              ],
              legenda:
                'Uma pessoa pode acumular papéis, mas o **autor** não deve liderar a revisão do próprio trabalho.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Formalidade', 'Característica'],
              linhas: [
                ['Informal', 'baixa', 'sem processo definido, barato'],
                ['Passo a passo (walkthrough)', 'média', 'o autor conduz e explica'],
                ['Revisão técnica', 'média a alta', 'revisores técnicos buscam consenso'],
                ['Inspeção', 'alta', 'processo formal, papéis definidos, métricas'],
              ],
              legenda: 'O tipo escolhido depende de **risco, prazo e objetivo**.',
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
          titulo: 'Revisando um requisito',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Leia procurando ambiguidade',
                  texto: 'Palavras como "rápido", "fácil", "adequado" e "etc." são suspeitas.',
                },
                {
                  titulo: 'Procure omissões',
                  texto: 'Faltam casos de erro, limites ou perfis de usuário?',
                },
                { titulo: 'Procure contradições', texto: 'Dois trechos dizem coisas diferentes?' },
                {
                  titulo: 'Verifique a testabilidade',
                  texto: 'Dá para escrever um caso que prove o requisito?',
                },
                {
                  titulo: 'Registre e classifique',
                  texto: 'Anote a anomalia com localização e gravidade.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Exemplo simples de análise estática: achar palavras vagas num requisito\nvagas = ["rapido", "facil", "adequado", "etc", "amigavel"]\ntexto = "O sistema deve ser rapido e facil de usar"\nachadas = [p for p in vagas if p in texto.lower()]\nprint(achadas)  # [\'rapido\', \'facil\']',
              legenda:
                'Ferramentas de análise estática fazem verificações **automáticas** como esta, só que muito mais completas (padrões de código, complexidade, código morto).',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Reescreva **três requisitos vagos** em versão mensurável.',
                'Liste os **seis papéis** de uma revisão formal e uma responsabilidade de cada.',
                'Diferencie **walkthrough** de **inspeção**.',
                'Cite dois defeitos que a análise estática acha e o teste dinâmico tende a perder.',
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
          titulo: 'Armadilhas comuns',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                'Achar que revisão é **só para código**: requisitos e planos também são revisados.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                'Confundir **walkthrough** (autor conduz) com **inspeção** (processo formal com métricas).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: 'Usar a revisão para **avaliar pessoas**: o objetivo é melhorar o produto.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto: 'Reuniões longas e sem foco reduzem o valor da revisão.',
            },
          ],
        },
        {
          titulo: 'Por dentro: fatores de sucesso',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Revisões dão certo quando há **objetivos claros**, revisores certos, tamanho adequado do material, clima de respeito e apoio da gestão. Dar tempo para a **revisão individual** é essencial, porque a pressa transforma a revisão em uma leitura superficial. Medir defeitos achados e esforço gasto permite ajustar o processo.',
            },
          ],
        },
        {
          titulo: 'Para a prova',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Capítulo 3: **4 questões**, em geral de nível K1 e K2.',
                'Decore as **atividades do processo de revisão** e os **papéis**.',
                'Lembre que ferramentas de análise estática **não substituem** revisão humana, e vice-versa.',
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
                'Em equipes modernas, a revisão de código por colegas antes de integrar uma alteração já é um teste estático rotineiro, apoiado por verificadores automáticos de estilo e segurança. Revisar histórias de usuário e critérios de aceite antes de iniciar a iteração é uma das maneiras mais baratas de evitar retrabalho, e mostra em entrevista que você pensa em qualidade desde o começo. Ao relatar uma anomalia, descreva **onde** está, **por que** é um problema e, quando possível, **como** poderia ser corrigida, sempre sobre o produto e nunca sobre a pessoa. Guarde também as estatísticas da revisão, como defeitos por página e tempo gasto: elas ajudam a decidir quando vale a pena uma inspeção formal e quando basta uma leitura rápida com um colega.',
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
                ['Estático', 'sem executar: revisão e análise estática'],
                [
                  'Processo',
                  'planejar, iniciar, revisão individual, comunicar e analisar, corrigir e relatar',
                ],
                ['Tipos', 'informal, walkthrough, técnica, inspeção'],
                ['Mais formal', 'inspeção'],
                ['Benefício', 'achar defeito cedo e barato'],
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
                ['O estático acha falhas?', 'não, acha defeitos'],
                ['Quem registra anomalias?', 'o redator (escriba)'],
                ['Quem conduz o walkthrough?', 'o autor'],
                ['A análise estática exige execução?', 'não'],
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
                'Próxima aula: **Técnicas de caixa-preta**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
