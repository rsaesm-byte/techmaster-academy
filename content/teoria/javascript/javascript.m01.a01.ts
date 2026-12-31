import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'javascript.m01.a01',
  resumo:
    'Variáveis com let e const, os tipos primitivos do JavaScript, conversões, igualdade estrita, template strings, null e undefined, e como o tipo de um valor muda o resultado das operações.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'A linguagem da web',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'JavaScript é a única linguagem que roda **nativamente em todo navegador**. Também roda no servidor (Node.js), em apps de celular e em ferramentas de linha de comando. Aprender seus fundamentos abre as portas de praticamente todo o desenvolvimento web. Esta primeira aula cobre o alicerce: **guardar valores em variáveis** e entender **de que tipo** eles são.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Uma variável é uma **caixa com etiqueta**: o nome é a etiqueta, o valor é o conteúdo. `const` cria uma caixa **lacrada** (a etiqueta não pode ser colada em outro conteúdo); `let` cria uma caixa que pode ser **trocada**.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'let', texto: 'Variável que pode receber novos valores.' },
                { termo: 'const', texto: 'Variável que não pode ser reatribuída; use por padrão.' },
                { termo: 'Tipo', texto: 'Natureza do valor: número, texto, booleano...' },
                { termo: 'typeof', texto: 'Operador que informa o tipo de um valor.' },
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
          titulo: 'Declarando variáveis',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const nome = "Ana";          // não será reatribuída\nlet pontos = 10;             // vai mudar\npontos = pontos + 5;         // 15\npontos += 5;                 // 20 (atalho)\npontos++;                    // 21\n\n// nome = "Bia";             // TypeError: Assignment to constant variable',
              legenda:
                'Regra prática: comece com `const`; troque para `let` só se precisar reatribuir.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Evite `var`: ele tem escopo de função e "sobe" para o topo (hoisting), o que gera bugs. `let` e `const` têm escopo de bloco, como você espera.',
            },
          ],
        },
        {
          titulo: 'Os tipos primitivos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Exemplos', 'Observação'],
              linhas: [
                ['number', '42, 3.14, -7, NaN, Infinity', 'um só tipo para inteiros e decimais'],
                ['string', '"olá", \'oi\', `oi ${nome}`', 'texto; imutável'],
                ['boolean', 'true, false', 'resultado de comparações'],
                ['undefined', 'let x;', 'valor ausente (ainda não definido)'],
                ['null', 'const y = null;', 'ausência intencional de valor'],
                ['bigint', '12345678901234567890n', 'inteiros enormes'],
                ['symbol', 'Symbol("id")', 'identificador único (uso avançado)'],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'console.log(typeof 42);          // "number"\nconsole.log(typeof "oi");        // "string"\nconsole.log(typeof true);        // "boolean"\nconsole.log(typeof undefined);   // "undefined"\nconsole.log(typeof null);        // "object"  (bug histórico da linguagem)\nconsole.log(typeof [1, 2]);      // "object"  (arrays são objetos)',
              legenda:
                '`typeof null` devolver "object" é um erro antigo mantido por compatibilidade.',
            },
          ],
        },
        {
          titulo: 'Template strings e operadores',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const nome = "Ana";\nconst idade = 20;\nconsole.log(`Olá, ${nome}! Ano que vem você terá ${idade + 1}.`);\n\nconsole.log(7 / 2);     // 3.5 (divisão normal)\nconsole.log(7 % 2);     // 1   (resto)\nconsole.log(2 ** 10);   // 1024 (potência)\nconsole.log(Math.floor(7 / 2));   // 3 (divisão inteira)',
              legenda:
                'Crases e `${...}` permitem inserir qualquer expressão no texto, inclusive em várias linhas.',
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
          titulo: 'Conversões entre tipos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'console.log(Number("42"));      // 42\nconsole.log(Number("abc"));     // NaN  (não é um número)\nconsole.log(parseInt("42px"));  // 42\nconsole.log(parseFloat("3.5kg"));  // 3.5\nconsole.log(String(99));        // "99"\nconsole.log(Boolean(""));       // false\nconsole.log(Boolean("0"));      // true  (texto não vazio)',
              legenda:
                'Valores vindos de formulários e da URL são **sempre texto**: converta antes de calcular.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Valor', 'Boolean(valor)'],
              linhas: [
                ['0, -0, NaN', 'false'],
                ['"" (texto vazio)', 'false'],
                ['null, undefined', 'false'],
                ['"0", "false", [], {}', 'true'],
              ],
              legenda:
                'Os seis valores "falsy" são: false, 0, "", null, undefined, NaN. Todo o resto é "truthy".',
            },
          ],
        },
        {
          titulo: 'Igualdade: sempre prefira ===',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'console.log(5 == "5");    // true  (converte e compara: confuso)\nconsole.log(5 === "5");   // false (tipos diferentes)\nconsole.log(0 == false);  // true\nconsole.log(0 === false); // false\nconsole.log(null == undefined);   // true\nconsole.log(null === undefined);  // false\nconsole.log(NaN === NaN);         // false! use Number.isNaN(x)',
              legenda:
                '`===` compara valor **e** tipo, sem conversões escondidas. É o padrão profissional.',
            },
          ],
        },
        {
          titulo: 'Armadilha clássica dos decimais',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'console.log(0.1 + 0.2);                 // 0.30000000000000004\nconsole.log((0.1 + 0.2).toFixed(2));    // "0.30" (texto!)\nconsole.log(Math.round(0.1 * 100 + 0.2 * 100) / 100);  // 0.3\n\n// dinheiro: calcule em centavos (inteiros)\nconst totalCentavos = 1999 + 501;       // 2500\nconsole.log(`R$ ${(totalCentavos / 100).toFixed(2)}`);   // R$ 25.00',
              legenda:
                'Números usam ponto flutuante binário, como em quase toda linguagem. Para dinheiro, use inteiros em centavos.',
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
                '**"5" + 3 vira "53".** O `+` concatena quando um dos lados é texto. Já `"5" - 3` vira 2, porque `-` só existe para números. Converta explicitamente com `Number()`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar `==`.** As regras de conversão têm exceções que ninguém memoriza. Use sempre `===` e `!==`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Reatribuir `const`.** Dá `TypeError`. Mas atenção: `const lista = []` ainda permite `lista.push(1)`, pois o que está lacrado é a ligação nome-objeto, não o conteúdo do objeto.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir `null` e `undefined`.** `undefined` costuma ser "ninguém definiu"; `null` é "definido como vazio". Uma função sem `return` devolve `undefined`.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**NaN contamina.** Qualquer conta com `NaN` dá `NaN`, e ele não é igual a si mesmo. Valide a entrada com `Number.isNaN(valor)` antes de continuar.',
            },
          ],
        },
        {
          titulo: 'Por dentro: tipagem dinâmica e fraca',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'JavaScript é de **tipagem dinâmica**: o tipo pertence ao **valor**, não à variável. A mesma variável (`let x`) pode guardar número agora e texto depois. Também é de **tipagem fraca**: faz conversões automáticas entre tipos em operações. Isso dá flexibilidade, mas esconde erros. É por isso que equipes profissionais usam **TypeScript**, que acrescenta tipos verificados antes de o código rodar, e **linters** como o ESLint, que apontam usos suspeitos.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '`const` por padrão, `let` quando precisar, `var` nunca.',
                'Nomes em `camelCase` e que descrevam o conteúdo (`totalDaCompra`).',
                'Converta e valide dados externos logo na entrada.',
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
                ['const / let', 'const por padrão; let se for mudar'],
                ['Tipos', 'number, string, boolean, undefined, null, bigint, symbol'],
                ['typeof', 'informa o tipo (null dá "object")'],
                ['===', 'igualdade estrita: valor e tipo'],
                ['Template string', '`texto ${expressao}`'],
                ['Falsy', 'false, 0, "", null, undefined, NaN'],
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
                ['Qual o resultado de "5" + 3?', '"53"'],
                ['E de "5" - 3?', '2'],
                ['Por que 0.1 + 0.2 não dá 0.3?', 'ponto flutuante binário'],
                ['Qual a diferença entre == e ===?', '=== não converte tipos'],
                [
                  'Posso fazer lista.push(1) se lista é const?',
                  'sim; o que não pode é reatribuir lista',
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
                'Faça os exercícios e os desafios.',
                'Próxima aula: **condicionais e comparações**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
