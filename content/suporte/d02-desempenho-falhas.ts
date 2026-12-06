import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sd17 = montar({
  id: 'suporte.m04.a02',
  titulo: 'Desempenho e falhas do computador',
  objetivo: 'Diagnosticar lentidão, travamentos, telas azuis e falhas de disco, memória e sistema.',
  pre: ['suporte.m04.a01'],
  min: 30,
  diag: mc(
    'Qual ferramenta mostra rapidamente quem consome CPU, memória e disco?',
    'Gerenciador de Tarefas',
    [
      ['Editor de Registro, que altera chaves do Windows', 'Não mede consumo.'],
      ['Gerenciador de Dispositivos, que lista hardware', 'Não mede consumo.'],
    ],
    'O Gerenciador de Tarefas é o primeiro passo.',
    0,
  ),
  simples: {
    titulo: 'Por que está lento?',
    texto:
      '**Gargalos clássicos:** CPU, **memória**, **disco** e **rede**.\n\n**Passo a passo:**\n1. **Gerenciador de Tarefas** (Ctrl+Shift+Esc): quem consome mais?\n2. **Disco em 100%:** HDD antigo, antivírus varrendo, atualização rodando; SSD é a melhor melhoria.\n3. **Memória cheia:** programas demais; 8 GB hoje é o mínimo prático, 16 GB é confortável.\n4. **Inicialização:** desative programas desnecessários.\n5. **Atualizações e drivers:** versões antigas causam travamentos.\n6. **Malware:** varredura completa.\n\n**Reparos do sistema:**\n- `sfc /scannow`: verifica arquivos do sistema.\n- `DISM /Online /Cleanup-Image /RestoreHealth`: repara a imagem.\n- `chkdsk /f`: verifica o disco.\n\n**Tela azul (BSOD):** anote o **código de parada** (ex.: `IRQL_NOT_LESS_OR_EQUAL`), verifique drivers recentes, memória (Diagnóstico de Memória), disco e superaquecimento. **Logs:** Visualizador de Eventos e arquivos `minidump`.\n\n**Hardware:** SMART do disco, temperatura, poeira, bateria e fonte.',
    essencial: 'Meça antes de mudar: encontre o gargalo, trate a causa e confirme a melhora.',
    guiado: 'PC lento:\n1. Tarefas.\n2. Disco e memória.\n3. Inicialização.\n4. sfc e DISM.',
    tecnico:
      '**Perfil de energia** (economia) reduz desempenho. **Atualizações** em segundo plano justificam lentidão pontual. **Disco SMART** com alertas indica troca preventiva. **Backup** antes de reparos agressivos. Em **VDI**, a lentidão pode ser do servidor, e não do PC. Se um problema **volta**, trate como problema (causa raiz) e não só incidente.',
  },
  analogia: {
    titulo: 'Estrada engarrafada',
    texto:
      'O desempenho é o trânsito: não adianta ampliar uma faixa se o gargalo está em outro ponto. Medir mostra onde o carro realmente para.',
    limites: 'No trânsito, o gargalo é visível; no PC, é preciso medir.',
  },
  demo: {
    titulo: 'Qual o gargalo?',
    instrucoes: 'Aponta o recurso mais saturado.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function gargalo(m) {\n  let maior = "cpu";\n  for (const k of ["memoria", "disco", "rede"]) if (m[k] > m[maior]) maior = k;\n  return maior;\n}\nconsole.log(gargalo({ cpu: 20, memoria: 55, disco: 100, rede: 5 }), gargalo({ cpu: 90, memoria: 40, disco: 30, rede: 10 }));',
    },
  },
  tecnica: {
    titulo: 'Reparos do Windows',
    texto:
      '- sfc /scannow\n- DISM /Online /Cleanup-Image /RestoreHealth\n- chkdsk /f\n- Diagnóstico de Memória',
  },
  diagrama: {
    titulo: 'Diagnóstico de lentidão',
    nos: [
      { forma: 'inicio', texto: 'Computador lento' },
      { forma: 'passo', texto: 'Medir CPU, memória, disco e rede' },
      { forma: 'decisao', texto: 'Algum recurso saturado?' },
      { forma: 'fim', texto: 'Tratar a causa e confirmar' },
    ],
    descricao: 'Medir primeiro.',
  },
  exemplo: {
    titulo: 'Reparar o sistema',
    codigo: {
      linguagem: 'powershell',
      fonte:
        'sfc /scannow\n\nA Proteção de Recursos do Windows encontrou arquivos corrompidos e os reparou com êxito.',
    },
    comentarios: [
      { linha: 1, texto: 'Verifica arquivos do sistema.' },
      { linha: 3, texto: 'Resultado: arquivos reparados.' },
    ],
  },
  guiado: [
    prever(
      'O que pode causar disco a 100% em um computador com HDD?',
      'Disco em 100% constante',
      ['hdd lento', 'varredura', 'atualização', 'antivírus', 'hdd antigo'],
      'HDDs são lentos e sofrem com varreduras e atualizações.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Qual a melhoria de hardware mais notável para um PC lento com HDD?',
      'Trocar o HDD por SSD',
      [
        ['Trocar o mouse por outro modelo mais novo', 'Não afeta o desempenho.'],
        ['Aumentar o brilho do monitor do usuário', 'Não afeta.'],
      ],
      'SSD acelera boot e abertura de aplicativos.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que anotar ao ocorrer uma tela azul?',
      'Mensagem na tela azul',
      ['o código de parada', 'código de erro', 'stop code', 'código de parada'],
      'O código de parada guia o diagnóstico.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Para que serve o comando DISM?',
      'Reparar a imagem do Windows quando o sfc não basta',
      [
        ['Instalar o Microsoft Office automaticamente', 'Não instala o Office.'],
        ['Limpar o histórico de navegação do usuário', 'Não limpa histórico.'],
      ],
      'Complementa o sfc.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva gargalo(m): receba um objeto com cpu, memoria, disco e rede e devolva o nome do maior valor (em empate, o primeiro na ordem cpu, memoria, disco, rede).',
    'function gargalo(m) {\n  // seu código aqui\n}',
    'function gargalo(m) {\n  let maior = "cpu";\n  for (const k of ["memoria", "disco", "rede"]) if (m[k] > m[maior]) maior = k;\n  return maior;\n}',
    'gargalo',
    [
      { argumentos: [{ cpu: 20, memoria: 55, disco: 100, rede: 5 }], esperado: 'disco' },
      { argumentos: [{ cpu: 90, memoria: 40, disco: 30, rede: 10 }], esperado: 'cpu' },
      { argumentos: [{ cpu: 10, memoria: 10, disco: 10, rede: 10 }], esperado: 'cpu' },
    ],
    ['Comece assumindo cpu.', 'Compare com os demais.'],
    'Achar o maior consumo é o primeiro passo.',
  ),
  rec: [
    associar(
      'Associe o comando ao uso.',
      [
        ['sfc /scannow', 'Verificar arquivos do sistema'],
        ['DISM', 'Reparar a imagem do Windows'],
        ['chkdsk', 'Verificar o disco'],
        ['Gerenciador de Tarefas', 'Ver consumo de recursos'],
      ],
      'Desempenho.',
    ),
    completar(
      'Complete o código das telas azuis.',
      'Tela azul = ___ (BSOD)',
      [{ aceitas: ['BSOD'], feedback: 'Blue Screen of Death.' }],
      'Quatro letras.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique como diagnosticar um computador lento.',
    modelo:
      'Medir CPU, memória, disco e rede para achar o gargalo, verificar inicialização, atualizações, malware e drivers, reparar o sistema com sfc e DISM e avaliar o hardware, como trocar HDD por SSD.',
    rubrica: ['Citou medir recursos', 'Citou ferramentas de reparo', 'Citou o hardware'],
  },
  resumo: [
    'Meça antes de mudar.',
    'SSD melhora muito.',
    'sfc e DISM reparam o sistema.',
    'Anote o código da tela azul.',
  ],
  cards: [
    ['Ver consumo?', 'Gerenciador de Tarefas.'],
    ['Reparar imagem?', 'DISM.'],
    ['Disco 100%?', 'HDD ou varredura.'],
    ['Tela azul?', 'Anote o código.'],
  ],
  conexoes: {
    disciplinas: [
      'Fundamentos da Computação: hardware e SO.',
      'Servidores: monitoramento.',
      'Segurança: malware.',
    ],
    profissional: 'Medir evita trocar peças sem necessidade.',
  },
});
