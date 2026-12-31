import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'github.m01.a02',
  resumo:
    'GitHub e repositório remoto: origin, clone, fetch, pull, push, upstream, fork, autenticação por token e SSH, README e licença, estratégias de sincronização e solução de erros comuns de push.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Sua cópia e a cópia da nuvem',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **GitHub** é uma plataforma que hospeda repositórios Git na nuvem e acrescenta recursos de colaboração: pull requests, issues, revisão de código, automação e páginas web. O repositório hospedado é o **remoto** (`remote`); o que está no seu computador é o **local**. Os dois se comunicam por comandos de sincronização.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como um **documento compartilhado com rascunho local**: você trabalha na sua cópia, no seu ritmo, e envia as mudanças quando estiverem prontas; e baixa as dos colegas para não trabalhar em uma versão velha.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Comando', 'Direção', 'O que faz'],
              linhas: [
                [
                  '`git clone URL`',
                  'nuvem → máquina',
                  'baixa uma cópia completa e configura o remoto `origin`',
                ],
                ['`git fetch`', 'nuvem → máquina', 'baixa novidades **sem** alterar seus arquivos'],
                ['`git pull`', 'nuvem → máquina', '`fetch` + integração no branch atual'],
                ['`git push`', 'máquina → nuvem', 'envia seus commits'],
                ['`git remote -v`', '—', 'lista os remotos configurados'],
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
          titulo: 'Remotos e branches de rastreamento',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O nome `origin` é o apelido padrão do repositório de onde você clonou. Cada branch local pode "rastrear" um branch remoto (por exemplo, `main` rastreia `origin/main`). O Git mostra se você está **à frente** (tem commits para enviar), **atrás** (há commits para baixar) ou **divergente** (os dois).',
            },
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'git clone https://github.com/usuario/projeto.git\ncd projeto\ngit remote -v                        # origin  (fetch) e (push)\ngit switch -c minha-melhoria\ngit push -u origin minha-melhoria    # -u: passa a rastrear o branch remoto\ngit status                           # "Your branch is up to date with origin/minha-melhoria"',
              legenda: 'O `-u` na primeira vez permite usar apenas `git push` e `git pull` depois.',
            },
          ],
        },
        {
          titulo: 'Fork: sua cópia de um projeto alheio',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em projetos dos quais você não é colaborador, não é possível enviar commits diretamente. O **fork** cria uma **cópia do repositório na sua conta**; você clona essa cópia, trabalha e abre um **pull request** para o projeto original. É o modelo de colaboração do código aberto.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'projeto-original (upstream) --fork--> sua-conta/projeto (origin)\n                                          |  clone\n                                          v\n                                     seu computador\n seu push vai para origin; o pull request leva suas mudanças ao upstream',
              legenda: 'Dois remotos: `origin` (seu fork) e `upstream` (o projeto original).',
            },
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'git remote add upstream https://github.com/original/projeto.git\ngit fetch upstream\ngit merge upstream/main     # atualiza seu branch com as novidades do original',
              legenda: 'Mantenha seu fork atualizado para evitar conflitos grandes.',
            },
          ],
        },
        {
          titulo: 'Autenticação',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Método', 'Como funciona', 'Observação'],
              linhas: [
                [
                  'HTTPS + token de acesso pessoal',
                  'o token substitui a senha',
                  'use escopos mínimos e validade curta',
                ],
                ['SSH', 'par de chaves pública e privada', 'a privada nunca sai da sua máquina'],
                [
                  'GitHub CLI (`gh auth login`)',
                  'fluxo guiado de login',
                  'prático para o dia a dia',
                ],
                [
                  'Gerenciador de credenciais',
                  'guarda o token com segurança',
                  'evita digitar sempre',
                ],
              ],
              legenda:
                'O GitHub não aceita mais **senha da conta** para operações Git: é preciso token ou chave SSH.',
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
          titulo: 'Publicando um projeto novo',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Crie o repositório no GitHub',
                  texto: 'Sem README, se já tiver um local; escolha público ou privado.',
                },
                { titulo: 'Ligue o local ao remoto', texto: '`git remote add origin URL`.' },
                {
                  titulo: 'Renomeie o branch principal, se preciso',
                  texto: '`git branch -M main`.',
                },
                { titulo: 'Envie', texto: '`git push -u origin main`.' },
                {
                  titulo: 'Confira no navegador',
                  texto: 'O código, o histórico e o README devem aparecer.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'git init\ngit add .\ngit commit -m "Primeira versão do projeto"\ngit branch -M main\ngit remote add origin git@github.com:usuario/projeto.git\ngit push -u origin main',
              legenda:
                'Se usar HTTPS, a URL começa com `https://`; com SSH, com `git@github.com:`.',
            },
          ],
        },
        {
          titulo: 'O ritmo seguro de colaboração',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Antes de...', 'Faça...', 'Por quê'],
              linhas: [
                ['começar a trabalhar', '`git pull`', 'partir da versão mais recente'],
                ['enviar', '`git status` e `git diff --staged`', 'revisar o que vai sair'],
                [
                  'dar push',
                  '`git pull --rebase` (ou `pull` e resolver)',
                  'evitar rejeição por histórico divergente',
                ],
                ['apagar algo local', 'conferir se já foi enviado', 'não perder trabalho'],
              ],
              legenda:
                'Se o `push` for **rejeitado** (non-fast-forward), alguém enviou antes: baixe, integre e envie de novo. Não force.',
            },
          ],
        },
        {
          titulo: 'Arquivos que fazem um repositório profissional',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Arquivo', 'Para quê'],
              linhas: [
                ['`README.md`', 'o que é, como instalar e usar'],
                ['`LICENSE`', 'o que os outros podem fazer com o código'],
                ['`.gitignore`', 'o que não versionar'],
                ['`CONTRIBUTING.md`', 'como colaborar'],
                ['`.github/`', 'modelos de issues e PRs, workflows'],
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
                'O GitHub (assim como GitLab e Azure DevOps) é a "casa" do código na maior parte das empresas e o seu **portfólio público** fora delas. Um perfil com projetos documentados, commits regulares e pull requests em projetos abertos é uma carta de apresentação forte para vagas de dados, desenvolvimento e automação. E, dentro da empresa, repositórios de scripts e documentação evitam o conhecimento "preso na máquina de uma pessoa".',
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
                '**Subir segredos para um repositório público** (tokens, senhas, `.env`): bots varrem o GitHub e os usam em minutos. Revogue a credencial imediatamente.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`git push --force`** em branch compartilhado: apaga commits de outras pessoas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer o `pull`** e trabalhar sobre versão velha, gerando conflitos desnecessários.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Repositório público por engano** com dados de clientes ou da empresa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Misturar contas** (pessoal e de trabalho) e commitar com o e-mail errado: configure `user.name` e `user.email` por repositório quando necessário.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Arquivos grandes** (acima de 100 MB) são recusados; evite versionar vídeos, bancos e dados brutos (existe o Git LFS para casos específicos).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Código da empresa não vai para a conta pessoal.** Siga a política da organização para onde guardar o código e os dados.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Dois colegas editavam o mesmo script. A primeira enviou o `push` sem problemas. O segundo recebeu "rejected: fetch first". Em vez de forçar, rodou `git pull --rebase`, o Git reaplicou os commits dele sobre os da colega, e o `push` seguinte passou. Foi um minuto, sem perda de trabalho. Quem força o push nessa situação apaga o trabalho da outra pessoa.',
            },
          ],
        },
        {
          titulo: 'Por dentro: fetch x pull',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O `git fetch` só atualiza as cópias locais dos branches remotos (`origin/main`), sem tocar nos seus arquivos: é seguro e permite **olhar antes de integrar** (`git log main..origin/main` mostra o que chegou). O `git pull` é um `fetch` seguido de `merge` (ou de `rebase`, com `--rebase`). Muitos profissionais preferem fazer os dois passos separados quando o projeto é movimentado, para decidir como integrar. Você também pode configurar o comportamento padrão com `git config pull.rebase true`.',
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
                ['Remoto', 'repositório na nuvem (origin)'],
                ['Clone', 'baixa tudo e configura origin'],
                ['Fetch', 'baixa sem integrar'],
                ['Pull', 'fetch + integrar'],
                ['Fork', 'sua cópia de projeto alheio'],
                ['Token / SSH', 'credenciais no lugar da senha'],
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
                  'Qual a diferença entre fetch e pull?',
                  'o fetch só baixa; o pull baixa e integra',
                ],
                ['Para que serve o fork?', 'criar sua cópia de um projeto para propor mudanças'],
                [
                  'O que fazer se o push for rejeitado?',
                  'baixar e integrar as mudanças e enviar de novo',
                ],
                [
                  'Por que não usar `push --force` em branch compartilhado?',
                  'pode apagar commits de outras pessoas',
                ],
                ['Como autenticar no GitHub?', 'token de acesso, chave SSH ou GitHub CLI'],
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
                'Próxima aula: **Pull requests e revisão de código**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
