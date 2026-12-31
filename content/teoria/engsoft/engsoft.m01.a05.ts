import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'engsoft.m01.a05',
  resumo:
    'Qualidade de software: revisão de código, linters e formatadores, análise estática, integração contínua (CI), entrega e implantação contínuas (CD), pipelines, ambientes, feature flags, rollback e observabilidade.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Qualidade não é acidente',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Qualidade de software vem de **hábitos repetidos**, e não de heroísmo na véspera da entrega. As práticas mais eficazes são: **revisão de código** por colegas, **ferramentas automáticas** que apontam problemas (formatação, erros comuns, vulnerabilidades), **testes** que rodam sozinhos a cada mudança e um **pipeline de CI/CD** que constrói, verifica e publica o sistema de forma padronizada e repetível.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em uma **linha de montagem de fábrica**: cada peça passa por inspeções automáticas e humanas em estações fixas antes de sair. Um defeito é barrado na estação onde aparece, e não depois, na mão do cliente.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'CI (integração contínua)',
                  texto: 'Integrar o código várias vezes ao dia, com build e testes automáticos.',
                },
                {
                  termo: 'CD (entrega/implantação contínua)',
                  texto:
                    'Deixar o software sempre pronto para publicar (ou publicá-lo automaticamente).',
                },
                {
                  termo: 'Pipeline',
                  texto: 'Sequência automática de etapas: build, testes, análises, implantação.',
                },
                {
                  termo: 'Revisão de código',
                  texto: 'Outra pessoa lê e comenta a mudança antes de ela entrar.',
                },
                {
                  termo: 'Linter',
                  texto: 'Ferramenta que aponta erros e más práticas sem executar o código.',
                },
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
          titulo: 'Etapas de um pipeline típico',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Etapa', 'O que faz', 'Se falhar'],
              linhas: [
                ['Checkout', 'baixa o código do commit', '-'],
                ['Instalar dependências', 'prepara o ambiente de forma reprodutível', 'bloqueia'],
                ['Linter / formatação', '`ruff`, `eslint`, `prettier`', 'bloqueia ou avisa'],
                ['Testes', 'unitários e de integração', '**bloqueia**'],
                [
                  'Análise de segurança',
                  'dependências vulneráveis, segredos no código',
                  'bloqueia por gravidade',
                ],
                ['Build', 'gera o pacote ou imagem', 'bloqueia'],
                ['Implantação (homologação)', 'publica em ambiente de teste', 'bloqueia'],
                ['Implantação (produção)', 'com aprovação ou automática', 'reverte'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'O pipeline roda **em uma máquina limpa**, o que revela o clássico "na minha máquina funciona": dependências não declaradas e configurações locais.',
            },
          ],
        },
        {
          titulo: 'Um pipeline de exemplo (GitHub Actions)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                '# .github/workflows/ci.yml\nname: CI\non:\n  push:\n    branches: [main]\n  pull_request:\n\njobs:\n  testes:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-python@v5\n        with:\n          python-version: "3.12"\n      - run: pip install -r requirements.txt\n      - run: ruff check .          # linter\n      - run: pytest --maxfail=1    # testes',
              legenda:
                'A cada push ou pull request, o GitHub executa as etapas e mostra um ✓ ou ✗ no PR.',
            },
          ],
        },
        {
          titulo: 'Revisão de código',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Olhe para...', 'Pergunta'],
              linhas: [
                ['correção', 'faz o que deveria? e os casos de borda?'],
                ['clareza', 'dá para entender sem explicação?'],
                ['testes', 'há testes para o novo comportamento?'],
                ['segurança', 'entradas validadas? segredos expostos?'],
                ['desempenho', 'laços ou consultas ao banco desnecessários?'],
                ['consistência', 'segue o padrão do projeto?'],
              ],
              legenda:
                'Revise o **código**, não a pessoa. Comentários como pergunta ou sugestão ("e se...?") geram melhor diálogo que ordens.',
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
          titulo: 'Ambientes e implantação segura',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Ambiente', 'Para quê', 'Dados'],
              linhas: [
                ['Desenvolvimento', 'programar e experimentar', 'fictícios'],
                [
                  'Teste / homologação',
                  'validação por testadores e usuários-chave',
                  'cópia anonimizada ou fictícia',
                ],
                ['Produção', 'uso real', 'reais, com todo o cuidado'],
              ],
            },
            {
              tipo: 'tabela',
              cabecalho: ['Estratégia de implantação', 'Ideia', 'Vantagem'],
              linhas: [
                ['Em bloco (big bang)', 'troca tudo de uma vez', 'simples; risco alto'],
                [
                  'Canário',
                  'libera para 5% dos usuários e observa',
                  'descobre problemas com baixo impacto',
                ],
                ['Azul/verde', 'dois ambientes idênticos; troca-se o tráfego', 'retorno imediato'],
                [
                  'Feature flag',
                  'recurso entra desligado e é ligado por configuração',
                  'separa implantar de liberar',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Boas práticas de entrega',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Entregas pequenas e frequentes',
                  texto:
                    'Menos mudanças por vez significam menos risco e diagnóstico mais simples.',
                },
                {
                  titulo: 'Automatize tudo que for repetitivo',
                  texto: 'Build, testes e implantação sem passos manuais.',
                },
                {
                  titulo: 'Tenha um plano de retorno (rollback)',
                  texto: 'Saiba voltar à versão anterior em minutos.',
                },
                {
                  titulo: 'Observe depois de publicar',
                  texto: 'Logs, métricas e alertas mostram se algo piorou.',
                },
                {
                  titulo: 'Registre a mudança',
                  texto:
                    'Quem, quando, o quê e por quê, em uma ficha de mudança, se a empresa exigir.',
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
                'Em empresas de médio e grande porte, nenhuma alteração em produção ocorre sem **gestão de mudanças**: registro, avaliação de risco, aprovação, janela de execução e plano de retorno. Os pipelines automatizam boa parte disso e deixam rastros auditáveis. Quem atua em suporte e infraestrutura se beneficia ao entender CI/CD: patches, scripts e configurações também podem ser versionados e implantados de forma controlada, em vez de executados manualmente em cada servidor, o que é a ideia por trás de **infraestrutura como código**.',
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
                '**Pipeline lento** (30 minutos ou mais): as pessoas passam a evitá-lo. Paralelize e mantenha os testes rápidos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ignorar pipeline vermelho** ("depois eu arrumo"): torna-se normal, e ninguém percebe falhas reais.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Segredos no código ou no log do pipeline:** use o cofre de segredos da plataforma.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Publicar na sexta à tarde**, sem plano de retorno e sem ninguém por perto.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Revisão superficial** ("LGTM" sem ler) ou revisões enormes: quanto maior o PR, pior a revisão.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Dependências desatualizadas ou de origem duvidosa** são porta de entrada de ataques à cadeia de suprimentos. Fixe versões, atualize com regularidade e verifique vulnerabilidades.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma equipe passou a exigir, em todo pull request, o pipeline verde e a aprovação de uma pessoa. Nos primeiros meses, o número de incidentes pós-publicação caiu pela metade, e o tempo de revisão aumentou só um pouco. Quando uma atualização quebrou o login, o rollback levou três minutos: o pipeline já guardava a versão anterior pronta para ser reimplantada. A disciplina do processo trouxe velocidade, não lentidão.',
            },
          ],
        },
        {
          titulo: 'Por dentro: métricas DORA',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quatro métricas, popularizadas pelo relatório DORA, medem o desempenho de entrega: **frequência de implantação**, **tempo de entrega** (do commit à produção), **taxa de falha de mudanças** e **tempo de recuperação** após um incidente. Equipes de alto desempenho conseguem ser rápidas **e** estáveis ao mesmo tempo, contrariando a ideia de que velocidade e qualidade se opõem. A explicação é que mudanças pequenas, automatizadas e bem testadas são menos arriscadas do que grandes lançamentos raros.',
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
                ['CI', 'integrar e testar a cada mudança'],
                ['CD', 'sempre pronto para publicar'],
                ['Pipeline', 'build, testes, análises, implantação'],
                ['Revisão', 'pequena, sobre o código'],
                ['Rollback', 'plano de retorno rápido'],
                ['Segredos', 'no cofre, nunca no repositório'],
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
                  'O que é integração contínua?',
                  'integrar o código com frequência, com build e testes automáticos',
                ],
                [
                  'Por que o pipeline roda em máquina limpa?',
                  'revela dependências e configurações não declaradas',
                ],
                [
                  'O que é uma feature flag?',
                  'um interruptor que liga um recurso sem nova implantação',
                ],
                ['O que é rollback?', 'voltar à versão anterior rapidamente'],
                ['Por que PRs pequenos são melhores?', 'são mais fáceis de revisar e de reverter'],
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
                'Você concluiu o **módulo 1 de Engenharia de Software**. O módulo 2 aprofunda casos de uso, UML, arquitetura, Scrum e estimativas.',
                'Pratique criando um repositório com testes e um pipeline simples de CI para um script seu.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
