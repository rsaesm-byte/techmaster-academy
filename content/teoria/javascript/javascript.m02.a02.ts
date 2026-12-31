import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'javascript.m02.a02',
  resumo:
    'Desestruturar objetos e arrays, usar spread para copiar e combinar, atualizar dados sem mutação (imutabilidade) e escrever código de estado previsível.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Tirar valores e montar novos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Duas sintaxes modernas deixam o código muito mais enxuto: a **desestruturação** (tirar pedaços de um objeto ou array para variáveis) e o **spread** (`...`, espalhar o conteúdo de um objeto ou array em outro). Juntas, sustentam o estilo **imutável**: em vez de alterar um dado existente, você cria um **novo** com a mudança desejada.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Imutabilidade é como editar um documento **salvando uma cópia**: a versão anterior continua intacta, e você pode comparar antes e depois. Frameworks como React e Vue dependem disso para saber o que mudou na tela.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Desestruturação', texto: '`const { nome } = pessoa`: extrai campos.' },
                { termo: 'Spread', texto: '`{ ...obj }`, `[...lista]`: espalha o conteúdo.' },
                { termo: 'Rest', texto: '`...resto`: agrupa o que sobrou.' },
                { termo: 'Imutabilidade', texto: 'Não alterar dados; criar novos.' },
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
          titulo: 'Desestruturando objetos e arrays',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const usuario = { nome: "Ana", idade: 20, endereco: { cidade: "Sorocaba" } };\n\nconst { nome, idade } = usuario;                    // pega dois campos\nconst { nome: apelido } = usuario;                  // renomeia\nconst { cidade } = usuario.endereco;\nconst { pais = "Brasil" } = usuario;                // valor padrão\nconst { endereco: { cidade: c2 } } = usuario;       // aninhado\n\nconst [primeiro, segundo, ...resto] = [10, 20, 30, 40];\nconsole.log(primeiro, resto);      // 10 [30, 40]\n\nlet a = 1, b = 2;\n[a, b] = [b, a];                   // troca valores sem variável extra',
              legenda:
                'Nos parâmetros de função também funciona: `function mostrar({ nome, idade })`.',
            },
          ],
        },
        {
          titulo: 'Spread: copiar e combinar',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const base = { tema: "claro", fonte: 14 };\nconst prefs = { ...base, fonte: 16, idioma: "pt" };\nconsole.log(prefs);   // { tema: "claro", fonte: 16, idioma: "pt" }\n\nconst a = [1, 2];\nconst b = [3, 4];\nconst todos = [...a, ...b, 5];     // [1, 2, 3, 4, 5]\nconst copia = [...a];              // cópia rasa',
              legenda:
                'Em objetos, a **ordem importa**: o que vem depois sobrescreve o que veio antes.',
            },
          ],
        },
        {
          titulo: 'Atualizações imutáveis (receitas)',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Quero...', 'Mutável (evite)', 'Imutável'],
              linhas: [
                ['Adicionar item', 'lista.push(x)', '[...lista, x]'],
                ['Remover item', 'lista.splice(i, 1)', 'lista.filter(i => i.id !== id)'],
                ['Trocar item', 'lista[i] = novo', 'lista.map(i => i.id === id ? novo : i)'],
                ['Alterar campo', 'obj.campo = v', '{ ...obj, campo: v }'],
                ['Alterar campo aninhado', 'obj.a.b = v', '{ ...obj, a: { ...obj.a, b: v } }'],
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
          titulo: 'Um reducer simples (padrão de estado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function reduzir(estado, acao) {\n  switch (acao.tipo) {\n    case "adicionar":\n      return { ...estado, tarefas: [...estado.tarefas, acao.tarefa] };\n    case "concluir":\n      return {\n        ...estado,\n        tarefas: estado.tarefas.map((t) =>\n          t.id === acao.id ? { ...t, feita: true } : t,\n        ),\n      };\n    case "remover":\n      return { ...estado, tarefas: estado.tarefas.filter((t) => t.id !== acao.id) };\n    default:\n      return estado;\n  }\n}\n\nlet estado = { tarefas: [] };\nestado = reduzir(estado, { tipo: "adicionar", tarefa: { id: 1, titulo: "Estudar", feita: false } });\nestado = reduzir(estado, { tipo: "concluir", id: 1 });',
              legenda:
                'É exatamente o padrão do `useReducer` do React e do Redux. Cada ação gera um estado novo; o anterior fica intacto, o que facilita desfazer e depurar.',
            },
          ],
        },
        {
          titulo: 'Parâmetros com opções e valores padrão',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function criarBotao({ texto, cor = "azul", desabilitado = false } = {}) {\n  return { texto, cor, desabilitado };\n}\nconsole.log(criarBotao({ texto: "Salvar" }));\nconsole.log(criarBotao());   // o "= {}" final evita erro sem argumento',
              legenda: 'O `= {}` no final permite chamar a função sem nenhum argumento.',
            },
          ],
        },
        {
          titulo: 'Extraindo dados de uma resposta de API',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const resposta = { status: 200, dados: { itens: [{ id: 7, nome: "X" }], total: 1 } };\nconst { status, dados: { itens: [primeiroItem], total } } = resposta;\nconsole.log(status, primeiroItem.nome, total);   // 200 "X" 1',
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
                '**Desestruturar `undefined` ou `null`.** `const { a } = null` lança `TypeError`. Use valor padrão (`= {}`) ou valide antes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Achar que spread copia tudo.** É cópia **rasa**: objetos aninhados continuam compartilhados. Atualize cada nível (`{ ...obj, a: { ...obj.a, b: 1 } }`) ou use `structuredClone`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ordem do spread invertida.** `{ campo: 1, ...outro }` deixa o valor de `outro` vencer; `{ ...outro, campo: 1 }` garante `campo: 1`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Misturar mutação e imutabilidade.** Um único `push` em um estado "imutável" pode quebrar a atualização da tela em frameworks.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Desempenho:** copiar listas enormes a cada mudança tem custo. Para a maior parte dos apps isso é irrelevante; em casos extremos, bibliotecas como Immer fazem cópias eficientes.',
            },
          ],
        },
        {
          titulo: 'Por dentro: igualdade por referência',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Dois objetos com o mesmo conteúdo **não são iguais** para `===`: `{ a: 1 } === { a: 1 }` é `false`, pois são duas referências distintas. A imutabilidade explora isso: se `novo !== antigo`, algo mudou, e basta comparar **referências** (rápido) em vez de comparar campo a campo (lento). Por isso frameworks reativos pedem objetos novos a cada atualização.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Desestruture nos parâmetros para documentar o que a função usa.',
                'Nunca altere argumentos recebidos.',
                'Prefira `map`, `filter` e spread a `push`, `splice` e atribuições diretas.',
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
                ['{ a, b } = obj', 'extrai campos'],
                ['[x, y] = lista', 'extrai por posição'],
                ['...', 'rest (agrupa) e spread (espalha)'],
                ['Cópia rasa', 'campos aninhados continuam compartilhados'],
                ['Imutável', 'criar novo em vez de alterar'],
                ['Ordem do spread', 'o último vence'],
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
                ['Como remover item sem mutar?', 'filter'],
                ['Como trocar um item?', 'map'],
                ['{ a: 1 } === { a: 1 }?', 'false (referências diferentes)'],
                ['O que faz const { x = 5 } = obj?', 'x vale 5 se obj.x for undefined'],
                ['Spread faz cópia profunda?', 'não, rasa'],
              ],
            },
          ],
        },
        {
          titulo: 'Para continuar',
          blocos: [
            {
              tipo: 'lista',
              itens: ['Faça os exercícios e os desafios.', 'Próxima aula: **DOM e eventos**.'],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
