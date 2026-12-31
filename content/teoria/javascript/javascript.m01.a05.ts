import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'javascript.m01.a05',
  resumo:
    'Objetos (pares chave-valor), arrays de objetos e os métodos map, filter, reduce, find, some, every, flatMap, com encadeamento para transformar dados sem laços manuais.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Dados reais têm formato de objeto',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um produto tem nome, preço e estoque; um aluno tem nome, notas e turma. O **objeto** agrupa esses campos em uma só coisa. Listas de objetos são a forma de quase todo dado de aplicativo: o que vem de uma API, o que aparece em uma tabela, o que se salva no navegador. Os métodos **map**, **filter** e **reduce** transformam essas listas de modo declarativo: você descreve **o quê**, não **como** repetir.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                '**map** transforma cada item (1 para 1); **filter** escolhe quais ficam (menos ou igual); **reduce** resume tudo em um único valor. Nenhum deles altera a lista original.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Objeto', texto: 'Conjunto de pares `chave: valor`.' },
                { termo: 'map', texto: 'Nova lista com cada item transformado.' },
                { termo: 'filter', texto: 'Nova lista só com os itens que passam no teste.' },
                { termo: 'reduce', texto: 'Combina todos os itens em um resultado.' },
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
          titulo: 'Objetos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const produto = { nome: "Caneta", preco: 2.5, tags: ["escola", "azul"] };\nconsole.log(produto.nome);          // notação de ponto\nconsole.log(produto["preco"]);      // notação de colchetes (chave dinâmica)\nproduto.estoque = 100;              // adiciona\ndelete produto.tags;                // remove\n\nconsole.log(Object.keys(produto));     // ["nome", "preco", "estoque"]\nconsole.log(Object.values(produto));\nconsole.log(Object.entries(produto));  // [["nome", "Caneta"], ...]\nconsole.log("preco" in produto);       // true',
              legenda: 'Métodos podem ser propriedades também: `{ falar() { return "oi"; } }`.',
            },
          ],
        },
        {
          titulo: 'map, filter, reduce',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const itens = [\n  { nome: "Caneta", preco: 2.5, qtd: 4 },\n  { nome: "Caderno", preco: 18, qtd: 1 },\n  { nome: "Mochila", preco: 120, qtd: 1 },\n];\n\nconst nomes = itens.map((i) => i.nome);                 // ["Caneta", "Caderno", "Mochila"]\nconst baratos = itens.filter((i) => i.preco < 20);      // 2 itens\nconst total = itens.reduce((soma, i) => soma + i.preco * i.qtd, 0);   // 148',
              legenda:
                'No `reduce`, o segundo argumento (0) é o **valor inicial** do acumulador. Esqueça-o e o primeiro item vira o acumulador (cuidado com listas vazias).',
            },
          ],
        },
        {
          titulo: 'Outros métodos úteis',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Método', 'Devolve', 'Exemplo'],
              linhas: [
                [
                  'find',
                  'primeiro item que passa (ou undefined)',
                  'itens.find(i => i.nome === "Caneta")',
                ],
                ['findIndex', 'posição desse item (ou -1)', 'itens.findIndex(...)'],
                ['some', 'true se algum passa', 'itens.some(i => i.preco > 100)'],
                ['every', 'true se todos passam', 'itens.every(i => i.qtd > 0)'],
                ['flatMap', 'map e achatamento de um nível', 'frases.flatMap(f => f.split(" "))'],
                [
                  'Array.from',
                  'cria array de algo iterável',
                  'Array.from({ length: 3 }, (_, i) => i)',
                ],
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
          titulo: 'Encadeando',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const alunos = [\n  { nome: "Ana", notas: [8, 9] },\n  { nome: "Bia", notas: [5, 6] },\n  { nome: "Caio", notas: [7, 9, 8] },\n];\n\nconst media = (v) => v.reduce((s, n) => s + n, 0) / v.length;\n\nconst aprovados = alunos\n  .map((a) => ({ nome: a.nome, media: media(a.notas) }))\n  .filter((a) => a.media >= 7)\n  .sort((x, y) => y.media - x.media)\n  .map((a) => `${a.nome}: ${a.media.toFixed(1)}`);\n\nconsole.log(aprovados);   // ["Ana: 8.5", "Caio: 8.0"]',
              legenda:
                'Cada passo recebe uma lista e devolve outra: um **pipeline** legível de cima para baixo.',
            },
          ],
        },
        {
          titulo: 'Agrupando e contando com reduce',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const vendas = [\n  { regiao: "Sul", valor: 100 },\n  { regiao: "Norte", valor: 50 },\n  { regiao: "Sul", valor: 30 },\n];\n\nconst porRegiao = vendas.reduce((acc, v) => {\n  acc[v.regiao] = (acc[v.regiao] ?? 0) + v.valor;\n  return acc;\n}, {});\nconsole.log(porRegiao);   // { Sul: 130, Norte: 50 }\n\nconsole.log(Object.groupBy(vendas, (v) => v.regiao));   // agrupa (ambientes recentes)',
              legenda:
                'O acumulador pode ser um número, um texto, um array ou um objeto. Esse padrão (contar, somar por categoria) aparece em relatórios o tempo todo.',
            },
          ],
        },
        {
          titulo: 'Quando usar um laço comum',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Os métodos funcionais são ótimos para transformar dados, mas um `for...of` continua sendo a melhor escolha quando você precisa **parar cedo** (`break`), tem **efeitos colaterais** claros (gravar, enviar), ou o `reduce` ficaria mais difícil de ler do que o laço. Legibilidade vence elegância: um `reduce` de cinco linhas aninhadas raramente é melhor do que um laço simples com variáveis bem nomeadas.',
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
                '**Usar `map` só pelo efeito** (`lista.map(i => console.log(i))`). Isso cria uma lista inútil; use `forEach` ou `for...of`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer o `return`** na função do `map`/`filter` quando ela tem chaves: a lista sai cheia de `undefined`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**`reduce` sem valor inicial** em lista vazia: lança `TypeError`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir `find` com `filter`.** `find` devolve **um item** (ou `undefined`); `filter` devolve **uma lista** (possivelmente vazia).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Mutação escondida.** `map` e `filter` não alteram a lista, mas se o callback altera os **objetos** (`i.preco *= 2`), os originais mudam. Devolva objetos novos: `({ ...i, preco: i.preco * 2 })`.',
            },
          ],
        },
        {
          titulo: 'Por dentro: cópia rasa e referências',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Objetos e arrays guardam **referências**. `{ ...obj }` e `[...lista]` criam cópias **rasas**: os campos de primeiro nível são copiados, mas objetos aninhados continuam sendo os mesmos. Para cópia profunda existe `structuredClone(valor)`. A regra de ouro é: **não altere dados que você recebeu**. Crie valores novos, e o código fica mais fácil de depurar, porque você sabe que ninguém mexeu escondido em um dado seu.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Dê nomes claros aos parâmetros do callback (`(produto) => ...`, não `(x) => ...`).',
                'Mantenha os pipelines curtos; extraia funções com nome para regras complexas.',
                'Prefira objetos novos (`{ ...item, campo }`) a alterar o original.',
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
                ['Objeto', 'chave: valor; ponto ou colchetes'],
                ['Object.keys/values/entries', 'listas de chaves, valores, pares'],
                ['map', '1 para 1: transforma'],
                ['filter', 'escolhe quem fica'],
                ['reduce', 'resume em um valor; defina o inicial'],
                ['find / some / every', 'um item / algum / todos'],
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
                ['Qual método soma o total de preços?', 'reduce'],
                ['Qual devolve só um item?', 'find'],
                ['O que acontece se o map não retorna?', 'lista de undefined'],
                ['Como copiar um objeto sem alterar o original ao mudar?', '{ ...obj }'],
                ['Quando evitar reduce?', 'quando um laço simples ficar mais legível'],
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
                'Próxima aula: **JSON, o formato dos dados da web**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
