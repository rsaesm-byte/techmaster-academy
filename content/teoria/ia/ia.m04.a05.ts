import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ia.m04.a05',
  resumo:
    'Projeto final: plano de adoção de IA para uma equipe de suporte: levantamento de casos de uso, priorização impacto e risco, regras de uso, privacidade, piloto, métricas como tempo médio, taxa de acerto, retrabalho, custo por tarefa, satisfação, incidentes, grupo de controle, critérios de parada, matriz de risco, responsáveis, revisão periódica, escala.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Do entusiasmo ao plano',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Este é o **projeto integrador**: montar um **plano de adoção de IA** para uma **equipe de suporte** (fictícia). O plano reúne tudo o que você aprendeu: **para que serve a IA**, **como escolher técnica e modo**, **como proteger dados**, **como medir** e **como reduzir riscos**. A ideia central: **listar casos, priorizar alto impacto e baixo risco, definir regras, rodar um piloto com métricas e só então escalar**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como **abrir uma nova linha de produção**: você não liga todas as máquinas no primeiro dia. **Testa uma linha**, **mede a qualidade**, **treina a equipe**, **ajusta** e só depois **amplia**. O plano é o **projeto da fábrica**, com regras de segurança e indicadores.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Parte do plano', 'Conteúdo'],
              linhas: [
                ['1. Objetivo e escopo', 'o que queremos melhorar e para quem'],
                ['2. Casos de uso priorizados', 'lista com impacto, risco e esforço'],
                ['3. Regras de uso e privacidade', 'o que pode e não pode; ferramentas aprovadas'],
                ['4. Piloto, métricas e responsáveis', 'como testar e medir, quem responde'],
                ['5. Riscos e plano de revisão', 'matriz de risco, critérios de parada, revisões'],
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
          titulo: 'Priorizando casos de uso',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Caso de uso (fictício)', 'Impacto', 'Risco', 'Esforço', 'Decisão'],
              linhas: [
                ['Resumir chamados longos', 'médio', 'baixo', 'baixo', '**piloto já**'],
                [
                  'Rascunhar respostas ao usuário',
                  'alto',
                  'médio',
                  'baixo',
                  '**piloto com revisão humana**',
                ],
                [
                  'Classificar e rotear chamados',
                  'alto',
                  'médio',
                  'médio',
                  '**piloto com limiar**',
                ],
                ['Gerar artigos de base de conhecimento', 'médio', 'baixo', 'médio', '**2ª fase**'],
                [
                  'Executar ações em sistemas (ex.: resetar acessos)',
                  'alto',
                  '**alto**',
                  'alto',
                  '**adiar; só com aprovação e controles**',
                ],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Priorização simples (dados FICTÍCIOS): pontuar casos de uso por impacto, risco e esforço (1 a 5)\ncasos = [\n    ("Resumir chamados longos",            3, 1, 1),\n    ("Rascunhar respostas ao usuário",     5, 3, 1),\n    ("Classificar e rotear chamados",      5, 3, 2),\n    ("Artigos de base de conhecimento",    3, 1, 2),\n    ("Executar ações em sistemas",         5, 5, 4),\n]\ndef pontuacao(impacto, risco, esforco):\n    return impacto * 2 - risco * 2 - esforco      # pesos ajustáveis\n\nfor nome, i, r, e in sorted(casos, key=lambda c: pontuacao(*c[1:]), reverse=True):\n    print(f"{pontuacao(i, r, e):>3}  {nome}")',
              legenda:
                'Uma **pontuação simples** organiza a conversa. Os **pesos** refletem o que a equipe valoriza, e o resultado **não substitui o julgamento**.',
            },
          ],
        },
        {
          titulo: 'Métricas do piloto',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Métrica', 'O que mostra'],
              linhas: [
                ['tempo médio de atendimento', 'ganho de eficiência'],
                ['taxa de acerto da triagem', 'qualidade da classificação'],
                ['retrabalho', 'erros corrigidos depois'],
                ['custo por tarefa', 'viabilidade financeira'],
                ['satisfação (equipe e usuários)', 'adoção e experiência'],
                ['incidentes de privacidade', 'conformidade'],
              ],
              legenda:
                'Compare com o **histórico anterior** ou com um **grupo de controle** (equipe ou período sem IA). Defina **critérios de parada** antes de começar.',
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
          titulo: 'Roteiro: montar o plano de adoção',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina o objetivo mensurável',
                  texto: 'Ex.: reduzir o tempo de triagem em 20% sem queda de qualidade.',
                },
                {
                  titulo: 'Levante os casos de uso',
                  texto: 'Com a equipe, a partir das tarefas repetitivas.',
                },
                {
                  titulo: 'Priorize',
                  texto: 'Impacto alto, risco baixo e esforço razoável primeiro.',
                },
                {
                  titulo: 'Escreva as regras de uso',
                  texto: 'Ferramentas aprovadas, dados permitidos e proibidos, revisão humana.',
                },
                {
                  titulo: 'Planeje o piloto',
                  texto: 'Escopo, duração, participantes, grupo de controle.',
                },
                {
                  titulo: 'Defina métricas e critérios de parada',
                  texto: 'Quando ampliar? Quando interromper?',
                },
                {
                  titulo: 'Mapeie os riscos',
                  texto: 'Probabilidade, impacto, mitigação e responsável.',
                },
                { titulo: 'Agende revisões', texto: 'Modelos, preços e regras mudam.' },
              ],
            },
          ],
        },
        {
          titulo: 'Modelo do documento (fictício)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'PLANO DE ADOÇÃO DE IA - EQUIPE DE SUPORTE (exemplo FICTÍCIO)\n1. Objetivo: reduzir em 20% o tempo de triagem, sem queda na satisfação, em 90 dias.\n2. Casos priorizados: (A) resumo de chamados; (B) rascunho de respostas com revisão humana; (C) classificação com limiar 0,80.\n3. Regras: apenas ferramenta corporativa aprovada; sem dados pessoais desnecessários; nada de senhas/tokens;\n   toda resposta ao usuário é revisada por uma pessoa; proibido usar IA para decisões de acesso.\n4. Piloto: 6 analistas, 6 semanas; controle: 6 analistas sem IA; métricas: tempo médio, acerto da triagem,\n   retrabalho, custo por tarefa, satisfação, incidentes de privacidade.\n5. Responsáveis: líder da equipe (condução), segurança/DPO (privacidade), TI (ferramentas).\n6. Riscos: vazamento de dados (mitigar: treinamento e mascaramento); respostas erradas (revisão humana);\n   dependência (manter habilidades); viés na priorização (auditar por categoria).\n7. Critérios de parada: incidente de privacidade grave; queda de satisfação > 10%; custo acima do previsto.\n8. Revisão: mensal no piloto; trimestral depois.',
              legenda:
                'Um plano **curto, mensurável e com responsáveis** vale mais do que um documento enorme. Use **sempre dados fictícios** em materiais de estudo.',
            },
          ],
        },
        {
          titulo: 'Matriz de risco (modelo)',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Risco', 'Prob.', 'Impacto', 'Mitigação', 'Responsável'],
              linhas: [
                [
                  'vazamento de dados pessoais',
                  'média',
                  'alto',
                  'mascaramento, treino, ferramenta aprovada, DLP',
                  'segurança/DPO',
                ],
                [
                  'resposta errada ao usuário',
                  'média',
                  'médio',
                  'revisão humana, citação de fontes',
                  'líder da equipe',
                ],
                [
                  'dependência excessiva',
                  'média',
                  'médio',
                  'revisão de casos sem IA, treinamento',
                  'líder da equipe',
                ],
                [
                  'custo acima do previsto',
                  'baixa',
                  'médio',
                  'limites e monitoramento',
                  'TI/financeiro',
                ],
                ['viés em priorização', 'baixa', 'médio', 'auditoria por categoria', 'qualidade'],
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
                'Um **plano de adoção** bem feito é **portfólio**: mostra **pensamento sistêmico**, **gestão de risco** e **foco em resultado**. Use-o em entrevistas e em propostas internas, **sempre com dados fictícios**, e ele abre portas para **projetos de IA**, **automação** e **governança**.',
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
              texto: '**Começar pela ferramenta**, e não pelo problema.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Piloto sem métricas** ou sem comparação.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Escalar cedo demais.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ignorar privacidade e segurança** ("depois a gente vê").',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Sem responsável** por cada risco e por cada caso de uso.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Prometer ganhos irreais** à gestão.' },
            { tipo: 'destaque', variante: 'erro', texto: '**Esquecer o treinamento** da equipe.' },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Use dados fictícios** em materiais de estudo e portfólio. **Nunca publique** nomes, sistemas, procedimentos, métricas ou dados reais da empresa: isso pode violar confidencialidade e expor a organização a riscos.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma equipe de suporte rodou um **piloto de 6 semanas** com **resumo de chamados** e **rascunho de respostas**. O **tempo de triagem caiu**, mas o **retrabalho subiu** nas respostas sem revisão. Eles **adotaram revisão obrigatória**, **ajustaram os prompts** e **ampliaram** só o que **passou nos critérios**. A decisão foi **baseada em dados**, e não em impressões.',
            },
          ],
        },
        {
          titulo: 'Por dentro: gestão da mudança e operação da IA',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A adoção depende tanto de **pessoas** quanto de **tecnologia**. **Gestão da mudança**: **patrocínio** da liderança, **comunicação clara** (o que muda, o que não muda), **treinamento prático**, **campeões** na equipe e **canais de feedback**. **Operação**: **catálogo de casos de uso**, **biblioteca de prompts** versionada, **conjuntos de teste**, **monitoramento** de qualidade, custo e incidentes, e **processo de mudança** (quem aprova novos modelos ou regras). **Segurança e privacidade**: **avaliação de fornecedores**, **DLP**, **registro**, **contas corporativas**, **política de uso aceitável** e **resposta a incidentes**. **Medição de valor**: além de tempo poupado, considere **qualidade, satisfação, redução de erros e habilidades desenvolvidas**; cuidado com métricas de vaidade ("quantos prompts foram enviados"). **Riscos organizacionais**: **dependência de fornecedor**, **mudanças de preço e de modelo**, **perda de conhecimento interno** e **"IA sombra"** (uso não autorizado): ofereça **alternativas aprovadas** para reduzi-la. **Escala**: **padronize** o que funcionou, **automatize** com critérios, **documente** decisões e **reavalie** periodicamente. Referências úteis: **NIST AI RMF**, **ISO/IEC 42001**, a **LGPD** e as **políticas internas** da organização.',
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
                ['Fluxo', 'casos → priorizar → regras → piloto com métricas → escalar'],
                ['Priorização', 'impacto alto, risco baixo, esforço razoável'],
                ['Métricas', 'tempo, acerto, retrabalho, custo, satisfação, incidentes'],
                ['Comparação', 'histórico ou grupo de controle'],
                ['Segurança', 'regras de uso, ferramentas aprovadas, revisão humana'],
                ['Revisão', 'periódica: modelos e preços mudam'],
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
                  'Qual a ordem de um bom plano de adoção?',
                  'listar casos, priorizar, definir regras, rodar piloto com métricas e só então escalar',
                ],
                ['Quais casos priorizar primeiro?', 'os de impacto alto e risco baixo'],
                [
                  'Por que definir critérios de parada?',
                  'para interromper o piloto quando os riscos ou custos passarem do aceitável',
                ],
                [
                  'Como comprovar o ganho do piloto?',
                  'comparando métricas com o histórico ou com um grupo de controle',
                ],
                [
                  'Por que usar dados fictícios no portfólio?',
                  'para não violar confidencialidade nem expor informações reais da empresa',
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
                'Você concluiu **Inteligência Artificial**: fundamentos de ML, uso de assistentes, IA no trabalho e nos estudos, e IA responsável. O próximo passo da jornada é **Machine Learning com Python** (`ml-python`).',
                'Releia os roteiros de cada módulo e **monte o seu plano de adoção** como item de portfólio.',
                'Aplique sempre: **verifique, proteja dados e assuma a autoria**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
