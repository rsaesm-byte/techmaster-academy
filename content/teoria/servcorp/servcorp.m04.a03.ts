import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'servcorp.m04.a03',
  resumo:
    'Gestão de mudanças e CMDB: mudança padrão, normal, emergencial, CAB, avaliação de risco e impacto, janela, plano de execução e de reversão, testes, comunicação, PIR, itens de configuração, relacionamentos, dependências, análise de impacto, qualidade do CMDB, descoberta automática.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Mudar com segurança',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Grande parte dos incidentes vem de **mudanças**: um patch, uma atualização de firmware, uma regra de firewall nova. A **gestão de mudanças** garante que **alterações em produção** sejam **avaliadas, aprovadas, planejadas, executadas com reversão e revisadas**, equilibrando **velocidade** e **risco**. O **CMDB** (banco de dados de gerenciamento da configuração) registra os **itens de configuração** (CIs: servidores, aplicações, redes, contratos) e seus **relacionamentos**, permitindo saber **o que será afetado** por uma mudança.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Antes de **fechar uma rua para obras**, a prefeitura avisa, planeja o desvio, escolhe horário de pouco movimento e prepara **como reabrir rápido** se algo der errado. O **CMDB** é o **mapa da cidade** que mostra **quais ruas e bairros dependem** daquela via.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Características', 'Exemplo'],
              linhas: [
                [
                  'Padrão',
                  'pré-aprovada, baixo risco, repetível, com procedimento',
                  'criar usuário, trocar toner, reiniciar serviço não crítico',
                ],
                [
                  'Normal',
                  'avaliada e aprovada (CAB ou aprovadores)',
                  'atualizar firmware de storage, nova regra de firewall',
                ],
                [
                  'Emergencial',
                  'correção urgente, aprovação acelerada, revisão depois',
                  'vulnerabilidade crítica explorada; restaurar serviço parado',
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
          titulo: 'O fluxo de uma mudança normal',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Solicitação', texto: 'Descrição, motivo, escopo e responsável.' },
                {
                  titulo: 'Avaliação de risco e impacto',
                  texto: 'O que pode dar errado? Quem é afetado? Há dependências?',
                },
                {
                  titulo: 'Planos de execução, testes e reversão',
                  texto: 'Passos, tempo, critérios de sucesso e como desfazer.',
                },
                { titulo: 'Aprovação', texto: 'CAB ou aprovadores conforme o risco.' },
                {
                  titulo: 'Comunicação',
                  texto: 'Avisar afetados e o service desk antes e depois.',
                },
                { titulo: 'Execução na janela', texto: 'Com a equipe certa e o plano à mão.' },
                {
                  titulo: 'Validação e encerramento',
                  texto: 'Testar, registrar o resultado e fechar.',
                },
                {
                  titulo: 'Revisão pós-implementação (PIR)',
                  texto: 'Quando houver falha ou aprendizado.',
                },
              ],
            },
            {
              tipo: 'tabela',
              cabecalho: ['O que incluir no pedido', 'Por quê'],
              linhas: [
                ['Descrição, motivo e escopo', 'clareza para quem aprova'],
                [
                  '**Plano de execução e de reversão**',
                  'permite decidir rápido se algo der errado',
                ],
                ['Testes e critérios de sucesso', 'o que significa "deu certo"'],
                ['Comunicação aos afetados', 'evita surpresas'],
                ['**Janela** (horário de menor impacto)', 'reduz o impacto'],
                ['Responsáveis e contatos', 'quem decide durante a janela'],
                ['Dependências e CIs afetados', 'vem do CMDB'],
              ],
            },
          ],
        },
        {
          titulo: 'Avaliando o risco',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Fator', 'Perguntas'],
              linhas: [
                ['Impacto potencial', 'quantos usuários e quais serviços críticos?'],
                [
                  'Probabilidade de falha',
                  'já foi feito antes? Foi testado? Há ambiente de teste?',
                ],
                ['Complexidade', 'quantas equipes e passos?'],
                ['Reversibilidade', 'dá para desfazer rápido?'],
                ['Janela e sazonalidade', 'fechamento do mês, picos de uso?'],
                ['Experiência da equipe', 'quem executa já fez isso?'],
              ],
              legenda:
                'Mudanças **reversíveis e bem testadas** são de baixo risco; as **irreversíveis em sistemas críticos** exigem **mais cuidado e mais aprovadores**.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Exemplo simplificado de pontuação de risco (FICTÍCIO) para triagem inicial de mudanças\ndef risco(impacto, probabilidade_falha, reversivel, teste_previo):\n    pontos = impacto * probabilidade_falha          # 1..5 cada\n    if not reversivel:\n        pontos += 5\n    if not teste_previo:\n        pontos += 3\n    if pontos >= 20:\n        return "ALTO  -> CAB + plano detalhado + janela especial"\n    if pontos >= 10:\n        return "MEDIO -> aprovação do responsável + plano de reversão"\n    return "BAIXO -> possível mudança padrão, com registro"\n\nprint(risco(impacto=5, probabilidade_falha=3, reversivel=False, teste_previo=False))\nprint(risco(impacto=2, probabilidade_falha=1, reversivel=True,  teste_previo=True))',
              legenda:
                '**Modelo didático**: cada organização define critérios e limiares. O valor do exercício é a **disciplina de pensar em risco** antes de mexer.',
            },
          ],
        },
        {
          titulo: 'CMDB: o mapa das dependências',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O CMDB guarda **CIs** (servidor, VM, aplicação, banco, firewall, certificado, contrato) com **atributos** (dono, ambiente, criticidade, versão) e **relacionamentos** ("a aplicação X **roda em** VM Y, que **usa** o storage Z e **depende do** banco W"). Com isso, é possível responder: **"se eu desligar este servidor, quem sofre?"**. Um CMDB **desatualizado** é pior que nenhum, porque dá **falsa segurança**; por isso, **descoberta automática**, **responsáveis pelos dados** e **auditorias** são essenciais.',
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
          titulo: 'Roteiro: preparar uma mudança de firmware em storage',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Identifique os CIs e dependências no CMDB',
                  texto: 'Quais VMs, aplicações e usuários dependem deste storage?',
                },
                {
                  titulo: 'Classifique o risco',
                  texto: 'Impacto alto e reversão difícil: mudança normal, com CAB.',
                },
                {
                  titulo: 'Valide o backup e o plano de reversão',
                  texto: 'Backup recente testado e procedimento de rollback com o fabricante.',
                },
                {
                  titulo: 'Escolha a janela',
                  texto: 'Fim de semana, fora de fechamento; equipe do fornecedor em alerta.',
                },
                {
                  titulo: 'Comunique',
                  texto: 'Donos das aplicações, service desk e diretoria, se crítico.',
                },
                {
                  titulo: 'Execute com critérios de parada',
                  texto: 'Se X acontecer, interromper e reverter.',
                },
                {
                  titulo: 'Valide os serviços',
                  texto: 'Lista de testes por aplicação e monitoramento.',
                },
                { titulo: 'Encerre e registre', texto: 'Resultado, tempo, problemas e lições.' },
              ],
            },
          ],
        },
        {
          titulo: 'Exemplo de registro de mudança (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'REQUISIÇÃO DE MUDANÇA (FICTÍCIA)\n  ID ............ CHG-000123\n  Título ........ Atualização de firmware do storage SAN-01\n  Tipo .......... Normal          Risco: Médio-Alto\n  Motivo ........ Correção de falha conhecida que pode causar quedas de controladora\n  CIs afetados .. SAN-01; VMs: erp-db, erp-app, arquivos (via CMDB)\n  Janela ........ Sábado 22:00-02:00 (fora do fechamento)\n  Execução ...... Atualizar controladora B, verificar caminhos, atualizar A (passo a passo anexo)\n  Reversão ...... Restaurar firmware anterior (procedimento do fabricante, anexo); critério: caminhos perdidos > 5 min\n  Testes ........ Acesso ao ERP, latência < X ms, backups noturnos concluindo\n  Comunicação ... Aviso 5 dias antes; plantão do service desk informado\n  Aprovadores ... Gestor de infraestrutura, dono do ERP, segurança',
              legenda:
                'Note a **reversão com critério**, a **comunicação** e os **CIs** vindos do CMDB. Dados fictícios.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Prática', 'Por quê'],
              linhas: [
                ['Padronizar mudanças repetitivas (padrão)', 'agilidade com segurança'],
                ['Calendário de mudanças compartilhado', 'evitar conflitos e sobreposição'],
                ['Congelamento (change freeze) em períodos críticos', 'proteger picos'],
                ['Testar em ambiente equivalente', 'reduzir surpresas'],
                ['Medir taxa de sucesso e incidentes causados por mudança', 'melhoria contínua'],
                ['Mudança emergencial com revisão posterior', 'agilidade sem perder controle'],
                ['Manter o CMDB vivo', 'decisões baseadas na realidade'],
                ['Automatizar descoberta e atualização', 'dados confiáveis'],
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
                'No dia a dia do suporte, **mudanças padrão** (criar conta, instalar software aprovado) são rotina; as **normais** exigem comunicação e cuidado. Entender o **porquê do processo** evita vê-lo como burocracia: ele **protege você** e os usuários. É também a porta de entrada para **governança de TI** e para certificações como **ITIL**.',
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
                '**Mudança "rapidinha" sem registro**, que vira o próximo incidente misterioso.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Sem plano de reversão.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Janela em horário crítico** (fechamento, campanha).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Aprovadores que não entendem o impacto** (ou aprovação automática pelo hábito).',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Tudo tratado como emergência.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**CMDB desatualizado**, que esconde dependências.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Não comunicar o service desk**, que recebe chamados sem contexto.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Mudanças emergenciais não dispensam registro.** Faça a correção necessária, **anote o que foi feito** e **regularize** o pedido assim que possível; a revisão posterior é obrigatória.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma regra de firewall foi alterada "rapidinho" à tarde para liberar um fornecedor. Sem registro, **bloqueou sem querer** o acesso de uma filial ao ERP. O service desk recebeu dezenas de chamados **sem saber que havia mudança**. Só depois de uma hora alguém ligou os pontos. Com um **registro e calendário**, o time teria **correlacionado em minutos** e **revertido**. O custo do processo é pequeno diante do custo do improviso.',
            },
          ],
        },
        {
          titulo: 'Por dentro: ITIL, DevOps e mudanças contínuas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'No **ITIL**, a **habilitação de mudanças** busca equilibrar **velocidade e controle**: mudanças **padrão** são **pré-autorizadas**, e as de **risco alto** passam por revisão. Em ambientes com **DevOps/CI-CD**, a autorização pode ser **automatizada** com **testes, revisão de código, implantações graduais (canary, blue/green)** e **reversão automática**, e o **CAB** passa a tratar de **risco sistêmico**, e não de cada alteração. **Infraestrutura como código** registra mudanças em **controle de versão**, com trilha de auditoria natural. O **CMDB** se integra a **descoberta**, **nuvem**, **ITSM** e **monitoramento**; a qualidade mede-se por **completude, precisão e atualidade**. **Métricas** de mudança: **taxa de sucesso**, **mudanças emergenciais**, **incidentes causados por mudanças** e **lead time**. Conformidade (ISO 27001, auditorias) exige **evidências** de aprovação e execução. Adapte o nível de controle ao risco da organização.',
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
                ['Tipos', 'padrão, normal, emergencial'],
                ['Fluxo', 'pedido → risco → aprovação → janela → execução → validação'],
                ['Reversão', 'plano e critérios de parada'],
                ['CMDB', 'CIs e relacionamentos: quem depende de quem'],
                ['Comunicação', 'avisar afetados e service desk'],
                ['Emergencial', 'registro e revisão posterior'],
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
                  'Qual a diferença entre mudança padrão e normal?',
                  'a padrão é pré-aprovada e de baixo risco; a normal é avaliada e aprovada caso a caso',
                ],
                [
                  'Por que todo pedido precisa de plano de reversão?',
                  'para decidir e agir rápido se a mudança der errado',
                ],
                [
                  'Para que serve o CMDB?',
                  'saber os itens de configuração e suas dependências para avaliar impacto',
                ],
                [
                  'Por que um CMDB desatualizado é perigoso?',
                  'porque dá falsa segurança sobre quem será afetado',
                ],
                [
                  'O que fazer após uma mudança emergencial?',
                  'registrar e revisar o que foi feito',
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
                'Próxima aula: **Resposta a incidentes de segurança**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
