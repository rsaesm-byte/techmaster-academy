import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const vu03 = montar({
  id: 'vue.m01.a03',
  titulo: 'Reatividade: ref, computed e watch',
  objetivo: 'Criar dados reativos, derivar valores com computed e reagir a mudanças com watch.',
  pre: ['vue.m01.a02'],
  min: 45,
  diag: mc(
    'Qual a vantagem de um valor computed?',
    'Ele é recalculado só quando as dependências mudam',
    [
      ['Ele nunca muda', 'Computed muda quando suas dependências mudam.'],
      ['Ele grava no banco', 'Computed não tem efeito colateral.'],
    ],
    'Derivado e em cache.',
    0,
  ),
  simples: {
    titulo: 'Dados, derivados e reações',
    texto:
      'Três ferramentas cobrem quase tudo:\n- **ref** guarda um dado reativo (você lê e altera por `.value`).\n- **computed** calcula um valor **derivado** de outros, como o total do carrinho. Ele só recalcula quando algo de que depende muda.\n- **watch** **reage** a uma mudança com um efeito, como buscar dados ao trocar um filtro.',
    essencial: 'ref guarda, computed deriva, watch reage. Prefira computed a repetir contas.',
    guiado:
      'Para escolher:\n1. Preciso guardar um valor? ref.\n2. Preciso de uma conta sobre outros valores? computed.\n3. Preciso fazer algo quando mudar (chamar API)? watch.',
    tecnico:
      '`computed` guarda o resultado em cache e é preguiçoso: só roda quando alguém lê. Ele deve ser puro, sem efeitos colaterais. `watch` roda código arbitrário e é o lugar de chamadas assíncronas. `reactive` torna um objeto inteiro reativo, mas desestruturá-lo perde a reatividade.',
  },
  analogia: {
    titulo: 'Planilha de novo',
    texto:
      'ref é uma célula com número, computed é uma célula com fórmula, watch é um alerta que dispara quando a célula muda.',
    limites: 'A fórmula não tem efeito fora da planilha; o watch tem.',
  },
  demo: {
    titulo: 'Derivado de outros dados',
    instrucoes: 'Execute e mude a lista de itens.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const itens = [{ preco: 10, qtd: 2 }, { preco: 5, qtd: 1 }];\nconst total = itens.reduce((s, i) => s + i.preco * i.qtd, 0);\nconsole.log(total);',
    },
  },
  tecnica: {
    titulo: 'Derive, não duplique',
    texto:
      'Não guarde em um ref algo que dá para calcular de outros dados. Duplicar estado cria inconsistências; use computed.',
  },
  diagrama: {
    titulo: 'Quem depende de quem',
    nos: [
      { forma: 'inicio', texto: 'ref: itens e desconto' },
      { forma: 'passo', texto: 'computed: total' },
      { forma: 'passo', texto: 'template mostra o total' },
      { forma: 'fim', texto: 'watch dispara efeito se mudar' },
    ],
    descricao: 'Mudou a origem, mudam os derivados.',
  },
  exemplo: {
    titulo: 'Computed e watch',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const preco = ref(10);\nconst qtd = ref(2);\nconst total = computed(() => preco.value * qtd.value);\nwatch(total, (novo) => console.log("novo total", novo));',
    },
    comentarios: [
      { linha: 1, texto: 'Dado reativo.' },
      { linha: 2, texto: 'Outro dado reativo.' },
      { linha: 3, texto: 'Derivado: recalcula quando preco ou qtd mudam.' },
      { linha: 4, texto: 'Reação ao derivado mudar.' },
    ],
  },
  extra: {
    contexto:
      'Carrinho, painel com totais e filtros dependem de valores derivados. Usar computed deixa o código claro e eficiente.',
    fundamentos:
      '**ref:** dado reativo simples.\n\n**reactive:** objeto reativo.\n\n**computed:** derivado e com cache.\n\n**watch / watchEffect:** efeitos colaterais.',
    casos:
      '**Caso 1: total do carrinho.** computed.\n\n**Caso 2: lista filtrada.** computed sobre lista e termo.\n\n**Caso 3: buscar na API ao mudar o filtro.** watch.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'const preco = 10, qtd = 3;\nconst total = () => preco * qtd;\nconsole.log(total());',
      ['30'],
      'Total é derivado de preco e qtd.',
      [{ resposta: '13', feedback: 'É multiplicação.' }],
      [],
      'javascript',
    ),
    mc(
      'Onde fazer uma chamada de API ao trocar um filtro?',
      'Em um watch',
      [
        ['Em um computed', 'Computed deve ser puro.'],
        ['Dentro do template', 'O template só descreve a tela.'],
      ],
      'Efeitos colaterais ficam no watch.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'const itens = [1, 2, 3, 4];\nconsole.log(itens.filter(n => n % 2 === 0));',
      ['[ 2, 4 ]'],
      'Pares.',
      [{ resposta: '[2,4]', feedback: 'O console.log mostra [ 2, 4 ].' }],
      [],
      'javascript',
    ),
    mc(
      'Por que não guardar o total em um ref separado?',
      'Porque ele pode ficar inconsistente com os itens',
      [
        ['Porque ref não guarda números', 'Ref guarda qualquer valor.'],
        ['Porque o total não existe', 'Existe, mas deve ser derivado.'],
      ],
      'Derive em vez de duplicar.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva totalCarrinho(itens, descontoPercentual): itens é uma lista de { preco, qtd }. Some preco*qtd de todos e aplique o desconto percentual (0 a 100) sobre o total. Arredonde para 2 casas decimais (use Math.round(x*100)/100).',
    'function totalCarrinho(itens, descontoPercentual) {\n  // seu código aqui\n}\n',
    'function totalCarrinho(itens, descontoPercentual) {\n  const bruto = itens.reduce((s, i) => s + i.preco * i.qtd, 0);\n  const liquido = bruto * (1 - descontoPercentual / 100);\n  return Math.round(liquido * 100) / 100;\n}\n',
    'totalCarrinho',
    [
      {
        argumentos: [
          [
            { preco: 10, qtd: 2 },
            { preco: 5, qtd: 1 },
          ],
          0,
        ],
        esperado: 25,
      },
      {
        argumentos: [
          [
            { preco: 10, qtd: 2 },
            { preco: 5, qtd: 1 },
          ],
          10,
        ],
        esperado: 22.5,
      },
      { argumentos: [[], 50], esperado: 0 },
      { argumentos: [[{ preco: 9.99, qtd: 3 }], 15], esperado: 25.47 },
      { argumentos: [[{ preco: 100, qtd: 1 }], 100], esperado: 0 },
    ],
    [
      'Use reduce para somar preco * qtd.',
      'Multiplique o total por (1 - desconto / 100).',
      'Arredonde com Math.round(x * 100) / 100.',
    ],
    'É o clássico computed do carrinho de compras.',
  ),
  rec: [
    associar(
      'Associe a ferramenta ao papel.',
      [
        ['ref', 'Guarda um dado reativo'],
        ['computed', 'Deriva um valor de outros'],
        ['watch', 'Reage a uma mudança'],
        ['reactive', 'Torna um objeto reativo'],
      ],
      'Reatividade do Vue.',
    ),
    completar(
      'Complete: ler o valor de um ref.',
      'const n = ref(1);\nconsole.log(n.___);',
      [{ aceitas: ['value'] }],
      'No script, o valor fica em .value.',
      'javascript',
    ),
  ],
  explique: {
    enunciado: 'Explique quando usar computed e quando usar watch.',
    modelo:
      'Use computed para calcular um valor derivado de outros dados, sem efeitos colaterais; ele fica em cache e só recalcula quando as dependências mudam. Use watch quando precisar executar uma ação ao mudar algo, como chamar uma API ou gravar no armazenamento.',
    rubrica: [
      'Disse que computed deriva valores',
      'Disse que watch executa efeitos ao mudar',
      'Mencionou cache ou efeito colateral',
    ],
  },
  resumo: [
    'ref guarda dado reativo.',
    'computed deriva e guarda em cache.',
    'watch executa efeitos.',
    'Derive em vez de duplicar estado.',
  ],
  cards: [
    ['O que é computed?', 'Valor derivado, recalculado quando as dependências mudam.'],
    ['Quando usar watch?', 'Para efeitos ao mudar um dado.'],
    ['Como ler um ref no script?', 'Por .value.'],
    ['Por que não duplicar estado?', 'Pode ficar inconsistente.'],
  ],
  conexoes: {
    disciplinas: [
      'JavaScript: reduce e funções.',
      'Engenharia de Software: estado e efeitos colaterais.',
      'UX: feedback imediato.',
    ],
    profissional: 'Totais, filtros e buscas reativas aparecem em todo sistema de gestão.',
  },
});
