import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'javascript.m01.a03',
  resumo:
    'Repetir tarefas com for, while e for...of, guardar listas em arrays, métodos como push, pop, slice, includes e find, percorrer, buscar, ordenar e cuidar das armadilhas de sort e de mutação.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Repetir e agrupar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Dois assuntos andam sempre juntos: **laços** (repetir um bloco) e **arrays** (uma lista ordenada de valores). Com eles você processa 10 ou 10 milhões de itens com o mesmo código: somar notas, filtrar produtos, montar uma tabela na tela.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Um array é uma **fileira de gavetas numeradas a partir do zero**. O laço é a pessoa que abre uma gaveta de cada vez, faz algo com o conteúdo e passa para a próxima.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Array', texto: 'Lista ordenada: `["a", "b"]`; índices começam em 0.' },
                { termo: 'for', texto: 'Laço com contador: início, condição, passo.' },
                { termo: 'for...of', texto: 'Percorre os valores de um array (ou texto).' },
                { termo: 'while', texto: 'Repete enquanto a condição for verdadeira.' },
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
          titulo: 'Arrays: o básico',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const frutas = ["maçã", "banana"];\nfrutas.push("uva");          // adiciona no fim\nfrutas.unshift("pera");      // adiciona no começo\nconsole.log(frutas.length);  // 4\nconsole.log(frutas[0]);      // "pera"\nconsole.log(frutas.at(-1));  // "uva" (último)\nconsole.log(frutas.includes("banana"));   // true\nconsole.log(frutas.indexOf("uva"));       // 3\nfrutas.pop();                // remove e devolve o último',
              legenda: 'O índice do último é `length - 1`; `.at(-1)` é o atalho moderno.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Método', 'O que faz', 'Altera o original?'],
              linhas: [
                ['push / pop', 'fim: adiciona / remove', 'sim'],
                ['unshift / shift', 'começo: adiciona / remove', 'sim'],
                ['slice(i, j)', 'copia um trecho', 'não'],
                ['splice(i, n)', 'remove/insere no meio', 'sim'],
                ['concat, [...a, ...b]', 'junta arrays', 'não'],
                ['sort, reverse', 'ordena / inverte', 'sim'],
                ['toSorted, toReversed', 'versões que copiam (recentes)', 'não'],
              ],
            },
          ],
        },
        {
          titulo: 'Os laços',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'for (let i = 0; i < 3; i++) {\n  console.log("volta", i);          // 0, 1, 2\n}\n\nconst notas = [7, 8.5, 6];\nlet soma = 0;\nfor (const nota of notas) {\n  soma += nota;\n}\nconsole.log(soma / notas.length);   // média\n\nlet n = 1;\nwhile (n < 100) {\n  n *= 2;\n}\nconsole.log(n);   // 128',
              legenda:
                '`for...of` é o mais legível para percorrer listas; o `for` clássico serve quando você precisa do índice.',
            },
          ],
        },
        {
          titulo: 'break, continue e for...in',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'for (const n of [3, 8, 12, 5]) {\n  if (n % 2 !== 0) continue;   // pula para a próxima volta\n  if (n > 10) break;           // sai do laço\n  console.log(n);              // 8\n}\n\nconst pessoa = { nome: "Ana", idade: 20 };\nfor (const chave in pessoa) {\n  console.log(chave, pessoa[chave]);\n}',
              legenda:
                '`for...in` percorre as **chaves** de um objeto. Para arrays, prefira `for...of`.',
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
          titulo: 'Padrões que você vai repetir sempre',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Acumular',
                  texto:
                    'Começar com um valor neutro (0, "", []) e atualizar a cada volta: somas, contagens, listas novas.',
                },
                { titulo: 'Buscar', texto: 'Percorrer até achar; `break` ou `find` ao encontrar.' },
                {
                  titulo: 'Filtrar',
                  texto: 'Guardar em uma lista nova só os itens que atendem à regra.',
                },
                {
                  titulo: 'Transformar',
                  texto: 'Para cada item, produzir outro (veja `map` na aula 5).',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const preco = [20, 5, 80, 12];\nlet maior = preco[0];\nlet pares = [];\nfor (const p of preco) {\n  if (p > maior) maior = p;\n  if (p % 2 === 0) pares.push(p);\n}\nconsole.log(maior, pares);   // 80 [20, 80, 12]',
            },
          ],
        },
        {
          titulo: 'Ordenando do jeito certo',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const n = [10, 9, 1, 100];\nconsole.log([...n].sort());               // [1, 10, 100, 9]  (como TEXTO!)\nconsole.log([...n].sort((a, b) => a - b)); // [1, 9, 10, 100]\nconsole.log([...n].sort((a, b) => b - a)); // [100, 10, 9, 1]\n\nconst pessoas = [{ nome: "Bia", idade: 25 }, { nome: "Ana", idade: 30 }];\npessoas.sort((a, b) => a.nome.localeCompare(b.nome));',
              legenda:
                'Sem função de comparação, `sort` ordena como **texto**. A função devolve negativo, zero ou positivo. `localeCompare` ordena acentos corretamente.',
            },
          ],
        },
        {
          titulo: 'Matriz: array de arrays',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const tabuleiro = [\n  [1, 2, 3],\n  [4, 5, 6],\n];\nconsole.log(tabuleiro[1][2]);   // 6 (linha 1, coluna 2)\nfor (const linha of tabuleiro) {\n  console.log(linha.join(" "));\n}',
              legenda: 'Dois índices: primeiro a linha, depois a coluna.',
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
                '**Erro por um (off-by-one).** `i <= lista.length` passa do fim: o último índice válido é `length - 1`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Laço infinito.** `while (x < 10)` sem alterar `x`. Garanta que algo dentro do laço aproxima a condição do fim.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**`sort()` sem função em números.** Ordena como texto (10 antes de 9).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Alterar o array enquanto o percorre.** Remover itens em um `for` desloca os índices e pula elementos. Crie uma lista nova (`filter`).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Cópia de array não é cópia.** `const b = a` aponta para a **mesma** lista: mudar `b` muda `a`. Copie com `[...a]` ou `a.slice()`. Em listas de objetos, a cópia é rasa: os objetos internos continuam compartilhados.',
            },
          ],
        },
        {
          titulo: 'Por dentro: arrays são objetos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em JavaScript, um array é um objeto especial com chaves numéricas e a propriedade `length`. Por isso `typeof []` é "object" e `Array.isArray(x)` é o teste correto. Também por isso o array é **passado por referência**: ao entregar uma lista a uma função, ela pode alterar a original. Funções bem escritas tratam seus parâmetros como somente leitura e devolvem listas novas, o que torna o programa mais previsível e fácil de testar.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Prefira `for...of` (ou os métodos de array) a `for` com índice.',
                'Nomeie listas no plural (`produtos`) e itens no singular (`produto`).',
                'Evite mutação: trabalhe com cópias quando possível.',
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
                ['Índice', 'começa em 0; último é length - 1'],
                ['push / pop', 'fim da lista'],
                ['for...of', 'percorre valores; for...in, chaves'],
                ['break / continue', 'sair / pular a volta'],
                ['sort', 'sem função ordena como texto'],
                ['Cópia', '[...a] ou slice(); const b = a não copia'],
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
                ['Como pegar o último item?', 'lista.at(-1) ou lista[lista.length - 1]'],
                ['Por que [10, 9, 1].sort() dá [1, 10, 9]?', 'ordena como texto'],
                ['Como copiar um array?', '[...lista]'],
                ['Qual laço usar para percorrer valores?', 'for...of'],
                ['O que causa um laço infinito?', 'condição que nunca muda para falsa'],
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
                'Próxima aula: **funções e arrow functions**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
