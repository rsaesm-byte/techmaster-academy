import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'javascript.m02.a05',
  resumo:
    'Código assíncrono: por que existe, callbacks, Promises, async/await, Promise.all, fetch, ordem de execução (event loop), cancelamento e tratamento de erros em operações demoradas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Não travar enquanto espera',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Buscar dados na rede, ler um arquivo e esperar um tempo são operações **lentas**. Se o JavaScript ficasse parado esperando, a página inteira congelaria. Por isso essas operações são **assíncronas**: você as **inicia**, o programa segue em frente, e uma função é chamada **quando o resultado chegar**. As **Promises** e o **async/await** são a forma moderna e legível de lidar com isso.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em pedir uma pizza: você faz o pedido (inicia), continua sua vida e é avisado quando chega. Uma **Promise** é o **comprovante do pedido**: pode estar pendente, entregue (resolvida) ou cancelada por problema (rejeitada).',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Promise', texto: 'Objeto que representa um resultado futuro.' },
                {
                  termo: 'async / await',
                  texto: 'Sintaxe para escrever código assíncrono como se fosse sequencial.',
                },
                {
                  termo: 'fetch',
                  texto: 'Função do navegador que faz requisições HTTP e devolve Promise.',
                },
                {
                  termo: 'Event loop',
                  texto: 'Mecanismo que executa o código e os resultados prontos, um de cada vez.',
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
          titulo: 'Os três estados de uma Promise',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Estado', 'Significa', 'Como reagir'],
              linhas: [
                ['pending', 'ainda em andamento', 'aguardar'],
                ['fulfilled', 'terminou com sucesso', '.then(valor) ou await'],
                ['rejected', 'terminou com erro', '.catch(erro) ou try/catch'],
              ],
            },
          ],
        },
        {
          titulo: 'Promises e then/catch',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'fetch("/api/usuarios/1")\n  .then((resposta) => {\n    if (!resposta.ok) throw new Error("falhou: " + resposta.status);\n    return resposta.json();\n  })\n  .then((usuario) => console.log(usuario.nome))\n  .catch((erro) => console.error(erro))\n  .finally(() => console.log("fim"));',
              legenda:
                'Cada `.then` devolve uma nova Promise, formando uma **cadeia**. Um único `.catch` no fim pega o erro de qualquer etapa.',
            },
          ],
        },
        {
          titulo: 'async / await',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'async function carregarUsuario(id) {\n  try {\n    const resposta = await fetch(`/api/usuarios/${id}`);\n    if (!resposta.ok) throw new Error(`Erro ${resposta.status}`);\n    const usuario = await resposta.json();\n    return usuario;\n  } catch (erro) {\n    console.error("Falha ao carregar:", erro);\n    return null;\n  }\n}\n\nconst u = await carregarUsuario(1);   // await no topo funciona em módulos',
              legenda:
                '`async` faz a função **sempre devolver uma Promise**; `await` pausa **só aquela função** até o resultado, sem travar a página.',
            },
          ],
        },
        {
          titulo: 'Esperando várias coisas',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                '// Em paralelo: o tempo total é o da mais lenta\nconst [usuario, pedidos] = await Promise.all([\n  fetch("/api/usuario").then((r) => r.json()),\n  fetch("/api/pedidos").then((r) => r.json()),\n]);\n\n// Tolerante a falhas: nunca rejeita, informa o resultado de cada uma\nconst resultados = await Promise.allSettled([a(), b()]);\n\n// A primeira a terminar vence\nconst rapida = await Promise.race([servidorA(), servidorB()]);',
              legenda:
                '`Promise.all` rejeita se **qualquer** uma falhar; `allSettled` espera todas e informa sucesso ou falha de cada uma.',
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
          titulo: 'Sequencial versus paralelo',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const esperar = (ms) => new Promise((ok) => setTimeout(ok, ms));\n\n// Sequencial: 2 s no total\nawait esperar(1000);\nawait esperar(1000);\n\n// Paralelo: 1 s no total\nawait Promise.all([esperar(1000), esperar(1000)]);',
              legenda:
                'Requisições **independentes** devem rodar em paralelo; só use sequencial quando uma depende do resultado da outra.',
            },
          ],
        },
        {
          titulo: 'Ordem de execução',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'console.log("1");\nsetTimeout(() => console.log("2 (timer)"), 0);\nPromise.resolve().then(() => console.log("3 (promise)"));\nconsole.log("4");\n// Saída: 1, 4, 3 (promise), 2 (timer)',
              legenda:
                'Primeiro roda todo o código **síncrono**; depois as **microtarefas** (promises); por fim as **tarefas** (timers, eventos). Por isso até um `setTimeout` de 0 ms vem depois.',
            },
          ],
        },
        {
          titulo: 'Boa experiência: carregando, erro e cancelamento',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'let controlador;\nasync function buscar(termo) {\n  controlador?.abort();                    // cancela a busca anterior\n  controlador = new AbortController();\n  mostrarCarregando(true);\n  try {\n    const r = await fetch(`/api/busca?q=${encodeURIComponent(termo)}`, {\n      signal: controlador.signal,\n    });\n    if (!r.ok) throw new Error(`Erro ${r.status}`);\n    mostrarResultados(await r.json());\n  } catch (e) {\n    if (e.name !== "AbortError") mostrarErro("Não foi possível buscar.");\n  } finally {\n    mostrarCarregando(false);\n  }\n}',
              legenda:
                'Em buscas enquanto a pessoa digita, cancelar a requisição antiga evita que uma resposta lenta e velha sobrescreva a nova.',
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
                '**Esquecer o `await`.** Você recebe uma Promise em vez do valor (`[object Promise]`), e o erro aparece longe dali.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`await` dentro de `forEach`.** O `forEach` não espera as funções assíncronas. Use `for...of` com `await` (sequencial) ou `Promise.all(lista.map(...))` (paralelo).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Promise rejeitada sem tratamento.** Gera `unhandledrejection`. Todo caminho assíncrono precisa de `try/catch` ou `.catch`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Sequencializar sem necessidade.** Três `await` em fila de chamadas independentes triplicam a espera.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Condição de corrida:** duas requisições disparadas em sequência podem terminar **fora de ordem**. Cancele a anterior (`AbortController`) ou descarte respostas antigas, senão a tela mostra dados desatualizados.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o event loop',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O JavaScript tem **uma thread** e um **laço de eventos**: ele executa o código atual até acabar, depois pega a próxima tarefa pronta da fila. Operações de rede e timers são feitas **pelo navegador** (fora da sua thread) e, ao terminar, colocam um aviso na fila. Isso explica por que `await` não bloqueia a página, e também por que um cálculo pesado **síncrono** congela tudo: nada mais roda enquanto ele não terminar. Para cálculos longos, use **Web Workers**, que executam em outra thread.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Prefira `async/await` à cadeia de `.then`, que fica mais legível.',
                'Trate sempre erros, estados de carregando e de vazio.',
                'Defina limites de tempo (`AbortSignal.timeout(5000)`) em chamadas de rede.',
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
                ['Promise', 'pending, fulfilled, rejected'],
                ['async/await', 'await pausa só a função; async devolve Promise'],
                ['Promise.all', 'em paralelo; falha se uma falhar'],
                ['allSettled', 'espera todas, informa cada resultado'],
                ['fetch', 'cheque response.ok; r.json() também é Promise'],
                ['AbortController', 'cancela requisições'],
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
                ['Por que o JS é assíncrono?', 'para não travar a página enquanto espera'],
                ['O que o await faz?', 'espera o resultado da Promise dentro da função async'],
                ['Como rodar chamadas independentes juntas?', 'Promise.all'],
                ['Qual a saída: log 1, setTimeout 0, Promise.then, log 4?', '1, 4, promise, timer'],
                ['Por que forEach com await falha?', 'forEach não espera as promises'],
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
                'Faça os exercícios e os desafios.',
                'Próxima aula: **projeto: modelando o estado do app**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
