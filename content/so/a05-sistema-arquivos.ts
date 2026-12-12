import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const so05 = montar({
  id: 'so.m01.a05',
  titulo: 'Sistemas de arquivos',
  objetivo:
    'Entender blocos, inodes, diretórios e journaling, e calcular o espaço usado por arquivos.',
  pre: ['so.m01.a04'],
  min: 30,
  diag: mc(
    'Um arquivo de 1 byte num disco com blocos de 4 KB ocupa quanto espaço?',
    'Um bloco inteiro de 4 KB',
    [
      ['Exatamente 1 byte', 'O sistema aloca blocos inteiros, não bytes soltos.'],
      ['Nada, porque é muito pequeno', 'Todo arquivo ocupa pelo menos um bloco.'],
    ],
    'A unidade de alocação é o bloco.',
  ),
  simples: {
    titulo: 'Como o disco vira pastas e arquivos',
    texto:
      'O **sistema de arquivos** organiza o disco em **blocos** de tamanho fixo (4 KB, por exemplo) e mantém a lista de qual bloco pertence a qual arquivo.\n\n- **Arquivo:** bloco(s) de dados + **metadados** (tamanho, dono, permissões, datas).\n- **Diretório:** um arquivo especial que liga **nomes** aos arquivos.\n- **Inode** (Unix/Linux): estrutura com os metadados e a localização dos blocos; o nome fica no diretório, não no inode.\n- **FAT, NTFS, ext4, APFS:** sistemas de arquivos de Windows, Linux e macOS.\n\n**Fragmentação interna:** o espaço que sobra no último bloco. Um arquivo de 10.000 bytes em blocos de 4.096 ocupa 3 blocos (12.288 bytes) e desperdiça 2.288.\n\n**Journaling:** o sistema anota num diário o que vai fazer antes de fazer, para se recuperar de uma queda de energia.',
    essencial:
      'Disco em blocos. Diretório liga nome a arquivo; inode guarda metadados e blocos. Journaling protege contra quedas.',
    guiado:
      'Para calcular o espaço ocupado:\n1. Divida o tamanho do arquivo pelo tamanho do bloco.\n2. Arredonde para cima: quantidade de blocos.\n3. Multiplique de volta: espaço alocado.\n4. A diferença para o tamanho real é o desperdício.',
    tecnico:
      'Métodos de alocação: **contígua** (rápida, mas fragmenta o disco), **encadeada** (FAT: cada bloco aponta para o próximo) e **indexada** (inode com ponteiros diretos e indiretos). **Links físicos** apontam para o mesmo inode; **links simbólicos** guardam um caminho. O journaling (ext4, NTFS) grava as mudanças de **metadados** no diário. Sistemas **copy-on-write** (ZFS, Btrfs, APFS) nunca sobrescrevem blocos e permitem snapshots. Apagar um arquivo geralmente só libera o inode e os blocos, sem apagar os dados.',
  },
  analogia: {
    titulo: 'Arquivo morto com índice',
    texto:
      'O disco é um armário de gavetas do mesmo tamanho (blocos). O fichário (inode) diz em quais gavetas está cada documento, e a pasta de índice (diretório) liga o nome do documento à ficha.',
    limites:
      'Um documento pequeno ainda ocupa uma gaveta inteira: o espaço restante não serve a outros.',
  },
  demo: {
    titulo: 'Quanto espaço o arquivo ocupa?',
    instrucoes: 'Execute e mude o tamanho do arquivo e do bloco.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const arquivo = 10000;\nconst bloco = 4096;\nconst blocos = Math.ceil(arquivo / bloco);\nconst alocado = blocos * bloco;\nconsole.log("blocos:", blocos);\nconsole.log("alocado:", alocado, "bytes");\nconsole.log("desperdício:", alocado - arquivo, "bytes");',
    },
  },
  tecnica: {
    titulo: 'Escolhendo o tamanho do bloco',
    texto:
      '**Bloco grande:** menos blocos para controlar e leitura mais rápida de arquivos grandes, mas mais desperdício com arquivos pequenos.\n**Bloco pequeno:** aproveita melhor o espaço, mas há mais blocos para controlar.',
  },
  diagrama: {
    titulo: 'Do nome ao dado',
    nos: [
      { forma: 'inicio', texto: 'Usuário abre /docs/relatorio.pdf' },
      { forma: 'passo', texto: 'O diretório liga o nome ao inode' },
      { forma: 'passo', texto: 'O inode indica os blocos de dados' },
      { forma: 'fim', texto: 'O sistema lê os blocos e entrega o conteúdo' },
    ],
    descricao: 'Nome, inode e blocos formam a cadeia de acesso.',
  },
  exemplo: {
    titulo: 'Inodes no Linux',
    codigo: {
      linguagem: 'shell',
      fonte: 'ls -li relatorio.pdf\nstat relatorio.pdf\ndf -h\ndf -i',
    },
    comentarios: [
      { linha: 1, texto: 'A primeira coluna mostra o número do inode.' },
      { linha: 4, texto: 'df -i mostra os inodes livres: o disco pode "encher" por falta deles.' },
    ],
  },
  extra: {
    contexto:
      'Pastas e arquivos são uma ilusão bem organizada sobre blocos numerados do disco. Entender isso explica espaço "sumido", recuperação e falhas depois de queda de energia.',
    fundamentos:
      '**Alocação:** contígua (rápida, mas fragmenta), encadeada (FAT, lenta no acesso aleatório) e indexada (inode com ponteiros diretos e indiretos, usada no ext4).\n\n**Links:** o link físico é outro nome para o mesmo inode (só existe dentro do mesmo sistema de arquivos); o simbólico guarda um caminho e quebra se o alvo some.\n\n**Consistência:** sem journaling, uma queda no meio de uma gravação deixa metadados incoerentes e exige varredura longa (fsck). Com journaling, o sistema reaplica ou descarta o que estava no diário.\n\n**SSD:** o apagamento de blocos inteiros e o TRIM mudam como o espaço livre é tratado.',
    casos:
      '**Caso 1: disco "cheio" com espaço livre.** Acabaram os inodes (muitos arquivos minúsculos); df -i mostra.\n\n**Caso 2: recuperar arquivo apagado.** Os blocos ainda existem até serem sobrescritos; parar de usar o disco aumenta a chance de recuperar.\n\n**Caso 3: queda de energia.** Com journaling o sistema liga em segundos; sem ele, pode exigir verificação demorada.',
  },
  guiado: [
    prever(
      'Arquivo de 5000 bytes em blocos de 4096. Quantos blocos ele usa?',
      'tamanho = 5000\nbloco = 4096\nblocos = teto(5000 / 4096)',
      ['2'],
      '5000 / 4096 = 1,22, arredondando para cima dá 2 blocos.',
      [
        {
          resposta: '1',
          feedback: 'Cabe 4096 no primeiro; sobram 904 bytes que precisam de outro bloco.',
        },
      ],
    ),
    mc(
      'Onde fica o nome de um arquivo no Linux?',
      'No diretório, que liga o nome ao inode',
      [
        ['Dentro do inode', 'O inode guarda metadados, mas não o nome.'],
        ['No início de cada bloco de dados', 'Os blocos guardam só o conteúdo.'],
      ],
      'Por isso vários nomes (links físicos) podem apontar para o mesmo inode.',
    ),
  ],
  indep: [
    mc(
      'Para que serve o journaling?',
      'Recuperar a consistência do sistema de arquivos depois de uma queda de energia',
      [
        ['Compactar os arquivos automaticamente', 'Isso é compressão.'],
        ['Criptografar o disco', 'É um recurso diferente.'],
      ],
      'O diário permite refazer ou desfazer operações pela metade.',
    ),
    mc(
      'Por que apagar um arquivo normalmente não elimina os dados do disco?',
      'O sistema só libera os blocos e o inode; o conteúdo continua lá até ser sobrescrito',
      [
        ['Porque o arquivo vai para uma pasta secreta', 'Não há pasta secreta.'],
        ['Porque o disco faz cópia automática', 'Cópias dependem de backup.'],
      ],
      'Por isso há ferramentas de recuperação e de apagamento seguro.',
    ),
  ],
  desafio: programaJs(
    'Escreva espaco(tamanhoArquivo, tamanhoBloco): devolva [blocos, desperdicio], onde blocos é a quantidade de blocos necessários (arredondando para cima) e desperdicio é quanto sobra no último bloco. Arquivo vazio usa 0 blocos e desperdício 0.',
    'function espaco(tamanhoArquivo, tamanhoBloco) {\n  // seu código aqui\n}',
    'function espaco(tamanhoArquivo, tamanhoBloco) {\n  const blocos = Math.ceil(tamanhoArquivo / tamanhoBloco);\n  return [blocos, blocos * tamanhoBloco - tamanhoArquivo];\n}',
    'espaco',
    [
      { argumentos: [10000, 4096], esperado: [3, 2288] },
      { argumentos: [0, 4096], esperado: [0, 0] },
      { argumentos: [4096, 4096], esperado: [1, 0] },
      { argumentos: [1, 512], esperado: [1, 511] },
    ],
    [
      'Use Math.ceil para arredondar para cima.',
      'Desperdício = blocos × tamanho do bloco − tamanho do arquivo.',
    ],
    'A fragmentação interna é o espaço que sobra no último bloco de cada arquivo.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Inode', 'Metadados e localização dos blocos'],
        ['Diretório', 'Liga nomes a arquivos'],
        ['Journaling', 'Diário para recuperar de falhas'],
        ['Fragmentação interna', 'Sobra no último bloco'],
      ],
      'Peças de um sistema de arquivos.',
    ),
    completar(
      'Complete: o sistema de arquivos padrão do Windows moderno é o ___.',
      'sistema de arquivos: ___',
      [{ aceitas: ['ntfs', 'NTFS'], feedback: 'NTFS.' }],
      'NTFS.',
    ),
  ],
  explique: {
    enunciado:
      'Explique o caminho do nome de um arquivo até os dados e o que é fragmentação interna.',
    modelo:
      'O diretório liga o nome ao inode, o inode guarda os metadados e a localização dos blocos, e o sistema lê esses blocos para entregar o conteúdo. A fragmentação interna é o espaço desperdiçado no último bloco, que é alocado inteiro mesmo que o arquivo não o preencha.',
    rubrica: [
      'Descreveu diretório, inode e blocos',
      'Definiu fragmentação interna',
      'Deu a ideia de bloco alocado inteiro',
    ],
  },
  resumo: [
    'O disco é dividido em blocos.',
    'Diretório liga nome ao inode.',
    'Inode guarda metadados e blocos.',
    'Journaling protege contra quedas.',
  ],
  cards: [
    ['O que é inode?', 'Estrutura com metadados e localização dos blocos.'],
    ['Link simbólico?', 'Arquivo que guarda o caminho de outro.'],
    ['Fragmentação interna?', 'Espaço não usado no último bloco.'],
    ['Copy-on-write?', 'Nunca sobrescreve; grava em outro lugar.'],
  ],
  conexoes: {
    disciplinas: [
      'Fundamentos: arquivos, terminal e permissões.',
      'Armazenamento: SSD, HD, RAID e backup.',
      'Segurança: recuperação, apagamento seguro e ransomware.',
    ],
    profissional:
      'Quem faz suporte lida com discos cheios, permissões, recuperação de arquivos e falta de inodes.',
  },
});
