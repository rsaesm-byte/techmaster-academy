import { associar, mc, montar, ordenar, prever, programaJs } from '../fundamentos/montar';

export const ct3 = montar({
  id: 'ctfl.m01.a03',
  titulo: 'Testes no ciclo de desenvolvimento: níveis, tipos e manutenção',
  objetivo:
    'Relacionar o teste aos modelos de ciclo de vida, distinguir níveis e tipos de teste e explicar teste de confirmação, regressão e manutenção.',
  pre: ['ctfl.m01.a02'],
  min: 45,
  simples: {
    titulo: 'O teste acompanha todo o desenvolvimento',
    texto:
      'Qualquer que seja o modelo (sequencial, iterativo ou ágil), as boas práticas são: **cada atividade de desenvolvimento tem uma de teste**, cada **nível** tem objetivos próprios, **análise e modelagem começam cedo** e testadores **participam de revisões**. Abordagens como **TDD**, **ATDD** e **BDD** fazem o teste **conduzir** o desenvolvimento. **Shift-left** significa testar mais cedo. Em **DevOps**, a automação e a integração contínua dão feedback rápido.\n\n**Níveis:** componente, integração de componentes, sistema, integração de sistemas e **aceite** (usuário, operacional, contratual/regulatório, alfa e beta).\n\n**Tipos:** funcional, não funcional, **caixa-preta**, **caixa-branca**. **Teste de confirmação** reexecuta o caso que falhou após a correção; **regressão** verifica efeitos colaterais.\n\n**Teste de manutenção** ocorre após modificação, migração ou desativação e usa **análise de impacto**.',
    essencial:
      'Níveis: componente, integração, sistema, aceite. Tipos: funcional, não funcional, caixa-preta, caixa-branca. Confirmação corrige; regressão protege.',
    guiado:
      'Em cada questão: 1) identifique o nível pelo objeto testado e pelo responsável 2) identifique o tipo pela característica avaliada 3) diferencie confirmação e regressão.',
    tecnico:
      '**TDD**: escreve-se o teste do componente antes do código. **ATDD**: critérios de aceite orientam os testes. **BDD**: comportamento em linguagem natural (Dado, Quando, Então). **Regressão** é forte candidata à automação. **Análise de impacto** decide quais partes do sistema testar após uma mudança. O **teste de manutenção** pode ser de alta extensão quando a mudança é grande ou o risco, alto.',
  },
  analogia: {
    titulo: 'O carro na oficina',
    texto:
      'Depois de consertar o freio, o mecânico **testa o freio** (confirmação) e também **liga o rádio, as luzes e o motor** para ver se o conserto não afetou outra peça (regressão). Antes de liberar o carro, há uma revisão geral (sistema) e o dono faz uma volta de teste (aceite).',
    limites: 'No software, a regressão se repete muitas vezes, por isso costuma ser automatizada.',
  },
  demo: {
    titulo: 'Escolhendo testes de regressão',
    instrucoes: 'Execute e altere os módulos alterados para ver quais testes entram na regressão.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const testes = [\n  { nome: "T1", modulo: "Login" },\n  { nome: "T2", modulo: "Pedidos" },\n  { nome: "T3", modulo: "Pedidos" },\n  { nome: "T4", modulo: "Relatorios" },\n];\nconst alterados = ["Pedidos"];\nconst regressao = testes.filter((t) => alterados.includes(t.modulo));\nconsole.log(regressao.map((t) => t.nome).join(","));',
    },
  },
  tecnica: {
    titulo: 'Como decidir o nível e o tipo',
    texto:
      '1. **Objeto testado**: uma função (componente), várias partes (integração), o sistema todo (sistema), a aceitação (usuário).\n2. **Característica avaliada**: funcionalidade (funcional) ou desempenho, usabilidade, segurança (não funcional).\n3. **Técnica usada**: baseada na especificação (caixa-preta) ou na estrutura (caixa-branca).\n4. **Motivo do reteste**: confirmar correção ou procurar efeito colateral.',
  },
  diagrama: {
    titulo: 'Níveis de teste',
    nos: [
      { forma: 'inicio', texto: 'Componente: unidades isoladas' },
      { forma: 'passo', texto: 'Integração: interfaces entre partes' },
      { forma: 'passo', texto: 'Sistema: comportamento ponta a ponta' },
      { forma: 'fim', texto: 'Aceite: o usuário e o negócio aprovam' },
    ],
    descricao: 'Cada nível tem objetivo e responsável próprios.',
  },
  exemplo: {
    titulo: 'Escolha por tipo (fictício)',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Mudança: novo cálculo de frete (FICTÍCIO)\nConfirmação: reexecutar CT-21 que falhou\nRegressão: rodar testes de pedido, carrinho e nota fiscal\nNão funcional: tempo de resposta do cálculo\nImpacto: módulos que consomem o frete',
    },
    comentarios: [
      { linha: 2, texto: 'Confirma a correção.' },
      { linha: 3, texto: 'Procura efeitos colaterais.' },
      { linha: 4, texto: 'Característica não funcional.' },
      { linha: 5, texto: 'Análise de impacto orienta o escopo.' },
    ],
  },
  explique: {
    enunciado: 'Diferencie teste de confirmação e teste de regressão.',
    modelo:
      'Confirmação reexecuta o caso que falhou para verificar se o defeito foi corrigido. Regressão executa outros testes para detectar efeitos colaterais da mudança em partes que antes funcionavam.',
    rubrica: ['Explicou confirmação', 'Explicou regressão', 'Mencionou efeitos colaterais'],
  },
  resumo: [
    'Cada atividade de desenvolvimento tem atividade de teste.',
    'Níveis: componente, integração, sistema e aceite.',
    'Tipos: funcional, não funcional, caixa-preta e caixa-branca.',
    'Confirmação e regressão; manutenção usa análise de impacto.',
  ],
  cards: [
    ['Shift-left?', 'Testar mais cedo no ciclo.'],
    [
      'TDD, ATDD e BDD?',
      'Teste conduz o código; critérios de aceite; comportamento em linguagem natural.',
    ],
    ['Teste de aceite?', 'UAT, operacional, contratual/regulatório, alfa e beta.'],
    ['Gatilhos de manutenção?', 'Modificação, migração e desativação.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: modelos de ciclo de vida.',
      'DevOps: integração e entrega contínuas.',
      'Engenharia de Requisitos: critérios de aceite.',
    ],
    profissional:
      'Vagas de testes pedem entender onde cada tipo de teste se encaixa no fluxo de entrega e na automação de regressão.',
  },
  diag: mc(
    'Qual teste verifica se uma correção resolveu o defeito relatado?',
    'Teste de confirmação',
    [
      [
        'Teste de regressão, que procura efeitos colaterais',
        'Regressão verifica se a mudança quebrou outras partes.',
      ],
      [
        'Teste de fumaça, que só verifica se o sistema inicia',
        'Não é o objetivo de confirmar a correção.',
      ],
    ],
    'Reexecuta o caso que falhou.',
    2,
  ),
  guiado: [
    prever(
      'O que este código imprime?',
      'const testes = [{ m: "A" }, { m: "B" }, { m: "A" }];\nconsole.log(testes.filter((t) => t.m === "A").length);',
      ['2'],
      'Dois testes pertencem ao módulo A.',
      [{ resposta: '1', feedback: 'Há dois testes do módulo A.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual nível foca na comunicação entre módulos já testados individualmente?',
      'Teste de integração',
      [
        ['Teste de componente, que testa cada módulo isolado', 'Componente é isolado.'],
        ['Teste de aceite, que valida com o usuário', 'Aceite é outro objetivo.'],
      ],
      'Interfaces e interações.',
      1,
    ),
  ],
  indep: [
    mc(
      'Qual prática coloca o teste antes do código no nível de componente?',
      'TDD',
      [
        ['Teste alfa, feito por usuários em ambiente controlado', 'Alfa é teste de aceite.'],
        [
          'Teste de manutenção após a retirada do sistema',
          'Não tem relação com escrever testes antes.',
        ],
      ],
      'Teste primeiro, código depois.',
      2,
    ),
    mc(
      'O que é teste de regressão?',
      'Reexecutar testes para detectar efeitos colaterais de uma mudança',
      [
        ['Reexecutar o caso que falhou para confirmar a correção', 'Isso é teste de confirmação.'],
        ['Testar pela primeira vez uma nova funcionalidade', 'Não é regressão.'],
      ],
      'Procura o que quebrou sem querer.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva testesDeRegressao(testes, alterados). testes é uma lista de { nome, modulo }; alterados é a lista de módulos modificados. Devolva os nomes dos testes dos módulos alterados, na mesma ordem.',
    'function testesDeRegressao(testes, alterados) {\n  // seu código aqui\n}',
    'function testesDeRegressao(testes, alterados) {\n  return testes.filter((t) => alterados.includes(t.modulo)).map((t) => t.nome);\n}',
    'testesDeRegressao',
    [
      {
        argumentos: [
          [
            { nome: 'T1', modulo: 'A' },
            { nome: 'T2', modulo: 'B' },
            { nome: 'T3', modulo: 'A' },
          ],
          ['A'],
        ],
        esperado: ['T1', 'T3'],
      },
      { argumentos: [[{ nome: 'T1', modulo: 'A' }], ['B']], esperado: [] },
      {
        argumentos: [
          [
            { nome: 'T1', modulo: 'A' },
            { nome: 'T2', modulo: 'B' },
          ],
          ['A', 'B'],
        ],
        esperado: ['T1', 'T2'],
      },
    ],
    ['Filtre pelos módulos alterados.', 'Depois extraia os nomes com map.'],
    'É a análise de impacto aplicada à regressão.',
  ),
  rec: [
    associar(
      'Associe o nível ao objetivo.',
      [
        ['Componente', 'Achar defeitos em unidades isoladas'],
        ['Integração', 'Verificar interfaces e interações'],
        ['Sistema', 'Avaliar o comportamento de ponta a ponta'],
        ['Aceite', 'Dar confiança para liberar ao usuário'],
      ],
      'Cada nível tem objetivo próprio.',
    ),
    ordenar(
      'Ordene as etapas após corrigir um defeito.',
      ['Corrigir o defeito', 'Teste de confirmação', 'Teste de regressão', 'Liberar a versão'],
      'Confirmar e depois proteger.',
    ),
  ],
});
