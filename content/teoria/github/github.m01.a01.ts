import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'github.m01.a01',
  resumo:
    'Git por dentro: repositório, áreas de trabalho, staging e commit, hashes, grafo de commits, branches como ponteiros, HEAD, merge, rebase, log e diff, desfazer com segurança e boas mensagens de commit.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Uma máquina do tempo para o seu projeto',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **Git** é um sistema de controle de versão **distribuído**: ele guarda o histórico completo do projeto como uma sequência de **commits** (fotografias dos arquivos em um momento), permite trabalhar em linhas paralelas (**branches**) e depois juntá-las. Cada pessoa tem uma **cópia completa** do histórico na própria máquina, e por isso quase tudo funciona sem internet e é muito rápido.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em um **jogo com pontos de salvamento**: cada commit é um save com nome e data. Você pode voltar a qualquer save, criar um "universo paralelo" para testar uma ideia (branch) e depois decidir se traz as mudanças para o jogo principal.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Repositório',
                  texto: 'a pasta do projeto mais o histórico, guardado na pasta oculta `.git`.',
                },
                {
                  termo: 'Commit',
                  texto: 'um registro com autor, data, mensagem e o estado dos arquivos.',
                },
                {
                  termo: 'Branch',
                  texto: 'uma linha de desenvolvimento; na prática, um ponteiro para um commit.',
                },
                { termo: 'HEAD', texto: 'o ponteiro que diz "onde você está agora".' },
                {
                  termo: 'Staging (índice)',
                  texto: 'a área onde você prepara o que entrará no próximo commit.',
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
          titulo: 'As três áreas do Git',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Diretório de trabalho  --git add-->  Área de staging  --git commit-->  Repositório (.git)\n (arquivos que você edita)         (o que vai no próximo commit)       (histórico permanente)',
              legenda: 'Editar, preparar, registrar: essa é a rotina de todo dia.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Área', 'O que contém', 'Comando que a altera'],
              linhas: [
                ['Diretório de trabalho', 'os arquivos como estão agora', 'editar arquivos'],
                ['Staging', 'mudanças escolhidas para o próximo commit', '`git add`'],
                ['Repositório', 'commits já registrados', '`git commit`'],
              ],
              legenda:
                'A área de staging permite fazer commits **pequenos e focados**, mesmo depois de editar muitos arquivos.',
            },
          ],
        },
        {
          titulo: 'O histórico é um grafo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada commit guarda uma **identificação única** (um hash de 40 caracteres, como `a3f9c1e...`, que costuma ser mostrado abreviado) e aponta para o(s) **commit(s) pai**. Assim, o histórico forma um grafo: uma linha reta quando há um só caminho, e uma bifurcação quando surgem branches. Como o hash é calculado a partir do conteúdo e do pai, **alterar qualquer coisa do passado muda todos os hashes seguintes**, o que torna o histórico à prova de adulteração silenciosa.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'A --- B --- C --- F          main\n       \\             /\n        D --- E ----          funcionalidade (merge em F)',
              legenda: 'Um merge cria um commit com dois pais.',
            },
          ],
        },
        {
          titulo: 'Branches são ponteiros',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Criar um branch **não copia arquivos**: apenas cria um novo nome apontando para um commit. Por isso branches são baratos e rápidos. Quando você faz um commit, o branch atual avança para o novo commit. O `HEAD` aponta para o branch atual (ou diretamente para um commit, no estado "HEAD destacado").',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Operação', 'Efeito', 'Comando'],
              linhas: [
                ['Criar branch', 'novo ponteiro no commit atual', '`git branch nome`'],
                ['Trocar de branch', 'move o HEAD e atualiza os arquivos', '`git switch nome`'],
                ['Criar e trocar', 'as duas coisas', '`git switch -c nome`'],
                ['Juntar (merge)', 'traz as mudanças de outro branch', '`git merge nome`'],
                [
                  'Reaplicar (rebase)',
                  'recoloca seus commits sobre outra base',
                  '`git rebase main`',
                ],
                ['Apagar branch já integrado', 'remove o ponteiro', '`git branch -d nome`'],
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
          titulo: 'O dia a dia em comandos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'git init                          # cria um repositório\ngit status                        # o que mudou?\ngit add arquivo.py                # prepara um arquivo\ngit add -p                        # prepara trechos escolhidos\ngit commit -m "Corrige cálculo do total do pedido"\ngit log --oneline --graph --all   # histórico resumido, em grafo\ngit diff                          # mudanças ainda não preparadas\ngit diff --staged                 # mudanças já preparadas\ngit switch -c ajuste-relatorio    # novo branch e troca\ngit switch main\ngit merge ajuste-relatorio',
              legenda:
                'Os comandos de leitura (`status`, `log`, `diff`) são seguros: use-os o tempo todo.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Crie um arquivo `.gitignore` para manter fora do repositório o que não deve ser versionado: dependências (`node_modules/`), ambientes virtuais, arquivos temporários e **segredos** (`.env`).',
            },
          ],
        },
        {
          titulo: 'Desfazendo coisas com segurança',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Situação', 'Comando', 'Observação'],
              linhas: [
                [
                  'descartar edição ainda não preparada em um arquivo',
                  '`git restore arquivo`',
                  '**perde** a edição',
                ],
                [
                  'tirar um arquivo do staging',
                  '`git restore --staged arquivo`',
                  'mantém a edição',
                ],
                [
                  'corrigir a mensagem do último commit (não enviado)',
                  '`git commit --amend`',
                  'reescreve o commit',
                ],
                [
                  'desfazer um commit já compartilhado',
                  '`git revert <hash>`',
                  'cria um novo commit que anula o anterior',
                ],
                [
                  'voltar o branch para um commit antigo (local)',
                  '`git reset --hard <hash>`',
                  '**perigoso**: descarta trabalho',
                ],
                ['recuperar um commit "perdido"', '`git reflog`', 'mostra por onde o HEAD passou'],
              ],
              legenda:
                'Regra de ouro: **não reescreva histórico que outras pessoas já baixaram**. Para desfazer algo compartilhado, use `revert`.',
            },
          ],
        },
        {
          titulo: 'Boas mensagens de commit',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Uma mudança lógica por commit',
                  texto: 'Facilita revisar, reverter e achar bugs.',
                },
                {
                  titulo: 'Título curto (até cerca de 50 caracteres)',
                  texto: 'No imperativo ou descrevendo a mudança: "Corrige cálculo do total".',
                },
                {
                  titulo: 'Linha em branco e corpo, se necessário',
                  texto: 'Explique o **porquê**, não só o quê.',
                },
                { titulo: 'Referencie o chamado ou a issue', texto: 'Ex.: "Refs #42".' },
                {
                  titulo: 'Evite "ajustes" e "correções" vagas',
                  texto: 'Daqui a seis meses, ninguém saberá o que significam.',
                },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Ruim: `mudanças`. Bom: `Valida CPF antes de gravar o cliente` e, no corpo, "Evita cadastros duplicados com CPF inválido (#42)".',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Git é a ferramenta que todo time de tecnologia espera que você conheça: está em desenvolvimento, automação, infraestrutura como código e até em documentação. Mesmo para quem trabalha em suporte, versionar scripts de automação permite saber **quem mudou o quê, quando e por quê**, e voltar a uma versão que funcionava quando uma alteração quebra algo em produção. Esse histórico também é um diário do seu trabalho, útil para mostrar evolução em entrevistas e avaliações.',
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
                '**Commitar segredos** (senhas, tokens, chaves). Mesmo apagados depois, continuam no histórico. Trate como vazados.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`git add .` sem olhar** o `git status`: arquivos temporários, binários grandes e credenciais entram sem você notar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Commits gigantes** "para salvar o dia": impossíveis de revisar e de reverter parcialmente.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`reset --hard` e `push --force`** sem entender: são as formas mais comuns de perder trabalho.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Trabalhar direto no `main`** em projetos com mais gente: use branches.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Versionar arquivos gerados** (builds, caches, dependências), que incham o repositório.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Um **commit é local** até você fazer `push`. Se o computador quebrar antes disso, ele não existe em lugar nenhum além dele.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma analista alterou um script de relatórios e, no dia seguinte, os números ficaram errados. Com Git, bastou rodar `git log --oneline` no arquivo e `git diff` entre o commit de ontem e o de hoje: em dois minutos viu que um filtro de data havia sido removido sem querer. Com `git revert` desfez só aquela mudança. Sem versionamento, a investigação seria olhar cópias como `relatorio_final_v3_agora_vai.py`.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o que há na pasta .git',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O Git guarda quatro tipos de objetos: **blobs** (o conteúdo de cada arquivo), **trees** (pastas, ligando nomes a blobs e a outras trees), **commits** (apontam para uma tree e para os pais) e **tags**. Tudo é identificado pelo hash do conteúdo, de modo que arquivos iguais são guardados uma só vez. Isso explica por que o Git é compacto, rápido e por que o histórico é imutável: não se "edita" um commit, cria-se outro (como faz o `--amend`, que substitui o commit por uma cópia corrigida). Os branches são só arquivos de texto com um hash dentro, em `.git/refs/heads`.',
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
                ['Commit', 'foto do projeto com mensagem'],
                ['Branch', 'ponteiro para um commit'],
                ['HEAD', 'onde você está'],
                ['Staging', 'prepara o próximo commit'],
                ['Revert', 'desfaz sem reescrever'],
                ['Segredos', 'nunca no repositório'],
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
                ['Quais as três áreas do Git?', 'diretório de trabalho, staging e repositório'],
                ['O que é um branch?', 'um ponteiro para um commit'],
                ['Qual comando desfaz um commit já compartilhado com segurança?', '`git revert`'],
                [
                  'Para que serve o `.gitignore`?',
                  'manter fora do repositório o que não deve ser versionado',
                ],
                ['Onde ver o que mudou antes de commitar?', '`git status` e `git diff`'],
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
                'Próxima aula: **GitHub: repositório remoto, clone, push e fork**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
