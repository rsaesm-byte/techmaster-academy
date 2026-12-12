import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const so01 = montar({
  id: 'so.m01.a01',
  titulo: 'Processos e threads',
  objetivo: 'Entender o ciclo de vida de um processo e a diferença entre processo e thread.',
  pre: ['fundamentos.m02.a01'],
  min: 30,
  diag: mc(
    'Você abre o navegador duas vezes. O sistema operacional vê isso como:',
    'Dois processos separados, cada um com sua memória',
    [
      ['Um único processo com duas janelas', 'Cada execução do programa vira um processo próprio.'],
      [
        'Um arquivo duplicado no disco',
        'O arquivo em disco é o programa; o processo é ele em execução.',
      ],
    ],
    'Programa é o arquivo; processo é o programa rodando.',
  ),
  simples: {
    titulo: 'Programa em execução',
    texto:
      'Um **programa** é um arquivo parado no disco. Um **processo** é esse programa **em execução**, com seu próprio espaço de memória, seu identificador (**PID**) e seu estado.\n\n**Estados de um processo:**\n- **Novo:** sendo criado.\n- **Pronto:** pode rodar, esperando a CPU.\n- **Executando:** está usando a CPU.\n- **Bloqueado:** esperando algo (disco, rede, teclado).\n- **Terminado:** acabou.\n\nUma **thread** é uma linha de execução **dentro** de um processo. Threads do mesmo processo **compartilham** a memória; processos diferentes **não**.',
    essencial:
      'Processo = programa rodando, com memória própria. Thread = linha de execução dentro do processo.',
    guiado:
      'O caminho típico:\n1. Novo: o sistema cria o processo.\n2. Pronto: entra na fila da CPU.\n3. Executando: o escalonador escolhe.\n4. Se pedir disco: bloqueado.\n5. Terminou a espera: volta a pronto.\n6. Fim: terminado.',
    tecnico:
      'O sistema guarda cada processo no **PCB** (bloco de controle de processo): PID, estado, registradores, tabela de memória e arquivos abertos. Trocar de processo exige uma **troca de contexto** (salvar e restaurar o PCB), que tem custo. Threads trocam de contexto mais barato porque dividem o espaço de endereçamento, mas exigem **sincronização** para não corromper dados compartilhados.',
  },
  analogia: {
    titulo: 'Cozinhas e cozinheiros',
    texto:
      'Cada processo é uma cozinha separada, com seus ingredientes e panelas. As threads são cozinheiros dentro da mesma cozinha: trabalham juntos e dividem os ingredientes (e podem esbarrar uns nos outros).',
    limites:
      'Num computador de um só núcleo, os cozinheiros se revezam em vez de trabalharem ao mesmo tempo.',
  },
  demo: {
    titulo: 'Máquina de estados',
    instrucoes: 'Execute: o processo percorre os estados. Mude os eventos e veja o resultado.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const transicoes = {\n  "novo:admitir": "pronto",\n  "pronto:despachar": "executando",\n  "executando:interromper": "pronto",\n  "executando:esperar": "bloqueado",\n  "bloqueado:concluir": "pronto",\n  "executando:terminar": "terminado",\n};\nlet estado = "novo";\nfor (const e of ["admitir", "despachar", "esperar", "concluir", "despachar", "terminar"]) {\n  estado = transicoes[estado + ":" + e] ?? "invalido";\n  console.log(e + " -> " + estado);\n}',
    },
  },
  tecnica: {
    titulo: 'Processo ou thread?',
    texto:
      '**Processo:** isolamento. Se um quebra, os outros seguem (cada aba do navegador).\n**Thread:** leveza e dados compartilhados (tarefas dentro de um mesmo programa).\nCompartilhar memória é rápido, mas cria **condições de corrida**.',
  },
  diagrama: {
    titulo: 'Ciclo de vida do processo',
    nos: [
      { forma: 'inicio', texto: 'Novo' },
      { forma: 'passo', texto: 'Pronto: aguarda a CPU' },
      { forma: 'decisao', texto: 'Escalonado? Executando; pediu E/S? Bloqueado' },
      { forma: 'fim', texto: 'Terminado' },
    ],
    descricao: 'O processo alterna entre pronto, executando e bloqueado até terminar.',
  },
  exemplo: {
    titulo: 'Ver processos no Linux',
    codigo: {
      linguagem: 'shell',
      fonte: 'ps aux | head\nkill -TERM 1234\ntop',
    },
    comentarios: [
      { linha: 1, texto: 'ps lista os processos, com PID e estado.' },
      { linha: 2, texto: 'kill envia um sinal pedindo que o processo 1234 termine.' },
    ],
  },
  extra: {
    contexto:
      'Todo programa que você usa vira um ou mais processos. Entender o ciclo de vida explica por que um app "trava" sem derrubar o resto e por que o computador fica lento com processos demais.',
    fundamentos:
      '**O que o sistema guarda de cada processo (PCB):** PID, estado, contador de programa, registradores, tabela de memória e arquivos abertos.\n\n**Troca de contexto:** salva o PCB do processo que sai e carrega o do que entra. É trabalho que não produz resultado para o usuário, por isso o sistema evita trocar sem necessidade.\n\n**Processo x thread:** processos têm memória separada (isolamento); threads do mesmo processo dividem a memória (rapidez, mas risco de condição de corrida).\n\n**Processos especiais:** o *zumbi* terminou mas ainda não foi "recolhido" pelo pai; o *órfão* perdeu o pai e é adotado pelo processo init.',
    casos:
      '**Caso 1: aba do navegador travou.** Cada aba é um processo; o sistema encerra só aquele e as outras seguem.\n\n**Caso 2: lentidão geral.** O Gerenciador de Tarefas mostra um processo usando 100% da CPU; encerrá-lo (kill) resolve.\n\n**Caso 3: servidor com milhares de conexões.** Um processo por conexão custa muita memória; por isso servidores usam threads ou eventos.',
  },
  guiado: [
    mc(
      'Um processo pediu para ler um arquivo do disco e aguarda. Qual é o estado dele?',
      'Bloqueado',
      [
        ['Executando', 'Ele não está usando a CPU enquanto espera o disco.'],
        ['Terminado', 'Ele ainda vai continuar depois da leitura.'],
      ],
      'Esperando E/S = bloqueado.',
    ),
    prever(
      'Qual é o estado final? (novo, admitir, despachar, interromper)',
      'estado = novo\nadmitir -> pronto\ndespachar -> executando\ninterromper -> ?',
      ['pronto'],
      'Uma interrupção devolve o processo em execução para a fila de prontos.',
      [
        {
          resposta: 'bloqueado',
          feedback: 'Bloqueado é quando ele espera E/S, não quando é interrompido.',
        },
      ],
    ),
  ],
  indep: [
    mc(
      'O que threads do mesmo processo compartilham?',
      'O espaço de memória do processo',
      [
        ['Nada: cada thread tem memória isolada', 'Isso descreve processos diferentes.'],
        ['Apenas a CPU, nunca a memória', 'Elas compartilham a memória do processo.'],
      ],
      'Compartilham heap e dados; cada uma tem sua própria pilha.',
    ),
    mc(
      'O que é uma troca de contexto?',
      'Salvar o estado de um processo e restaurar o de outro na CPU',
      [
        ['Trocar o programa por uma versão mais nova', 'Isso é uma atualização.'],
        ['Mudar o idioma do sistema', 'Nada a ver com processos.'],
      ],
      'Tem custo, por isso não deve acontecer o tempo todo.',
    ),
  ],
  desafio: programaJs(
    'Escreva proximoEstado(estado, evento): aplica as regras novo+admitir=pronto; pronto+despachar=executando; executando+interromper=pronto; executando+esperar=bloqueado; bloqueado+concluir=pronto; executando+terminar=terminado. Qualquer outra combinação devolve "invalido".',
    'function proximoEstado(estado, evento) {\n  // seu código aqui\n}',
    'function proximoEstado(estado, evento) {\n  const t = {\n    "novo:admitir": "pronto",\n    "pronto:despachar": "executando",\n    "executando:interromper": "pronto",\n    "executando:esperar": "bloqueado",\n    "bloqueado:concluir": "pronto",\n    "executando:terminar": "terminado",\n  };\n  return t[estado + ":" + evento] ?? "invalido";\n}',
    'proximoEstado',
    [
      { argumentos: ['novo', 'admitir'], esperado: 'pronto' },
      { argumentos: ['pronto', 'despachar'], esperado: 'executando' },
      { argumentos: ['executando', 'esperar'], esperado: 'bloqueado' },
      { argumentos: ['bloqueado', 'despachar'], esperado: 'invalido' },
      { argumentos: ['terminado', 'admitir'], esperado: 'invalido' },
    ],
    [
      'Use um objeto com chaves "estado:evento".',
      'Use ?? para devolver "invalido" quando a chave não existir.',
    ],
    'Um processo só passa por transições permitidas; um bloqueado, por exemplo, nunca vai direto para executando.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['PID', 'Identificador do processo'],
        ['PCB', 'Bloco que guarda o estado do processo'],
        ['Thread', 'Linha de execução dentro do processo'],
        ['Troca de contexto', 'Salvar um processo e restaurar outro'],
      ],
      'Vocabulário de processos.',
    ),
    completar(
      'Complete: um processo que espera o disco está no estado ___.',
      'estado: ___',
      [
        {
          aceitas: ['bloqueado', 'bloqueada', 'waiting', 'espera'],
          feedback: 'Bloqueado (esperando E/S).',
        },
      ],
      'Bloqueado.',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre programa, processo e thread.',
    modelo:
      'Programa é o arquivo no disco; processo é o programa em execução, com memória e PID próprios; thread é uma linha de execução dentro de um processo, que compartilha a memória com as outras threads dele.',
    rubrica: ['Definiu programa', 'Definiu processo', 'Definiu thread e o que compartilha'],
  },
  resumo: [
    'Processo = programa em execução.',
    'Estados: novo, pronto, executando, bloqueado, terminado.',
    'Threads compartilham a memória do processo.',
    'Troca de contexto custa tempo.',
  ],
  cards: [
    ['O que é PID?', 'Número que identifica o processo.'],
    ['Estado pronto?', 'Pode rodar e espera a CPU.'],
    ['Estado bloqueado?', 'Espera E/S ou outro evento.'],
    ['O que é PCB?', 'Estrutura com os dados de controle do processo.'],
  ],
  conexoes: {
    disciplinas: [
      'Fundamentos: CPU, memória e o ciclo de execução.',
      'Infraestrutura: serviços em Linux são processos.',
      'POO e linguagens: concorrência e threads.',
    ],
    profissional:
      'No suporte e na infra, olhar processos (Gerenciador de Tarefas, top) é o primeiro passo para achar lentidão.',
  },
});
