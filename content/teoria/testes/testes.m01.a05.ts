import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'testes.m01.a05',
  resumo:
    'Defeitos, Azure DevOps e preparação para o CTFL: relatório de defeito, severidade, prioridade, ciclo de vida do defeito, work items, Test Plans, suítes, rastreabilidade, métricas, TFS, plano de estudo CTFL ISTQB',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Relatar bem para corrigir rápido',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **relatório de defeito** é um pequeno documento que transforma uma falha observada em algo **reproduzível** por outra pessoa. Quanto mais claro, mais rápida a correção. Um bom relato tem: **título**, **ambiente e versão**, **passos para reproduzir**, **resultado obtido**, **resultado esperado**, **evidências** e **severidade**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Relatar defeito é como **passar um recado por escrito**: se o leitor não precisar te ligar para entender, o recado foi bom.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Campo', 'Exemplo bom', 'Exemplo ruim'],
              linhas: [
                ['Título', 'Pedido não fecha com cupom de 100%', 'Erro no sistema'],
                [
                  'Passos',
                  '1) adicionar item 2) aplicar cupom 3) fechar',
                  'Tentei fechar o pedido',
                ],
                ['Obtido', 'Erro "valor inválido"', 'Deu problema'],
                ['Esperado', 'Pedido criado com total zero', 'Tinha que funcionar'],
              ],
              legenda: 'O objetivo é ser **específico, objetivo e respeitoso**.',
            },
          ],
        },
        {
          titulo: 'Severidade e prioridade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Severidade** mede o **impacto** do defeito. **Prioridade** define **quando corrigir**, e quem decide é o negócio, com o seu apoio. Eles se correlacionam, mas não são iguais: um erro grave numa tela que será desativada amanhã pode ter prioridade baixa, enquanto um erro de texto no nome da empresa no dia do lançamento pode ter prioridade alta.',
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
          titulo: 'Ciclo de vida do defeito',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Estado', 'Significado', 'Quem age'],
              linhas: [
                ['Novo', 'defeito registrado', 'testador'],
                ['Atribuído', 'alguém vai corrigir', 'líder ou desenvolvedor'],
                ['Corrigido', 'correção feita', 'desenvolvedor'],
                ['Em reteste', 'conferindo a correção', 'testador'],
                ['Fechado ou reaberto', 'confirmado ou voltou a falhar', 'testador'],
              ],
              legenda:
                'Um defeito só é **fechado** depois do **reteste**; pode também ser **rejeitado** (não é defeito) ou **adiado**.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Se o defeito for rejeitado porque "era o esperado", vale revisar o **requisito**: ele pode estar ambíguo.',
            },
          ],
        },
        {
          titulo: 'Azure DevOps Server e TFS',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Recurso', 'Para que serve'],
              linhas: [
                ['Work items', 'bugs, tarefas, histórias e casos de teste'],
                ['Test Plans', 'planos, suítes e execução de casos'],
                ['Repos', 'repositórios de código e revisão'],
                ['Pipelines', 'build e execução automática de testes'],
                ['Dashboards', 'métricas e acompanhamento'],
              ],
              legenda:
                'O **TFS** (Team Foundation Server) é o antecessor do **Azure DevOps Server**. Os conceitos são parecidos.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const bugs = [\n  { titulo: "Rodape com erro de texto", sev: 1, prio: 1 },\n  { titulo: "Nao fecha pedido", sev: 3, prio: 3 },\n  { titulo: "Relatorio lento as sextas", sev: 2, prio: 2 },\n];\nbugs.sort((a, b) => b.prio - a.prio || b.sev - a.sev);\nfor (const b of bugs) console.log("P" + b.prio + " S" + b.sev + " " + b.titulo);',
              legenda:
                'A **triagem** ordena os defeitos pela prioridade e, no empate, pela severidade.',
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
          titulo: 'Um relatório completo',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Título: Pedido não fecha ao usar cupom de 100% (FICTÍCIO)\nAmbiente: versão 4.2, Windows, homologação\nPassos: 1) adicionar item 2) aplicar cupom TESTE100 3) clicar em Fechar\nObtido: erro "valor inválido"\nEsperado: pedido criado com total zero\nEvidência: captura e log anexados\nSeveridade: alta',
              legenda: 'Repare que não há opinião nem culpa: **fatos** e **passos**.',
            },
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Confirme a falha', texto: 'Reproduza ao menos duas vezes.' },
                { titulo: 'Isole o cenário', texto: 'Reduza os passos ao mínimo.' },
                { titulo: 'Colete evidências', texto: 'Captura de tela, log, horário.' },
                {
                  titulo: 'Registre no sistema de trabalho',
                  texto: 'Work item de bug com todos os campos.',
                },
                { titulo: 'Acompanhe', texto: 'Responda dúvidas e faça o reteste.' },
              ],
            },
          ],
        },
        {
          titulo: 'Plano de estudo para o CTFL',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Baixe o **programa oficial** (syllabus) do **ISTQB** e o **glossário**.',
                'Estude por capítulos: fundamentos, ciclo de vida, técnicas, gestão e ferramentas.',
                'Resolva **simulados** e revise cada erro pela explicação.',
                'Confirme o **formato, duração e idioma** do exame no site do ISTQB ou do BSTQB, pois mudam com as versões.',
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
                '**Relato vago**: o desenvolvedor não consegue reproduzir e devolve o defeito.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Vários defeitos num relato só**: fica difícil acompanhar e fechar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Tom acusatório**: gera conflito em vez de correção.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Definir prioridade sozinho**: combine com o negócio.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Nunca inclua **dados pessoais reais** ou **senhas** em capturas de tela e anexos.',
            },
          ],
        },
        {
          titulo: 'Por dentro: rastreabilidade e métricas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **rastreabilidade** liga requisito, caso de teste, execução e defeito. Com ela, é possível responder: "Quais requisitos ainda não têm teste?" e "Que casos falharam por causa deste defeito?". Métricas úteis: **taxa de aprovação**, **defeitos por módulo**, **defeitos por severidade** e **tempo médio de correção**. Lembre que métricas orientam conversas, e **não** devem virar metas de pessoas.',
            },
          ],
        },
        {
          titulo: 'Checklist de qualidade do relato',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Outra pessoa **reproduz** seguindo os passos, sem te perguntar nada?',
                'O **título** diz o que e onde, e não apenas um aviso genérico de erro?',
                '**Obtido** e **esperado** estão separados e claros?',
                'Há **evidência** sem dados pessoais reais?',
                '**Severidade** está justificada e a **prioridade** foi combinada?',
                'O defeito foi **reaberto** ou **fechado** depois do reteste, com registro do que foi verificado?',
              ],
            },
            {
              tipo: 'texto',
              texto:
                'Ao final de cada ciclo, revise os defeitos encontrados e pergunte: **em que etapa poderíamos ter achado este defeito?** Se a resposta for a revisão de requisitos, melhore o processo de revisão; se for um teste de componente, crie o teste. Esse hábito de **análise de causa** transforma defeitos em melhorias e reduz a repetição de problemas nas versões seguintes.',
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
                ['Relatório', 'título, ambiente, passos, obtido, esperado, evidência'],
                ['Severidade x prioridade', 'impacto x urgência'],
                ['Azure DevOps', 'work items, Test Plans, repos, pipelines'],
                ['CTFL', 'estude o syllabus oficial do ISTQB'],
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
                ['O que torna um relato bom?', 'ser reproduzível e específico'],
                ['Quem decide a prioridade?', 'o negócio, com apoio do testador'],
                ['Onde ficam planos e suítes de teste?', 'Test Plans'],
                ['Quando fechar um defeito?', 'depois do reteste'],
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
                'Você concluiu **Testes de Software e CTFL**: pode montar casos, escolher técnicas, automatizar e relatar defeitos.',
                'Revise o grupo da vaga e treine com os exercícios de cada aula.',
                'Próxima disciplina sugerida: a próxima matéria do 3º semestre. Diga **Continue**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
