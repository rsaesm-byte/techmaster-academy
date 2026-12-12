import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const so02 = montar({
  id: 'so.m01.a02',
  titulo: 'Escalonamento de CPU',
  objetivo: 'Comparar FCFS, SJF e Round Robin e calcular tempos de espera e de término.',
  pre: ['so.m01.a01'],
  min: 35,
  diag: mc(
    'Há 4 processos prontos e 1 CPU. Quem decide qual roda agora?',
    'O escalonador do sistema operacional',
    [
      ['O próprio processo escolhe quando rodar', 'Os processos não decidem; eles pedem a CPU.'],
      ['O usuário, um por um', 'A decisão é do sistema, dezenas de vezes por segundo.'],
    ],
    'Escalonador = quem distribui o tempo de CPU.',
  ),
  simples: {
    titulo: 'Quem usa a CPU agora?',
    texto:
      'O **escalonador** escolhe qual processo pronto roda na CPU. Algoritmos principais:\n\n- **FCFS** (primeiro a chegar, primeiro a ser atendido): simples; um processo longo atrasa todos ("efeito comboio").\n- **SJF** (o mais curto primeiro): menor espera média, mas exige saber a duração e pode deixar os longos esperando para sempre (**inanição**).\n- **Round Robin:** cada processo recebe uma fatia de tempo fixa (**quantum**) e volta ao fim da fila se não terminou. Justo e bom para sistemas interativos.\n- **Prioridades:** o de maior prioridade vai primeiro.\n\nMétricas: **tempo de espera** (quanto ficou na fila de prontos), **tempo de retorno** (da chegada ao fim) e **tempo de resposta** (até a primeira execução).',
    essencial:
      'FCFS: ordem de chegada. SJF: o menor primeiro. Round Robin: fatias iguais de tempo (quantum).',
    guiado:
      'Para simular Round Robin:\n1. Coloque todos na fila.\n2. Rode o primeiro por um quantum (ou até acabar).\n3. Se sobrou trabalho, vá para o fim da fila.\n4. Anote o tempo em que cada um termina.\n5. Repita até a fila esvaziar.',
    tecnico:
      'O **quantum** é um compromisso: pequeno demais gera muitas trocas de contexto; grande demais vira FCFS. Sistemas reais usam **filas multinível com feedback** (MLFQ) e escalonadores **justos** (CFS no Linux). Há escalonamento **preemptivo** (o sistema retira a CPU) e **não preemptivo** (o processo a devolve). Sistemas de **tempo real** exigem prazos garantidos.',
  },
  analogia: {
    titulo: 'Caixa do supermercado',
    texto:
      'FCFS é a fila única: quem tem carrinho cheio atrasa todos. SJF é o caixa rápido para poucos itens. Round Robin é atender cada cliente por 2 minutos e voltar para o fim da fila se não terminou.',
    limites: 'O processador troca de tarefa em milissegundos; a "fila" não é visível ao usuário.',
  },
  demo: {
    titulo: 'FCFS: tempo de espera',
    instrucoes: 'Execute e depois coloque o processo longo por último para ver a média cair.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const duracoes = [8, 2, 1];\nlet relogio = 0;\nconst esperas = [];\nfor (const d of duracoes) {\n  esperas.push(relogio);\n  relogio += d;\n}\nconsole.log("esperas:", esperas.join(", "));\nconsole.log("média:", (esperas.reduce((s, x) => s + x, 0) / esperas.length).toFixed(2));',
    },
  },
  tecnica: {
    titulo: 'Escolhendo o algoritmo',
    texto:
      '**Servidor de lotes:** FCFS ou SJF (vazão).\n**Sistema interativo:** Round Robin ou MLFQ (resposta).\n**Tempo real:** prioridades com prazos.\nNenhum é melhor em tudo: cada um troca justiça, resposta e eficiência.',
  },
  diagrama: {
    titulo: 'Uma rodada de Round Robin',
    nos: [
      { forma: 'inicio', texto: 'Pegar o primeiro da fila de prontos' },
      { forma: 'passo', texto: 'Rodar por um quantum' },
      { forma: 'decisao', texto: 'Terminou?' },
      { forma: 'fim', texto: 'Sim: sai. Não: volta ao fim da fila' },
    ],
    descricao: 'A fila gira até todos terminarem.',
  },
  exemplo: {
    titulo: 'Linha do tempo (quantum 2)',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'P0 = 5   P1 = 3   P2 = 1   quantum = 2\n0-2  P0 (resta 3)\n2-4  P1 (resta 1)\n4-5  P2 termina em 5\n5-7  P0 (resta 1)\n7-8  P1 termina em 8\n8-9  P0 termina em 9',
    },
    comentarios: [
      { linha: 4, texto: 'P2 precisava só de 1: termina antes do quantum acabar.' },
      { linha: 7, texto: 'O mais longo, P0, termina por último.' },
    ],
  },
  extra: {
    contexto:
      'Com um núcleo e muitos programas, alguém precisa dividir o tempo. A escolha do algoritmo muda a sensação de rapidez do sistema.',
    fundamentos:
      '**Métricas:** vazão (quantos terminam por segundo), tempo de espera, tempo de retorno e tempo de resposta.\n\n**Comparando:** o SJF dá a menor espera média, mas exige conhecer a duração e pode causar inanição. O Round Robin é justo e responde rápido, ao custo de trocas de contexto. Prioridades atendem o que é urgente, mas exigem *envelhecimento* (aumentar a prioridade de quem espera muito) para evitar inanição.\n\n**No mundo real:** o Linux usa o CFS (escalonador completamente justo); o Windows usa prioridades com filas multinível.',
    casos:
      '**Caso 1: efeito comboio.** Um processo de 100 ms na frente de três de 1 ms faz os curtos esperarem 100 ms no FCFS; no Round Robin eles terminam logo.\n\n**Caso 2: quantum mal escolhido.** Com quantum de 1 ms e troca de contexto de 0,5 ms, um terço do tempo se perde só trocando.\n\n**Caso 3: sistema de tempo real.** Um freio ABS precisa de prazo garantido: usa prioridade fixa, não Round Robin.',
  },
  guiado: [
    prever(
      'Em FCFS, três processos de 6, 3 e 1 unidades chegam juntos. Qual é a espera do terceiro?',
      'ordem: P0=6, P1=3, P2=1\nespera de P2 = ?',
      ['9'],
      'O terceiro espera 6 + 3 = 9 unidades.',
      [{ resposta: '1', feedback: '1 é a duração dele; a espera é o tempo antes de começar.' }],
    ),
    mc(
      'Qual problema o SJF pode causar com processos longos?',
      'Inanição: eles podem nunca ser atendidos',
      [
        ['Eles sempre rodam primeiro', 'É o contrário: os curtos têm preferência.'],
        ['Eles consomem mais memória', 'O SJF trata de tempo de CPU.'],
      ],
      'Se sempre chegam curtos, o longo espera para sempre.',
    ),
  ],
  indep: [
    mc(
      'O que acontece se o quantum do Round Robin for enorme?',
      'Ele se comporta como FCFS',
      [
        ['Ele passa a favorecer os processos curtos', 'Isso é do SJF.'],
        ['Ele deixa de funcionar', 'Funciona, mas sem alternância.'],
      ],
      'Sem estourar o quantum, ninguém é interrompido.',
    ),
    mc(
      'O que é escalonamento preemptivo?',
      'O sistema pode retirar a CPU de um processo antes de ele terminar',
      [
        ['O processo escolhe quando devolver a CPU', 'Isso é não preemptivo.'],
        ['Só processos novos podem rodar', 'Não é isso.'],
      ],
      'Preempção garante que ninguém monopolize a CPU.',
    ),
  ],
  desafio: programaJs(
    'Escreva roundRobin(duracoes, quantum): todos os processos chegam no tempo 0, na ordem do vetor. Simule o Round Robin e devolva um vetor com o tempo em que cada processo termina (na mesma ordem do vetor de entrada).',
    'function roundRobin(duracoes, quantum) {\n  // seu código aqui\n}',
    'function roundRobin(duracoes, quantum) {\n  const resta = [...duracoes];\n  const fim = duracoes.map(() => 0);\n  const fila = duracoes.map((_, i) => i);\n  let t = 0;\n  while (fila.length > 0) {\n    const i = fila.shift();\n    const fatia = Math.min(quantum, resta[i]);\n    t += fatia;\n    resta[i] -= fatia;\n    if (resta[i] > 0) fila.push(i);\n    else fim[i] = t;\n  }\n  return fim;\n}',
    'roundRobin',
    [
      { argumentos: [[5, 3, 1], 2], esperado: [9, 8, 5] },
      { argumentos: [[4], 4], esperado: [4] },
      { argumentos: [[3, 3], 1], esperado: [5, 6] },
      { argumentos: [[], 2], esperado: [] },
    ],
    [
      'Use uma fila com os índices dos processos.',
      'Rode por min(quantum, o que resta).',
      'Se sobrar trabalho, volte ao fim da fila.',
    ],
    'A fila gira: cada volta dá a cada processo uma fatia e registra quem terminou.',
  ),
  rec: [
    associar(
      'Associe o algoritmo à ideia.',
      [
        ['FCFS', 'Ordem de chegada'],
        ['SJF', 'O mais curto primeiro'],
        ['Round Robin', 'Fatias de tempo iguais'],
        ['Inanição', 'Processo que nunca consegue rodar'],
      ],
      'Algoritmos de escalonamento.',
    ),
    completar(
      'Complete: a fatia de tempo do Round Robin se chama ___.',
      'fatia de tempo = ___',
      [{ aceitas: ['quantum'], feedback: 'Quantum.' }],
      'Quantum.',
    ),
  ],
  explique: {
    enunciado: 'Compare FCFS e Round Robin quanto à justiça e ao tempo de resposta.',
    modelo:
      'No FCFS os processos rodam na ordem de chegada até terminar, então um processo longo atrasa todos os outros e o tempo de resposta piora. No Round Robin cada processo recebe uma fatia (quantum) e volta ao fim da fila, o que dá uma resposta mais rápida e distribui a CPU de forma mais justa, ao custo de mais trocas de contexto.',
    rubrica: ['Explicou o FCFS', 'Explicou o Round Robin', 'Comparou resposta e justiça'],
  },
  resumo: [
    'Escalonador escolhe quem usa a CPU.',
    'FCFS, SJF e Round Robin trocam justiça e eficiência.',
    'Quantum pequeno: muitas trocas; grande: vira FCFS.',
    'Preemptivo permite retirar a CPU.',
  ],
  cards: [
    ['O que é quantum?', 'Fatia de tempo do Round Robin.'],
    ['O que é inanição?', 'Processo que fica sem rodar indefinidamente.'],
    ['Tempo de retorno?', 'Do chegar até terminar.'],
    ['O que é MLFQ?', 'Filas multinível com feedback.'],
  ],
  conexoes: {
    disciplinas: [
      'Estruturas de dados: o escalonador usa filas.',
      'Redes: roteadores também escalonam pacotes.',
      'Infraestrutura: cotas de CPU em contêineres e VMs.',
    ],
    profissional:
      'Entender escalonamento ajuda a ajustar prioridades e a diagnosticar lentidão em servidores.',
  },
});
