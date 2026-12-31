import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'suporte.m04.a05',
  resumo:
    'Projeto final de suporte: casebook de cenários, estrutura de caso (sintoma, delimitação, hipóteses, solução, prevenção), indicadores de service desk, melhoria contínua, base de conhecimento, apresentação e portfólio profissional.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Um portfólio de casos reais (e fictícios)',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O projeto final reúne tudo o que você aprendeu em um **casebook**: um caderno de **cenários de atendimento** bem documentados, com o raciocínio completo do sintoma à solução e à prevenção, mais um painel de **indicadores** para medir a qualidade do serviço. É um material útil para **estudar**, para **treinar colegas**, para **alimentar a base de conhecimento** e para **demonstrar competência** em entrevistas, sempre com **dados fictícios ou anonimizados**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É o **diário de bordo de um piloto**: cada voo (caso) registra condições, decisões e aprendizados. Com o tempo, o diário vira o **manual de quem vem depois**, e prova a experiência de quem o escreveu.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Parte do casebook', 'Conteúdo'],
              linhas: [
                ['Capa e índice', 'objetivo, escopo, como usar'],
                [
                  'Cenários (10 a 15)',
                  'um por tema do curso (conta, impressão, Office, e-mail, VDI, rede, segurança...)',
                ],
                ['Indicadores', 'metas, fórmulas, painel de exemplo e análise'],
                ['Lições aprendidas', 'padrões, causas recorrentes, melhorias propostas'],
                ['Glossário e referências', 'termos e fontes oficiais usados'],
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
          titulo: 'Estrutura de um caso',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'CASO 07 - Usuária não consegue acessar a pasta de rede do departamento (dados fictícios)\n\n1. CONTEXTO     Quem, onde, impacto, urgência (prioridade P2)\n2. SINTOMA      Mensagem exata, desde quando, o que mudou\n3. DELIMITAÇÃO  Onde ocorre / onde não ocorre (colegas, outro computador, outra rede)\n4. HIPÓTESES    Em ordem de probabilidade, cada uma com seu teste\n5. TESTES       O que foi feito e o resultado de cada um\n6. CAUSA        Causa-raiz confirmada\n7. SOLUÇÃO      Passos aplicados e verificação com o usuário\n8. PREVENÇÃO    O que evitaria a repetição (automação, orientação, artigo de conhecimento)\n9. COMUNICAÇÃO  Mensagens-chave enviadas ao usuário e ao grupo de apoio\n10. INDICADORES Tempo de resposta e de resolução; reaberto? satisfação?',
              legenda:
                'Dez campos que obrigam a pensar **além da correção**: causa, prevenção e comunicação.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Qualidade', 'Como demonstrar'],
              linhas: [
                ['Método', 'delimitação e hipóteses claras, uma variável por vez'],
                ['Segurança', 'validação de identidade, privilégio mínimo, registro'],
                ['Comunicação', 'mensagens objetivas e empáticas'],
                ['Aprendizado', 'causa-raiz e prevenção'],
                ['Anonimização', 'sem nomes, matrículas ou dados reais'],
              ],
            },
          ],
        },
        {
          titulo: 'Indicadores do service desk',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Indicador', 'Fórmula (exemplo)', 'O que decide'],
              linhas: [
                [
                  'Tempo médio de primeira resposta',
                  'soma dos tempos até a 1ª resposta ÷ nº de chamados',
                  'agilidade inicial',
                ],
                [
                  'Tempo médio de resolução (por prioridade)',
                  'soma dos tempos de resolução ÷ nº de chamados resolvidos',
                  'eficiência',
                ],
                [
                  'Cumprimento de SLA',
                  'chamados dentro do prazo ÷ total × 100',
                  'compromisso com o negócio',
                ],
                [
                  'Resolução no primeiro contato',
                  'resolvidos sem escalar ÷ total × 100',
                  'qualidade do N1 e da base de conhecimento',
                ],
                ['Taxa de reabertura', 'reabertos ÷ fechados × 100', 'qualidade da solução'],
                ['Backlog', 'chamados abertos além do prazo', 'capacidade x demanda'],
                [
                  'Satisfação (CSAT)',
                  'respostas positivas ÷ respostas totais × 100',
                  'percepção do usuário',
                ],
                ['Chamados por categoria', 'contagem por tipo', 'onde investir em prevenção'],
              ],
              legenda:
                'Indicadores são **meios**, não fins: números isolados enganam. O valor está em **ler padrões e agir**.',
            },
          ],
        },
        {
          titulo: 'Melhoria contínua',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Medir', texto: 'Coletar os indicadores de forma consistente.' },
                {
                  titulo: 'Analisar',
                  texto: 'Que categorias concentram volume? Que horários? Que causas se repetem?',
                },
                {
                  titulo: 'Priorizar',
                  texto:
                    'Escolher poucas melhorias com maior efeito (Pareto: 20% das causas geram 80% dos chamados).',
                },
                {
                  titulo: 'Agir',
                  texto: 'Artigos, automações, treinamentos, correções na origem.',
                },
                { titulo: 'Verificar', texto: 'O indicador melhorou? Se não, ajustar.' },
              ],
            },
          ],
        },
        {
          titulo: 'Exemplo de leitura de indicadores',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Mês: março (dados fictícios)\nChamados: 1.240   | Resolvidos no 1º contato: 62%  | SLA cumprido: 91%  | Reabertos: 7%\nTop 3 categorias: Acesso e identidade (28%), Impressão (17%), E-mail (14%)\n\nLeitura:\n- Acesso e identidade lidera: investigar bloqueios recorrentes (celulares com senha antiga).\n- Reabertura de 7% acima da meta (4%): revisar a qualidade do fechamento e a confirmação.\n- Impressão concentrada em um andar: possível problema de fila/driver; abrir problema.\n\nAções: portal de autoatendimento de senha; artigo "Atualize a senha no celular";\n       revisão do driver da fila do 3º andar. Meta: reduzir "Acesso" de 28% para 20% em 90 dias.',
              legenda:
                'Dados e metas fictícios. Note o caminho: **dado → padrão → hipótese → ação → meta**.',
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
          titulo: 'Roteiro para montar o seu casebook',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Escolha 10 cenários',
                  texto:
                    'Um por tema: conta bloqueada, MFA, GPO, notebook, certificado, Office, e-mail, Citrix, impressão, lentidão, rede, phishing.',
                },
                {
                  titulo: 'Crie dados fictícios e coerentes',
                  texto: 'Nomes, matrículas e sistemas inventados; nada real.',
                },
                {
                  titulo: 'Escreva cada caso pelo modelo de 10 campos',
                  texto: 'Foque em delimitação, causa e prevenção.',
                },
                {
                  titulo: 'Escreva artigos de conhecimento',
                  texto: 'Para 3 casos mais frequentes.',
                },
                {
                  titulo: 'Monte o painel de indicadores',
                  texto: 'Planilha com fórmulas e um gráfico simples.',
                },
                {
                  titulo: 'Revise com um colega',
                  texto: 'Alguém consegue repetir sua solução só lendo o caso?',
                },
                {
                  titulo: 'Publique',
                  texto: 'Em um repositório ou documento, com índice e histórico de versões.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Exemplo resumido de caso',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'CASO 03 - Outlook pede senha a cada 5 minutos (fictício)\nContexto: usuário de Vendas, 1 pessoa, impacto médio (P3).\nSintoma: janela de login do Microsoft 365 reaparece; começou após trocar a senha.\nDelimitação: webmail funciona; outro computador funciona; só este Outlook falha.\nHipóteses: (1) credenciais antigas no Gerenciador de Credenciais; (2) perfil corrompido;\n           (3) problema de autenticação moderna.\nTestes: remover credenciais antigas → melhora parcial; novo perfil → resolve.\nCausa: perfil com token antigo após alteração de senha.\nSolução: novo perfil; verificação com o usuário por 24 h.\nPrevenção: artigo "Outlook pede senha após troca"; orientar a sair/entrar nos aplicativos após a troca.\nIndicadores: resposta 12 min; resolução 45 min; sem reabertura.',
              legenda: 'O caso cabe em uma página e **ensina** a quem lê.',
            },
          ],
        },
        {
          titulo: 'Apresentando o casebook em entrevista',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Elemento', 'Dica'],
              linhas: [
                ['Escolha 3 casos', 'um técnico, um de comunicação e um de segurança'],
                ['Conte como história', 'sintoma → investigação → causa → prevenção'],
                ['Mostre os números', '"reduzi reaberturas de 7% para 4% com este artigo"'],
                ['Destaque o método', 'delimitação e hipóteses, não só a solução'],
                ['Mostre cuidado com dados', 'anonimização e boas práticas de segurança'],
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
                'Documentar casos e medir resultados é o que transforma **experiência em reputação**. Profissionais que mantêm bons registros e indicadores são promovidos a **analistas sêniores**, **líderes de turno**, **analistas de processos** e **especialistas em ITSM**, e podem migrar para áreas como **infraestrutura**, **segurança**, **sistemas** e **dados**, onde as mesmas habilidades de método, evidência e comunicação são essenciais.',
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
                '**Dados reais** (nomes, matrículas, sistemas internos, capturas de tela) em material público: violação de sigilo e da LGPD.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Casos que só mostram a solução** e não o raciocínio.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Indicadores sem contexto** ou sem meta: números soltos não orientam decisões.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Medir para punir:** indicadores usados como cobrança individual geram distorção (fechar rápido demais, reclassificar).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Artigos desatualizados:** instruções antigas viram novos problemas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Melhorias demais ao mesmo tempo:** impossível saber o que funcionou.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Copiar texto de documentação** sem citar a fonte.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Sigilo profissional:** o que você aprende no trabalho pertence à empresa. Reutilize **conhecimento e método**, nunca **dados e procedimentos confidenciais**.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma equipe passou a exibir o indicador "tempo médio de resolução" por analista em um telão. Em poucas semanas, os tempos caíram... e as reaberturas dobraram: chamados eram fechados antes da confirmação. A liderança trocou o foco para **resolução no primeiro contato**, **reabertura** e **satisfação**, medidos em equipe, e criou um espaço mensal de **aprendizado com os casos difíceis**. Indicadores bem desenhados incentivam comportamentos corretos.',
            },
          ],
        },
        {
          titulo: 'Por dentro: de ITSM a gestão de conhecimento',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A maturidade de um service desk avança em estágios: **reativo** (apaga incêndios), **padronizado** (processos e categorias), **medido** (indicadores e SLAs), **proativo** (problemas tratados na origem, monitoramento antecipa falhas) e **otimizado** (automação, autoatendimento, inteligência sobre dados). A **gestão do conhecimento** (técnica KCS, *Knowledge-Centered Service*) propõe que o conhecimento seja criado **durante** o atendimento, e não depois: ao resolver um chamado, o analista já registra a solução reutilizável, e artigos mais usados sobem de relevância. A cada nível, o suporte passa de **resolver chamados** a **evitar chamados**, que é a verdadeira medida de eficiência.',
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
                ['Casebook', 'casos documentados, com raciocínio e prevenção'],
                ['Modelo de 10 campos', 'contexto até indicadores'],
                ['Indicadores', 'resposta, resolução, SLA, 1º contato, reabertura, CSAT'],
                ['Melhoria contínua', 'medir, analisar, priorizar, agir, verificar'],
                ['Anonimização', 'dados fictícios e sigilo'],
                ['Evolução', 'de resolver chamados a evitar chamados'],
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
                  'Para que serve um casebook?',
                  'estudar, treinar, alimentar a base de conhecimento e demonstrar competência',
                ],
                [
                  'Qual a vantagem de registrar a causa e a prevenção?',
                  'evitar repetição e transformar o caso em aprendizado',
                ],
                ['Por que medir a reabertura?', 'indica a qualidade do fechamento'],
                [
                  'Que cuidado ter com dados no portfólio?',
                  'usar apenas dados fictícios ou anonimizados',
                ],
                ['Qual é o objetivo do suporte maduro?', 'evitar chamados, e não só resolvê-los'],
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
                'Você concluiu a teoria de **Service Desk Corporativo**.',
                'Monte o seu casebook com 10 cenários fictícios e um painel de indicadores, e use-o para treinar e demonstrar seu método.',
                'Próximo passo natural: **Projetos**, para organizar e conduzir iniciativas de melhoria.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
