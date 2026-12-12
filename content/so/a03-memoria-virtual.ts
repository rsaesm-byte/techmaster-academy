import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const so03 = montar({
  id: 'so.m01.a03',
  titulo: 'Memória virtual e paginação',
  objetivo: 'Traduzir endereços virtuais em físicos com tabela de páginas e entender page fault.',
  pre: ['so.m01.a02'],
  min: 35,
  diag: mc(
    'Dois programas usam o endereço 1000 ao mesmo tempo sem bagunçar um ao outro. Como?',
    'Cada um usa endereços virtuais, que o sistema traduz para lugares físicos diferentes',
    [
      [
        'O sistema impede que dois programas rodem juntos',
        'Eles rodam juntos, graças à tradução de endereços.',
      ],
      [
        'Eles gravam no mesmo lugar e um sobrescreve o outro',
        'Isso seria um bug grave; a memória virtual evita.',
      ],
    ],
    'Cada processo enxerga um espaço de endereços só dele.',
  ),
  simples: {
    titulo: 'Endereços de mentirinha, memória de verdade',
    texto:
      'Na **memória virtual**, cada processo enxerga um espaço de endereços próprio e contínuo. O hardware (**MMU**) e o sistema traduzem esses endereços **virtuais** nos endereços **físicos** da RAM.\n\n**Paginação:** a memória é dividida em blocos de tamanho fixo.\n- **Página:** bloco do espaço virtual.\n- **Quadro:** bloco da RAM.\n- **Tabela de páginas:** diz em qual quadro cada página está.\n\nUm endereço virtual = **número da página** + **deslocamento** dentro dela:\n`página = endereço ÷ tamanho da página` (divisão inteira)\n`deslocamento = endereço mod tamanho da página`\n`físico = quadro × tamanho + deslocamento`\n\nSe a página não está na RAM, ocorre um **page fault**: o sistema busca a página no disco (**swap**).',
    essencial:
      'Endereço virtual = página + deslocamento. A tabela de páginas leva ao quadro. Fora da RAM: page fault.',
    guiado:
      'Para traduzir 1030 com páginas de 1024:\n1. Página = 1030 ÷ 1024 = 1.\n2. Deslocamento = 1030 mod 1024 = 6.\n3. A tabela diz que a página 1 está no quadro 2.\n4. Físico = 2 × 1024 + 6 = 2054.',
    tecnico:
      'A **TLB** é um cache de traduções recentes que evita consultar a tabela de páginas a cada acesso. Tabelas multinível reduzem o espaço gasto. Quando falta quadro livre, uma **política de substituição** (FIFO, LRU) escolhe a página a despejar. O excesso de page faults gera **thrashing**: o sistema passa mais tempo trocando páginas que executando. A paginação elimina a fragmentação externa, mas há **fragmentação interna** na última página.',
  },
  analogia: {
    titulo: 'Número do apartamento e planta do prédio',
    texto:
      'Todo prédio tem um "apartamento 12", mas cada um fica num andar diferente. O endereço virtual é o 12; a tabela de páginas é o porteiro que diz em qual andar real ele está.',
    limites:
      'Se o morador não está no prédio, o porteiro precisa buscá-lo no depósito: o page fault.',
  },
  demo: {
    titulo: 'Tradução de endereço',
    instrucoes: 'Execute e mude o endereço para 40 (página sem quadro).',
    simulacao: {
      tipo: 'js',
      codigo:
        'const tamanho = 16;\nconst tabela = [3, 7, null];\nfunction traduzir(virtual) {\n  const pagina = Math.floor(virtual / tamanho);\n  const desloc = virtual % tamanho;\n  const quadro = tabela[pagina];\n  if (quadro === undefined || quadro === null) return "page fault (página " + pagina + ")";\n  return quadro * tamanho + desloc;\n}\nconsole.log(traduzir(10));\nconsole.log(traduzir(20));\nconsole.log(traduzir(40));',
    },
  },
  tecnica: {
    titulo: 'Por que a memória virtual?',
    texto:
      '**Isolamento:** um processo não enxerga a memória do outro.\n**Conveniência:** cada programa pensa que tem a memória toda.\n**Mais do que a RAM:** páginas pouco usadas vão para o disco.\n**Compartilhamento:** bibliotecas comuns ocupam um só lugar físico.',
  },
  diagrama: {
    titulo: 'Acesso à memória',
    nos: [
      { forma: 'inicio', texto: 'CPU gera um endereço virtual' },
      { forma: 'passo', texto: 'MMU separa página e deslocamento' },
      { forma: 'decisao', texto: 'A página está em um quadro da RAM?' },
      { forma: 'fim', texto: 'Sim: endereço físico. Não: page fault e carga do disco' },
    ],
    descricao: 'A tradução acontece a cada acesso à memória.',
  },
  exemplo: {
    titulo: 'Tabela de páginas',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'tamanho da página = 16\npágina 0 -> quadro 3\npágina 1 -> quadro 7\npágina 2 -> (não está na RAM)\nvirtual 20: página 1, deslocamento 4 -> físico 7 * 16 + 4 = 116',
    },
    comentarios: [
      { linha: 4, texto: 'A página 2 não tem quadro: acessá-la causa page fault.' },
      { linha: 5, texto: 'O quadro 7 começa no endereço físico 112; somamos o deslocamento 4.' },
    ],
  },
  extra: {
    contexto:
      'A memória virtual dá a cada programa a ilusão de ter a memória só para si e permite rodar mais coisas do que cabe na RAM.',
    fundamentos:
      '**Por que páginas de tamanho fixo?** Elas eliminam a fragmentação externa: qualquer quadro livre serve para qualquer página.\n\n**Custo:** cada acesso exigiria ler a tabela de páginas na RAM; por isso existe a TLB, um cache das traduções recentes.\n\n**Substituição de páginas:** quando não há quadro livre, escolhe-se uma página para despejar (FIFO, LRU). LRU despeja a menos usada recentemente e costuma ir melhor.\n\n**Proteção:** cada entrada da tabela guarda bits de permissão (ler, escrever, executar), por isso um programa não consegue mexer na memória de outro.',
    casos:
      '**Caso 1: computador lento e disco a 100%.** Pouca RAM e muitos programas: o sistema troca páginas o tempo todo (thrashing).\n\n**Caso 2: segmentation fault.** O programa acessou um endereço sem página válida ou sem permissão; o sistema o encerra.\n\n**Caso 3: duas VMs com o mesmo sistema.** O hipervisor pode compartilhar páginas idênticas e economizar memória.',
  },
  guiado: [
    prever(
      'Páginas de 16. Qual é o deslocamento do endereço virtual 37?',
      'tamanho = 16\nvirtual = 37\ndeslocamento = 37 mod 16',
      ['5'],
      '37 = 2 × 16 + 5, então o deslocamento é 5 (a página é 2).',
      [{ resposta: '2', feedback: '2 é o número da página, não o deslocamento.' }],
    ),
    mc(
      'O que é um page fault?',
      'Acesso a uma página que não está na RAM, que precisa ser carregada',
      [
        [
          'Um defeito físico no pente de memória',
          'É um evento normal do sistema, não uma falha de hardware.',
        ],
        ['Um erro de digitação no endereço', 'É uma consequência do mecanismo de memória virtual.'],
      ],
      'O sistema busca a página no disco e continua.',
    ),
  ],
  indep: [
    mc(
      'O que é thrashing?',
      'Excesso de page faults: o sistema perde mais tempo trocando páginas do que executando',
      [
        ['A memória ficar completamente vazia', 'Thrashing é o oposto: memória apertada demais.'],
        ['Um vírus que apaga páginas', 'É um problema de desempenho, não de segurança.'],
      ],
      'Acontece quando há processos demais para a RAM disponível.',
    ),
    mc(
      'Qual é a função da TLB?',
      'Guardar traduções recentes para evitar consultar a tabela de páginas',
      [
        ['Guardar os arquivos do usuário', 'Isso é do sistema de arquivos.'],
        ['Criptografar a memória', 'A TLB é um cache de tradução.'],
      ],
      'Um cache de endereços.',
    ),
  ],
  desafio: programaJs(
    'Escreva traduzir(virtual, tamanhoPagina, tabela): tabela[p] é o quadro da página p (ou null se não está na RAM). Devolva o endereço físico, ou -1 em caso de page fault (página sem quadro ou fora da tabela).',
    'function traduzir(virtual, tamanhoPagina, tabela) {\n  // seu código aqui\n}',
    'function traduzir(virtual, tamanhoPagina, tabela) {\n  const pagina = Math.floor(virtual / tamanhoPagina);\n  const desloc = virtual % tamanhoPagina;\n  const quadro = tabela[pagina];\n  if (quadro === undefined || quadro === null) return -1;\n  return quadro * tamanhoPagina + desloc;\n}',
    'traduzir',
    [
      { argumentos: [1030, 1024, [5, 2]], esperado: 2054 },
      { argumentos: [10, 16, [3]], esperado: 58 },
      { argumentos: [40, 16, [3, null]], esperado: -1 },
      { argumentos: [16, 16, [3, null]], esperado: -1 },
      { argumentos: [0, 16, [0]], esperado: 0 },
    ],
    [
      'Página = divisão inteira (Math.floor).',
      'Deslocamento = resto da divisão (%).',
      'Cuidado: o quadro 0 é válido; compare com null.',
    ],
    'É a conta que a MMU faz a cada acesso, com a TLB para acelerar.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Página', 'Bloco do espaço virtual'],
        ['Quadro', 'Bloco da memória física'],
        ['MMU', 'Hardware que traduz endereços'],
        ['Swap', 'Área do disco que estende a memória'],
      ],
      'Peças da memória virtual.',
    ),
    completar(
      'Complete: o endereço virtual se divide em número da página e ___.',
      'virtual = página + ___',
      [
        {
          aceitas: ['deslocamento', 'offset'],
          feedback: 'Deslocamento (offset) dentro da página.',
        },
      ],
      'Deslocamento.',
    ),
  ],
  explique: {
    enunciado: 'Explique como a paginação traduz um endereço virtual e o que é um page fault.',
    modelo:
      'O endereço virtual é dividido em número da página e deslocamento. A tabela de páginas informa em qual quadro da RAM a página está, e o endereço físico é quadro × tamanho + deslocamento. Se a página não está na RAM ocorre um page fault: o sistema a carrega do disco e retoma o acesso.',
    rubrica: ['Separou página e deslocamento', 'Usou a tabela de páginas', 'Explicou page fault'],
  },
  resumo: [
    'Cada processo tem seu espaço virtual.',
    'Endereço = página + deslocamento.',
    'Tabela de páginas leva ao quadro.',
    'Page fault: carregar do disco.',
  ],
  cards: [
    ['O que é MMU?', 'Unidade que traduz endereços virtuais em físicos.'],
    ['Página x quadro?', 'Página é virtual; quadro é físico.'],
    ['O que é swap?', 'Área do disco usada como extensão da RAM.'],
    ['O que é TLB?', 'Cache de traduções de endereços.'],
  ],
  conexoes: {
    disciplinas: [
      'Fundamentos: hierarquia de memória e cache.',
      'Virtualização: a memória das VMs também é traduzida.',
      'Segurança: isolamento entre processos e vulnerabilidades de memória.',
    ],
    profissional:
      'Lentidão com muito uso de swap é um sintoma clássico que o suporte e a infra aprendem a reconhecer.',
  },
});
