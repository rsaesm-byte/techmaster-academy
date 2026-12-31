import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'governanca.m01.a01',
  resumo:
    'ITIL e gestão de serviços de TI: serviço, valor, ITIL 4, sistema de valor de serviço, quatro dimensões, incidente, problema, mudança, requisição, prioridade por impacto e urgência, CMDB, catálogo de serviços e práticas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'TI como serviço',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Gestão de serviços de TI (ITSM)** é a forma de organizar a TI para entregar **valor** ao negócio, e não apenas manter máquinas ligadas. Um **serviço** é um meio de **possibilitar a cocriação de valor**, facilitando os resultados que o cliente quer alcançar, sem que ele precise gerir custos e riscos específicos. O usuário não quer "um servidor": quer **enviar e-mails, emitir notas, acessar o sistema**. O **ITIL** é o conjunto de boas práticas mais conhecido para isso. A versão atual é o **ITIL 4**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense num **restaurante**: o cliente não compra "fogão e panelas", compra uma **refeição pronta**. A cozinha (infraestrutura) existe para sustentar o serviço. O ITSM é a gestão do restaurante inteiro: cardápio, tempo de espera, reclamações, melhorias.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Termo', 'Significado'],
              linhas: [
                [
                  'Serviço',
                  'entrega de valor ao cliente, sem ele gerir custos e riscos específicos',
                ],
                ['Valor', 'utilidade, benefício e importância percebidos'],
                ['Cliente', 'quem define os requisitos e é responsável pelos resultados'],
                ['Usuário', 'quem usa o serviço'],
                ['Patrocinador', 'quem autoriza o orçamento'],
                ['Provedor de serviço', 'organização (ou área) que entrega o serviço'],
              ],
              legenda:
                'No ITIL 4 o foco é a **cocriação de valor**: cliente e provedor trabalham juntos.',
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
          titulo: 'Estrutura do ITIL 4',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O ITIL 4 organiza-se em torno do **Sistema de Valor de Serviço (SVS)**: das **oportunidades e demandas** até a **entrega de valor**, passando por princípios, governança, a **cadeia de valor de serviço**, **práticas** e **melhoria contínua**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Componente', 'Para que serve'],
              linhas: [
                [
                  'Princípios orientadores',
                  'focar no valor; começar de onde está; progredir iterativamente; colaborar; pensar e trabalhar de forma holística; manter simples; otimizar e automatizar',
                ],
                ['Governança', 'direciona e controla a organização'],
                [
                  'Cadeia de valor',
                  'seis atividades: planejar, melhorar, engajar, projetar e fazer a transição, obter/construir, entregar e dar suporte',
                ],
                ['Práticas', 'conjuntos de recursos para realizar o trabalho (34 no ITIL 4)'],
                ['Melhoria contínua', 'ajuste constante em todos os níveis'],
              ],
            },
            {
              tipo: 'tabela',
              cabecalho: ['Quatro dimensões', 'O que olhar'],
              linhas: [
                ['Organizações e pessoas', 'papéis, cultura, competências'],
                ['Informação e tecnologia', 'dados, conhecimento, ferramentas'],
                ['Parceiros e fornecedores', 'terceiros, contratos'],
                ['Fluxos de valor e processos', 'como o trabalho flui'],
              ],
              legenda:
                'Qualquer decisão de serviço deve considerar as **quatro dimensões**, não apenas a tecnologia.',
            },
          ],
        },
        {
          titulo: 'Incidente, problema, mudança e requisição',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'Definição', 'Objetivo', 'Exemplo'],
              linhas: [
                [
                  'Incidente',
                  'interrupção ou redução de qualidade não planejada',
                  '**restaurar** o serviço rápido',
                  'o e-mail está fora do ar',
                ],
                [
                  'Problema',
                  'causa **raiz** de um ou mais incidentes',
                  '**eliminar** a causa',
                  'o servidor trava toda semana por falta de memória',
                ],
                [
                  'Erro conhecido',
                  'problema com causa identificada e solução de contorno',
                  'documentar o contorno',
                  'reiniciar o serviço resolve temporariamente',
                ],
                [
                  'Mudança',
                  'adição, modificação ou remoção que afeta serviços',
                  'fazer com **risco controlado**',
                  'atualizar a versão do sistema',
                ],
                [
                  'Requisição de serviço',
                  'pedido padronizado de algo previsto',
                  'atender conforme catálogo',
                  'solicitar acesso a uma pasta',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Incidente** apaga o fogo; **problema** descobre por que o fogo começou; **mudança** altera a instalação elétrica para que não se repita; **requisição** é pedir uma tomada nova. Misturar os conceitos gera filas confusas e indicadores errados.',
            },
          ],
        },
        {
          titulo: 'Prioridade: impacto × urgência',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Impacto ↓ / Urgência →', 'Alta', 'Média', 'Baixa'],
              linhas: [
                ['Alto (muita gente / negócio crítico)', 'P1 Crítica', 'P2 Alta', 'P3 Média'],
                ['Médio (um setor)', 'P2 Alta', 'P3 Média', 'P4 Baixa'],
                ['Baixo (uma pessoa)', 'P3 Média', 'P4 Baixa', 'P5 Planejada'],
              ],
              legenda:
                'Impacto = **quanto** o negócio sofre; urgência = **quanto tempo** se pode esperar. Cada organização define sua matriz e seus prazos de SLA.',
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
          titulo: 'Ciclo de vida de um incidente',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Registrar',
                  texto: 'Abrir o chamado com descrição, usuário, ativo e horário.',
                },
                { titulo: 'Categorizar e priorizar', texto: 'Aplicar impacto × urgência.' },
                {
                  titulo: 'Diagnóstico inicial',
                  texto: 'Base de conhecimento, perguntas objetivas, testes.',
                },
                {
                  titulo: 'Escalar se preciso',
                  texto: 'Funcional (especialista) ou hierárquica (gestão).',
                },
                {
                  titulo: 'Resolver e restaurar',
                  texto: 'Aplicar solução ou contorno, confirmar com o usuário.',
                },
                {
                  titulo: 'Encerrar',
                  texto: 'Registrar solução, causa aparente, tempo gasto, categoria.',
                },
                {
                  titulo: 'Avaliar problema',
                  texto: 'Se houver recorrência, abrir um registro de problema.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Gestão de mudanças',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Característica', 'Aprovação'],
              linhas: [
                [
                  'Padrão',
                  'pré-aprovada, baixo risco, repetitiva (instalar um software homologado)',
                  'procedimento já autorizado',
                ],
                [
                  'Normal',
                  'avaliada caso a caso conforme o risco',
                  'responsável pela mudança, ou comitê (CAB) para casos maiores',
                ],
                [
                  'Emergencial',
                  'necessária para restaurar serviço ou corrigir falha grave',
                  'rito acelerado, com registro posterior',
                ],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'MUDANÇA #M-1042 (fictícia)\nO que: atualizar o agente de backup nos servidores de arquivos\nPor quê: corrigir falha de segurança publicada\nRisco: médio (reinício do serviço)   Impacto: janela de 10 min\nPlano de implantação: sábado 22h, um servidor por vez\nPlano de teste: restaurar um arquivo de exemplo após a atualização\nPlano de retorno (rollback): reinstalar versão anterior (pacote guardado)\nAprovação: responsável de infraestrutura | Comunicação: aviso aos setores na quinta',
              legenda: 'Toda mudança boa tem **teste** e **plano de retorno** antes de começar.',
            },
          ],
        },
        {
          titulo: 'CMDB e catálogo de serviços',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **CMDB** (banco de dados de gerenciamento de configuração) registra **itens de configuração** (servidores, aplicações, equipamentos) e seus **relacionamentos**, o que permite saber **o que será afetado** se algo cair. O **catálogo de serviços** lista o que a TI oferece, com descrição, prazos e como solicitar. Os dois sustentam a triagem e a análise de impacto.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Mesmo sem usar o nome "ITIL", todo service desk organizado trabalha com **categorias, prioridades, SLAs, base de conhecimento e gestão de mudanças**. Entender a diferença entre incidente, problema, mudança e requisição melhora seus registros, evita retrabalho e é cobrado em entrevistas e na certificação **ITIL 4 Foundation**.',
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
                '**Tratar tudo como incidente**, inclusive pedidos e mudanças: os indicadores perdem sentido.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Fechar o incidente sem registrar a solução:** o conhecimento se perde e o problema volta.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Nunca abrir registros de problema:** apaga-se o mesmo incêndio todo mês.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Prioridade pela insistência de quem liga** e não por impacto e urgência.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Mudança sem plano de retorno** ou sem aviso aos afetados.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**CMDB desatualizado:** pior que não ter, pois dá falsa segurança.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Copiar processos do livro sem adaptar** à realidade: o princípio é "manter simples".',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Processo não é burocracia:** se uma etapa não agrega valor, ela deve ser questionada. ITIL 4 enfatiza ser **adaptável**, não rígido.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma unidade teve a impressora de etiquetas parando toda segunda-feira. O atendimento resolvia reiniciando o serviço de impressão (**incidentes** repetidos, cada um fechado em 10 minutos). Ninguém abria um **problema**, e o indicador "tempo de resolução" parecia ótimo. Ao agrupar os chamados, percebeu-se um padrão: o servidor reiniciava no domingo à noite e a fila não voltava sozinha. Uma **mudança** (serviço configurado para iniciar automaticamente) eliminou 40 chamados por trimestre. A visão de problema mostrou valor que o indicador de incidentes escondia.',
            },
          ],
        },
        {
          titulo: 'Por dentro: ITIL 3, ITIL 4 e outras referências',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O ITIL 3 organizava-se em **estratégia, desenho, transição, operação e melhoria** (ciclo de vida) e em **26 processos**. O ITIL 4 (2019) trocou processos rígidos por **práticas** flexíveis, adicionou o SVS e aproximou o ITSM de **Lean, Agile e DevOps**. Outras referências complementares: **COBIT** (governança, próxima aula), **ISO/IEC 20000** (norma certificável de gestão de serviços), **ISO/IEC 27001** (segurança da informação) e o **SRE** do Google (confiabilidade por engenharia, com metas de nível de serviço e orçamentos de erro). Equipes modernas combinam essas fontes, usando de cada uma o que resolve seus problemas.',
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
                ['Serviço', 'cocriação de valor'],
                ['Incidente', 'restaurar rápido'],
                ['Problema', 'eliminar a causa raiz'],
                ['Mudança', 'alterar com risco controlado'],
                ['Requisição', 'pedido padrão do catálogo'],
                ['Prioridade', 'impacto × urgência'],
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
                  'Qual a diferença entre incidente e problema?',
                  'incidente é a interrupção a restaurar; problema é a causa raiz a eliminar',
                ],
                ['Como se define a prioridade?', 'pelo cruzamento de impacto e urgência'],
                [
                  'O que é um plano de retorno?',
                  'o procedimento para desfazer a mudança se algo der errado',
                ],
                [
                  'Para que serve o CMDB?',
                  'registrar itens de configuração e relacionamentos para análise de impacto',
                ],
                [
                  'O que são as quatro dimensões do ITIL 4?',
                  'organizações e pessoas, informação e tecnologia, parceiros e fornecedores, fluxos de valor e processos',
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
                'Próxima aula: **COBIT, ISO 27001 e controles**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
