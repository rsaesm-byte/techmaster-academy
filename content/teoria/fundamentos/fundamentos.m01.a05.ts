import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'fundamentos.m01.a05',
  resumo:
    'Como os arquivos são organizados em pastas e como dar ordens ao computador por texto: caminhos, comandos essenciais, redirecionamento e cuidados para não apagar o que não deve.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Por que aprender o terminal',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A interface gráfica é ótima para o dia a dia, mas o **terminal** (também chamado de linha de comando, shell ou console) é mais rápido para tarefas repetidas, funciona em servidores sem tela, permite **automatizar** e é a ferramenta natural de quem trabalha com infraestrutura, desenvolvimento e suporte.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Terminal é só conversa por texto: você digita um comando, o sistema executa e responde. Qualquer coisa que o mouse faz, o terminal também faz, e muita coisa que o mouse não faz.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Shell',
                  texto: 'O programa que interpreta o que você digita (Bash, PowerShell...).',
                },
                { termo: 'Caminho (path)', texto: 'O endereço de um arquivo ou pasta.' },
                {
                  termo: 'Argumento e opção',
                  texto: 'O que você passa ao comando para ele saber o que fazer.',
                },
                { termo: 'Pipe', texto: 'Liga a saída de um comando à entrada do próximo.' },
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
          titulo: 'Sistema de arquivos em árvore',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Arquivos ficam dentro de **pastas** (diretórios), que ficam dentro de outras pastas, formando uma árvore com uma raiz. No Linux e no macOS, a raiz é **/**; no Windows, cada unidade tem a sua (por exemplo, C:\\).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo de caminho', 'Exemplo', 'Quando usar'],
              linhas: [
                [
                  'Absoluto',
                  '/home/ana/docs/nota.txt',
                  'começa na raiz; funciona de qualquer lugar',
                ],
                ['Relativo', 'docs/nota.txt', 'parte da pasta atual; mais curto'],
                ['Pasta atual', '.', 'referência a "aqui"'],
                ['Pasta acima', '..', 'sobe um nível'],
              ],
              legenda: 'Dois símbolos mágicos: ponto é "aqui" e ponto-ponto é "um nível acima".',
            },
          ],
        },
        {
          titulo: 'Comandos essenciais (Linux/macOS e PowerShell)',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['O que faz', 'Bash', 'PowerShell'],
              linhas: [
                ['Mostra a pasta atual', 'pwd', 'Get-Location'],
                ['Lista arquivos', 'ls -l', 'Get-ChildItem'],
                ['Entra em uma pasta', 'cd pasta', 'Set-Location pasta'],
                ['Cria pasta', 'mkdir pasta', 'New-Item -ItemType Directory pasta'],
                ['Copia', 'cp origem destino', 'Copy-Item origem destino'],
                ['Move ou renomeia', 'mv origem destino', 'Move-Item origem destino'],
                ['Mostra o conteúdo', 'cat arquivo', 'Get-Content arquivo'],
                ['Apaga arquivo', 'rm arquivo', 'Remove-Item arquivo'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Use a tecla **Tab** para completar nomes e as setas para cima e para baixo para repetir comandos antigos. Economiza digitação e evita erros de grafia.',
            },
          ],
        },
        {
          titulo: 'Combinando comandos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O poder do terminal está em **combinar** comandos. O **pipe** (|) manda a saída de um para a entrada do outro; o **redirecionamento** (> e >>) guarda a saída em um arquivo, sobrescrevendo (>) ou acrescentando (>>).',
            },
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'ls -l | grep ".txt"      # lista os arquivos e filtra só os que têm .txt\necho "olá" > saudacao.txt  # cria (ou sobrescreve) o arquivo com o texto\necho "tchau" >> saudacao.txt # acrescenta uma linha ao final\ncat saudacao.txt            # mostra: olá e tchau',
              legenda: 'Cada comando faz uma coisa simples; juntos, resolvem tarefas grandes.',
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
          titulo: 'Roteiro: organizar uma pasta de estudos',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Descubra onde está',
                  texto: 'Rode `pwd` para ver a pasta atual e `ls` para ver o conteúdo.',
                },
                {
                  titulo: 'Crie a estrutura',
                  texto:
                    '`mkdir estudos` e depois `cd estudos` para entrar nela; `mkdir fundamentos` cria uma subpasta.',
                },
                {
                  titulo: 'Crie um arquivo de notas',
                  texto:
                    '`echo "Bits e bytes" > fundamentos/notas.txt` cria o arquivo com a primeira linha.',
                },
                {
                  titulo: 'Confira',
                  texto:
                    '`cat fundamentos/notas.txt` mostra o conteúdo; `ls -l fundamentos` mostra tamanho e data.',
                },
                {
                  titulo: 'Copie e renomeie',
                  texto:
                    '`cp fundamentos/notas.txt fundamentos/notas-backup.txt` faz uma cópia; `mv` renomeia ou move.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Procurando e contando',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'grep "bit" notas.txt          # linhas que contêm "bit"\ngrep -i "BIT" notas.txt       # ignora maiúsculas e minúsculas\nwc -l notas.txt               # conta as linhas\nls -l | wc -l                 # conta quantos itens há na pasta',
              legenda: 'grep procura texto; wc conta linhas, palavras ou bytes.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Para descobrir quais arquivos .log mencionam "erro": `grep -l "erro" *.log`. O asterisco (*) é um curinga que representa qualquer nome.',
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
          titulo: 'Perigos reais',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Apagar sem lixeira.** `rm` e `Remove-Item` apagam de vez; não existe "desfazer". Antes de apagar vários arquivos, rode primeiro `ls` com o mesmo filtro para ver o que será atingido.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Espaços em nomes.** Um nome como "minhas notas.txt" precisa de aspas: `cat "minhas notas.txt"`. Sem aspas, o shell entende dois arquivos diferentes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Sobrescrever sem querer com >.** Um único > substitui o arquivo inteiro. Para acrescentar, use >>.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Cuidado com comandos copiados da internet sem entender. Leia, descubra o que cada parte faz e teste primeiro em uma pasta de treino. Comandos com privilégios administrativos exigem ainda mais atenção.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Confira a pasta atual (`pwd`) antes de apagar ou mover algo.',
                'Prefira nomes sem espaços e sem acentos em pastas de projeto (use-hifens ou_sublinhado).',
                'Use a ajuda embutida: `man comando` (Linux/macOS) ou `Get-Help comando` (PowerShell).',
                'Mantenha um **histórico** de comandos que deram certo em um arquivo de notas pessoal.',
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
                ['Caminho absoluto', 'começa na raiz (/ ou C:\\)'],
                ['Caminho relativo', 'parte da pasta atual'],
                ['.  e  ..', 'aqui e um nível acima'],
                ['ls, cd, pwd, mkdir', 'listar, entrar, onde estou, criar pasta'],
                ['cp, mv, rm', 'copiar, mover/renomear, apagar'],
                ['|', 'pipe: saída de um vira entrada do outro'],
                ['> e >>', 'gravar (sobrescreve) e acrescentar'],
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
                ['Qual comando mostra a pasta atual?', 'pwd (Bash) ou Get-Location'],
                ['Como subir uma pasta?', 'cd ..'],
                ['Qual a diferença entre > e >>?', '> sobrescreve; >> acrescenta'],
                ['O que faz o grep?', 'procura texto nas linhas'],
                ['O rm manda para a lixeira?', 'não, apaga de vez'],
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
                'Faça os exercícios e o laboratório do terminal.',
                'Segundo módulo: **sistema operacional e processos**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
