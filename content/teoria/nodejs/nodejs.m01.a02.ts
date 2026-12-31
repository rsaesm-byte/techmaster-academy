import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'nodejs.m01.a02',
  resumo:
    'Node.js assíncrono: event loop, thread única, libuv, callbacks, Promises, async/await, Promise.all, fila de microtarefas, setTimeout, setImmediate, operações bloqueantes, worker threads e tratamento de erros.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Fazer muito com uma só thread',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O Node executa seu JavaScript em **uma única thread**, mas atende milhares de conexões porque **não fica esperando**: ao pedir uma leitura de arquivo, uma consulta ao banco ou uma chamada de rede, ele **delega** a operação ao sistema e segue para outra tarefa; quando o resultado chega, um **evento** coloca sua função de retorno na fila. O **event loop** é o laço que, repetidamente, pega o próximo evento pronto e o executa.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É um **garçom muito rápido**: anota o pedido da mesa 1, entrega à cozinha, vai à mesa 2... e só volta à mesa 1 quando o prato fica pronto. Se o garçom ficasse parado esperando a cozinha, o restaurante inteiro travaria.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                "console.log('1: início');\n\nsetTimeout(() => console.log('3: timer (fila de macrotarefas)'), 0);\nPromise.resolve().then(() => console.log('2: promise (microtarefa)'));\n\nconsole.log('1b: fim do código síncrono');\n// ordem: 1, 1b, 2, 3",
              legenda:
                'Primeiro todo o código síncrono; depois as **microtarefas** (Promises); depois os timers e I/O.',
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
          titulo: 'Callbacks, Promises e async/await',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                "// 1) callback (estilo antigo): o último argumento recebe (erro, resultado)\nimport fs from 'node:fs';\nfs.readFile('a.txt', 'utf8', (erro, texto) => {\n  if (erro) return console.error(erro.message);\n  console.log(texto);\n});\n\n// 2) Promise\nimport { readFile } from 'node:fs/promises';\nreadFile('a.txt', 'utf8')\n  .then(texto => console.log(texto))\n  .catch(erro => console.error(erro.message));\n\n// 3) async/await (o mais legível)\nasync function ler() {\n  try {\n    const texto = await readFile('a.txt', 'utf8');\n    console.log(texto);\n  } catch (erro) {\n    console.error(erro.message);\n  }\n}",
              legenda:
                'As três formas fazem a mesma coisa; `async/await` é açúcar sobre Promises e é o padrão atual.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Estado da Promise', 'Significado'],
              linhas: [
                ['pending (pendente)', 'a operação ainda não terminou'],
                ['fulfilled (cumprida)', 'terminou com sucesso e tem um valor'],
                ['rejected (rejeitada)', 'falhou e tem um erro'],
              ],
            },
          ],
        },
        {
          titulo: 'Sequencial x concorrente',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                '// sequencial: soma os tempos (300 ms + 300 ms = 600 ms)\nconst a = await buscarUsuario(1);\nconst b = await buscarPedidos(1);\n\n// concorrente: as duas andam juntas (~300 ms)\nconst [usuario, pedidos] = await Promise.all([buscarUsuario(1), buscarPedidos(1)]);\n\n// tolerante a falhas: espera todas, sem abortar na primeira falha\nconst resultados = await Promise.allSettled([buscarA(), buscarB()]);\nresultados.forEach(r => console.log(r.status, r.value ?? r.reason?.message));\n\n// a mais rápida / com tempo limite\nconst rapida = await Promise.race([buscarA(), tempoLimite(2000)]);',
              legenda: 'Use `Promise.all` apenas para operações **independentes**.',
            },
          ],
        },
        {
          titulo: 'As filas do event loop',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Fila', 'Exemplos', 'Quando roda'],
              linhas: [
                ['Código síncrono', 'instruções comuns', 'imediatamente, até terminar'],
                ['`process.nextTick`', 'callbacks muito urgentes', 'antes das microtarefas'],
                ['Microtarefas', '`.then`, `await`, `queueMicrotask`', 'logo após o código atual'],
                ['Timers', '`setTimeout`, `setInterval`', 'quando o prazo vence'],
                ['I/O (poll)', 'arquivos, rede, banco', 'quando o resultado chega'],
                ['`setImmediate`', 'callbacks após o I/O', 'fase "check"'],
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
          titulo: 'Chamando serviços em paralelo, com limite',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'async function buscarTodos(ids, limite = 5) {\n  const resultados = [];\n  for (let i = 0; i < ids.length; i += limite) {\n    const lote = ids.slice(i, i + limite);                       // lotes de 5\n    resultados.push(...await Promise.all(lote.map(id => buscarChamado(id))));\n  }\n  return resultados;\n}',
              legenda:
                'Disparar 5.000 chamadas de uma vez derruba serviços e esgota conexões: processe em **lotes**.',
            },
          ],
        },
        {
          titulo: 'Tempo limite e repetição',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const esperar = ms => new Promise(r => setTimeout(r, ms));\n\nasync function comTentativas(fn, tentativas = 3) {\n  for (let i = 1; i <= tentativas; i++) {\n    try { return await fn(); }\n    catch (erro) {\n      if (i === tentativas) throw erro;\n      await esperar(2 ** i * 100);                   // espera 200, 400... ms (backoff)\n    }\n  }\n}\n\nconst resposta = await fetch(url, { signal: AbortSignal.timeout(5000) });   // tempo limite',
              legenda: '`fetch` e `AbortSignal` são nativos no Node moderno.',
            },
          ],
        },
        {
          titulo: 'Trabalho pesado de CPU',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                "import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';\n\nif (isMainThread) {\n  const w = new Worker(new URL(import.meta.url), { workerData: 40 });\n  w.on('message', r => console.log('fib =', r));\n} else {\n  const fib = n => (n < 2 ? n : fib(n - 1) + fib(n - 2));\n  parentPort.postMessage(fib(workerData));          // roda em outra thread\n}",
              legenda:
                '**Worker threads** movem cálculos pesados para fora da thread principal, que continua atendendo.',
            },
          ],
        },
        {
          titulo: 'Roteiro para escrever código assíncrono no Node',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Use `async/await`', texto: 'Evite aninhar callbacks.' },
                {
                  titulo: 'Sempre trate erros',
                  texto: '`try/catch` em volta do `await`, e `.catch` em Promises soltas.',
                },
                {
                  titulo: 'Paralelize só o independente',
                  texto: '`Promise.all` com limite de concorrência.',
                },
                {
                  titulo: 'Nunca bloqueie a thread principal',
                  texto: 'Evite laços longos e APIs `...Sync` em servidores.',
                },
                { titulo: 'Imponha tempos limite', texto: 'Chamadas externas sempre com timeout.' },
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
                'Quase todo bug sutil em Node vem do assíncrono: um `await` esquecido, uma Promise sem `catch` que derruba o processo, chamadas em série que deveriam ser paralelas, ou um laço de CPU que congela o servidor. Entender o event loop é o que separa quem "usa" Node de quem consegue diagnosticar por que a API parou de responder sob carga.',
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
                '**Esquecer o `await`:** a função devolve uma Promise e o código segue sem o resultado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Promise rejeitada sem tratamento:** em versões atuais do Node, derruba o processo (`unhandledRejection`).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`forEach` com `async`:** `lista.forEach(async x => await ...)` não espera. Use `for...of` ou `Promise.all(lista.map(...))`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Bloquear o event loop:** `readFileSync` ou laços de milhões de iterações em um servidor travam **todas** as requisições.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Misturar callbacks e Promises** no mesmo fluxo: o erro some. Converta com `util.promisify`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`await` dentro de laços** quando as chamadas são independentes: lentidão desnecessária.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Paralelismo ilimitado:** sobrecarrega banco e APIs externas.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**`return` x `return await` dentro de `try`:** sem o `await`, o `catch` não captura a falha da Promise devolvida.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma API respondia normalmente e, por alguns segundos, parava de responder a todos. A causa foi uma rota de relatório que ordenava e processava 200 mil linhas em um laço síncrono: enquanto isso, o event loop não conseguia atender nenhuma outra requisição. A solução foi mover o cálculo para uma **worker thread** e, para volumes maiores, para uma fila de processamento em segundo plano, devolvendo ao cliente um identificador da tarefa.',
            },
          ],
        },
        {
          titulo: 'Por dentro: as fases do event loop',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O event loop do Node (implementado pela **libuv**) passa por fases em ciclo: **timers** (callbacks de `setTimeout`/`setInterval` vencidos), **pending callbacks**, **poll** (espera e processa eventos de I/O prontos), **check** (`setImmediate`) e **close callbacks**. Entre cada callback, o Node esvazia primeiro a fila de `process.nextTick` e depois a de **microtarefas** (Promises). Operações de arquivo, DNS e criptografia são executadas por um **pool de threads** da libuv (4 por padrão), enquanto as de rede usam mecanismos do sistema operacional (epoll, kqueue, IOCP). Por isso uma só thread JavaScript consegue coordenar milhares de conexões, desde que seu código não a monopolize.',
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
                ['Event loop', 'pega eventos prontos e executa os callbacks'],
                ['Thread única', 'um JavaScript por vez; I/O é delegado'],
                ['Promise', 'pendente, cumprida ou rejeitada'],
                ['`async/await`', 'forma legível de usar Promises'],
                ['`Promise.all`', 'paralelo para independentes'],
                ['Bloqueio', '`...Sync` e laços pesados travam tudo'],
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
                  'Por que o Node atende muitos clientes com uma thread?',
                  'porque delega I/O e não fica esperando',
                ],
                [
                  'O que roda primeiro: `setTimeout(0)` ou `Promise.then`?',
                  'a Promise (microtarefa)',
                ],
                [
                  'Por que `forEach(async ...)` é problemático?',
                  'ele não espera as Promises terminarem',
                ],
                ['Quando usar worker threads?', 'em cálculos pesados de CPU'],
                [
                  'O que acontece com uma Promise rejeitada sem tratamento?',
                  'pode derrubar o processo',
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
                'Próxima aula: **Servidor HTTP e Express: rotas, parâmetros e middlewares**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
