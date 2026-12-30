import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'fundamentos.m04.a04',
  resumo:
    'O Git guarda a história do seu projeto: commits, branches, merge e o fluxo com repositórios remotos. Aprenda os comandos essenciais e como se recuperar de erros.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Uma máquina do tempo para o código',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **Git** é um sistema de controle de versões: registra cada mudança do projeto, quem fez, quando e por quê. Permite voltar a qualquer ponto, trabalhar em várias ideias ao mesmo tempo (ramos) e colaborar sem sobrescrever o trabalho dos outros. Serviços como o GitHub hospedam repositórios Git na internet, mas o Git funciona também totalmente offline.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Um **commit** é uma fotografia completa do projeto, com mensagem, autor e data, ligada à anterior. A história é uma cadeia de commits.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Repositório',
                  texto: 'A pasta do projeto com toda a sua história (a pasta oculta .git).',
                },
                { termo: 'Commit', texto: 'Um ponto salvo na história.' },
                { termo: 'Branch (ramo)', texto: 'Uma linha independente de desenvolvimento.' },
                {
                  termo: 'Remote',
                  texto: 'Cópia do repositório em outro lugar (por exemplo, o GitHub).',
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
              tipo: 'tabela',
              cabecalho: ['Área', 'O que é', 'Como mover'],
              linhas: [
                ['Diretório de trabalho', 'os arquivos que você edita', 'você edita livremente'],
                [
                  'Área de preparação (staging)',
                  'o que entrará no próximo commit',
                  'git add arquivo',
                ],
                ['Repositório (histórico)', 'commits já registrados', 'git commit -m "mensagem"'],
              ],
              legenda: 'Você escolhe **quais** mudanças entram em cada commit usando o staging.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Pense em **fazer as malas**: edita (separa roupas), `add` (coloca na mala) e `commit` (fecha a mala e etiqueta).',
            },
          ],
        },
        {
          titulo: 'Comandos essenciais',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Comando', 'Para que serve'],
              linhas: [
                ['git init', 'cria um repositório novo'],
                ['git clone URL', 'copia um repositório remoto'],
                ['git status', 'mostra o que mudou e o que está preparado'],
                ['git add .', 'prepara todas as mudanças'],
                ['git commit -m "..."', 'registra o commit'],
                ['git log --oneline', 'mostra a história resumida'],
                ['git diff', 'mostra as mudanças ainda não preparadas'],
                ['git pull', 'traz e integra novidades do remoto'],
                ['git push', 'envia seus commits ao remoto'],
              ],
            },
          ],
        },
        {
          titulo: 'Branches e merge',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **branch** é só um ponteiro para um commit; criar é instantâneo e barato. Trabalhe em um branch por funcionalidade e **integre** (merge) de volta ao principal quando estiver pronto.',
            },
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'git switch -c nova-tela      # cria e entra no ramo "nova-tela"\n# ... edita arquivos ...\ngit add .\ngit commit -m "Adiciona tela de login"\ngit switch main              # volta ao ramo principal\ngit merge nova-tela          # traz as mudanças para o main',
              legenda:
                'Se as mesmas linhas foram alteradas nos dois lados, o Git pede que você resolva o conflito manualmente.',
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
          titulo: 'Fluxo de trabalho do dia a dia',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Atualize', texto: '`git pull` para começar com a versão mais recente.' },
                { titulo: 'Crie um ramo', texto: '`git switch -c minha-tarefa`.' },
                {
                  titulo: 'Trabalhe em pequenos commits',
                  texto: 'Cada commit deve fazer **uma coisa** e ter uma mensagem clara.',
                },
                {
                  titulo: 'Envie',
                  texto: '`git push -u origin minha-tarefa` publica o ramo no remoto.',
                },
                {
                  titulo: 'Abra um pull request',
                  texto: 'No GitHub, peça revisão e integração ao ramo principal.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Resolvendo um conflito',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando o Git não consegue juntar sozinho, ele marca o arquivo com as duas versões:',
            },
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                '<<<<<<< HEAD\ntitulo = "Meu curso"\n=======\ntitulo = "Curso de TI"\n>>>>>>> nova-tela',
              legenda:
                'Escolha a versão certa (ou combine as duas), apague as marcações, depois `git add` e `git commit`.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Conflitos são normais, não são erro. Commits pequenos e integração frequente os tornam raros e fáceis.',
            },
          ],
        },
        {
          titulo: 'Boas mensagens de commit',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Ruim', 'Boa'],
              linhas: [
                ['"ajustes"', '"Corrige o cálculo de desconto para pedidos acima de R$ 500"'],
                ['"mudanças"', '"Adiciona validação de e-mail no cadastro"'],
                ['"fix"', '"Corrige erro 500 ao enviar formulário vazio"'],
              ],
              legenda:
                'Escreva no imperativo, dizendo o que o commit faz e por quê, em uma linha curta.',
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
          titulo: 'Armadilhas e como sair delas',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Commitar segredos.** Senhas, tokens e chaves no repositório ficam na história **para sempre**, mesmo apagados depois. Use `.gitignore` e variáveis de ambiente; se vazou, troque a credencial imediatamente.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Commitar arquivos gerados** (node_modules, builds, arquivos de editor). Liste-os em `.gitignore`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Reescrever história já publicada.** Comandos como `git push --force` podem apagar o trabalho dos colegas. Evite em ramos compartilhados.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Antes de comandos destrutivos (`reset --hard`, `clean -fd`), rode `git status` e confirme o que será perdido; mudanças não commitadas não têm como voltar.',
            },
          ],
        },
        {
          titulo: 'Desfazendo coisas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Situação', 'Comando'],
              linhas: [
                ['Tirar um arquivo do staging', 'git restore --staged arquivo'],
                ['Descartar mudanças ainda não commitadas em um arquivo', 'git restore arquivo'],
                ['Corrigir a mensagem do último commit (ainda não enviado)', 'git commit --amend'],
                [
                  'Desfazer um commit já publicado, de forma segura',
                  'git revert <hash> (cria um novo commit que anula o anterior)',
                ],
                ['Ver onde você esteve (resgate)', 'git reflog'],
              ],
              legenda:
                '`revert` é seguro para histórias compartilhadas; `reset` reescreve a história e deve ser usado só em trabalho local.',
            },
          ],
        },
        {
          titulo: 'Guardando trabalho inacabado: stash e tags',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Precisa trocar de ramo no meio de uma edição? `git stash` guarda as mudanças em uma gaveta temporária e deixa a pasta limpa; `git stash pop` as traz de volta. Para marcar versões importantes (por exemplo, uma entrega), use **tags**: `git tag v1.0.0` dá um nome fixo àquele commit, fácil de encontrar depois.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Comando', 'Efeito'],
              linhas: [
                ['git stash', 'guarda as mudanças atuais e limpa a pasta'],
                ['git stash pop', 'recupera as mudanças guardadas'],
                ['git tag v1.0.0', 'marca o commit atual com um nome de versão'],
                ['git blame arquivo', 'mostra quem alterou cada linha e quando'],
              ],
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
                ['Commit', 'fotografia do projeto, com mensagem'],
                ['Staging', 'escolhe o que entra no commit'],
                ['Branch', 'linha independente e barata'],
                ['Merge', 'junta ramos; pode gerar conflito'],
                ['Remoto', 'push envia, pull traz'],
                ['.gitignore', 'o que o Git deve ignorar'],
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
                ['Qual a diferença entre add e commit?', 'add prepara; commit registra'],
                ['Como criar e entrar em um ramo?', 'git switch -c nome'],
                ['O que é um pull request?', 'pedido de revisão e integração no GitHub'],
                ['Como desfazer um commit já enviado com segurança?', 'git revert'],
                [
                  'Posso apagar uma senha commitada com um novo commit?',
                  'não, continua na história; troque a senha',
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
                'Faça os exercícios e o laboratório de Git.',
                'Última aula de Fundamentos: **bancos de dados e SQL**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
