import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'sql.m01.a02',
  resumo:
    'Filtrar linhas com WHERE: comparações, AND, OR, NOT, BETWEEN, IN, LIKE, tratamento de NULL, precedência de operadores e como escrever filtros corretos e eficientes.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Pegar só o que interessa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Raramente você quer **todas** as linhas. O `WHERE` descreve uma **condição**: só as linhas que a satisfazem aparecem no resultado. É a cláusula mais usada do SQL, e a que mais causa erros sutis, como esquecer parênteses ou tratar `NULL` como um valor comum.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O `WHERE` funciona como uma **peneira**: cada linha passa pela condição, e só segue se o resultado for **verdadeiro**. Falso e **desconhecido** (NULL) ficam de fora.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Predicado', texto: 'Condição que dá verdadeiro, falso ou desconhecido.' },
                { termo: 'AND / OR / NOT', texto: 'Combinam condições.' },
                { termo: 'LIKE', texto: 'Busca por padrão em textos.' },
                { termo: 'NULL', texto: 'Ausência de valor; exige IS NULL.' },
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
          titulo: 'Operadores de filtro',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Operador', 'Exemplo', 'Significado'],
              linhas: [
                ['=  <>  <  <=  >  >=', 'preco >= 100', 'comparações (diferente é <> ou !=)'],
                ['AND / OR / NOT', "cidade = 'Sorocaba' AND ativo", 'combinar condições'],
                ['BETWEEN a AND b', 'preco BETWEEN 10 AND 50', 'dentro do intervalo (inclusive)'],
                ['IN (lista)', "uf IN ('SP', 'RJ')", 'está em uma lista'],
                ['LIKE', "nome LIKE 'A%'", 'começa com A (% = qualquer coisa; _ = um caractere)'],
                ['IS NULL / IS NOT NULL', 'telefone IS NULL', 'valor ausente'],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                "SELECT nome, cidade, preco\nFROM clientes\nWHERE cidade = 'Sorocaba'\n  AND preco BETWEEN 100 AND 500\n  AND nome LIKE 'A%';",
              legenda: 'Uma condição por linha deixa o filtro fácil de ler e de alterar.',
            },
          ],
        },
        {
          titulo: 'NULL: o valor desconhecido',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                'SELECT * FROM clientes WHERE telefone = NULL;      -- NUNCA retorna nada!\nSELECT * FROM clientes WHERE telefone IS NULL;     -- correto\nSELECT * FROM clientes WHERE telefone IS NOT NULL;',
              legenda:
                '`NULL` não é igual a nada, **nem a ele mesmo**: `NULL = NULL` é desconhecido, não verdadeiro. Por isso se usa `IS NULL`.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Expressão', 'Resultado'],
              linhas: [
                ['NULL = NULL', 'NULL (desconhecido)'],
                ['NULL AND TRUE', 'NULL'],
                ['NULL OR TRUE', 'TRUE'],
                ['5 + NULL', 'NULL'],
                ['COALESCE(NULL, 0)', '0 (troca NULL por um valor padrão)'],
              ],
            },
          ],
        },
        {
          titulo: 'Precedência: AND antes de OR',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                "-- parece \"SP ou RJ, e ativos\", mas NÃO é:\nSELECT * FROM clientes\nWHERE uf = 'SP' OR uf = 'RJ' AND ativo = TRUE;\n-- é lido como: uf = 'SP' OR (uf = 'RJ' AND ativo)\n\n-- com parênteses, a intenção fica explícita:\nSELECT * FROM clientes\nWHERE (uf = 'SP' OR uf = 'RJ') AND ativo = TRUE;",
              legenda: 'Na dúvida, **use parênteses**: eles eliminam ambiguidade e erros.',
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
          titulo: 'Receitas de filtros',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Quero...', 'Escreva'],
              linhas: [
                ['Clientes de Sorocaba ou Campinas', "cidade IN ('Sorocaba', 'Campinas')"],
                ['Pedidos de dezembro de 2026', "data >= '2026-12-01' AND data < '2027-01-01'"],
                ['Nomes que contêm "silva"', "LOWER(nome) LIKE '%silva%'"],
                ['Preço entre 10 e 50', 'preco BETWEEN 10 AND 50'],
                ['Sem e-mail cadastrado', "email IS NULL OR email = ''"],
                ['Fora de uma lista', "uf NOT IN ('SP', 'RJ')"],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Para intervalos de **data/hora**, prefira `>= início AND < fim` (fim exclusivo). `BETWEEN` inclui os dois extremos e pode deixar passar (ou duplicar) registros do último dia quando há horas.',
            },
          ],
        },
        {
          titulo: 'Testando um filtro',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Escreva o filtro', texto: 'Comece com a condição mais simples.' },
                {
                  titulo: 'Conte',
                  texto: '`SELECT COUNT(*) ... WHERE ...` e compare com o esperado.',
                },
                {
                  titulo: 'Olhe exemplos',
                  texto: 'Veja algumas linhas que passaram e algumas que não passaram.',
                },
                {
                  titulo: 'Teste os extremos',
                  texto: 'Valores exatamente no limite, NULL e texto vazio.',
                },
                {
                  titulo: 'Só então use em UPDATE ou DELETE',
                  texto: 'O mesmo WHERE decide quais linhas serão alteradas ou apagadas.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Exemplo completo',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                "SELECT p.nome, p.preco, p.estoque\nFROM produtos AS p\nWHERE p.ativo = TRUE\n  AND p.estoque > 0\n  AND (p.categoria = 'papelaria' OR p.categoria = 'escritorio')\n  AND p.preco <= 50;",
              legenda:
                'Quatro regras, cada uma legível sozinha. Se uma regra muda, só uma linha muda.',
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
                '**`= NULL`** em vez de `IS NULL`: nunca encontra nada e não dá erro, o que torna o bug silencioso.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`NOT IN` com NULL na lista.** Se a lista (ou subconsulta) contiver NULL, `x NOT IN (...)` nunca é verdadeiro e o resultado vem vazio. Prefira `NOT EXISTS`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**AND/OR sem parênteses.** `AND` vence `OR`; misturar sem parênteses muda o significado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                "**Função na coluna do filtro.** `WHERE YEAR(data) = 2026` impede o uso de índice e é lento em tabelas grandes. Prefira `data >= '2026-01-01' AND data < '2027-01-01'`.",
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                "**LIKE com `%` no início** (`LIKE '%silva'`) também não usa índice comum. Para buscas de texto pesadas, existem recursos próprios (índices de texto completo).",
            },
          ],
        },
        {
          titulo: 'Por dentro: lógica de três valores',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O SQL usa **lógica de três valores**: verdadeiro, falso e desconhecido. Qualquer comparação com `NULL` dá desconhecido, e o `WHERE` só mantém linhas **verdadeiras**. Por isso `WHERE x <> 5` **não** devolve linhas em que `x` é `NULL`: para o banco, "não sei se é diferente de 5". Quando `NULL` faz parte dos seus dados, pense sempre em três casos: **é, não é e não sei**, e declare explicitamente o que quer fazer com o terceiro (`OR x IS NULL`, `COALESCE`).',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Parênteses sempre que misturar AND e OR.',
                'Teste o filtro com `COUNT(*)` antes de usá-lo para alterar dados.',
                'Compare datas com intervalos semiabertos (`>=` início, `<` fim).',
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
                ['WHERE', 'só linhas com condição verdadeira passam'],
                ['IS NULL', 'único jeito de testar ausência de valor'],
                ['AND antes de OR', 'use parênteses'],
                ['IN / BETWEEN / LIKE', 'lista, intervalo e padrão'],
                ['NOT IN + NULL', 'pode zerar o resultado'],
                ['Funções na coluna', 'evitar: atrapalham índices'],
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
                ['Por que `= NULL` não funciona?', 'NULL não é igual a nada; use IS NULL'],
                ["O que significa LIKE 'A%'?", 'começa com A'],
                ['AND ou OR tem precedência?', 'AND'],
                ['BETWEEN inclui os extremos?', 'sim'],
                [
                  'Como filtrar o ano de 2026 sem atrapalhar o índice?',
                  "data >= '2026-01-01' AND data < '2027-01-01'",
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
                'Próxima aula: **ordenando e limitando**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
