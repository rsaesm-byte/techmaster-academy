import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'javascript.m02.a01',
  resumo:
    'JSON: sintaxe, JSON.parse e JSON.stringify, o que não cabe em JSON, formatação, leitura segura de dados externos e cuidados com datas, números e informações sensíveis.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'A língua comum entre programas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando um app e um servidor conversam, precisam de um formato de texto que ambos entendam. O **JSON** (*JavaScript Object Notation*) virou esse padrão universal: leve, legível por pessoas e suportado por praticamente toda linguagem. Respostas de APIs, arquivos de configuração (`package.json`), dados salvos no navegador e mensagens entre sistemas quase sempre usam JSON.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'JSON é **só texto** com regras de escrita. Um objeto JavaScript vive na memória; o JSON é a sua "foto" em texto, que pode ser enviada pela rede ou gravada em arquivo. Converter objeto em texto é **serializar**; o caminho de volta é **desserializar**.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'JSON.stringify', texto: 'Objeto para texto JSON.' },
                { termo: 'JSON.parse', texto: 'Texto JSON para objeto.' },
                { termo: 'Serializar', texto: 'Transformar dados em texto transportável.' },
                { termo: 'Payload', texto: 'Conteúdo de dados enviado ou recebido.' },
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
          titulo: 'A sintaxe',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                '{\n  "nome": "Ana",\n  "idade": 20,\n  "ativa": true,\n  "endereco": { "cidade": "Sorocaba", "uf": "SP" },\n  "notas": [8, 9.5, null]\n}',
              legenda:
                'Chaves **sempre entre aspas duplas**; textos com aspas duplas; sem vírgula sobrando no fim; sem comentários.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['JSON aceita', 'JSON não aceita'],
              linhas: [
                ['objeto, array, texto, número', 'função, undefined, symbol'],
                ['true, false, null', 'comentários // e /* */'],
                ['aspas duplas', 'aspas simples, chaves sem aspas'],
                ['números decimais com ponto', 'NaN, Infinity, vírgula final'],
              ],
            },
          ],
        },
        {
          titulo: 'stringify e parse',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const pessoa = { nome: "Ana", idade: 20, ativa: true };\n\nconst texto = JSON.stringify(pessoa);\nconsole.log(texto);            // {"nome":"Ana","idade":20,"ativa":true}\nconsole.log(typeof texto);     // "string"\n\nconst volta = JSON.parse(texto);\nconsole.log(volta.nome);       // "Ana"\n\nconsole.log(JSON.stringify(pessoa, null, 2));   // formatado com 2 espaços\nconsole.log(JSON.stringify(pessoa, ["nome"]));  // só os campos listados',
              legenda:
                'O terceiro argumento do `stringify` define a indentação; ótimo para depurar e para arquivos que pessoas vão ler.',
            },
          ],
        },
        {
          titulo: 'O que o stringify faz com cada tipo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Valor', 'Resultado no JSON'],
              linhas: [
                ['undefined, função, symbol', 'omitido (ou null dentro de array)'],
                ['NaN, Infinity', 'null'],
                ['Date', 'texto ISO: "2026-12-30T22:00:00.000Z"'],
                ['Map, Set', '{} (vazio!); converta antes com Array.from'],
                ['objeto com toJSON()', 'usa o que toJSON() devolver'],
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
          titulo: 'Lendo JSON com segurança',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function lerJson(texto, padrao = null) {\n  try {\n    return JSON.parse(texto);\n  } catch {\n    return padrao;          // texto inválido: não derruba o app\n  }\n}\n\nconsole.log(lerJson(\'{"a": 1}\'));       // { a: 1 }\nconsole.log(lerJson("{a: 1}", {}));     // {}   (JSON inválido)',
              legenda:
                '`JSON.parse` lança `SyntaxError` se o texto estiver malformado. Dados de fora (rede, arquivo, armazenamento) sempre devem ser lidos dentro de `try/catch`.',
            },
          ],
        },
        {
          titulo: 'Revivendo datas e campos especiais',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const tarefa = { titulo: "Estudar", prazo: new Date("2026-12-31T12:00:00Z") };\nconst texto = JSON.stringify(tarefa);\n\nconst lida = JSON.parse(texto, (chave, valor) =>\n  chave === "prazo" ? new Date(valor) : valor,\n);\nconsole.log(lida.prazo instanceof Date);   // true',
              legenda:
                'O segundo argumento do `parse` (reviver) transforma valores durante a leitura. Sem ele, a data volta como texto.',
            },
          ],
        },
        {
          titulo: 'Cópia profunda e comparação simples',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const original = { a: { b: 1 } };\nconst copia = JSON.parse(JSON.stringify(original));\ncopia.a.b = 99;\nconsole.log(original.a.b);   // 1  (independente)\n\n// melhor, quando disponível:\nconst copia2 = structuredClone(original);',
              legenda:
                'Esse truque perde datas, funções e `undefined`. `structuredClone` preserva mais tipos.',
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
                '**Aspas simples ou chave sem aspas.** `{nome: "Ana"}` é JavaScript válido, mas **não** é JSON válido.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`parse` sem `try/catch`** em dado externo: um texto malformado derruba a tela.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer que `parse` não devolve datas.** Datas viram texto; recrie-as com `new Date(texto)`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Números grandes demais.** Inteiros acima de 2^53 perdem precisão ao passar por JSON.parse. IDs enormes devem trafegar como texto.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Segurança:** nunca use `eval` para "ler JSON". E não grave senhas, tokens ou dados pessoais sensíveis em JSON no navegador (localStorage é legível por qualquer script da página). Valide a **forma** dos dados recebidos (por exemplo, com Zod) antes de confiar neles.',
            },
          ],
        },
        {
          titulo: 'JSON na vida real',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Você encontra JSON em quase toda parte: em respostas de APIs (`fetch(...).then(r => r.json())`), em arquivos de configuração (`package.json`, `tsconfig.json`), no armazenamento do navegador (`localStorage` só guarda texto, então você grava `JSON.stringify(dados)` e lê com `JSON.parse`), em bancos de dados documentais e em mensagens entre serviços. Saber ler e escrever JSON com segurança é uma das habilidades mais usadas no dia a dia de quem programa para a web. Dica de depuração: cole um JSON suspeito em um validador ou no console do navegador, e ele aponta exatamente a posição do erro, como uma vírgula sobrando ou uma aspa faltando.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que JSON e não XML?',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'JSON ganhou da geração anterior (XML) por ser **menor**, **mais simples** e mapear direto para as estruturas que as linguagens já têm: objetos, listas, textos, números. Existem variações, como **JSON Lines** (um objeto JSON por linha, ótimo para logs e grandes volumes) e **JSON Schema** (descreve e valida a estrutura esperada). Em APIs profissionais, o contrato de dados é documentado (OpenAPI) e validado dos dois lados, porque confiar cegamente no que chega pela rede é uma das origens mais comuns de bugs e vulnerabilidades.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Valide a estrutura de dados externos antes de usar.',
                'Use `JSON.stringify(x, null, 2)` ao depurar.',
                'Prefira datas em formato ISO 8601 e IDs como texto.',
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
                ['JSON', 'texto com chaves entre aspas duplas'],
                ['stringify', 'objeto para texto; omite undefined e funções'],
                ['parse', 'texto para objeto; lança erro se inválido'],
                ['Datas', 'viram texto; reconverta'],
                ['Cópia profunda', 'structuredClone'],
                ['Segurança', 'valide a forma; sem dados sensíveis em localStorage'],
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
                ['{nome: "Ana"} é JSON válido?', 'não; chave precisa de aspas duplas'],
                ['O que acontece com undefined no stringify?', 'é omitido'],
                ['Como ler JSON com segurança?', 'JSON.parse dentro de try/catch'],
                ['Como preservar datas ao ler?', 'reviver no parse ou new Date()'],
                ['O que NaN vira em JSON?', 'null'],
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
                'Próxima aula: **desestruturação, spread e imutabilidade**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
