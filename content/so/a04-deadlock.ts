import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const so04 = montar({
  id: 'so.m01.a04',
  titulo: 'Concorrência e deadlock',
  objetivo: 'Entender condições de corrida, exclusão mútua e as quatro condições do deadlock.',
  pre: ['so.m01.a03'],
  min: 35,
  diag: mc(
    'O processo A segura o recurso 1 e espera o 2; o B segura o 2 e espera o 1. O que acontece?',
    'Os dois ficam parados para sempre: deadlock',
    [
      [
        'Um deles termina primeiro e libera o outro',
        'Nenhum consegue avançar sem o recurso do outro.',
      ],
      [
        'O sistema escolhe um aleatoriamente e o encerra sempre',
        'Alguns sistemas fazem isso, mas não é automático.',
      ],
    ],
    'Espera circular.',
  ),
  simples: {
    titulo: 'Quando dividir dá problema',
    texto:
      '**Condição de corrida:** duas threads mexem no mesmo dado ao mesmo tempo e o resultado depende de quem chega primeiro (contador que perde incrementos).\n\n**Região crítica:** trecho que acessa o dado compartilhado. Precisa de **exclusão mútua**: um por vez, usando **mutex**, **semáforo** ou **monitor**.\n\n**Deadlock** (impasse): processos esperando uns pelos outros para sempre. Só ocorre se as **quatro condições de Coffman** valem juntas:\n1. **Exclusão mútua:** o recurso é de um por vez.\n2. **Posse e espera:** segura um e pede outro.\n3. **Não preempção:** ninguém tira o recurso à força.\n4. **Espera circular:** A espera B, B espera A (um ciclo).\n\nQuebrar **uma** delas evita o deadlock.',
    essencial:
      'Corrida: acesso simultâneo ao mesmo dado. Deadlock: espera circular. Quebre uma condição de Coffman.',
    guiado:
      'Para detectar deadlock:\n1. Desenhe "quem espera quem" como setas.\n2. Procure um ciclo.\n3. Com ciclo (e um recurso por vez), há deadlock.\n4. Para evitar: peça os recursos sempre na mesma ordem.',
    tecnico:
      'Estratégias: **prevenção** (negar uma condição de Coffman, como ordenar recursos), **evitação** (algoritmo do banqueiro), **detecção e recuperação** (achar o ciclo e matar ou reverter um processo) e **ignorar** (algoritmo do avestruz, comum em sistemas de uso geral). Parentes do deadlock: **livelock** (processos mudam de estado sem progredir) e **inanição**. O **problema dos filósofos** é o exemplo clássico.',
  },
  analogia: {
    titulo: 'Cruzamento travado',
    texto:
      'Quatro carros entram num cruzamento ao mesmo tempo, cada um esperando o da direita sair. Ninguém anda. Regra de preferência (ordem) ou semáforo (exclusão mútua) resolve.',
    limites:
      'Em software, é mais difícil enxergar o impasse: ele aparece como um programa "congelado".',
  },
  demo: {
    titulo: 'Condição de corrida simulada',
    instrucoes:
      'Execute: sem exclusão mútua, as duas "threads" perdem atualizações. Depois troque para atualizar na ordem.',
    simulacao: {
      tipo: 'js',
      codigo:
        'let contador = 0;\nconst leitura1 = contador;\nconst leitura2 = contador;\ncontador = leitura1 + 1;\ncontador = leitura2 + 1;\nconsole.log("esperado: 2");\nconsole.log("obtido:", contador);',
    },
  },
  tecnica: {
    titulo: 'Evitando deadlock na prática',
    texto:
      '**Ordem global:** todos pedem os recursos na mesma ordem (sempre o 1 antes do 2).\n**Tempo limite:** desistir e tentar de novo se não conseguir o recurso.\n**Segurar pouco:** manter travas pelo menor tempo possível.\n**Menos travas:** estruturas imutáveis e filas reduzem a necessidade.',
  },
  diagrama: {
    titulo: 'Grafo de espera',
    nos: [
      { forma: 'inicio', texto: 'A espera B' },
      { forma: 'passo', texto: 'B espera C' },
      { forma: 'decisao', texto: 'C espera A? Fecha o ciclo' },
      { forma: 'fim', texto: 'Ciclo = deadlock; sem ciclo = só uma fila' },
    ],
    descricao: 'Procura-se um ciclo no grafo de "quem espera quem".',
  },
  exemplo: {
    titulo: 'Ordem dos recursos',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Processo A: pega R1, depois R2\nProcesso B: pega R2, depois R1   <- risco de deadlock\n\nSolução: os dois pegam R1, depois R2 (mesma ordem)',
    },
    comentarios: [
      { linha: 2, texto: 'Ordens opostas permitem cada um segurar um recurso e esperar o outro.' },
      { linha: 4, texto: 'Com a mesma ordem, a espera circular se torna impossível.' },
    ],
  },
  extra: {
    contexto:
      'Quando vários programas dividem recursos, dois problemas aparecem: resultados errados por acesso simultâneo e travamento por espera mútua.',
    fundamentos:
      '**Condição de corrida:** ler, somar e gravar não é uma operação única. Duas threads podem ler o mesmo valor e uma sobrescrever a outra. A solução é tornar o trecho **atômico** com exclusão mútua (mutex).\n\n**Deadlock:** exige as quatro condições de Coffman juntas. Prevenção: negar uma delas (ordem global de recursos nega a espera circular). Detecção: procurar ciclo no grafo de espera. Recuperação: encerrar ou reverter um processo.\n\n**Problema dos filósofos:** cinco filósofos e cinco garfos; se todos pegam o garfo da esquerda ao mesmo tempo, ninguém come.',
    casos:
      '**Caso 1: dois depósitos simultâneos.** Saldo 100, dois depósitos de 10 sem trava podem terminar em 110 em vez de 120.\n\n**Caso 2: banco de dados.** Duas transações que atualizam as mesmas duas linhas em ordem oposta entram em deadlock; o banco encerra uma delas.\n\n**Caso 3: servidor congelado.** Duas threads seguram cada uma uma trava que a outra quer; o thread dump mostra o ciclo.',
  },
  guiado: [
    mc(
      'Qual condição de Coffman se quebra ao pedir os recursos sempre na mesma ordem?',
      'Espera circular',
      [
        ['Exclusão mútua', 'Os recursos continuam sendo de um por vez.'],
        ['Não preempção', 'Ninguém passa a tirar recursos à força.'],
      ],
      'Sem ordens opostas, não se forma ciclo.',
    ),
    prever(
      'Dois processos incrementam um contador compartilhado 1000 vezes cada, sem exclusão mútua. O resultado correto seria 2000. O que pode acontecer?',
      'contador = 0\nA: 1000 x (ler, somar, gravar)\nB: 1000 x (ler, somar, gravar)',
      ['menos de 2000', 'menor que 2000', 'menos que 2000'],
      'Leituras e gravações se misturam e algumas atualizações se perdem: o resultado fica abaixo de 2000.',
      [
        {
          resposta: '2000',
          feedback: 'Seria o resultado ideal, mas a corrida pode perder atualizações.',
        },
      ],
    ),
  ],
  indep: [
    mc(
      'O que é uma região crítica?',
      'Trecho de código que acessa um dado compartilhado e precisa de exclusão mútua',
      [
        ['Trecho que sempre falha', 'Não é um defeito; é uma região sensível.'],
        ['Um erro de compilação', 'Isso não tem relação com compilação.'],
      ],
      'Só uma thread por vez deve estar nela.',
    ),
    mc(
      'Qual é a diferença entre deadlock e livelock?',
      'No livelock os processos continuam mudando de estado sem fazer progresso',
      [
        ['Não há diferença', 'Há uma: no deadlock ficam parados.'],
        ['O livelock só acontece em redes', 'Pode ocorrer em qualquer sistema concorrente.'],
      ],
      'No deadlock, ficam bloqueados; no livelock, ocupados e sem avançar.',
    ),
  ],
  desafio: programaJs(
    'Escreva temDeadlock(esperas): cada espera é [a, b], significando "o processo a espera o processo b". Devolva true se existe um ciclo (por exemplo, 1 espera 2 e 2 espera 1; um processo esperar a si mesmo também conta). Sem esperas, devolve false.',
    'function temDeadlock(esperas) {\n  // seu código aqui\n}',
    'function temDeadlock(esperas) {\n  const adj = new Map();\n  for (const [a, b] of esperas) {\n    if (!adj.has(a)) adj.set(a, []);\n    adj.get(a).push(b);\n  }\n  const estado = new Map();\n  function visitar(n) {\n    if (estado.get(n) === 1) return true;\n    if (estado.get(n) === 2) return false;\n    estado.set(n, 1);\n    for (const m of adj.get(n) ?? []) if (visitar(m)) return true;\n    estado.set(n, 2);\n    return false;\n  }\n  for (const n of adj.keys()) if (visitar(n)) return true;\n  return false;\n}',
    'temDeadlock',
    [
      {
        argumentos: [
          [
            [1, 2],
            [2, 1],
          ],
        ],
        esperado: true,
      },
      {
        argumentos: [
          [
            [1, 2],
            [2, 3],
          ],
        ],
        esperado: false,
      },
      {
        argumentos: [
          [
            [1, 2],
            [2, 3],
            [3, 1],
          ],
        ],
        esperado: true,
      },
      { argumentos: [[]], esperado: false },
      { argumentos: [[[1, 1]]], esperado: true },
    ],
    [
      'Monte um mapa de quem espera quem.',
      'Percorra em profundidade marcando o caminho atual.',
      'Achar um nó que já está no caminho atual indica ciclo.',
    ],
    'Detectar deadlock é detectar ciclo no grafo de espera.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Mutex', 'Trava de exclusão mútua'],
        ['Condição de corrida', 'Resultado depende de quem chega primeiro'],
        ['Deadlock', 'Espera circular permanente'],
        ['Livelock', 'Muda de estado sem progredir'],
      ],
      'Vocabulário de concorrência.',
    ),
    completar(
      'Complete: as condições necessárias do deadlock levam o nome de ___.',
      'condições de ___',
      [{ aceitas: ['coffman'], feedback: 'Condições de Coffman.' }],
      'Coffman.',
    ),
  ],
  explique: {
    enunciado: 'Explique as quatro condições de Coffman e uma forma de evitar o deadlock.',
    modelo:
      'O deadlock exige exclusão mútua, posse e espera, não preempção e espera circular, todas ao mesmo tempo. Basta quebrar uma: por exemplo, fazer todos os processos pedirem os recursos na mesma ordem elimina a espera circular.',
    rubrica: [
      'Citou as quatro condições',
      'Explicou que basta quebrar uma',
      'Deu um exemplo de prevenção',
    ],
  },
  resumo: [
    'Corrida: acesso simultâneo sem controle.',
    'Exclusão mútua: um por vez na região crítica.',
    'Deadlock exige as 4 condições de Coffman.',
    'Peça recursos sempre na mesma ordem.',
  ],
  cards: [
    ['O que é mutex?', 'Trava que garante um acesso por vez.'],
    ['Espera circular?', 'Ciclo de processos esperando uns pelos outros.'],
    ['Algoritmo do banqueiro?', 'Evitação de deadlock concedendo recursos só se for seguro.'],
    ['Problema dos filósofos?', 'Exemplo clássico de deadlock e inanição.'],
  ],
  conexoes: {
    disciplinas: [
      'Banco de Dados: travas e deadlock em transações.',
      'Estruturas de dados: filas e estruturas seguras para concorrência.',
      'Programação: async, threads e locks.',
    ],
    profissional:
      'Deadlocks em banco de dados e serviços travados são ocorrências reais para quem faz suporte e operação.',
  },
});
