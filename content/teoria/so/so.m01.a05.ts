import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'so.m01.a05',
  resumo:
    'Sistemas de arquivos: arquivos e diretórios, metadados, NTFS, ext4, FAT32/exFAT, alocação (inodes), permissões, links, journaling, montagem de volumes e noções de recuperação.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Como o disco vira pastas e arquivos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O disco só sabe guardar **blocos de bytes** numerados. O **sistema de arquivos** é a organização que transforma esses blocos em **arquivos**, **pastas**, **nomes**, **permissões** e **datas**. Ele decide onde cada arquivo fica, como achá-lo rapidamente e como evitar que uma queda de energia corrompa tudo. Cada sistema operacional tem seus formatos preferidos.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O disco é um **armazém gigante com milhões de prateleiras numeradas**. O sistema de arquivos é o **catálogo** do armazém: diz em quais prateleiras está cada caixa, quem pode abri-la e quando foi guardada. Se o catálogo se perde, as caixas continuam lá, mas ninguém as encontra.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Sistema', 'Onde é usado', 'Características'],
              linhas: [
                [
                  'NTFS',
                  'Windows',
                  'permissões (ACL), criptografia (EFS), compressão, journaling, arquivos grandes',
                ],
                ['ext4', 'Linux', 'journaling, extensões, muito estável e rápido'],
                ['APFS', 'macOS e iOS', 'instantâneos (snapshots), criptografia nativa'],
                [
                  'FAT32',
                  'pendrives antigos, câmeras',
                  'simples e compatível; arquivo de no máximo **4 GB**',
                ],
                [
                  'exFAT',
                  'cartões SD e pendrives modernos',
                  'sem o limite de 4 GB, compatível entre sistemas, sem permissões',
                ],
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
          titulo: 'O que existe além do conteúdo: os metadados',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**Nome** e **local** na árvore de diretórios.',
                '**Tamanho**, datas de criação, modificação e acesso.',
                '**Dono** e **permissões**.',
                '**Atributos** (somente leitura, oculto, sistema).',
                '**Onde estão os blocos** do arquivo no disco.',
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Apagar um arquivo normalmente só remove a entrada do catálogo e marca os blocos como livres: por isso arquivos apagados **às vezes** podem ser recuperados, e por isso existe a "limpeza segura" quando é preciso destruí-los de verdade.',
            },
          ],
        },
        {
          titulo: 'Alocação e inodes',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em sistemas Unix (ext4), cada arquivo tem um **inode**: uma ficha com os metadados e os endereços dos blocos de dados. O **nome** do arquivo fica no **diretório**, que é apenas uma tabela "nome → número do inode". Por isso é possível ter vários nomes (**links físicos**) para o mesmo arquivo. No NTFS, a **MFT** (*Master File Table*) cumpre papel parecido: uma entrada por arquivo.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo de link', 'O que é', 'Se o original for apagado'],
              linhas: [
                [
                  'Físico (*hard link*)',
                  'outro nome para o mesmo inode',
                  'o conteúdo continua acessível pelo outro nome',
                ],
                [
                  'Simbólico (*symlink*, atalho)',
                  'arquivo que contém o caminho do destino',
                  'o link "quebra" e aponta para o nada',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Permissões',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Sistema', 'Modelo', 'Exemplo'],
              linhas: [
                [
                  'Linux/Unix',
                  'dono, grupo e outros; leitura (r), escrita (w), execução (x)',
                  '`-rwxr-x---`: dono tudo; grupo lê e executa; outros nada',
                ],
                [
                  'Windows (NTFS)',
                  'listas de controle de acesso (ACL) por usuário ou grupo, com permissões detalhadas',
                  'Controle total, Modificar, Leitura e execução, Gravar',
                ],
              ],
              legenda:
                'O Windows combina permissões de **compartilhamento** e de **NTFS**: vale a mais restritiva.',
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
          titulo: 'Comandos essenciais',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'ls -l /srv/dados              # lista com dono, grupo e permissões\nchmod 750 relatorio.sh        # dono rwx (7), grupo r-x (5), outros nada (0)\nchown ana:ti relatorio.sh     # troca dono e grupo\ndf -h                         # espaço usado por volume\ndu -sh /var/log/*             # quem está ocupando o espaço\nln -s /srv/dados/atual link   # link simbólico',
              legenda: 'Em `750`, cada dígito é a soma de leitura (4), escrita (2) e execução (1).',
            },
            {
              tipo: 'codigo',
              linguagem: 'powershell',
              fonte:
                'Get-Acl "D:\\Dados\\Financeiro" | Format-List   # permissões NTFS da pasta\nicacls "D:\\Dados\\Financeiro"                  # o mesmo, em linha de comando\nGet-PSDrive -PSProvider FileSystem             # volumes e espaço livre\nchkdsk D: /scan                                # verifica o volume (somente leitura)',
              legenda: 'No Windows, o `icacls` mostra e altera as permissões das pastas.',
            },
          ],
        },
        {
          titulo: 'Diagnóstico: "não consigo acessar a pasta"',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Confirme o caminho e a conexão',
                  texto: 'A unidade de rede está mapeada? O servidor responde?',
                },
                {
                  titulo: 'Verifique o usuário',
                  texto: 'Quem está logado? Pertence ao grupo certo?',
                },
                {
                  titulo: 'Confira as permissões',
                  texto: 'Permissão de compartilhamento **e** de NTFS.',
                },
                {
                  titulo: 'Veja o espaço e erros do disco',
                  texto: 'Volume cheio ou com erros pode impedir gravações.',
                },
                {
                  titulo: 'Evite dar "Controle total" a todos',
                  texto: 'Conceda o mínimo necessário e registre a mudança.',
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
                'Em um ambiente corporativo, pastas compartilhadas em servidores Windows têm permissões gerenciadas por **grupos do Active Directory**: em vez de dar acesso a cada pessoa, adiciona-se a pessoa ao grupo da pasta. Quando um colaborador muda de setor, basta alterar seus grupos. Entender a diferença entre permissão de compartilhamento e de NTFS, e que a mais restritiva prevalece, resolve a maior parte dos chamados de acesso negado.',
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
                '**Formatar um pendrive em FAT32 e tentar copiar um arquivo de 5 GB:** falha por causa do limite de 4 GB. Use exFAT ou NTFS.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Dar permissão a "Todos" ou "Controle total"** para "resolver rápido": expõe dados sensíveis.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Remover o pendrive sem ejetar**: arquivos com gravação pendente podem corromper.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir apagar com destruir**: dados apagados podem ser recuperados, e dados de discos descartados precisam de limpeza segura.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Disco quase cheio** (acima de 90%) degrada o desempenho e pode impedir atualizações; monitore o espaço livre.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma colaboradora relata que consegue ler, mas não salvar, os arquivos da pasta do departamento. A investigação mostra que ela está no grupo de leitura (`GRP_Financeiro_RO`) e não no de modificação (`GRP_Financeiro_RW`). O gestor aprova, o acesso é ajustado, e o chamado registra qual grupo foi adicionado e por quem foi autorizado. Nenhuma permissão foi aplicada diretamente ao usuário, o que mantém a administração organizada.',
            },
          ],
        },
        {
          titulo: 'Por dentro: journaling e recuperação',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Atualizar um arquivo envolve várias gravações (dados, metadados, mapa de blocos). Se a energia cair no meio, o sistema fica inconsistente. O **journaling** (NTFS, ext4) registra primeiro em um **diário** o que vai fazer; ao reiniciar, o sistema relê o diário e **completa ou desfaz** as operações pendentes, em segundos, em vez de varrer o disco inteiro. Ele protege a **estrutura** do sistema de arquivos, mas não garante o **conteúdo** dos arquivos que estavam abertos; por isso backups continuam sendo indispensáveis.',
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
                ['Sistema de arquivos', 'organiza blocos em arquivos e pastas'],
                ['NTFS / ext4', 'journaling e permissões'],
                ['FAT32', 'limite de 4 GB por arquivo'],
                ['Inode / MFT', 'ficha do arquivo'],
                ['Permissões', '`rwx` no Linux, ACL no Windows'],
                ['Journaling', 'protege a estrutura, não substitui backup'],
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
                ['O que é um inode?', 'a ficha com metadados e blocos de um arquivo no Unix'],
                ['Qual o limite de arquivo no FAT32?', '4 GB'],
                [
                  'Qual a diferença entre link físico e simbólico?',
                  'físico é outro nome do mesmo arquivo; simbólico guarda um caminho',
                ],
                ['Se há permissão de compartilhamento e NTFS, qual vale?', 'a mais restritiva'],
                [
                  'O que o journaling faz?',
                  'registra operações para recuperar a estrutura após queda',
                ],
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
                'Você concluiu a teoria de **Sistemas Operacionais**.',
                'Pratique observando processos e memória no seu computador e testando permissões em uma pasta de teste.',
                'Próximos passos naturais: **Redes de Computadores** e **Engenharia de Software**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
