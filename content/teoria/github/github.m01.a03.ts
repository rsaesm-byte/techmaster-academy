import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'github.m01.a03',
  resumo:
    'Pull requests e revisão de código: abrir PR, descrição, revisores, comentários, aprovações, checks, estratégias de merge (merge commit, squash, rebase), proteção de branches, CODEOWNERS e etiqueta de revisão.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Pedir para integrar, com revisão',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **pull request** (PR) é um pedido para integrar as mudanças de um branch em outro (em geral, para o `main`). Ele reúne em um só lugar: as **diferenças** de código, a **discussão**, as **verificações automáticas** (testes, análise) e a **aprovação** de pessoas. É onde a qualidade do código é negociada antes de ele chegar à produção.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como **entregar um trabalho para conferência**: antes de ir para a gráfica (produção), outra pessoa lê, comenta, aponta erros, e só então o material é aprovado.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Branch de origem', texto: 'onde estão suas mudanças.' },
                { termo: 'Branch de destino', texto: 'para onde elas querem ir.' },
                { termo: 'Revisor', texto: 'pessoa que lê e aprova ou pede ajustes.' },
                { termo: 'Checks', texto: 'verificações automáticas anexas ao PR.' },
                { termo: 'Merge', texto: 'a integração final do PR no destino.' },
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
          titulo: 'O ciclo de um pull request',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Crie um branch e faça commits', texto: 'Uma mudança coerente por PR.' },
                { titulo: 'Envie o branch', texto: '`git push -u origin nome-do-branch`.' },
                {
                  titulo: 'Abra o PR',
                  texto: 'Título claro e descrição que explique o quê, o porquê e como testar.',
                },
                {
                  titulo: 'Receba a revisão',
                  texto: 'Responda os comentários e ajuste com novos commits.',
                },
                {
                  titulo: 'Aguarde os checks e a aprovação',
                  texto: 'Testes verdes e número mínimo de aprovações.',
                },
                { titulo: 'Faça o merge e apague o branch', texto: 'A mudança entra no `main`.' },
              ],
            },
          ],
        },
        {
          titulo: 'Estratégias de merge',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Estratégia', 'Resultado no histórico', 'Quando usar'],
              linhas: [
                [
                  'Merge commit',
                  'mantém todos os commits e cria um commit de junção',
                  'quando o histórico detalhado do branch importa',
                ],
                [
                  'Squash and merge',
                  'junta todos os commits do PR em **um**',
                  'histórico linear e limpo; muito comum',
                ],
                [
                  'Rebase and merge',
                  'reaplica os commits um a um, sem commit de junção',
                  'histórico linear mantendo commits individuais',
                ],
              ],
              legenda: 'Cada projeto define uma preferência; siga a do time.',
            },
          ],
        },
        {
          titulo: 'Proteções do branch principal',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Regra', 'Efeito'],
              linhas: [
                ['exigir pull request', 'ninguém dá push direto no `main`'],
                ['exigir aprovações', 'mínimo de revisores (ex.: 1 ou 2)'],
                ['exigir checks verdes', 'testes e linter precisam passar'],
                ['exigir branch atualizado', 'o PR deve estar em dia com o `main`'],
                ['bloquear push forçado', 'impede reescrever o histórico'],
                ['CODEOWNERS', 'áreas do código com revisores obrigatórios'],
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
          titulo: 'Uma boa descrição de PR',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Título: Valida CPF antes de gravar o cliente (#42)\n\n## O quê\nAdiciona validação do CPF no cadastro de clientes.\n\n## Por quê\nHoje o sistema aceita CPFs inválidos e gera duplicidades. Resolve #42.\n\n## Como testar\n1. Abrir o cadastro e informar CPF "111.111.111-11" -> deve mostrar erro.\n2. Informar um CPF válido -> deve gravar normalmente.\n3. Rodar `pytest tests/test_cpf.py`.\n\n## Observações\nNão altera clientes já cadastrados.',
              legenda:
                'Escrever "Resolve #42" fecha a issue automaticamente quando o PR é integrado.',
            },
          ],
        },
        {
          titulo: 'Comandos úteis com o GitHub CLI',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'gh pr create --title "Valida CPF" --body-file descricao.md\ngh pr list\ngh pr checkout 57          # baixa o PR de alguém para testar localmente\ngh pr review 57 --approve\ngh pr merge 57 --squash --delete-branch',
              legenda: 'O `gh` permite fazer o ciclo todo sem sair do terminal.',
            },
          ],
        },
        {
          titulo: 'Como revisar código com qualidade',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Olhe para...', 'Pergunte-se...'],
              linhas: [
                ['correção', 'faz o que o PR diz? há casos de borda?'],
                ['testes', 'cobrem a mudança? passam?'],
                ['legibilidade', 'outra pessoa entenderia isso em 6 meses?'],
                ['segurança', 'há segredos, entradas sem validação, permissões demais?'],
                ['desempenho', 'laços ou consultas desnecessárias?'],
                ['escopo', 'o PR faz uma coisa só?'],
              ],
              legenda:
                'Comente o **código**, não a pessoa. Prefira perguntas e sugestões a ordens.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Revisão por pares é uma das práticas que mais reduzem defeitos e **espalham conhecimento** na equipe: quem revisa aprende partes do sistema que não conhecia, e quem escreve recebe um olhar novo. Em muitas empresas, nenhum código chega à produção sem PR aprovado. Aprender a pedir e a dar revisão com educação, objetividade e rapidez é tão importante quanto escrever código, e é uma das habilidades que mais diferenciam profissionais juniores que crescem rápido.',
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
                '**PRs gigantes** (centenas de arquivos): ninguém revisa com atenção. Divida em partes menores.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Descrição vazia** ("ajustes"): o revisor não sabe o que procurar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Aprovar sem ler** só para "liberar": o objetivo da revisão se perde.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Revisão que vira briga de estilo:** use formatadores e linters automáticos para o que for padrão.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Merge com checks vermelhos** ou com conflitos mal resolvidos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Deixar o PR parado** semanas: o `main` evolui e o conflito cresce.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Quem escreveu não deve ser o único a aprovar.** O PR serve justamente para um segundo par de olhos.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Num PR para automatizar um relatório, a revisora notou que a senha do banco estava escrita no script. Pediu a troca por variável de ambiente e a rotação da senha, já que ela ficaria no histórico do Git. O autor ajustou, a CI passou e a mudança entrou. Um problema que poderia virar incidente de segurança foi resolvido em uma conversa de dez minutos, dentro do PR.',
            },
          ],
        },
        {
          titulo: 'Por dentro: PRs e integração contínua',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ao abrir um PR, a plataforma pode executar automaticamente um **workflow** (GitHub Actions) que instala dependências, roda testes, formatadores e análises de segurança, e publica o resultado como "check" no próprio PR. Combinado à proteção de branch, isso cria um **portão de qualidade**: o botão de merge só é liberado quando tudo passa e as pessoas certas aprovam. É assim que equipes pequenas mantêm o `main` sempre em condição de ser publicado, mesmo com várias pessoas contribuindo ao mesmo tempo.',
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
                ['PR', 'pedido de integração com revisão'],
                ['Descrição', 'o quê, por quê, como testar'],
                ['Checks', 'testes e análises automáticas'],
                ['Squash', 'junta os commits em um'],
                ['Branch protegido', 'exige PR, aprovação e checks'],
                ['Revisão', 'sobre o código, com respeito'],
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
                  'O que é um pull request?',
                  'um pedido de integração de um branch em outro, com revisão',
                ],
                ['O que faz o squash and merge?', 'junta todos os commits do PR em um só'],
                ['Como um PR fecha uma issue sozinho?', 'com "Resolves #n" na descrição'],
                ['Por que PRs pequenos?', 'são mais fáceis de revisar e menos arriscados'],
                [
                  'O que a proteção de branch garante?',
                  'que o código passe por PR, aprovação e checks',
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
                'Próxima aula: **Issues, projetos e conflitos de merge**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
