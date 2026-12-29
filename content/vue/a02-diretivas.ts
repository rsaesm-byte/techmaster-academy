import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const vu02 = montar({
  id: 'vue.m01.a02',
  titulo: 'Diretivas: v-if, v-for, v-bind, v-on e v-model',
  objetivo:
    'Usar as diretivas básicas para decidir o que aparece, repetir listas, ligar atributos, tratar eventos e ler formulários.',
  pre: ['vue.m01.a01'],
  min: 45,
  diag: mc(
    'Qual diretiva repete um elemento para cada item de uma lista?',
    'v-for',
    [
      ['v-if', 'v-if decide se mostra ou não.'],
      ['v-model', 'v-model liga um campo de formulário a um dado.'],
    ],
    'v-for repete.',
    0,
  ),
  simples: {
    titulo: 'Atributos especiais que mandam no HTML',
    texto:
      '**Diretivas** são atributos especiais do Vue que começam com `v-`. As principais:\n- `v-if` mostra o elemento só se a condição for verdadeira;\n- `v-for` repete o elemento para cada item de uma lista;\n- `v-bind` (ou `:`) liga um atributo a um dado, como `:class`;\n- `v-on` (ou `@`) escuta um evento, como `@click`;\n- `v-model` liga um campo de formulário a um dado nos dois sentidos.',
    essencial:
      'v-if decide, v-for repete, :atributo liga, @evento escuta, v-model sincroniza o campo.',
    guiado:
      'Para cada necessidade:\n1. Mostrar ou esconder: v-if.\n2. Lista: v-for com :key.\n3. Classe ou atributo dinâmico: :class, :disabled.\n4. Clique: @click.\n5. Campo de texto: v-model.',
    tecnico:
      '`v-for` exige uma `:key` única e estável por item para o Vue reaproveitar elementos ao reordenar. `v-if` remove o elemento do DOM; `v-show` só o esconde com CSS. `:class` aceita um objeto, em que cada chave é uma classe e o valor decide se ela entra.',
  },
  analogia: {
    titulo: 'Etiquetas em caixas',
    texto:
      'Cada diretiva é uma etiqueta colada no HTML dizendo ao Vue o que fazer com aquela caixa: mostrar, repetir, ligar a um dado ou ouvir um clique.',
    limites: 'Uma etiqueta de papel é fixa; a diretiva é recalculada a cada mudança nos dados.',
  },
  demo: {
    titulo: 'Classes dinâmicas',
    instrucoes: 'Execute e mude o objeto de estado.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const estado = { ativo: true, erro: false, grande: true };\nconsole.log(Object.keys(estado).filter(k => estado[k]).join(" "));',
    },
  },
  tecnica: {
    titulo: 'Sempre use :key no v-for',
    texto:
      'A :key deve ser um id estável do item, não o índice, quando a lista pode ser reordenada ou filtrada.',
  },
  diagrama: {
    titulo: 'Escolhendo a diretiva',
    nos: [
      { forma: 'inicio', texto: 'O que eu quero?' },
      { forma: 'decisao', texto: 'Mostrar ou esconder?' },
      { forma: 'passo', texto: 'v-if' },
      { forma: 'fim', texto: 'Repetir, ligar ou escutar: v-for, :attr, @evento' },
    ],
    descricao: 'Cada necessidade tem sua diretiva.',
  },
  exemplo: {
    titulo: 'Lista com v-for',
    codigo: {
      linguagem: 'html',
      fonte:
        '<ul>\n  <li v-for="t in tarefas" :key="t.id" :class="{ feita: t.feita }">\n    {{ t.titulo }}\n  </li>\n</ul>\n<p v-if="tarefas.length === 0">Nada por fazer</p>',
    },
    comentarios: [
      { linha: 2, texto: 'v-for repete o <li> para cada tarefa.' },
      { linha: 2, texto: ':key identifica cada item.' },
      { linha: 2, texto: ':class aplica "feita" só quando t.feita é verdadeiro.' },
      { linha: 5, texto: 'v-if mostra o aviso apenas com a lista vazia.' },
    ],
  },
  extra: {
    contexto:
      'Quase toda tela de sistema corporativo é lista, formulário e condição: diretivas cobrem esses três casos.',
    fundamentos:
      '**v-if / v-else:** condição.\n\n**v-for:** repetição.\n\n**v-bind (:):** atributo dinâmico.\n\n**v-on (@):** eventos.\n\n**v-model:** formulários.',
    casos:
      '**Caso 1: botão desabilitado.** :disabled="!valido".\n\n**Caso 2: tabela.** v-for em <tr>.\n\n**Caso 3: busca.** v-model no campo e v-for na lista filtrada.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'const estado = { ativo: true, erro: false };\nconsole.log(Object.keys(estado).filter(k => estado[k]).join(" "));',
      ['ativo'],
      'Só as chaves com valor verdadeiro entram.',
      [{ resposta: 'ativo erro', feedback: 'erro é falso.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual diretiva escuta um clique?',
      '@click (v-on:click)',
      [
        ['v-model', 'Liga campo e dado.'],
        ['v-for', 'Repete elementos.'],
      ],
      'v-on ou @.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'const itens = ["a", "b"];\nconsole.log(itens.map((x, i) => i + ":" + x).join(","));',
      ['0:a,1:b'],
      'map percorre com o índice.',
      [{ resposta: 'a,b', feedback: 'Faltou o índice.' }],
      [],
      'javascript',
    ),
    mc(
      'Para que serve a :key no v-for?',
      'Identificar cada item para o Vue reaproveitar elementos',
      [
        ['Dar nome ao componente', 'Não é o nome.'],
        ['Estilizar o item', 'Key não afeta o estilo.'],
      ],
      'Key = identidade.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva classes(estado): estado é um objeto de classe -> booleano, como em :class="{ ativo: x }". Devolva um texto com os nomes das classes verdadeiras, na ordem das chaves, separados por um espaço. Sem nenhuma verdadeira, devolva "".',
    'function classes(estado) {\n  // seu código aqui\n}\n',
    'function classes(estado) {\n  return Object.keys(estado).filter((k) => estado[k]).join(" ");\n}\n',
    'classes',
    [
      { argumentos: [{ ativo: true, erro: false }], esperado: 'ativo' },
      { argumentos: [{}], esperado: '' },
      { argumentos: [{ a: true, b: true, c: false, d: true }], esperado: 'a b d' },
      { argumentos: [{ x: false }], esperado: '' },
      { argumentos: [{ grande: true }], esperado: 'grande' },
    ],
    [
      'Object.keys lista as chaves na ordem.',
      'filter deixa só as chaves cujo valor é verdadeiro.',
      'join(" ") junta com espaço.',
    ],
    'É exatamente o que o :class com objeto faz.',
  ),
  rec: [
    associar(
      'Associe a diretiva à função.',
      [
        ['v-if', 'Mostrar ou esconder'],
        ['v-for', 'Repetir para cada item'],
        ['@click', 'Escutar um clique'],
        ['v-model', 'Ligar campo e dado'],
      ],
      'Diretivas básicas.',
    ),
    completar(
      'Complete: repetir <li> para cada item de lista.',
      '<li v-___="item in lista" :key="item.id">',
      [{ aceitas: ['for'] }],
      'v-for repete o elemento.',
      'html',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre v-if e v-show.',
    modelo:
      'v-if adiciona ou remove o elemento do DOM conforme a condição, então um elemento falso nem existe. v-show mantém o elemento no DOM e só alterna o display com CSS. v-show é melhor para alternar muitas vezes; v-if para condições que raramente mudam.',
    rubrica: [
      'Disse que v-if remove do DOM',
      'Disse que v-show só esconde com CSS',
      'Indicou quando usar cada um',
    ],
  },
  resumo: [
    'v-if decide se existe.',
    'v-for repete, com :key.',
    ':atributo e @evento ligam dados e ações.',
    'v-model sincroniza campo e dado.',
  ],
  cards: [
    ['O que faz v-for?', 'Repete o elemento para cada item.'],
    ['O que é :key?', 'Identidade estável de cada item.'],
    ['@click é atalho de?', 'v-on:click.'],
    ['O que faz v-model?', 'Liga o campo e o dado nos dois sentidos.'],
  ],
  conexoes: {
    disciplinas: [
      'JavaScript: arrays e objetos.',
      'Web: eventos do DOM.',
      'UX: estados da interface.',
    ],
    profissional: 'Listas, formulários e condições aparecem em todo sistema interno.',
  },
});
