import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'javascript.m01.a02',
  resumo:
    'Tomar decisões no código: if/else, operadores de comparação e lógicos, curto-circuito, operador ternário, ?? e ?. , switch e como o JavaScript avalia valores verdadeiros e falsos.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Fazendo o programa escolher',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Sem decisões, um programa executa sempre as mesmas linhas, na mesma ordem. As **condicionais** permitem que ele **escolha** o que fazer conforme os dados: o usuário está logado? o saldo é suficiente? o campo foi preenchido? Quase toda regra de negócio é, no fundo, uma pilha de condicionais bem organizadas.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Toda condição se reduz a uma pergunta de **sim ou não** (verdadeiro ou falso). Em JavaScript, qualquer valor pode ser usado como condição, graças às regras de "truthy" e "falsy".',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'if / else', texto: 'Executa um bloco ou outro conforme a condição.' },
                { termo: '&& || !', texto: 'E, OU, NÃO: combinam condições.' },
                { termo: 'Ternário', texto: '`cond ? a : b`: if/else em forma de expressão.' },
                { termo: 'switch', texto: 'Escolha entre vários valores exatos.' },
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
          titulo: 'if, else if, else',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const nota = 7.5;\n\nif (nota >= 9) {\n  console.log("Excelente");\n} else if (nota >= 7) {\n  console.log("Aprovado");\n} else if (nota >= 5) {\n  console.log("Recuperação");\n} else {\n  console.log("Reprovado");\n}',
              legenda:
                'As condições são testadas **de cima para baixo**; só o primeiro bloco verdadeiro executa. Por isso, ordene da mais específica para a mais geral.',
            },
          ],
        },
        {
          titulo: 'Operadores de comparação e lógicos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Operador', 'Significa', 'Exemplo'],
              linhas: [
                ['===  !==', 'igual / diferente (estrito)', 'idade === 18'],
                ['<  <=  >  >=', 'menor, maior...', 'nota >= 7'],
                ['&&', 'E: as duas verdadeiras', 'logado && admin'],
                ['||', 'OU: pelo menos uma', 'sabado || domingo'],
                ['!', 'NÃO: inverte', '!ativo'],
                ['??', 'valor padrão para null/undefined', 'nome ?? "visitante"'],
                ['?.', 'acesso seguro (encadeamento opcional)', 'usuario?.endereco?.cidade'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                '`&&` e `||` fazem **curto-circuito**: avaliam da esquerda para a direita e param assim que o resultado é conhecido. `usuario && usuario.nome` não explode se `usuario` for `null`.',
            },
          ],
        },
        {
          titulo: 'Ternário e switch',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const idade = 20;\nconst categoria = idade >= 18 ? "adulto" : "menor";\n\nconst dia = "sab";\nswitch (dia) {\n  case "sab":\n  case "dom":\n    console.log("fim de semana");\n    break;\n  case "seg":\n    console.log("começo da semana");\n    break;\n  default:\n    console.log("dia útil");\n}',
              legenda:
                'No `switch`, cada `case` usa `===`. Sem `break`, a execução "cai" para o case seguinte (útil só quando intencional).',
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
          titulo: '?? versus ||',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const config = { volume: 0, nome: "" };\n\nconsole.log(config.volume || 50);   // 50  (0 é falsy: perdeu o valor!)\nconsole.log(config.volume ?? 50);   // 0   (só troca null ou undefined)\nconsole.log(config.nome || "anônimo");   // "anônimo"\nconsole.log(config.nome ?? "anônimo");   // ""',
              legenda:
                'Use `??` para valores padrão quando `0`, `""` e `false` são valores **válidos**.',
            },
          ],
        },
        {
          titulo: 'Validando um cadastro',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function validarCadastro(dados) {\n  const erros = [];\n  if (!dados.nome?.trim()) erros.push("Informe o nome.");\n  if (!dados.email?.includes("@")) erros.push("E-mail inválido.");\n  const idade = Number(dados.idade);\n  if (Number.isNaN(idade) || idade < 0 || idade > 120) erros.push("Idade inválida.");\n  return erros;\n}\n\nconsole.log(validarCadastro({ nome: " ", email: "a@b.com", idade: "30" }));\n// ["Informe o nome."]',
              legenda:
                'Cada regra é uma condição simples. Acumular **todos** os erros (em vez de parar no primeiro) melhora a experiência de quem preenche.',
            },
          ],
        },
        {
          titulo: 'Retorno antecipado (early return)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function descontoFinal(preco, cliente) {\n  if (preco <= 0) return 0;\n  if (!cliente) return preco;\n  if (cliente.vip) return preco * 0.8;\n  return preco * 0.95;\n}',
              legenda:
                'Tratar os casos de saída primeiro evita if aninhado dentro de if e deixa o fluxo principal legível.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Compare duas versões da mesma regra: uma com quatro níveis de chaves aninhadas e outra com `return` antecipado. A segunda é mais curta, tem menos indentação e é muito mais fácil de testar caso a caso.',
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
                '**`=` no lugar de `===`.** `if (x = 5)` **atribui** 5 e é sempre verdadeiro. O ESLint avisa; ative-o.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer o `break`** no `switch`: a execução continua nos cases seguintes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Comparar texto com número sem converter.** O valor de um `<input>` é sempre texto: `"10" > "9"` é **false** (comparação alfabética). Converta com `Number()` antes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Encadear `||` para valores padrão** quando `0` ou `""` são válidos. Prefira `??`.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Condições longas** (`a && b || c && !d`) são fonte de bugs. Dê nome às partes: `const ehElegivel = idade >= 18 && !bloqueado;` e use o nome no `if`. Use parênteses para deixar a precedência explícita (`&&` vem antes de `||`).',
            },
          ],
        },
        {
          titulo: 'Por dentro: precedência e curto-circuito',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O operador `!` tem precedência mais alta, depois `&&`, depois `||`. Assim, `a || b && c` é lido como `a || (b && c)`. Além disso, `&&` e `||` **devolvem um dos operandos**, não necessariamente `true` ou `false`: `"" || "padrão"` devolve `"padrão"`, e `"oi" && 42` devolve `42`. Esse comportamento permite atalhos como `lista && lista.length`, mas pode confundir quando você esperava um booleano. Para forçar um booleano, use `Boolean(x)` ou `!!x`.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Prefira retorno antecipado a muitos níveis de `if` aninhado.',
                'Use `===`, `!==` e `??`.',
                'Teste os limites: valor exatamente igual ao corte, zero, negativo, vazio.',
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
                ['if / else if / else', 'só o primeiro bloco verdadeiro executa'],
                ['&&, ||, !', 'E, OU, NÃO; com curto-circuito'],
                ['??', 'padrão só para null/undefined'],
                ['?.', 'acesso seguro a propriedades'],
                ['Ternário', 'cond ? a : b'],
                ['switch', 'compara com ===; use break'],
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
                ['O que "10" > "9" devolve?', 'false (comparação de texto)'],
                ['Qual a diferença entre || e ??', '?? só troca null/undefined'],
                ['O que é curto-circuito?', 'parar de avaliar quando o resultado já é conhecido'],
                [
                  'Quando usar early return?',
                  'para tratar casos de saída primeiro e reduzir aninhamento',
                ],
                ['O que faz ?.', 'evita erro ao acessar propriedade de null/undefined'],
              ],
            },
          ],
        },
        {
          titulo: 'Para continuar',
          blocos: [
            {
              tipo: 'lista',
              itens: ['Faça os exercícios e os desafios.', 'Próxima aula: **laços e arrays**.'],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
