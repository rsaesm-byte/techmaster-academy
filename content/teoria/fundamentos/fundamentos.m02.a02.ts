import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'fundamentos.m02.a02',
  resumo:
    'Quem pode ler, alterar ou executar cada arquivo? Entenda dono, grupo e outros, a notação rwx, os números do chmod e o princípio do menor privilégio.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Controle de acesso',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em um computador usado por várias pessoas e por vários serviços, nem todos devem poder tudo. As **permissões** definem, para cada arquivo e pasta, quem pode **ler**, **escrever** (alterar) e **executar**. Elas protegem dados pessoais, arquivos do sistema e impedem que um erro (ou um programa malicioso) estrague o que não deveria.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Princípio do **menor privilégio**: cada pessoa ou programa recebe só o acesso de que precisa para a tarefa, e nada além disso.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Dono', texto: 'Quem criou ou é responsável pelo arquivo.' },
                {
                  termo: 'Grupo',
                  texto:
                    'Conjunto de usuários que compartilham um acesso (ex.: equipe de suporte).',
                },
                { termo: 'Outros', texto: 'Todos os demais usuários do sistema.' },
                {
                  termo: 'root / administrador',
                  texto: 'Conta com poder total; deve ser usada com muito cuidado.',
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
          titulo: 'Três públicos, três permissões',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'No modelo clássico do Linux e do macOS, cada arquivo tem permissões para três públicos (dono, grupo e outros), e cada público pode ter três direitos:',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Letra', 'Nome', 'Em um arquivo', 'Em uma pasta'],
              linhas: [
                ['r', 'read (ler)', 'ver o conteúdo', 'listar o que há dentro'],
                [
                  'w',
                  'write (escrever)',
                  'alterar ou apagar o conteúdo',
                  'criar, renomear e apagar itens',
                ],
                [
                  'x',
                  'execute (executar)',
                  'rodar como programa',
                  'entrar na pasta (acessar o que há nela)',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Em pastas, o "x" é o direito de **atravessar**. Sem ele, mesmo com "r", você até lista os nomes, mas não consegue abrir nada.',
            },
          ],
        },
        {
          titulo: 'Lendo a notação do ls -l',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                '-rwxr-xr--  1 ana  equipe  1200  jan 10  script.sh\n│└┬┘└┬┘└┬┘\n│ │  │  └── outros: r-- (só ler)\n│ │  └───── grupo:  r-x (ler e executar)\n│ └──────── dono:   rwx (tudo)\n└────────── tipo: - arquivo, d pasta',
              legenda: 'Dez caracteres: o tipo e depois três blocos de três.',
            },
            {
              tipo: 'texto',
              texto:
                'O primeiro caractere indica o tipo (`-` arquivo comum, `d` diretório). Depois vêm os três blocos: dono, grupo, outros. Um traço no lugar da letra significa "sem esse direito".',
            },
          ],
        },
        {
          titulo: 'Notação octal (os números do chmod)',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada direito vale um número: **r = 4**, **w = 2**, **x = 1**. Some os que o público tem e escreva um dígito por público (dono, grupo, outros).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Soma', 'Significa', 'Exemplo'],
              linhas: [
                ['7', '4 + 2 + 1', 'rwx (tudo)'],
                ['6', '4 + 2', 'rw- (ler e escrever)'],
                ['5', '4 + 1', 'r-x (ler e executar)'],
                ['4', '4', 'r-- (só ler)'],
                ['0', 'nada', '--- (sem acesso)'],
              ],
            },
            {
              tipo: 'tabela',
              cabecalho: ['Modo', 'Leitura', 'Uso típico'],
              linhas: [
                ['755', 'dono tudo; grupo e outros ler e executar', 'programas e pastas públicas'],
                ['644', 'dono lê e escreve; os demais só leem', 'arquivos comuns'],
                ['600', 'só o dono lê e escreve', 'arquivos privados (chaves, senhas)'],
                ['700', 'só o dono acessa', 'pasta privada'],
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
          titulo: 'Mudando permissões',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'chmod 755 script.sh        # dono: rwx; grupo e outros: r-x\nchmod 600 chave.txt        # só o dono lê e escreve\nchmod u+x script.sh        # liga o "x" para o dono (u = user)\nchmod go-w arquivo.txt     # tira o "w" do grupo e dos outros\nchown ana:equipe arquivo   # troca dono e grupo (exige privilégio)',
              legenda: 'Forma numérica (755) e forma simbólica (u+x, go-w).',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Um script baixado não roda porque falta o "x". Solução: `chmod u+x script.sh` e depois `./script.sh`. Dar "x" só ao dono já basta para o seu uso.',
            },
          ],
        },
        {
          titulo: 'Resolvendo um caso',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Problema',
                  texto: 'Ana quer que a equipe leia o relatório, mas só ela possa alterá-lo.',
                },
                {
                  titulo: 'Escolha',
                  texto:
                    'Dono (Ana): ler e escrever = 6. Grupo (equipe): só ler = 4. Outros: nada = 0.',
                },
                {
                  titulo: 'Comando',
                  texto: '`chmod 640 relatorio.txt` e `chown ana:equipe relatorio.txt`.',
                },
                {
                  titulo: 'Conferência',
                  texto: '`ls -l relatorio.txt` deve mostrar `-rw-r-----`.',
                },
              ],
            },
            {
              tipo: 'texto',
              texto:
                'No Windows o conceito é o mesmo, com outro formato: as **ACLs** (listas de controle de acesso) definem quem tem Leitura, Modificação ou Controle total. Os direitos aparecem na aba "Segurança" das propriedades do arquivo.',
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
          titulo: 'Erros que viram brechas',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**chmod 777 "para resolver".** Dar tudo a todos faz o erro de permissão sumir, mas qualquer usuário (ou programa invasor) passa a poder alterar e executar o arquivo. Descubra qual direito falta e conceda só ele.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Trabalhar sempre como administrador.** Um comando digitado errado com privilégio total pode apagar o sistema. Use conta comum e eleve o privilégio só quando necessário (sudo, executar como administrador).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Deixar chaves e senhas legíveis por todos.** Arquivos com segredos devem ser 600; muitas ferramentas se recusam a usar chaves com permissão aberta.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Permissões protegem contra outros usuários, não contra quem tem acesso físico ao disco ou é administrador. Para isso, existem criptografia de disco e controles adicionais.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Comece restritivo (600/700) e abra só o necessário.',
                'Use **grupos** para compartilhar, em vez de liberar para "outros".',
                'Revise periodicamente quem tem acesso a pastas sensíveis.',
                'Registre (log) tentativas de acesso negado: elas contam histórias importantes.',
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
                ['r, w, x', 'ler (4), escrever (2), executar (1)'],
                ['Três públicos', 'dono, grupo, outros'],
                ['755', 'rwxr-xr-x'],
                ['644', 'rw-r--r--'],
                ['600', 'rw-------'],
                ['Pasta e x', 'sem x não entra na pasta'],
                ['Menor privilégio', 'só o acesso necessário'],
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
                ['Quanto vale rwx em número?', '7'],
                ['O que significa 640?', 'dono lê e escreve; grupo lê; outros nada'],
                ['Como dar permissão de execução só ao dono?', 'chmod u+x arquivo'],
                ['Por que evitar chmod 777?', 'qualquer um poderia alterar e executar'],
                ['O que é uma ACL?', 'lista de controle de acesso (modelo do Windows)'],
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
                'Faça os exercícios e o laboratório de permissões.',
                'Próxima aula: **redes, IP e sub-redes**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
