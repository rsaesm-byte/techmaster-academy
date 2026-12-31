import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'governanca.m01.a02',
  resumo:
    'COBIT, ISO 27001 e controles: governança versus gestão, COBIT 2019, objetivos de governança e gestão, ISO/IEC 27001, SGSI, ciclo PDCA, política de segurança, Anexo A, declaração de aplicabilidade, controles, auditoria e conformidade.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Governança e gestão não são a mesma coisa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Governança** define **o que se espera** da TI e **quem decide**: direção, avaliação e monitoramento, a cargo do conselho e da alta direção. **Gestão** é o **como fazer**: planejar, construir, operar e monitorar para cumprir o que foi direcionado. O **COBIT** é o principal referencial de governança e gestão de TI; a **ISO/IEC 27001** é a norma internacional de **segurança da informação**, com certificação.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Numa **empresa de ônibus**, a diretoria decide as linhas, o orçamento e os níveis de segurança aceitáveis (governança). A gerência escala motoristas, faz manutenção e cobra horários (gestão). Um não substitui o outro.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Aspecto', 'Governança', 'Gestão'],
              linhas: [
                ['Pergunta', 'estamos fazendo as coisas certas?', 'estamos fazendo certo?'],
                ['Quem', 'conselho, diretoria', 'gerentes e equipes'],
                [
                  'Atividades',
                  'avaliar, dirigir, monitorar',
                  'planejar, construir, executar, monitorar',
                ],
                ['Foco', 'valor, riscos, recursos', 'operação e entrega'],
              ],
              legenda:
                'No COBIT: **EDM** (Avaliar, Dirigir e Monitorar) é governança; **APO, BAI, DSS e MEA** são gestão.',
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
          titulo: 'COBIT 2019',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O COBIT 2019 (ISACA) organiza a governança em **40 objetivos de governança e gestão**, divididos em cinco domínios. Ele não diz "como" implementar tecnicamente, e sim **o que** deve existir e **como medir a maturidade** (níveis de capacidade).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Domínio', 'Foco', 'Exemplos'],
              linhas: [
                [
                  'EDM',
                  'Avaliar, Dirigir e Monitorar (governança)',
                  'garantir entrega de benefícios e otimização de riscos e recursos',
                ],
                [
                  'APO',
                  'Alinhar, Planejar e Organizar',
                  'estratégia, arquitetura, riscos, segurança',
                ],
                ['BAI', 'Construir, Adquirir e Implementar', 'projetos, mudanças, requisitos'],
                ['DSS', 'Entregar, Servir e Suportar', 'operações, incidentes, continuidade'],
                ['MEA', 'Monitorar, Avaliar e Analisar', 'desempenho, conformidade, auditoria'],
              ],
              legenda:
                'Mapeie sempre a necessidade do negócio a **metas corporativas** e depois a **metas de TI**: é a "cascata de metas".',
            },
          ],
        },
        {
          titulo: 'ISO/IEC 27001 e o SGSI',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A norma define os requisitos de um **SGSI** (Sistema de Gestão de Segurança da Informação): um sistema **gerenciado** para proteger a **confidencialidade, integridade e disponibilidade** da informação (a tríade **CID**), que opera em um **ciclo PDCA** (Planejar, Executar, Verificar, Agir).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Propriedade', 'Significa', 'Exemplo de violação'],
              linhas: [
                ['Confidencialidade', 'só quem deve acessa', 'vazamento de dados de clientes'],
                [
                  'Integridade',
                  'a informação não é alterada indevidamente',
                  'valor de um pagamento adulterado',
                ],
                ['Disponibilidade', 'acessível quando necessária', 'sistema fora do ar por ataque'],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'PDCA no SGSI\nPLANEJAR  : definir escopo, política, análise de riscos, objetivos\nEXECUTAR  : implementar controles e treinar pessoas\nVERIFICAR : monitorar, auditar internamente, medir indicadores\nAGIR      : corrigir não conformidades e melhorar\n(ciclo repetido continuamente; há análise crítica pela direção)',
              legenda: 'A certificação exige **evidências** de que o ciclo realmente acontece.',
            },
          ],
        },
        {
          titulo: 'Controles e declaração de aplicabilidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **Anexo A** da ISO 27001:2022 traz **93 controles** agrupados em **4 temas**: organizacionais (37), de pessoas (8), físicos (14) e tecnológicos (34). A organização **seleciona** os controles necessários conforme seus **riscos** e documenta a seleção na **Declaração de Aplicabilidade (SoA)**, justificando também o que **não** aplica.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tema', 'Exemplos de controle'],
              linhas: [
                [
                  'Organizacionais',
                  'políticas, papéis, gestão de ativos, fornecedores, resposta a incidentes',
                ],
                [
                  'Pessoas',
                  'triagem, conscientização, termos de confidencialidade, trabalho remoto',
                ],
                [
                  'Físicos',
                  'perímetro, controle de acesso, descarte seguro, proteção de equipamentos',
                ],
                [
                  'Tecnológicos',
                  'controle de acesso, criptografia, backup, registros (logs), gestão de vulnerabilidades, desenvolvimento seguro',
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
          titulo: 'Conferindo controles exigidos x implementados',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Controle exigido (exemplo)        | Situação      | Evidência / Ação\n---------------------------------|---------------|-------------------------------------\nBackup testado periodicamente    | PARCIAL       | backup roda; restauração nunca testada → agendar teste trimestral\nAcesso com MFA a sistemas críticos| IMPLEMENTADO  | relatório do provedor de identidade\nRegistro (log) de acessos        | NÃO IMPL.     | só 7 dias; exigir 12 meses → ampliar retenção\nPolítica de descarte de mídias   | IMPLEMENTADO  | procedimento + certificados de destruição\nTreinamento anual de segurança   | PARCIAL       | 62% das pessoas concluíram → campanha',
              legenda:
                'Esse tipo de **lista de verificação** (gap analysis) é a primeira etapa de qualquer projeto de conformidade. Os exemplos são fictícios.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Situação', 'Conclusão'],
              linhas: [
                ['Implementado + evidência', 'conforme'],
                ['Implementado sem evidência', 'a auditoria não consegue comprovar'],
                ['Parcial', 'ação corretiva com prazo e responsável'],
                ['Não implementado', 'justificar ou implementar'],
              ],
            },
          ],
        },
        {
          titulo: 'Como iniciar um SGSI',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina escopo e contexto',
                  texto: 'Quais unidades, sistemas e processos estão incluídos?',
                },
                {
                  titulo: 'Obtenha apoio da direção',
                  texto: 'Sem patrocínio, não há recurso nem autoridade.',
                },
                {
                  titulo: 'Faça a análise de riscos',
                  texto: 'Próxima aula; baseia a seleção de controles.',
                },
                {
                  titulo: 'Escolha controles e escreva a SoA',
                  texto: 'Justifique inclusões e exclusões.',
                },
                {
                  titulo: 'Implemente e treine',
                  texto: 'Políticas, procedimentos, conscientização.',
                },
                {
                  titulo: 'Audite internamente',
                  texto: 'Antes da auditoria externa de certificação.',
                },
                {
                  titulo: 'Mantenha e melhore',
                  texto: 'Auditorias de manutenção anuais e recertificação a cada três anos.',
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
                'Profissionais de TI frequentemente **apresentam evidências** para auditorias: relatório de backups, lista de acessos revisados, registros de mudanças, chamados de incidentes. Registrar tudo com **data, responsável e resultado** facilita a conformidade. Conhecer ISO 27001, COBIT e boas práticas de **segurança** (como o **NIST CSF** e os **CIS Controls**) é diferencial em governança, riscos e conformidade (GRC).',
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
                '**Confundir certificação com segurança total:** ela atesta que há um sistema de gestão, não que nada acontecerá.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**"Segurança" tratada só como tecnologia:** pessoas, processos e fornecedores fazem parte do escopo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Controles copiados sem análise de riscos:** gastos altos em proteção do que importa pouco.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Documentar sem praticar** ("política de papel"): auditores pedem evidências de execução.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Evidência perdida:** sem registro, não há prova de que o controle funcionou.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Não revisar acessos** de quem mudou de função ou saiu.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Escopo vago ou exagerado:** inviabiliza a implantação.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Conformidade não é segurança, e segurança não é conformidade.** Cumprir uma lista ajuda, mas ameaças novas exigem análise contínua de riscos.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Numa auditoria, a equipe afirmou que tinha **backup diário** de um servidor. O auditor pediu o **registro da última restauração testada**; não havia. O controle foi classificado como **parcial**. A equipe passou a restaurar um conjunto de arquivos por trimestre e a guardar o relatório. Não mudou a tecnologia, só o **hábito de comprovar**: foi o que transformou a afirmação em evidência.',
            },
          ],
        },
        {
          titulo: 'Por dentro: normas relacionadas e integração',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **ISO 27002** detalha como implementar cada controle do Anexo A; a **ISO 27005** trata de gestão de riscos de segurança; a **ISO 22301** cobre continuidade de negócios; a **ISO 27701** estende o SGSI para privacidade (útil para a LGPD, próxima aula). O **COBIT** responde à pergunta "a TI está alinhada ao negócio e sob controle?", e a **ISO 27001** responde "como protegemos a informação de maneira sistemática?". Combinados com o **ITIL** (entrega de serviços), formam um conjunto: COBIT dá a direção, ITIL organiza o serviço, ISO 27001 protege a informação.',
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
                ['Governança x gestão', 'dirigir e monitorar x planejar e executar'],
                ['COBIT 2019', '40 objetivos; EDM, APO, BAI, DSS, MEA'],
                ['CID', 'confidencialidade, integridade, disponibilidade'],
                ['SGSI', 'sistema de gestão com PDCA'],
                ['Anexo A', '93 controles em 4 temas; SoA justifica'],
                ['Auditoria', 'exige evidências'],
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
                  'Qual a diferença entre governança e gestão?',
                  'governança dirige e monitora; gestão planeja e executa',
                ],
                ['O que significa CID?', 'confidencialidade, integridade e disponibilidade'],
                [
                  'O que é a Declaração de Aplicabilidade?',
                  'documento que lista os controles aplicáveis e justifica exclusões',
                ],
                ['Qual o ciclo de um SGSI?', 'PDCA: planejar, executar, verificar, agir'],
                [
                  'Por que guardar evidências?',
                  'para comprovar à auditoria que os controles funcionam',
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
                'Próxima aula: **LGPD: dados pessoais e direitos do titular**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
