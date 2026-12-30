import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'python.m04.a03',
  resumo:
    'Fazer várias coisas ao mesmo tempo: diferença entre tarefas de CPU e de espera (E/S), threads, asyncio, processos e o que é o GIL, para escolher a ferramenta certa.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Esperar é o problema (quase sempre)',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Muitos programas passam a maior parte do tempo **esperando**: uma resposta de API, uma consulta ao banco, a leitura de um arquivo. Enquanto espera, o processador fica ocioso. A **concorrência** permite aproveitar esse tempo para fazer outras coisas. Mas existem dois tipos de tarefa muito diferentes, e a escolha da ferramenta depende de qual é o seu caso.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo de tarefa', 'Gargalo', 'Exemplos', 'Ferramenta indicada'],
              linhas: [
                [
                  'Limitada por E/S (I/O-bound)',
                  'esperar rede, disco, banco',
                  'baixar 100 páginas, chamar APIs',
                  'threads ou asyncio',
                ],
                [
                  'Limitada por CPU (CPU-bound)',
                  'cálculo no processador',
                  'processar imagens, simulações, criptografia',
                  'multiprocessing (vários processos)',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                '**Concorrência** é estruturar o programa para lidar com várias tarefas em andamento (intercaladas). **Paralelismo** é executá-las literalmente ao mesmo tempo, em vários núcleos. Uma coisa não implica a outra.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Thread',
                  texto: 'Linha de execução dentro de um processo; compartilha memória.',
                },
                {
                  termo: 'asyncio',
                  texto: 'Concorrência cooperativa em uma só thread, com async/await.',
                },
                { termo: 'Processo', texto: 'Programa independente, com memória própria.' },
                {
                  termo: 'GIL',
                  texto:
                    'Trava global do interpretador CPython que permite só uma thread executando código Python por vez.',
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
          titulo: 'O GIL em uma frase',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'No CPython (a implementação padrão), o **GIL** (*Global Interpreter Lock*) faz com que só **uma thread por vez** execute código Python. Por isso threads **não aceleram** cálculos pesados. Mas, durante esperas de E/S, a thread libera o GIL, então threads funcionam muito bem para tarefas de rede e disco. Para CPU, use **processos**, cada um com seu próprio interpretador e GIL. (Versões recentes do Python têm modos experimentais sem GIL, que estão amadurecendo.)',
            },
          ],
        },
        {
          titulo: 'Threads para E/S',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'from concurrent.futures import ThreadPoolExecutor\nimport requests\n\nurls = [f"https://api.exemplo.com/item/{i}" for i in range(20)]\n\ndef baixar(url):\n    return requests.get(url, timeout=10).status_code\n\nwith ThreadPoolExecutor(max_workers=8) as pool:\n    resultados = list(pool.map(baixar, urls))',
              legenda:
                'Oito requisições em andamento ao mesmo tempo, em vez de uma depois da outra. O `with` espera o término e limpa tudo.',
            },
          ],
        },
        {
          titulo: 'asyncio: async e await',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import asyncio\n\nasync def buscar(nome, segundos):\n    print(f"{nome}: início")\n    await asyncio.sleep(segundos)      # "espera" sem bloquear as outras tarefas\n    print(f"{nome}: fim")\n    return nome\n\nasync def main():\n    resultados = await asyncio.gather(\n        buscar("A", 2), buscar("B", 1), buscar("C", 1.5)\n    )\n    print(resultados)\n\nasyncio.run(main())    # total ~2s, e não 4.5s',
              legenda:
                '`async def` cria uma corrotina; `await` cede o controle enquanto espera; `gather` roda várias juntas.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'O asyncio é **cooperativo**: uma tarefa só passa a vez no `await`. Se uma corrotina faz um cálculo longo ou uma chamada **bloqueante** (como `requests.get` ou `time.sleep`), ela trava todas as outras.',
            },
          ],
        },
        {
          titulo: 'Processos para CPU',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'from concurrent.futures import ProcessPoolExecutor\n\ndef pesado(n):\n    return sum(i * i for i in range(n))\n\nif __name__ == "__main__":          # obrigatório em Windows e macOS\n    with ProcessPoolExecutor() as pool:\n        print(list(pool.map(pesado, [10_000_000] * 4)))',
              legenda:
                'Cada tarefa roda em um processo e núcleo diferentes: aproveita todo o processador.',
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
          titulo: 'Como escolher',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Situação', 'Escolha'],
              linhas: [
                ['Chamar muitas APIs com biblioteca bloqueante (requests)', 'ThreadPoolExecutor'],
                [
                  'Muitas conexões simultâneas com bibliotecas async (httpx, aiohttp, FastAPI)',
                  'asyncio',
                ],
                ['Processar muitos arquivos/imagens com cálculo pesado', 'ProcessPoolExecutor'],
                [
                  'Um script simples e rápido',
                  'nada disso: sequencial é mais simples e suficiente',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Um servidor FastAPI com rotas `async def` atende milhares de clientes em uma só thread, porque quase todo o tempo é espera (banco, rede). Já um endpoint que redimensiona imagens deve delegar o trabalho a processos ou a uma fila de tarefas (Celery, RQ).',
            },
          ],
        },
        {
          titulo: 'Cuidando de dados compartilhados',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import threading\n\ncontador = 0\ntrava = threading.Lock()\n\ndef incrementar():\n    global contador\n    for _ in range(100_000):\n        with trava:               # só uma thread por vez altera o contador\n            contador += 1\n\nts = [threading.Thread(target=incrementar) for _ in range(4)]\n[t.start() for t in ts]; [t.join() for t in ts]\nprint(contador)    # 400000, sempre',
              legenda:
                'Sem a trava, `contador += 1` (ler, somar, gravar) pode ser intercalado entre threads e perder contagens.',
            },
          ],
        },
        {
          titulo: 'Medindo antes de otimizar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Meça o tempo antes e depois com `time.perf_counter()`. Concorrência traz custo de complexidade; só vale quando o ganho é real. Muitas vezes, o maior ganho vem de **reduzir as chamadas** (cache, lote) e não de paralelizá-las.',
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
                '**Usar threads para cálculo pesado.** O GIL impede o ganho; o programa pode até ficar mais lento. Use processos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Bloquear o laço de eventos.** Chamar `time.sleep` ou `requests.get` dentro de uma corrotina trava todo o asyncio. Use `await asyncio.sleep` e bibliotecas assíncronas, ou `asyncio.to_thread`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Condição de corrida** (race condition): duas threads alteram o mesmo dado sem sincronização. Resultado imprevisível, difícil de reproduzir. Use `Lock`, filas (`queue.Queue`) ou evite estado compartilhado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer o `await`.** Chamar `buscar()` sem `await` apenas cria a corrotina; ela nunca roda (e o Python avisa "coroutine was never awaited").',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Limites:** disparar milhares de requisições ao mesmo tempo pode derrubar o servidor de destino ou bloquear o seu IP. Limite a concorrência (`max_workers`, `asyncio.Semaphore`) e respeite os limites de uso (*rate limit*) das APIs.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Prefira passar mensagens (filas) a compartilhar variáveis.',
                'Defina **timeouts** em toda operação de rede.',
                'Trate exceções dentro das tarefas: em `gather`, uma falha pode derrubar o grupo (use `return_exceptions=True` se preciso).',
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
                ['E/S', 'threads ou asyncio'],
                ['CPU', 'processos (multiprocessing)'],
                ['GIL', 'uma thread executa Python por vez (CPython)'],
                ['async/await', 'concorrência cooperativa em uma thread'],
                ['Lock', 'protege dados compartilhados'],
                ['Medir', 'sempre antes de concluir que ficou mais rápido'],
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
                ['Baixar 100 páginas: qual ferramenta?', 'threads ou asyncio'],
                ['Processar 50 imagens pesadas: qual?', 'processos'],
                ['Por que `time.sleep` em async é ruim?', 'bloqueia o laço de eventos'],
                [
                  'O que é uma condição de corrida?',
                  'resultado depende da ordem imprevisível das threads',
                ],
                ['O que o GIL limita?', 'execução simultânea de código Python em threads'],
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
                'Próxima aula: **dados com pandas e APIs com FastAPI**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
