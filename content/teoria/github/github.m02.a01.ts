import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'github.m02.a01',
  resumo:
    'GitHub Actions: workflows em YAML, eventos, jobs, steps, runners, actions reutilizáveis, matriz, cache, artefatos, integração e entrega contínuas, agendamento, ambientes e boas práticas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Um robô que roda tarefas a cada mudança',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **GitHub Actions** é a plataforma de automação do GitHub. Você descreve em um arquivo **YAML**, dentro do repositório, **o que fazer e quando fazer**: por exemplo, "a cada push ou pull request, instale as dependências, rode os testes e o linter". O GitHub executa em máquinas virtuais temporárias (**runners**) e mostra o resultado no próprio PR. É a base da **integração contínua (CI)** e da **entrega contínua (CD)**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É uma **linha de montagem**: o evento (chegou uma peça) dispara uma sequência de estações (jobs), cada uma com tarefas (steps). Se uma estação reprova a peça, a linha para e avisa.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Termo', 'Significado'],
              linhas: [
                ['Workflow', 'arquivo YAML em `.github/workflows/` com a automação inteira'],
                ['Evento (`on`)', 'o que dispara: push, pull_request, schedule, manual...'],
                ['Job', 'conjunto de passos que roda em um runner'],
                ['Step', 'um passo: comando (`run`) ou uma action (`uses`)'],
                ['Runner', 'a máquina que executa (ubuntu, windows, macos)'],
                ['Action', 'bloco reutilizável (ex.: `actions/checkout`)'],
                ['Artefato', 'arquivo gerado e guardado pelo workflow'],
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
          titulo: 'Anatomia de um workflow',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'name: CI\non:\n  push:\n    branches: [main]\n  pull_request:\n\njobs:\n  testes:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-python@v5\n        with:\n          python-version: "3.12"\n      - run: pip install -r requirements.txt\n      - run: pytest -q',
              legenda:
                'O `on` define quando roda; `jobs` define o quê; cada `step` roda em sequência dentro do job.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Chave', 'Função'],
              linhas: [
                ['`name`', 'nome exibido na aba Actions'],
                ['`on`', 'gatilhos'],
                ['`jobs.<id>.runs-on`', 'sistema do runner'],
                ['`steps`', 'lista de passos em ordem'],
                ['`uses`', 'chama uma action pronta, com versão fixada'],
                ['`run`', 'executa um comando de shell'],
                ['`with`', 'parâmetros da action'],
                ['`env`', 'variáveis de ambiente'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'YAML é sensível à **indentação** (use espaços, nunca tabs). Um recuo errado é a causa mais comum de workflow que "nem começa".',
            },
          ],
        },
        {
          titulo: 'Eventos mais usados',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Evento', 'Quando dispara', 'Uso típico'],
              linhas: [
                ['`push`', 'commits enviados', 'CI no branch principal'],
                ['`pull_request`', 'PR aberto ou atualizado', 'testes antes do merge'],
                ['`schedule` (cron)', 'em horários definidos', 'rotinas noturnas, relatórios'],
                ['`workflow_dispatch`', 'botão manual', 'implantações sob demanda'],
                ['`release`', 'release publicada', 'publicar pacote ou site'],
                ['`workflow_call`', 'chamado por outro workflow', 'reutilizar pipelines'],
              ],
            },
          ],
        },
        {
          titulo: 'Recursos para pipelines maiores',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Recurso', 'O que faz'],
              linhas: [
                ['`needs`', 'define a **ordem** entre jobs (um depende de outro)'],
                [
                  '`strategy.matrix`',
                  'roda o mesmo job em várias combinações (Python 3.11 e 3.12; Linux e Windows)',
                ],
                ['cache', 'guarda dependências entre execuções para acelerar'],
                [
                  'artefatos',
                  'salvam resultados (relatórios, builds) para baixar ou usar em outro job',
                ],
                [
                  '`environment`',
                  'ambientes (produção, homologação) com aprovação manual e segredos próprios',
                ],
                ['`concurrency`', 'evita execuções simultâneas do mesmo deploy'],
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
          titulo: 'Um pipeline de CI em três etapas',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'name: CI\non: [push, pull_request]\n\njobs:\n  qualidade:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with: { node-version: 22, cache: npm }\n      - run: npm ci\n      - run: npm run lint\n      - run: npm test\n\n  build:\n    needs: qualidade          # só roda se qualidade passar\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with: { node-version: 22, cache: npm }\n      - run: npm ci\n      - run: npm run build\n      - uses: actions/upload-artifact@v4\n        with:\n          name: site\n          path: dist',
              legenda: 'O job `build` espera o `qualidade` e guarda a pasta `dist` como artefato.',
            },
          ],
        },
        {
          titulo: 'Rotina agendada',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'on:\n  schedule:\n    - cron: "0 9 * * 1-5"     # dias úteis às 09:00 UTC\n  workflow_dispatch:           # e também por botão\njobs:\n  relatorio:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: python gerar_relatorio.py',
              legenda:
                'O horário do `cron` é em **UTC**: some ou subtraia o fuso (no Brasil, UTC-3).',
            },
          ],
        },
        {
          titulo: 'Como depurar um workflow',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Abra a aba Actions',
                  texto: 'Veja qual job e qual step falhou (vermelho).',
                },
                {
                  titulo: 'Leia o log do step',
                  texto: 'Na maioria das vezes o erro está nas últimas linhas.',
                },
                {
                  titulo: 'Reproduza localmente',
                  texto: 'Rode o mesmo comando na sua máquina, com a mesma versão.',
                },
                {
                  titulo: 'Verifique versões e variáveis',
                  texto: 'Diferenças de Python, Node ou segredos ausentes são comuns.',
                },
                {
                  titulo: 'Corrija e reenvie',
                  texto: 'Cada commit dispara uma nova execução; use um branch para experimentar.',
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
                'CI/CD é prática padrão em equipes de desenvolvimento, dados e infraestrutura: nenhum código chega à produção sem passar por testes automáticos. Mesmo para quem escreve scripts de automação, um workflow que rode o linter e os testes a cada mudança evita que um erro bobo chegue a máquinas de usuários. Outras ferramentas (GitLab CI, Azure Pipelines, Jenkins) usam a mesma ideia com sintaxe diferente: aprender Actions prepara você para todas.',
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
                '**Segredos no YAML:** nunca escreva senhas ou tokens no arquivo. Use `secrets.NOME` (Settings > Secrets) e referencie.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar actions de terceiros sem fixar a versão** (ou usar `@main`): uma atualização maliciosa ou com falha afeta seu pipeline. Fixe versão ou, melhor, o hash do commit.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Permissões amplas demais** para o `GITHUB_TOKEN`: declare `permissions:` mínimas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Workflow lento:** sem cache, instala tudo a cada vez; sem filtro de caminhos, roda para qualquer mudança.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Testes instáveis (flaky)** que falham às vezes: a equipe aprende a ignorar o vermelho. Corrija ou isole.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`pull_request_target` e código de forks** sem cuidado: pode expor segredos a código não confiável.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Minutos de execução têm **limite** nos planos gratuitos para repositórios privados; repositórios públicos têm uso generoso.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma equipe de automação passou a rodar `pytest` e `ruff` a cada PR. Na primeira semana, o pipeline barrou três mudanças com erros de importação que só apareciam em máquinas limpas, as mesmas falhas que antes só eram descobertas quando o script rodava no servidor. O custo foi dez minutos de configuração; a economia, horas de diagnóstico e uma noite de plantão a menos.',
            },
          ],
        },
        {
          titulo: 'Por dentro: runners e isolamento',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada job roda em uma **máquina virtual nova**, que é descartada no final: nada permanece de uma execução para outra, a não ser cache e artefatos que você mesmo guarda. É por isso que o pipeline revela dependências esquecidas ("na minha máquina funciona"). Além dos runners hospedados pelo GitHub, existem os **self-hosted**, máquinas da própria empresa que executam jobs, úteis para acessar redes internas, mas que exigem cuidado redobrado de segurança, pois executam o código dos workflows.',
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
                ['Workflow', 'YAML em `.github/workflows/`'],
                ['Gatilho', '`on:` push, PR, cron, manual'],
                ['Job / step', 'job roda em runner; step é um passo'],
                ['needs', 'ordem entre jobs'],
                ['secrets', 'credenciais fora do código'],
                ['Cache e artefatos', 'velocidade e resultados guardados'],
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
                ['Onde ficam os workflows?', 'na pasta `.github/workflows/` do repositório'],
                [
                  'O que significa `needs`?',
                  'que um job só roda depois de outro terminar com sucesso',
                ],
                ['Como guardar um token no pipeline?', 'em secrets, usando `secrets.NOME`'],
                ['O horário do cron é em qual fuso?', 'UTC'],
                [
                  'Por que o runner é uma máquina nova a cada vez?',
                  'para garantir um ambiente limpo e reproduzível',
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
                'Próxima aula: **Segurança no GitHub: segredos, tokens e permissões**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
