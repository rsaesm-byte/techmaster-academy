import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'engsoft.m01.a02',
  resumo:
    'Versionamento com Git: repositório, commit, branch, merge, rebase, remoto (GitHub), pull request, fluxo de trabalho, .gitignore, resolução de conflitos, boas mensagens de commit e como desfazer erros.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'A máquina do tempo do código',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **Git** é um sistema de **controle de versões**: guarda o histórico completo de um projeto, permite voltar a qualquer momento, trabalhar em várias ideias em paralelo e juntar o trabalho de várias pessoas sem sobrescrever o de ninguém. É distribuído: cada pessoa tem uma cópia completa do histórico. O **GitHub**, o GitLab e o Azure DevOps são serviços que hospedam repositórios Git e acrescentam colaboração (revisão, tarefas, automação).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em um **documento com "histórico de versões" muito poderoso**: cada commit é uma fotografia nomeada do projeto inteiro; os branches são **linhas do tempo alternativas** em que você experimenta sem risco; o merge junta as linhas de volta.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Repositório', texto: 'Pasta do projeto com o histórico (`.git`).' },
                { termo: 'Commit', texto: 'Fotografia do projeto com mensagem, autor e data.' },
                { termo: 'Branch', texto: 'Linha de desenvolvimento independente.' },
                { termo: 'Merge', texto: 'Juntar um branch em outro.' },
                {
                  termo: 'Remoto (origin)',
                  texto: 'Cópia do repositório em um servidor (GitHub).',
                },
                {
                  termo: 'Pull request',
                  texto: 'Pedido para juntar o seu branch, com revisão dos colegas.',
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
              cabecalho: ['Área', 'O que é', 'Comando para mover'],
              linhas: [
                ['Diretório de trabalho', 'os arquivos que você edita', '-'],
                [
                  'Área de preparação (*staging*)',
                  'o que entrará no próximo commit',
                  '`git add arquivo`',
                ],
                ['Repositório local', 'o histórico de commits', '`git commit -m "mensagem"`'],
                ['Repositório remoto', 'a cópia no servidor', '`git push` / `git pull`'],
              ],
              legenda:
                'Pensar em três etapas (editar → preparar → registrar) esclarece quase tudo.',
            },
          ],
        },
        {
          titulo: 'Comandos do dia a dia',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'git clone https://github.com/usuario/projeto.git   # copia o repositório\ngit status                    # o que mudou?\ngit switch -c corrige-login   # cria e entra em um branch novo\ngit add src/login.py          # prepara o arquivo\ngit commit -m "Corrige validação de senha vazia"\ngit push -u origin corrige-login   # envia o branch ao GitHub\ngit pull                      # traz as novidades do remoto\ngit log --oneline --graph     # histórico resumido',
              legenda: 'Depois do `push`, abre-se um *pull request* no GitHub para revisão.',
            },
          ],
        },
        {
          titulo: 'Branches, merge e rebase',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Operação', 'O que faz', 'Quando usar'],
              linhas: [
                [
                  '`merge`',
                  'junta dois branches, criando um commit de junção',
                  'integrar uma funcionalidade pronta; preserva o histórico real',
                ],
                [
                  '`rebase`',
                  'reaplica seus commits sobre a ponta de outro branch',
                  'atualizar seu branch com um histórico linear; **nunca em branches já compartilhados**',
                ],
                [
                  '`cherry-pick`',
                  'copia um commit específico',
                  'levar uma correção a outro branch',
                ],
                ['`stash`', 'guarda alterações pela metade', 'trocar de tarefa sem commitar'],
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
          titulo: 'Fluxo de trabalho com pull request',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Atualize o principal', texto: '`git switch main` e `git pull`.' },
                {
                  titulo: 'Crie um branch para a tarefa',
                  texto: '`git switch -c feature/relatorio-mensal`.',
                },
                { titulo: 'Faça commits pequenos e claros', texto: 'Cada commit, uma ideia.' },
                {
                  titulo: 'Envie e abra o pull request',
                  texto: '`git push -u origin ...` e abra o PR no GitHub.',
                },
                {
                  titulo: 'Revisão e correções',
                  texto: 'Colegas comentam; você ajusta e envia novos commits.',
                },
                { titulo: 'Merge e limpeza', texto: 'Após aprovado, junte e apague o branch.' },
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
                'Se duas pessoas alteram **as mesmas linhas**, o Git não decide por você: marca o trecho em conflito.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                '<<<<<<< HEAD\ntimeout = 30          # sua versão\n=======\ntimeout = 60          # versão que veio do outro branch\n>>>>>>> corrige-login',
              legenda:
                'Escolha o valor correto (ou combine), apague as marcas, depois `git add arquivo` e `git commit` (ou `git rebase --continue`).',
            },
          ],
        },
        {
          titulo: 'Boas mensagens de commit',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Ruim', 'Bom'],
              linhas: [
                ['"ajustes"', '"Corrige cálculo de horas extras no fechamento"'],
                ['"mudei umas coisas"', '"Separa validação de CPF em módulo próprio"'],
                ['"fix"', '"Evita erro quando a planilha não tem a aba Resumo"'],
              ],
              legenda:
                'Primeira linha curta (até ~50 caracteres), no imperativo, dizendo **o que e por quê**. Um bom histórico é documentação gratuita.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Mesmo para scripts de suporte e automações, versionar com Git vale: você sabe o que mudou, quem mudou e por quê, e consegue voltar a uma versão que funcionava quando uma alteração quebra algo. Em equipes, o pull request é o lugar de revisão, em que você aprende lendo o código dos colegas e tem o seu revisado. É também parte quase obrigatória de qualquer processo seletivo de TI: ter repositórios públicos organizados é um excelente portfólio.',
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
                '**Commitar segredos** (senhas, tokens, chaves, `.env`): ficam no histórico para sempre. Use `.gitignore` e variáveis de ambiente; se vazou, **revogue a credencial** imediatamente.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`git push --force` em branch compartilhado:** apaga o trabalho dos colegas. Use `--force-with-lease` e só em branch seu.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Commits gigantes** com dezenas de arquivos misturados: difíceis de revisar e de desfazer.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Trabalhar direto no `main`:** sem revisão e sem chance de reverter com facilidade.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Commitar arquivos gerados** (`node_modules`, `dist`, `.venv`, binários grandes).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**`git reset --hard` e `git clean -fd`** descartam trabalho não commitado sem volta. Confira com `git status` antes.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma automação de relatórios parou de funcionar depois de uma "pequena alteração" feita na véspera. Com o histórico, `git log --oneline` mostra os últimos commits e `git diff HEAD~1` revela exatamente a linha modificada. Com `git revert` (que cria um commit novo desfazendo o anterior, sem apagar histórico), o sistema volta a funcionar em um minuto, e a alteração é refeita com calma em outro branch. Sem versionamento, a mesma situação exigiria adivinhar o que mudou.',
            },
          ],
        },
        {
          titulo: 'Por dentro: como o Git guarda tudo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O Git é, no fundo, um banco de **objetos endereçados por conteúdo**: cada arquivo (*blob*), pasta (*tree*) e commit é identificado por um **hash SHA** calculado a partir do conteúdo. O commit aponta para uma árvore (a fotografia) e para o(s) commit(s) pai(s), formando um **grafo**. Um branch é apenas um **ponteiro** com nome para um commit, e por isso criar branches custa quase nada. É também por isso que alterar um commit antigo (`rebase`, `amend`) na verdade **cria commits novos**, e o histórico antigo continua acessível por um tempo no `git reflog`, que serve de rede de segurança.',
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
                ['Commit', 'fotografia do projeto'],
                ['Branch', 'linha de trabalho; ponteiro barato'],
                ['Fluxo', 'branch → commits → push → pull request → merge'],
                ['Conflito', 'resolva, `add` e `commit`'],
                ['Segredos', 'nunca no repositório'],
                ['Desfazer', '`revert` é seguro; `reset --hard` descarta'],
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
                ['O que é um commit?', 'uma fotografia nomeada do estado do projeto'],
                ['Para que serve um pull request?', 'propor e revisar mudanças antes de juntá-las'],
                [
                  'Por que evitar force push em branch compartilhado?',
                  'pode apagar o trabalho dos colegas',
                ],
                [
                  'O que fazer se uma senha foi commitada?',
                  'revogar a credencial, não apenas apagar o arquivo',
                ],
                [
                  'Qual a diferença entre revert e reset?',
                  'revert cria um commit que desfaz; reset move o histórico',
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
                'Próxima aula: **Testes automatizados**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
