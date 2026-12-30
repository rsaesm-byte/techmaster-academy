import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'python.m02.a04',
  resumo:
    'Erros acontecem. Veja como capturar exceções com try/except/else/finally, escolher o tipo certo de erro, lançar os seus próprios com raise e criar exceções personalizadas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O erro não é o fim do programa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando algo dá errado (dividir por zero, abrir um arquivo inexistente, converter "abc" em número), Python **lança uma exceção**. Se ninguém a trata, o programa para e mostra o *traceback*. Com `try/except`, você **antecipa** o problema e decide o que fazer: tentar de novo, usar um valor padrão, avisar a pessoa de forma amigável ou registrar o erro e seguir.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Trate exceções **onde você sabe o que fazer com elas**. Capturar tudo "só para o programa não cair" esconde bugs. Um erro silencioso é pior do que um erro barulhento.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Exceção', texto: 'Objeto que representa um erro durante a execução.' },
                { termo: 'try / except', texto: 'Tenta executar; se falhar, trata.' },
                { termo: 'raise', texto: 'Lança uma exceção de propósito.' },
                { termo: 'finally', texto: 'Bloco que sempre executa, com ou sem erro.' },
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
          titulo: 'A estrutura completa',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'try:\n    valor = int(input("Número: "))\n    resultado = 100 / valor\nexcept ValueError:\n    print("Digite apenas números.")\nexcept ZeroDivisionError:\n    print("Não dá para dividir por zero.")\nelse:\n    print(f"Resultado: {resultado}")   # só roda se NÃO houve erro\nfinally:\n    print("Fim.")                      # roda sempre',
              legenda: 'Os `except` são testados em ordem; o primeiro que combina trata o erro.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Bloco', 'Quando executa'],
              linhas: [
                ['try', 'sempre, até o primeiro erro'],
                ['except TipoDeErro', 'se esse tipo de erro ocorrer no try'],
                ['else', 'se o try terminou sem erro'],
                ['finally', 'sempre, ao final (limpeza)'],
              ],
            },
          ],
        },
        {
          titulo: 'Exceções mais comuns',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Exceção', 'Causa típica'],
              linhas: [
                ['ValueError', 'valor inválido: int("abc")'],
                ['TypeError', 'tipo errado: "a" + 1'],
                ['KeyError', 'chave inexistente em dict'],
                ['IndexError', 'índice fora da lista'],
                ['FileNotFoundError', 'arquivo ou pasta inexistente'],
                ['ZeroDivisionError', 'divisão por zero'],
                ['AttributeError', 'atributo ou método inexistente'],
                ['PermissionError', 'sem permissão de acesso'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Todas herdam de `Exception`. Capturar `Exception` pega quase tudo (use só no nível mais externo, para registrar e encerrar com elegância). **Nunca** use `except:` vazio: ele captura até Ctrl+C.',
            },
          ],
        },
        {
          titulo: 'Lançando e criando exceções',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'class SaldoInsuficiente(Exception):\n    """Saque maior que o saldo."""\n\ndef sacar(saldo, valor):\n    if valor <= 0:\n        raise ValueError("valor deve ser positivo")\n    if valor > saldo:\n        raise SaldoInsuficiente(f"saldo {saldo}, pedido {valor}")\n    return saldo - valor\n\ntry:\n    sacar(50, 80)\nexcept SaldoInsuficiente as erro:\n    print("Recusado:", erro)',
              legenda:
                'Exceções próprias deixam o código expressivo: quem chama trata o caso específico.',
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
          titulo: 'Pedir um número até ser válido',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def ler_inteiro(pergunta):\n    while True:\n        try:\n            return int(input(pergunta))\n        except ValueError:\n            print("Valor inválido, tente de novo.")\n\nidade = ler_inteiro("Idade: ")',
              legenda:
                'O laço só termina quando o `int()` funciona: validação de entrada com try/except.',
            },
          ],
        },
        {
          titulo: 'Ler arquivo com tratamento',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'from pathlib import Path\n\ndef carregar(caminho):\n    try:\n        return Path(caminho).read_text(encoding="utf-8")\n    except FileNotFoundError:\n        print(f"Arquivo {caminho} não encontrado.")\n    except PermissionError:\n        print(f"Sem permissão para ler {caminho}.")\n    return None',
              legenda:
                'Cada erro previsto tem uma mensagem útil; o chamador recebe `None` quando falha.',
            },
          ],
        },
        {
          titulo: 'Registrar o erro de verdade (logging)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import logging\nlogging.basicConfig(level=logging.INFO, filename="app.log")\n\ntry:\n    processar()\nexcept Exception:\n    logging.exception("Falha ao processar")   # grava a mensagem e o traceback\n    raise                                      # relança para não esconder o erro',
              legenda:
                '`raise` sozinho dentro de um except relança o mesmo erro, preservando o traceback.',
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
                '**`except:` vazio ou `except Exception: pass`.** Engole qualquer erro, inclusive bugs de programação. No mínimo, registre.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Colocar código demais no `try`.** O bloco deve conter só a operação que pode falhar; assim você sabe qual linha causou o erro.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar exceções como controle de fluxo normal** onde um `if` seria mais claro (por exemplo, testar `in` antes de acessar uma chave).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer a ordem dos except.** Capturar `Exception` antes de `ValueError` faz o segundo nunca ser alcançado.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Mensagens de erro mostradas a **usuários** não devem expor detalhes internos (caminhos, comandos SQL, senhas). Mostre algo amigável e registre os detalhes no log.',
            },
          ],
        },
        {
          titulo: 'Encadeamento de exceções e mensagens úteis',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma boa mensagem de erro diz **o que aconteceu, onde e o que fazer**. Em vez de "erro", escreva "Não foi possível ler config.json: arquivo ausente. Crie-o a partir de config.exemplo.json". Quando você captura uma exceção de baixo nível e lança outra mais significativa, use `raise NovoErro(...) from erro_original`: o Python preserva a causa original no traceback, e quem depura enxerga a cadeia completa. Isso é essencial em sistemas com camadas (por exemplo, um erro de banco que vira um erro de negócio).',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Se `carregar_config()` falha ao ler o arquivo, ela pode lançar `ConfigInvalida("config.json ausente") from erro`. Quem chamou trata um único erro do seu domínio, e o log ainda mostra o `FileNotFoundError` que o originou. Assim a camada de cima não precisa conhecer detalhes de arquivos, e trocar o arquivo por um banco de dados no futuro não quebra quem usa a função.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Capture o tipo mais específico possível.',
                'Use `with` e `finally` para liberar recursos (arquivos, conexões).',
                'Valide entradas antes de operar quando for simples (`if b != 0`); use exceção quando o erro é realmente excepcional.',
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
                ['try / except', 'tenta e trata'],
                ['else', 'só se não houve erro'],
                ['finally', 'sempre executa'],
                ['raise', 'lança (ou relança) exceção'],
                ['Exceção própria', 'class MeuErro(Exception)'],
                ['Nunca', 'except: vazio; engolir erros'],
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
                ['int("abc") lança qual exceção?', 'ValueError'],
                ['Quando roda o else do try?', 'quando não houve exceção'],
                ['Para que serve o finally?', 'limpeza que deve ocorrer sempre'],
                ['Como relançar a exceção atual?', 'raise (sozinho)'],
                ['Por que não usar except vazio?', 'esconde bugs e captura até Ctrl+C'],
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
                'Próxima aula: **módulos, pip e ambientes virtuais**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
