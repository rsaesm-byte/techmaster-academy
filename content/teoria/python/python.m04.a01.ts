import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'python.m04.a01',
  resumo:
    'Decoradores (funções que envolvem funções) e gerenciadores de contexto (with): como adicionar comportamento sem mexer no código original, e como garantir que recursos sejam sempre liberados.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Acrescentar comportamento sem reescrever',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Imagine querer medir o tempo de dez funções, registrar logs ou exigir login. Copiar o mesmo código em todas seria repetitivo e arriscado. Um **decorador** resolve isso: é uma função que recebe outra função e devolve uma versão **turbinada** dela. A sintaxe `@decorador` acima do `def` é só um atalho. Já o **gerenciador de contexto** (`with`) garante que algo seja **preparado antes e limpo depois** de um bloco, mesmo quando há erro.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Os dois se apoiam na mesma base que você já viu: funções são objetos. Decorar é **substituir** uma função por outra que a envolve; o `with` é **entrar e sair** de um contexto com segurança.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Decorador',
                  texto:
                    'Função que recebe uma função e devolve outra, normalmente com comportamento extra.',
                },
                { termo: 'Wrapper', texto: 'A função interna que "embrulha" a original.' },
                {
                  termo: 'Gerenciador de contexto',
                  texto: 'Objeto usado com `with`, que define o que fazer ao entrar e ao sair.',
                },
                {
                  termo: 'contextlib',
                  texto: 'Módulo com atalhos para criar gerenciadores de contexto.',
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
          titulo: 'Um decorador passo a passo',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import time\nfrom functools import wraps\n\ndef cronometrar(func):\n    @wraps(func)                          # preserva nome e docstring da original\n    def wrapper(*args, **kwargs):\n        inicio = time.perf_counter()\n        resultado = func(*args, **kwargs)  # chama a função de verdade\n        fim = time.perf_counter()\n        print(f"{func.__name__} levou {fim - inicio:.4f}s")\n        return resultado\n    return wrapper\n\n@cronometrar\ndef somar_ate(n):\n    return sum(range(n))\n\nprint(somar_ate(1_000_000))',
              legenda:
                '`@cronometrar` equivale a `somar_ate = cronometrar(somar_ate)`. O `*args, **kwargs` faz o wrapper aceitar qualquer assinatura.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Sempre use `@functools.wraps(func)` no wrapper. Sem ele, a função decorada perde o nome (`__name__`) e a documentação, o que atrapalha depuração e ferramentas.',
            },
          ],
        },
        {
          titulo: 'Decorador com parâmetros',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def repetir(vezes):\n    def decorador(func):\n        @wraps(func)\n        def wrapper(*args, **kwargs):\n            for _ in range(vezes):\n                resultado = func(*args, **kwargs)\n            return resultado\n        return wrapper\n    return decorador\n\n@repetir(3)\ndef ola():\n    print("Olá")',
              legenda: 'Três níveis: `repetir(3)` devolve o decorador, que devolve o wrapper.',
            },
          ],
        },
        {
          titulo: 'Decoradores prontos que você já vai usar',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Decorador', 'Para que serve'],
              linhas: [
                ['@property', 'método usado como atributo'],
                ['@staticmethod / @classmethod', 'métodos sem objeto / com a classe'],
                ['@dataclass', 'gera métodos de classes de dados'],
                ['@functools.lru_cache', 'guarda resultados já calculados (memoização)'],
                ['@app.get("/rota")', 'registra uma rota no FastAPI'],
                ['@pytest.fixture', 'define dados reutilizáveis nos testes'],
              ],
            },
          ],
        },
        {
          titulo: 'Gerenciadores de contexto',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'from contextlib import contextmanager\nimport time\n\n@contextmanager\ndef medir(nome):\n    inicio = time.perf_counter()\n    try:\n        yield                       # aqui roda o bloco do with\n    finally:\n        print(f"{nome}: {time.perf_counter() - inicio:.3f}s")   # roda SEMPRE\n\nwith medir("soma"):\n    sum(range(5_000_000))',
              legenda:
                'Tudo antes do `yield` é a entrada; tudo depois (no `finally`) é a saída, com ou sem erro.',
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
          titulo: 'Cache com lru_cache',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'from functools import lru_cache\n\n@lru_cache(maxsize=None)\ndef fib(n):\n    return n if n < 2 else fib(n - 1) + fib(n - 2)\n\nprint(fib(80))   # instantâneo; sem o cache levaria uma eternidade',
              legenda:
                'Resultados já calculados são reaproveitados: a recursão ingênua de Fibonacci vira linear.',
            },
          ],
        },
        {
          titulo: 'Exigir permissão',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def exige_admin(func):\n    @wraps(func)\n    def wrapper(usuario, *args, **kwargs):\n        if not usuario.get("admin"):\n            raise PermissionError("apenas administradores")\n        return func(usuario, *args, **kwargs)\n    return wrapper\n\n@exige_admin\ndef apagar_dados(usuario):\n    return "apagado"\n\nprint(apagar_dados({"nome": "ana", "admin": True}))',
              legenda:
                'A regra de segurança fica em **um** lugar e é aplicada com uma linha em cada função protegida.',
            },
          ],
        },
        {
          titulo: 'Gerenciador de contexto como classe',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'class Transacao:\n    def __enter__(self):\n        print("iniciar")\n        return self\n    def __exit__(self, tipo, valor, tb):\n        if tipo is None:\n            print("confirmar (commit)")\n        else:\n            print("desfazer (rollback)")\n        return False           # False: não esconde a exceção\n\nwith Transacao():\n    print("trabalhando")',
              legenda:
                '`__exit__` recebe os dados do erro (se houver) e decide o que fazer. É o mesmo padrão das transações de banco e dos arquivos.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Outros usos: `with lock:` (travas de concorrência), `with tempfile.TemporaryDirectory():`, `with suppress(FileNotFoundError):` (ignora um erro específico de forma explícita).',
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
                '**Esquecer o `return wrapper`** (o decorador devolve `None` e a função "some").',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer de devolver o resultado** dentro do wrapper: a função decorada passa a devolver `None`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer `@wraps`**: perde nome, docstring e confunde depuradores e frameworks que dependem deles.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Misturar `@decorador` e `@decorador()`.** Um decorador com parâmetros precisa de parênteses mesmo quando usa valores padrão.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Decoradores **escondem** o que a função faz. Muitas camadas empilhadas (`@a @b @c`) dificultam a leitura e o debug. Use para preocupações transversais (log, tempo, permissão, cache), não para lógica de negócio.',
            },
          ],
        },
        {
          titulo: 'Por dentro: a ordem dos decoradores',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Decoradores empilhados são aplicados **de baixo para cima** (o mais próximo do `def` primeiro) e executam **de cima para baixo** na chamada. Em `@autenticar` sobre `@cronometrar`, a chamada passa primeiro pela autenticação e depois pelo cronômetro, que mede só a função em si. Inverter a ordem mudaria o que é medido. Em frameworks web, a ordem de `@app.get(...)` e de decoradores de segurança é um clássico motivo de bug: o registro da rota deve vir **por cima** para registrar a versão já decorada.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Use `functools.wraps` e `*args, **kwargs` sempre.',
                'Documente o que o decorador altera (tempo, retorno, exceções).',
                'Prefira `with` a `try/finally` manual para abrir e fechar recursos.',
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
                ['Decorador', 'recebe função, devolve função'],
                ['@x', 'atalho para f = x(f)'],
                ['wraps', 'preserva nome e docstring'],
                ['Decorador com parâmetros', 'três níveis de função'],
                ['with', 'entrar e sair com segurança'],
                ['@contextmanager', 'yield separa a entrada da saída'],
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
                ['O que @cronometrar acima de def f faz?', 'substitui f por cronometrar(f)'],
                ['Por que usar @wraps?', 'manter nome e documentação da original'],
                ['Quando roda o finally de um contextmanager?', 'sempre, com ou sem erro'],
                ['Qual decorador evita recalcular resultados?', 'functools.lru_cache'],
                ['Em que ordem se aplicam decoradores empilhados?', 'de baixo para cima'],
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
                'Próxima aula: **testes com pytest e tipagem estática**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
