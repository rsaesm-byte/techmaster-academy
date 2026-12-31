import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'suporte.m01.a01',
  resumo:
    'Service desk: níveis N1, N2 e N3, ciclo de vida do chamado, status, SLA, incidente x requisição x problema x mudança, ITIL, escalonamento, fila, tempo de resposta e resolução, indicadores e boas práticas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O que é um service desk',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **service desk** é o ponto único de contato entre os usuários e a área de TI. Ele **registra**, **classifica**, **resolve** ou **encaminha** pedidos e falhas, e acompanha cada um até o fim. Em empresas grandes, com milhares de colaboradores, o que mantém a operação organizada não é a memória das pessoas, mas o **chamado**: um registro com número, descrição, responsável, prazo e histórico.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O service desk é a **recepção de um hospital**: recebe quem chega, entende o que há, resolve o que é simples na hora e encaminha o restante ao especialista certo, sem perder a ficha do paciente.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Nível', 'Quem atende', 'Exemplos'],
              linhas: [
                [
                  'N1 (primeiro nível)',
                  'service desk',
                  'redefinir senha, desbloquear conta, orientar uso, instalar software padrão',
                ],
                [
                  'N2 (segundo nível)',
                  'analistas técnicos',
                  'investigar falhas, reinstalar perfis, corrigir permissões, problemas de rede local',
                ],
                [
                  'N3 (terceiro nível)',
                  'especialistas e engenharia',
                  'servidores, banco de dados, redes, segurança, causa-raiz',
                ],
                ['Fornecedor', 'terceiros', 'hardware em garantia, sistemas de parceiros'],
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
          titulo: 'Tipos de registro (ITIL)',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Definição', 'Exemplo'],
              linhas: [
                [
                  'Incidente',
                  'interrupção ou degradação de um serviço **que existia**',
                  '"não consigo abrir o e-mail"',
                ],
                [
                  'Requisição de serviço',
                  'pedido de algo **padronizado**',
                  '"preciso de acesso à pasta X"',
                ],
                [
                  'Problema',
                  '**causa-raiz** de um ou mais incidentes',
                  'falha recorrente de VPN todo dia às 9h',
                ],
                [
                  'Mudança',
                  'alteração planejada no ambiente',
                  'atualizar a versão do Office em todos os computadores',
                ],
              ],
              legenda: 'Classificar certo muda o prazo, o fluxo de aprovação e os indicadores.',
            },
          ],
        },
        {
          titulo: 'Ciclo de vida do chamado',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Aberto → Em triagem → Atribuído → Em atendimento → (Pendente: aguardando usuário/terceiro)\n      → Resolvido → Confirmado pelo usuário → Fechado\n                          ↘ Reaberto (se o problema voltar)',
              legenda:
                'Cada mudança de status é registrada e o tempo "pendente" normalmente **pausa** o relógio do SLA.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Status', 'Significado', 'Responsável por avançar'],
              linhas: [
                ['Aberto', 'registrado, ainda sem dono', 'sistema/triagem'],
                ['Em atendimento', 'alguém está trabalhando', 'analista'],
                ['Pendente', 'depende do usuário ou de terceiro', 'quem foi acionado'],
                ['Resolvido', 'solução aplicada', 'analista'],
                ['Fechado', 'confirmado ou prazo de confirmação vencido', 'sistema/usuário'],
              ],
            },
          ],
        },
        {
          titulo: 'SLA, prioridade e escalonamento',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'Significado'],
              linhas: [
                [
                  'SLA',
                  'acordo de nível de serviço: prazos de **resposta** e **resolução** por prioridade',
                ],
                [
                  'Prioridade',
                  'combinação de **impacto** (quantos/quem) e **urgência** (quão rápido)',
                ],
                ['Escalonamento funcional', 'passar ao nível ou grupo com mais conhecimento'],
                [
                  'Escalonamento hierárquico',
                  'avisar a gestão quando há risco de estourar o prazo',
                ],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Prioridade = Impacto x Urgência\n\n          Urgência alta   média   baixa\nImpacto alto      P1       P2      P3\nImpacto médio     P2       P3      P4\nImpacto baixo     P3       P4      P4',
              legenda: 'Os valores exatos (horas de cada SLA) variam por empresa e contrato.',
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
          titulo: 'Um chamado bem tratado do início ao fim',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Registrar com clareza',
                  texto:
                    'Quem é o usuário, o que acontece, desde quando, mensagem de erro, impacto.',
                },
                {
                  titulo: 'Classificar e priorizar',
                  texto:
                    'Incidente ou requisição? Categoria e prioridade conforme impacto e urgência.',
                },
                {
                  titulo: 'Diagnosticar e resolver',
                  texto: 'Aplicar o método; consultar a base de conhecimento.',
                },
                {
                  titulo: 'Escalar quando necessário',
                  texto: 'Com tudo o que já foi testado, para ninguém repetir perguntas.',
                },
                {
                  titulo: 'Comunicar',
                  texto: 'Informar o usuário a cada etapa relevante e combinar os próximos passos.',
                },
                {
                  titulo: 'Fechar com solução registrada',
                  texto: 'Descrever o que causou e o que foi feito; confirmar com o usuário.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Exemplo de registro de qualidade',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Título:     Usuário sem acesso à pasta de rede do departamento\nSolicitante: Maria (matrícula fictícia 12345) - Financeiro - Unidade Norte\nImpacto:    1 usuária; não consegue fechar relatório até as 16h\nSintoma:    "Acesso negado" ao abrir \\\\servidor\\financeiro desde ontem\nJá testado: reiniciou o computador; outro colega acessa normalmente\nAção:       verificado grupo de acesso; usuária removida do grupo na troca de cargo\nSolução:    reinclusão aprovada pelo gestor (registro anexado); acesso confirmado\nCausa:      remoção automática de grupos na mudança de cargo, sem nova solicitação',
              legenda:
                'Dados de exemplo fictícios. Um bom registro permite que qualquer colega continue o atendimento.',
            },
          ],
        },
        {
          titulo: 'Indicadores de um service desk',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Indicador', 'O que mede'],
              linhas: [
                ['Tempo de primeira resposta', 'agilidade no primeiro contato'],
                ['Tempo de resolução', 'duração até a solução, por prioridade'],
                ['Cumprimento de SLA (%)', 'chamados dentro do prazo'],
                ['Resolução no primeiro contato', 'chamados resolvidos sem escalar'],
                ['Reabertura', 'qualidade da solução'],
                ['Satisfação do usuário (CSAT)', 'percepção do atendimento'],
                ['Volume por categoria', 'onde estão as maiores dores'],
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
                'Quem trabalha em service desk lida todos os dias com **volume** e **diversidade**: contas bloqueadas, impressoras, acessos, e-mail, sistemas corporativos. O que diferencia uma pessoa profissional é a disciplina de **registrar bem, priorizar com critério e comunicar**, e não só resolver. Isso é o que permite medir, melhorar e transformar problemas repetidos em soluções definitivas.',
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
              texto: '**Chamado vazio** ("não funciona"): o próximo analista precisa recomeçar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Classificar errado:** uma requisição tratada como incidente (ou o inverso) gera prazos e aprovações incorretos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Fechar sem confirmar** a solução com o usuário: o problema volta e vira reabertura.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Deixar "pendente" sem prazo:** chamados esquecidos que envelhecem na fila.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Escalar sem informação:** o N2 repete tudo que o N1 já fez.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Resolver por fora do sistema** (ligação, chat) sem registrar: a empresa perde o histórico e os dados.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar "pendente" para pausar o SLA sem real dependência:** distorce os indicadores.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Dados pessoais e sensíveis** (senhas, documentos) nunca devem ser colocados no texto do chamado.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um setor reclamava que "o sistema vive lento". Os chamados eram fechados individualmente com "reiniciado, ok". Quando um analista passou a registrar a **categoria** e o horário, o gráfico mostrou que os registros se concentravam toda manhã às 8h30, quando todos faziam login ao mesmo tempo. Foi aberto um **problema**, e a causa-raiz (perfis grandes sincronizando no logon) foi tratada pela equipe de infraestrutura. Sem registro padronizado, ninguém enxergaria o padrão.',
            },
          ],
        },
        {
          titulo: 'Por dentro: a gestão de serviços de TI',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **ITIL** é um conjunto de boas práticas que organiza a TI como **serviços** entregues a clientes internos. Seus processos principais de operação são a gestão de incidentes, de requisições, de problemas, de mudanças, de configuração (CMDB) e de conhecimento, todos interligados: um incidente repetido gera um problema, cuja solução vira uma mudança, e o aprendizado alimenta a base de conhecimento, reduzindo novos incidentes. Ferramentas de ITSM (como ServiceNow, Jira Service Management ou GLPI) implementam esse ciclo com filas, SLA, fluxos de aprovação, relatórios e portal de autosserviço. Entender o **porquê** de cada campo do chamado ajuda a preenchê-lo com sentido.',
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
                ['Service desk', 'ponto único de contato; N1, N2, N3'],
                ['Incidente x requisição', 'falha de um serviço x pedido padronizado'],
                ['Problema', 'causa-raiz de incidentes recorrentes'],
                ['SLA', 'prazos de resposta e resolução'],
                ['Prioridade', 'impacto x urgência'],
                ['Fechamento', 'solução registrada e confirmada'],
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
                  'Qual a diferença entre incidente e requisição?',
                  'incidente é uma falha de serviço; requisição é um pedido padronizado',
                ],
                ['O que é um problema no ITIL?', 'a causa-raiz de um ou mais incidentes'],
                ['Como se define a prioridade?', 'pela combinação de impacto e urgência'],
                [
                  'Por que escalar com informações completas?',
                  'para o próximo nível não repetir testes',
                ],
                ['O que é o SLA?', 'acordo com prazos de resposta e de resolução'],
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
                'Próxima aula: **Triagem e priorização: mandar o chamado para o lugar certo**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
