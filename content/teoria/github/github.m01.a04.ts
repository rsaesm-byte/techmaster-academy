import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'github.m01.a04',
  resumo:
    'Issues, projetos e conflitos de merge: criação e organização de issues, labels, milestones, GitHub Projects, vínculo com PRs, como conflitos acontecem, marcadores de conflito, resolução manual, ferramentas e prevenção.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Planejar e juntar sem brigar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Duas partes tornam o trabalho em equipe organizado: **planejar** (o que precisa ser feito, por quem, em que ordem) e **integrar** (juntar o trabalho de várias pessoas sem perder nada). No GitHub, o planejamento acontece em **issues** e **projects**; a integração, em **merges**, onde às vezes surgem **conflitos** que precisam de uma decisão humana.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Planejar é o **quadro de tarefas da equipe**; resolver conflito é quando **duas pessoas editaram o mesmo parágrafo** de um documento e alguém precisa decidir qual versão (ou qual mistura) fica.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Recurso', 'Para quê'],
              linhas: [
                ['Issue', 'registrar um bug, tarefa ou ideia, com discussão'],
                ['Label (etiqueta)', 'classificar: bug, melhoria, documentação, urgente'],
                ['Milestone', 'agrupar issues em uma meta com data'],
                ['Assignee', 'quem é responsável'],
                ['Project', 'quadro (kanban) ou tabela para acompanhar o andamento'],
                ['Discussions', 'conversas abertas, perguntas, ideias'],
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
          titulo: 'Uma boa issue',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Elemento', 'Exemplo'],
              linhas: [
                [
                  'Título objetivo',
                  '"Relatório mensal não inclui chamados fechados no último dia"',
                ],
                ['Contexto', 'onde acontece e quem é afetado'],
                [
                  'Passos para reproduzir',
                  '1. Abrir o relatório de janeiro. 2. Conferir o dia 31...',
                ],
                ['Resultado esperado x obtido', 'deveria listar 12 chamados; lista 9'],
                ['Evidências', 'capturas de tela, mensagens de erro, versão'],
                ['Critérios de aceite', 'quando consideraremos resolvido?'],
              ],
              legenda:
                'A issue boa dispensa perguntas; a ruim ("não funciona") gera uma conversa de ida e volta.',
            },
          ],
        },
        {
          titulo: 'Como surge um conflito',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O Git consegue juntar mudanças automaticamente quando elas ocorrem em **partes diferentes** dos arquivos. Ele usa um **merge de três vias**: compara o **ancestral comum** com as duas versões. Se só um lado alterou um trecho, aquele lado vence. Se **os dois alteraram o mesmo trecho** de formas diferentes (ou um apagou o que o outro editou), o Git não sabe decidir e para, marcando o conflito.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                '        ancestral comum (B)\n         /             \\\n   sua versão (A)   versão deles (C)\n         \\             /\n          resultado = ?   se A e C mudaram a mesma linha -> CONFLITO',
              legenda: 'Merge de três vias: o ancestral comum permite distinguir quem mudou o quê.',
            },
          ],
        },
        {
          titulo: 'Os marcadores de conflito',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                '<<<<<<< HEAD\nTAXA_JUROS = 0.02\n=======\nTAXA_JUROS = 0.025\n>>>>>>> atualiza-juros',
              legenda:
                'Entre `<<<<<<<` e `=======` está a sua versão; entre `=======` e `>>>>>>>`, a do outro branch.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Parte', 'Significado'],
              linhas: [
                ['`<<<<<<< HEAD`', 'início da versão do branch em que você está'],
                ['`=======`', 'separador'],
                ['`>>>>>>> nome`', 'fim da versão que está sendo integrada'],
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
          titulo: 'Resolvendo um conflito, passo a passo',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Descubra os arquivos em conflito',
                  texto: '`git status` lista os "unmerged paths".',
                },
                { titulo: 'Abra cada arquivo', texto: 'Procure os marcadores `<<<<<<<`.' },
                {
                  titulo: 'Decida o resultado final',
                  texto:
                    'Fique com uma versão, com a outra ou combine; conversar com o colega ajuda.',
                },
                {
                  titulo: 'Apague os marcadores',
                  texto: 'Nada de `<<<<<<<`, `=======` ou `>>>>>>>` no arquivo final.',
                },
                {
                  titulo: 'Teste',
                  texto: 'Rode o projeto e os testes: o resultado combinado precisa funcionar.',
                },
                {
                  titulo: 'Conclua',
                  texto: '`git add arquivo` e `git commit` (ou `git rebase --continue`).',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'git switch minha-melhoria\ngit merge main                 # conflito em config.py\ngit status                     # both modified: config.py\n# editar config.py, remover marcadores, escolher o valor correto\ngit add config.py\ngit commit                     # conclui o merge\n# desistir e voltar ao estado anterior:\ngit merge --abort',
              legenda:
                'O `git merge --abort` desfaz a tentativa de merge, caso você queira recomeçar.',
            },
          ],
        },
        {
          titulo: 'Evitando conflitos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Hábito', 'Efeito'],
              linhas: [
                ['branches curtos, integrados em poucos dias', 'menos divergência'],
                [
                  '`git pull` frequente do `main`',
                  'você descobre conflitos cedo, quando são pequenos',
                ],
                ['PRs pequenos e focados', 'poucas linhas em disputa'],
                ['combinar quem mexe em quê', 'evita trabalho duplicado'],
                ['formatador automático no projeto', 'elimina conflitos de espaços e estilo'],
                ['dividir arquivos grandes', 'menos pessoas no mesmo arquivo'],
              ],
            },
          ],
        },
        {
          titulo: 'Vinculando issues, PRs e projetos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Escrever `Closes #42` ou `Fixes #42` na descrição de um PR **vincula** os dois: ao integrar o PR, a issue é fechada sozinha. No **GitHub Projects**, issues e PRs aparecem como cartões em colunas (A fazer, Em andamento, Em revisão, Concluído) e podem ser movidos automaticamente conforme o estado. Assim, o quadro **reflete a realidade** sem trabalho manual, e qualquer pessoa vê o andamento sem precisar perguntar.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Saber escrever issues claras e resolver conflitos com calma são marcas de quem trabalha bem em equipe. Em suporte e infraestrutura, o mesmo raciocínio vale para chamados: contexto, passos para reproduzir e critério de aceite. E o conflito de merge, que assusta no começo, vira rotina: é só um sinal de que duas pessoas trabalharam na mesma área, e a conversa entre elas costuma resolver mais do que a ferramenta.',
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
                '**Escolher sempre "a minha versão"** sem ler a outra: pode apagar uma correção importante de alguém.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Deixar marcadores no arquivo** e commitar: o código quebra ou, pior, vai para produção com `<<<<<<<` dentro.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Resolver sem testar:** o merge pode ficar sintaticamente correto e logicamente errado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Issues vagas ou duplicadas:** busque antes de abrir e descreva o suficiente.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Quadro desatualizado:** cartões esquecidos tiram a confiança no projeto.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Reformatar o arquivo inteiro** em um PR: mistura estilo com lógica e gera conflitos em massa.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Em caso de dúvida sobre o que o colega quis fazer, **pergunte a ele**. Conflito é problema de comunicação tanto quanto de código.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Duas pessoas alteraram a mesma função de cálculo de multa: uma corrigiu o arredondamento e a outra mudou a alíquota. O Git marcou conflito. Em vez de escolher um lado, a segunda pessoa chamou a primeira: combinaram as duas mudanças, escreveram um teste cobrindo os dois casos e só então concluíram o merge. Sem o teste, a versão combinada teria passado despercebida com um erro.',
            },
          ],
        },
        {
          titulo: 'Por dentro: reutilizar resoluções e ferramentas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O Git pode **lembrar** como você resolveu um conflito e reaplicar a decisão quando ele reaparecer (`git config rerere.enabled true`), útil em rebases longos. Editores como o VS Code mostram os conflitos em cores, com botões para "aceitar atual", "aceitar entrante" ou "aceitar ambos", e há ferramentas de três painéis (`git mergetool`) que exibem o ancestral e as duas versões lado a lado. Qualquer que seja a ferramenta, o passo mais importante continua sendo **entender a intenção** de cada mudança antes de decidir.',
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
                ['Issue', 'registro de tarefa ou bug com contexto'],
                ['Project', 'quadro de acompanhamento'],
                ['Closes #n', 'fecha a issue ao integrar o PR'],
                ['Conflito', 'mesmo trecho alterado nos dois lados'],
                ['Marcadores', '`<<<<<<<`, `=======`, `>>>>>>>`'],
                ['Prevenção', 'branches curtos e pull frequente'],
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
                  'O que é um conflito de merge?',
                  'duas mudanças diferentes no mesmo trecho que o Git não consegue juntar sozinho',
                ],
                ['Como abortar um merge com conflito?', '`git merge --abort`'],
                [
                  'O que fazer depois de editar o arquivo em conflito?',
                  'remover os marcadores, testar, `git add` e commitar',
                ],
                ['Como evitar conflitos?', 'integrar com frequência e manter PRs pequenos'],
                ['Como vincular um PR a uma issue?', 'escrevendo `Closes #n` na descrição'],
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
                'Próxima aula: **GitHub Actions: automação e integração contínua**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
