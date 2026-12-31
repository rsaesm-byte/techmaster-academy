import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'suporte.m01.a02',
  resumo:
    'Triagem e priorização de chamados: perguntas essenciais, categorização, impacto e urgência, VIPs, incidentes em massa, filas e grupos de atendimento, duplicidades, roteamento, SLA em risco e comunicação.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Triagem: o chamado no lugar certo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Triagem** é a primeira análise do chamado: entender do que se trata, **classificar**, definir a **prioridade** e **direcionar** para a pessoa ou fila adequada. Uma boa triagem poupa horas: um chamado enviado ao grupo errado fica "ricocheteando" entre filas; um chamado urgente tratado como comum estoura o SLA e prejudica o negócio.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É o **pronto-socorro**: a triagem não cura, mas decide **quem é atendido primeiro** e **por qual especialista**. Uma dor de cabeça e uma parada cardíaca não esperam na mesma fila.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Pergunta da triagem', 'Por que importa'],
              linhas: [
                ['Quem está afetado? Quantas pessoas?', 'mede o **impacto**'],
                ['Quão urgente? Existe prazo ou parada de negócio?', 'mede a **urgência**'],
                ['O que acontece exatamente? Mensagem de erro?', 'define a **categoria**'],
                ['Desde quando? Mudou algo antes?', 'indica **causa** provável'],
                [
                  'Já aconteceu antes? Outros relatam o mesmo?',
                  'identifica **recorrência** e incidentes em massa',
                ],
                ['É um pedido ou uma falha?', 'decide o **tipo** do registro'],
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
          titulo: 'Categorização',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Categorias padronizadas (por exemplo: *Acesso e identidade*, *E-mail e colaboração*, *Estação de trabalho*, *Rede e conectividade*, *Aplicações*, *Impressão*) alimentam o **roteamento automático**, os **relatórios** e a **base de conhecimento**. Categorias demais confundem; de menos, escondem os padrões. O ideal é um nível principal pequeno e um segundo nível específico.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Sintoma relatado', 'Categoria provável', 'Destino'],
              linhas: [
                ['"conta bloqueada"', 'Acesso e identidade', 'N1 (resolve na hora)'],
                ['"Outlook pede senha toda hora"', 'E-mail e colaboração', 'N1/N2 conforme o caso'],
                ['"computador lento e travando"', 'Estação de trabalho', 'N1 → N2'],
                [
                  '"ninguém da sala acessa a internet"',
                  'Rede e conectividade',
                  'N2/rede (impacto coletivo)',
                ],
                [
                  '"sistema financeiro fora do ar"',
                  'Aplicações',
                  'grupo da aplicação, alta prioridade',
                ],
                ['"impressora não imprime"', 'Impressão', 'N1 → campo/suporte local'],
              ],
            },
          ],
        },
        {
          titulo: 'Impacto, urgência e casos especiais',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Situação', 'Tratamento'],
              linhas: [
                [
                  'Muitos usuários com o mesmo sintoma',
                  '**incidente em massa**: um chamado principal e os demais vinculados',
                ],
                [
                  'Usuário em atendimento crítico ao cliente ou fechamento financeiro',
                  'urgência alta, mesmo com impacto individual',
                ],
                [
                  'Executivos e perfis críticos (VIP)',
                  'política definida pela empresa; **não** é "pular a fila" sem critério',
                ],
                [
                  'Risco de segurança (phishing, conta comprometida)',
                  'prioridade alta e encaminhamento à equipe de segurança',
                ],
                ['Chamado duplicado', 'vincular ao original e avisar o usuário'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Prioridade não é "quem reclama mais". É a combinação de **impacto no negócio** e **urgência real**, aplicada de forma igual para todos.',
            },
          ],
        },
        {
          titulo: 'Fila, SLA em risco e comunicação',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Os chamados em fila devem ser ordenados por **prioridade** e, dentro dela, pelo **tempo restante do SLA**. Os que estão **perto de vencer** merecem atenção antes dos que acabaram de chegar. Quando um prazo não puder ser cumprido, o correto é **avisar o solicitante** e o responsável da fila antes do vencimento, e não depois.',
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
          titulo: 'Roteiro de triagem em 2 minutos',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Leia o chamado inteiro',
                  texto: 'Título, descrição, anexos e histórico do usuário.',
                },
                {
                  titulo: 'Confirme o sintoma',
                  texto: 'Se faltar informação, faça perguntas objetivas na primeira resposta.',
                },
                {
                  titulo: 'Verifique incidentes em andamento',
                  texto:
                    'Há um aviso de falha geral? O chamado pode ser vínculo de um incidente existente.',
                },
                { titulo: 'Classifique e priorize', texto: 'Tipo, categoria, impacto e urgência.' },
                {
                  titulo: 'Atribua ao grupo ou resolva',
                  texto: 'Se é seu nível e rápido, resolva; senão, direcione com resumo.',
                },
                {
                  titulo: 'Responda ao usuário',
                  texto: 'Confirme o recebimento, o prazo previsto e o que você precisa dele.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Primeira resposta modelo',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Olá, Maria. Recebi seu chamado sobre o acesso à pasta do Financeiro.\nPara agilizar, preciso confirmar:\n1) A mensagem exata que aparece (pode enviar uma captura de tela, sem dados sensíveis).\n2) Desde quando ocorre e se alguém do seu setor tem o mesmo problema.\nJá estou verificando suas permissões. Retorno em até 1 hora com a posição.\nAtt., Atendimento de TI',
              legenda:
                'Boa primeira resposta: confirma o entendimento, pede o que falta e dá um **prazo**.',
            },
          ],
        },
        {
          titulo: 'Tratando um incidente em massa',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Identifique o padrão',
                  texto: 'Vários chamados iguais em pouco tempo, mesma unidade ou sistema.',
                },
                {
                  titulo: 'Abra um chamado "pai"',
                  texto: 'Descreva o incidente e acione o grupo responsável.',
                },
                { titulo: 'Vincule os demais', texto: 'Evita retrabalho e mantém o histórico.' },
                {
                  titulo: 'Publique um aviso',
                  texto:
                    'Mensagem curta no portal ou canal oficial: o que ocorre, impacto, previsão.',
                },
                {
                  titulo: 'Comunique ao encerrar',
                  texto: 'Informe a normalização e feche os vinculados em conjunto.',
                },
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
                'Uma triagem eficiente é a habilidade que **mais impacta** os indicadores de um service desk. Ela reduz reabertura, evita escalonamentos desnecessários e dá visibilidade a problemas coletivos. Também é a habilidade que melhor demonstra **raciocínio de negócio**: saber perguntar "quantas pessoas estão afetadas e o que elas deixam de fazer?" vale mais que conhecer mais um comando técnico.',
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
                '**Priorizar pelo cargo e não pelo impacto:** gera injustiça e distorce a fila.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Perguntar tudo em mensagens separadas:** o usuário se cansa. Faça uma única lista objetiva.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Atribuir sem ler:** o chamado volta com "não é comigo".',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Tratar incidentes em massa um a um:** gasta tempo e esconde a causa comum.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Prometer prazo sem saber:** prefira "retorno até X com posição", que você controla.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Deixar o usuário sem resposta** enquanto investiga.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Linguagem técnica demais** com usuários de áreas administrativas.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Suspeita de segurança** (e-mail suspeito aberto, senha informada a terceiros): oriente a não interagir mais e acione a segurança imediatamente.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em uma manhã, cinco chamados de unidades diferentes relatavam "não consigo imprimir no servidor de impressão". O primeiro analista tratou cada um separadamente, reiniciando spoolers. Na terceira ocorrência, outro analista percebeu o padrão, abriu um incidente em massa e acionou o grupo de infraestrutura, que identificou um serviço parado após uma atualização noturna. Em 20 minutos todos foram resolvidos. A diferença foi **olhar a fila**, e não só o chamado.',
            },
          ],
        },
        {
          titulo: 'Por dentro: roteamento e automação',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ferramentas de ITSM permitem **regras de roteamento** (por categoria, unidade ou palavra-chave), **respostas automáticas**, **formulários dinâmicos** que pedem as informações certas já na abertura e **detecção de duplicidade**. A boa automação não substitui o julgamento: ela reduz tarefas repetitivas, enquanto o analista cuida das exceções. Também é comum haver **janelas de atendimento** (calendários de trabalho) que determinam como o SLA é contado fora do expediente, e **grupos por turno ou unidade**, que exigem atenção ao atribuir para quem realmente estará disponível.',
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
                ['Triagem', 'classificar, priorizar e direcionar'],
                ['Impacto x urgência', 'definem a prioridade'],
                ['Categorias', 'alimentam roteamento e relatórios'],
                ['Incidente em massa', 'um chamado pai, os demais vinculados'],
                ['Fila', 'prioridade e SLA mais próximo'],
                ['Resposta inicial', 'confirma, pede o que falta e dá prazo'],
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
                  'O que é triagem?',
                  'a análise inicial que classifica, prioriza e direciona o chamado',
                ],
                [
                  'Como tratar vários chamados idênticos?',
                  'como um incidente em massa, com um chamado principal',
                ],
                ['Prioridade depende do cargo?', 'não, depende de impacto e urgência'],
                [
                  'O que uma boa primeira resposta contém?',
                  'confirmação, perguntas objetivas e um prazo de retorno',
                ],
                [
                  'O que fazer com suspeita de phishing?',
                  'orientar o usuário e acionar a equipe de segurança',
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
                'Próxima aula: **O método de diagnóstico: do sintoma à causa**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
