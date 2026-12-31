import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'javascript.m02.a04',
  resumo:
    'Tipos de erro, lançar e capturar com throw e try/catch/finally, criar erros próprios, mensagens úteis, validação de entrada e depuração com console e DevTools.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Erros fazem parte do programa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Arquivo inexistente, rede fora do ar, texto malformado, campo vazio: **algum erro vai acontecer**. A diferença entre um programa amador e um profissional está no que ele faz quando acontece. O JavaScript representa falhas como **exceções**: elas interrompem o fluxo normal e sobem pela pilha de chamadas até alguém **capturar**, ou até derrubar a execução.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Trate o que você **sabe tratar** (mostrar mensagem, usar valor padrão, tentar de novo) e deixe subir o que não sabe. Engolir erros em silêncio é pior do que quebrar: o bug continua e ninguém vê.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'throw', texto: 'Lança um erro, interrompendo o fluxo.' },
                { termo: 'try / catch', texto: 'Tenta executar; se der erro, trata no catch.' },
                { termo: 'finally', texto: 'Executa sempre, com ou sem erro.' },
                { termo: 'Stack trace', texto: 'Lista das chamadas que levaram ao erro.' },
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
          titulo: 'try, catch, finally',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function lerConfig(texto) {\n  try {\n    return JSON.parse(texto);\n  } catch (erro) {\n    console.error("Configuração inválida:", erro.message);\n    return {};\n  } finally {\n    console.log("leitura finalizada");     // roda sempre\n  }\n}',
              legenda:
                'O `catch` recebe o objeto de erro: `name`, `message` e `stack` ajudam a entender o que houve.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Quando aparece'],
              linhas: [
                ['SyntaxError', 'JSON ou código mal escrito'],
                ['TypeError', 'usar valor do tipo errado (ex.: chamar undefined como função)'],
                ['ReferenceError', 'variável inexistente'],
                ['RangeError', 'valor fora do intervalo permitido'],
                ['Error', 'erro genérico, base de todos'],
              ],
            },
          ],
        },
        {
          titulo: 'Lançando erros',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function dividir(a, b) {\n  if (typeof a !== "number" || typeof b !== "number") {\n    throw new TypeError("dividir espera números");\n  }\n  if (b === 0) throw new RangeError("divisão por zero");\n  return a / b;\n}\n\ntry {\n  dividir(1, 0);\n} catch (e) {\n  if (e instanceof RangeError) console.log("Escolha um divisor diferente de zero.");\n  else throw e;                 // não sabe tratar: relança\n}',
              legenda:
                'Só capture o que você sabe tratar; para o resto, **relance** com `throw e`.',
            },
          ],
        },
        {
          titulo: 'Erros próprios',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'class ErroDeValidacao extends Error {\n  constructor(campo, mensagem) {\n    super(mensagem);\n    this.name = "ErroDeValidacao";\n    this.campo = campo;\n  }\n}\n\ntry {\n  throw new ErroDeValidacao("email", "E-mail inválido");\n} catch (e) {\n  if (e instanceof ErroDeValidacao) console.log(e.campo, e.message);\n}',
              legenda:
                'Erros com tipo e dados extras permitem decisões precisas: mostrar a mensagem **no campo certo**.',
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
          titulo: 'Padrões de tratamento',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Situação', 'Estratégia'],
              linhas: [
                ['Dado opcional que pode falhar', 'capturar e usar valor padrão'],
                ['Erro causado pelo usuário', 'mensagem clara, sem detalhes técnicos'],
                ['Falha de rede', 'avisar e oferecer tentar de novo'],
                ['Bug do programa', 'registrar (log) e interromper com segurança'],
                ['Recurso aberto (arquivo, conexão)', 'finally para liberar'],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'async function carregar() {\n  try {\n    const r = await fetch("/api/dados");\n    if (!r.ok) throw new Error(`Servidor respondeu ${r.status}`);\n    return await r.json();\n  } catch (e) {\n    mostrarAviso("Não foi possível carregar. Tente novamente.");\n    console.error(e);          // detalhe técnico vai para o log, não para a tela\n    return null;\n  }\n}',
              legenda:
                'Repare: `fetch` **não** lança erro em respostas 404 ou 500; é preciso checar `r.ok`.',
            },
          ],
        },
        {
          titulo: 'Depurando com as DevTools',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Ler a mensagem',
                  texto:
                    'O tipo e o texto do erro dizem o que houve; a primeira linha do stack indica onde.',
                },
                {
                  titulo: 'Reproduzir',
                  texto: 'Descubra o passo a passo mínimo que causa o problema.',
                },
                {
                  titulo: 'Inspecionar',
                  texto:
                    '`console.log` com rótulos, `console.table(lista)`, ou pontos de interrupção (`debugger`).',
                },
                { titulo: 'Isolar', texto: 'Remova código até sobrar só o essencial.' },
                {
                  titulo: 'Corrigir e testar',
                  texto: 'Escreva um teste que reproduz o bug antes de corrigir.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'console.table([{ id: 1, ok: true }, { id: 2, ok: false }]);\nconsole.group("carrinho");\nconsole.log("itens:", 3);\nconsole.groupEnd();\nconsole.time("calculo");\n// ...código...\nconsole.timeEnd("calculo");',
              legenda:
                '`console.table`, `group` e `time` deixam a depuração mais organizada que vários `console.log` soltos.',
            },
          ],
        },
        {
          titulo: 'Erros não capturados',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'window.addEventListener("error", (e) => registrar(e.error));\nwindow.addEventListener("unhandledrejection", (e) => registrar(e.reason));',
              legenda:
                'Esses ganchos globais são a **última rede de proteção**: servem para registrar e avisar, não para esconder bugs.',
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
                '**`catch` vazio.** `catch (e) {}` esconde o problema. No mínimo registre o erro.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Capturar tudo e seguir como se nada tivesse acontecido.** O programa continua com dados inconsistentes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Mostrar stack trace ou mensagens internas ao usuário.** Revela detalhes do sistema; mostre mensagem amigável e registre o detalhe.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Lançar texto** (`throw "falhou"`). Sem `Error` não há `stack` nem `name`. Lance sempre `new Error(...)`.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**try/catch não pega erros assíncronos soltos.** Em callbacks e promises não aguardadas o erro escapa. Use `await` dentro do `try` ou `.catch()` na promise (próxima aula).',
            },
          ],
        },
        {
          titulo: 'Por dentro: a pilha de chamadas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada função chamada entra numa **pilha**. Quando ocorre uma exceção, o motor desfaz a pilha de cima para baixo procurando um `catch`. Se chega ao fim sem achar, o erro é "não capturado" e aparece no console com o **stack trace**, a lista exata de funções e linhas percorridas. Ler o stack de baixo para cima mostra o **caminho** que levou ao problema; ler de cima para baixo mostra **onde** estourou. Em produção, serviços como Sentry coletam esses traços de todos os usuários, e **mapas de código (source maps)** traduzem o código minificado de volta ao original.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Valide cedo e falhe claro: mensagem específica, tipo de erro adequado.',
                'Separe a mensagem para o usuário do detalhe técnico para o log.',
                'Escreva testes para os caminhos de erro, não só para o caminho feliz.',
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
                ['try/catch/finally', 'tenta, trata, sempre executa o finally'],
                ['throw new Error', 'lance objetos Error, não textos'],
                ['Relançar', 'se não sabe tratar, throw e'],
                ['Erros próprios', 'class X extends Error'],
                ['fetch', 'não lança em 404/500: cheque r.ok'],
                ['Log vs tela', 'detalhe técnico no log, mensagem simples na tela'],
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
                ['O fetch lança erro em 404?', 'não, confira response.ok'],
                ['Quando roda o finally?', 'sempre'],
                ['Por que não usar catch vazio?', 'esconde bugs'],
                ['Como criar um erro com tipo próprio?', 'class extends Error'],
                ['O que o stack trace mostra?', 'a sequência de chamadas até o erro'],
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
                'Próxima aula: **Promises e async/await**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
