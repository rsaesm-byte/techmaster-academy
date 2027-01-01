import { associar, mc, montar, ordenar, prever, programaJs } from '../fundamentos/montar';

export const t01 = montar({
  id: 'testes.m01.a01',
  titulo: 'Fundamentos de teste e os 7 princípios',
  objetivo:
    'Diferenciar erro, defeito e falha, explicar para que serve testar e reconhecer os sete princípios do teste de software.',
  pre: ['javascript.m03.a05'],
  min: 30,
  simples: {
    titulo: 'Testar é procurar o que está errado, com método',
    texto:
      'Um **teste** executa o software com uma situação conhecida e compara o resultado com o **esperado**. Testar serve para **encontrar defeitos**, **reduzir riscos** e **dar confiança**, mas nunca prova que não há defeitos.\n\n**Vocabulário que cai em toda entrevista:**\n- **Erro (engano):** a pessoa entendeu ou escreveu algo errado.\n- **Defeito (bug):** o problema registrado no código, no requisito ou no projeto.\n- **Falha:** o comportamento errado que aparece quando o defeito é executado.\n\nNem todo defeito vira falha: um trecho errado que nunca roda não causa nada.\n\n**Os 7 princípios do teste** (base do CTFL):\n1. O teste mostra a **presença** de defeitos, não a ausência.\n2. Teste **exaustivo** é impossível.\n3. Testar **cedo** economiza.\n4. Defeitos **se agrupam**.\n5. **Paradoxo do pesticida:** os mesmos testes deixam de achar defeitos novos.\n6. Teste depende do **contexto**.\n7. Ausência de defeitos é uma **falácia**: software sem bugs ainda pode não servir.',
    essencial:
      'Erro leva a defeito, que pode virar falha. Testar reduz risco, mas nunca prova que está tudo certo.',
    guiado:
      'Ao ler um problema: 1) qual foi o erro humano? 2) onde ficou o defeito? 3) qual falha o usuário viu? Depois lembre dos 7 princípios, um por vez.',
    tecnico:
      'O CTFL (ISTQB) organiza o teste em torno de objetivos: achar defeitos, avaliar qualidade, reduzir risco e verificar requisitos. **Verificação** confirma que construímos certo o produto (contra a especificação); **validação** confirma que construímos o produto certo (contra a necessidade do usuário). **Depuração** (achar e corrigir a causa) é atividade de desenvolvimento, não de teste.',
  },
  analogia: {
    titulo: 'A conta do restaurante',
    texto:
      'Um garçom anota **2 pizzas** como **12** (erro). A comanda fica com o valor errado (defeito). O cliente recebe a conta absurda (falha). Conferir a comanda **antes** de fechar é testar cedo; conferir só depois do cliente reclamar é caro.',
    limites:
      'No software o "garçom" pode ser a pessoa de negócio, o analista ou o programador, e o defeito pode estar em um requisito, não só no código.',
  },
  demo: {
    titulo: 'Achando a falha comparando esperado e obtido',
    instrucoes:
      'Execute e veja quais verificações falham. Altere um valor esperado e rode de novo.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const verificacoes = [\n  { nome: "soma simples", esperado: 5, obtido: 2 + 3 },\n  { nome: "desconto de 10%", esperado: 90, obtido: 100 - 10 },\n  { nome: "total com frete", esperado: 115, obtido: 100 + 5 },\n];\nfor (const v of verificacoes) {\n  const ok = v.esperado === v.obtido;\n  console.log((ok ? "PASSOU " : "FALHOU ") + v.nome + " (esperado " + v.esperado + ", obtido " + v.obtido + ")");\n}',
    },
  },
  tecnica: {
    titulo: 'Como pensar como testador',
    texto:
      '1. **Entenda** o que deveria acontecer (requisito).\n2. **Imagine** como pode quebrar (entradas estranhas, vazio, limites).\n3. **Execute** e compare com o esperado.\n4. **Registre** o que viu, com passos para repetir.\n5. **Repita** depois da correção (reteste) e confira o que mais pode ter sido afetado (regressão).',
  },
  diagrama: {
    titulo: 'Do engano à falha',
    nos: [
      { forma: 'inicio', texto: 'Uma pessoa entende ou escreve algo errado (erro)' },
      { forma: 'passo', texto: 'O engano vira um defeito no requisito ou no código' },
      { forma: 'decisao', texto: 'O trecho com defeito foi executado?' },
      { forma: 'fim', texto: 'Sim: aparece uma falha; o teste a detecta e registra' },
    ],
    descricao: 'Testar é interromper essa cadeia o mais cedo possível.',
  },
  exemplo: {
    titulo: 'Uma falha rastreada até o erro',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Requisito: frete grátis a partir de R$ 100\nCódigo:    se (total > 100) frete = 0\nTeste:     total = 100  -> frete cobrado (esperado: grátis)\nFalha:     cliente de R$ 100,00 paga frete\nDefeito:   ">" no lugar de ">="\nErro:      programador entendeu "acima de" em vez de "a partir de"',
    },
    comentarios: [
      { linha: 2, texto: 'O código usa > e o requisito pede >=.' },
      { linha: 4, texto: 'A falha é o que o teste observou.' },
      { linha: 5, texto: 'O defeito está na comparação.' },
      { linha: 6, texto: 'A origem foi um engano na leitura do requisito.' },
    ],
  },
  explique: {
    enunciado:
      'Explique a diferença entre erro, defeito e falha e por que testar não prova ausência de defeitos.',
    modelo:
      'Erro é o engano humano; defeito é o problema registrado no código ou no requisito; falha é o comportamento errado visto na execução. Testar só executa algumas situações, por isso mostra defeitos presentes, mas não prova que não existem outros, já que o teste exaustivo é impossível.',
    rubrica: [
      'Definiu erro, defeito e falha',
      'Relacionou em cadeia',
      'Citou o teste exaustivo ou o princípio da presença de defeitos',
    ],
  },
  resumo: [
    'Erro leva a defeito, que leva a falha.',
    'Testar mostra presença de defeitos, não ausência.',
    'Existem 7 princípios, como testar cedo e o paradoxo do pesticida.',
    'Verificação: certo o produto; validação: o produto certo.',
  ],
  cards: [
    ['Erro, defeito, falha?', 'Engano → problema no artefato → comportamento errado.'],
    ['Paradoxo do pesticida?', 'Os mesmos testes deixam de achar defeitos novos.'],
    ['Por que testar cedo?', 'Defeito achado cedo custa menos.'],
    ['Verificação x validação?', 'Construímos certo x construímos o certo.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: o teste é uma fase do ciclo de vida.',
      'Lógica e JavaScript: testes de entrada e saída.',
      'Qualidade: requisitos claros evitam defeitos.',
    ],
    profissional:
      'Analistas de teste usam esse vocabulário em relatórios e entrevistas, e a certificação CTFL cobra esses conceitos.',
  },
  diag: mc(
    'Qual é a relação correta entre erro, defeito e falha?',
    'Uma pessoa comete um erro, que pode gerar um defeito no código, que pode causar uma falha na execução',
    [
      [
        'A falha está no código, o defeito aparece na tela e o erro é só um aviso',
        'Defeito fica no artefato (código, requisito); falha é o que se observa ao executar.',
      ],
      [
        'São três nomes para a mesma coisa e podem ser usados sem distinção',
        'Na área de testes eles têm sentidos diferentes e uma ordem de causa e efeito.',
      ],
    ],
    'Erro (humano) → defeito (no produto) → falha (comportamento errado observado).',
    0,
  ),
  guiado: [
    prever(
      'O que este teste imprime?',
      'const esperado = 90;\nconst obtido = 100 - 10;\nconsole.log(esperado === obtido ? "PASSOU" : "FALHOU");',
      ['PASSOU'],
      '100 - 10 é 90, igual ao esperado.',
      [{ resposta: 'FALHOU', feedback: 'Os valores são iguais, então o teste passa.' }],
      [],
      'javascript',
    ),
    mc(
      'Um sistema tem um defeito em uma função que ninguém nunca chama. O que acontece?',
      'Não há falha observável, mas o defeito continua no código',
      [
        [
          'Acontece uma falha em todos os testes executados no sistema',
          'Sem executar o trecho, o defeito não se manifesta.',
        ],
        [
          'O defeito deixa de existir porque o trecho não é usado',
          'O defeito continua lá, apenas sem efeito por enquanto.',
        ],
      ],
      'Falha exige que o defeito seja executado.',
      1,
    ),
  ],
  indep: [
    mc(
      'Qual princípio diz que repetir sempre os mesmos testes deixa de achar defeitos novos?',
      'Paradoxo do pesticida',
      [
        [
          'Agrupamento de defeitos',
          'Esse diz que poucos módulos concentram a maioria dos defeitos.',
        ],
        [
          'Teste exaustivo é impossível',
          'Esse trata de não conseguir testar todas as combinações.',
        ],
      ],
      'É preciso revisar e variar os casos de teste com o tempo.',
      2,
    ),
    mc(
      'Testar mostra que o sistema não tem defeitos?',
      'Não: só mostra a presença de defeitos, nunca prova a ausência',
      [
        [
          'Sim, se todos os testes planejados passarem sem nenhuma falha',
          'Passar nos testes planejados não garante ausência de defeitos.',
        ],
        [
          'Sim, desde que o teste seja feito por uma equipe independente',
          'Independência ajuda, mas não prova ausência de defeitos.',
        ],
      ],
      'É o primeiro princípio do teste.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva contarFalhas(esperados, obtidos). As duas listas têm o mesmo tamanho. Devolva quantas posições têm valores diferentes.',
    'function contarFalhas(esperados, obtidos) {\n  // seu código aqui\n}',
    'function contarFalhas(esperados, obtidos) {\n  let falhas = 0;\n  for (let i = 0; i < esperados.length; i++) {\n    if (esperados[i] !== obtidos[i]) falhas++;\n  }\n  return falhas;\n}',
    'contarFalhas',
    [
      {
        argumentos: [
          [1, 2, 3],
          [1, 2, 3],
        ],
        esperado: 0,
      },
      {
        argumentos: [
          [1, 2, 3],
          [1, 5, 3],
        ],
        esperado: 1,
      },
      {
        argumentos: [
          [90, 115, 0],
          [90, 110, 5],
        ],
        esperado: 2,
      },
      { argumentos: [[], []], esperado: 0 },
    ],
    ['Percorra as duas listas pelo mesmo índice.', 'Some 1 quando esperados[i] !== obtidos[i].'],
    'É a comparação esperado versus obtido, repetida para cada caso.',
  ),
  rec: [
    associar(
      'Associe o termo à definição.',
      [
        ['Erro', 'Engano de uma pessoa'],
        ['Defeito', 'Problema no código ou requisito'],
        ['Falha', 'Comportamento errado observado'],
        ['Depuração', 'Achar e corrigir a causa'],
      ],
      'Cada termo ocupa um ponto da cadeia.',
    ),
    ordenar(
      'Ordene a cadeia de causa e efeito.',
      [
        'Uma pessoa comete um erro',
        'O erro gera um defeito',
        'O defeito é executado',
        'Uma falha é observada',
      ],
      'Do engano ao efeito visível.',
    ),
  ],
});
