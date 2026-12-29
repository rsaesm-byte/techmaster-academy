import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const vu04 = montar({
  id: 'vue.m01.a04',
  titulo: 'Componentes: props, eventos e slots',
  objetivo:
    'Dividir a tela em componentes que recebem dados por props, avisam o pai por eventos e aceitam conteúdo por slots.',
  pre: ['vue.m01.a03'],
  min: 45,
  diag: mc(
    'Como um componente filho recebe dados do pai?',
    'Por props',
    [
      ['Por emit', 'emit envia eventos do filho para o pai.'],
      ['Alterando o banco', 'Componentes não conversam por banco.'],
    ],
    'Props descem.',
    0,
  ),
  simples: {
    titulo: 'Dados descem, eventos sobem',
    texto:
      'Um componente filho recebe dados do pai por **props**. Ele não deve alterá-las: avisa o pai com um **evento** (`emit`), e o pai decide o que fazer. É o fluxo "dados descem, eventos sobem".\n\n**Slots** deixam o pai colocar conteúdo dentro do filho, como o texto de um botão ou o corpo de um cartão.',
    essencial: 'Props descem, emit sobe, slot recebe conteúdo.',
    guiado:
      'Para criar um componente:\n1. Declare as props que ele precisa.\n2. Use-as no template.\n3. Para avisar algo, emita um evento.\n4. Use <slot> onde o pai pode inserir conteúdo.',
    tecnico:
      'Props podem ser validadas por tipo, obrigatoriedade e valor padrão. `v-model` em componente é açúcar para uma prop `modelValue` e um evento `update:modelValue`. Slots nomeados e com escopo permitem layouts flexíveis. A comunicação de longa distância costuma usar um store (Pinia) em vez de repassar props por muitos níveis.',
  },
  analogia: {
    titulo: 'Peça de Lego',
    texto:
      'Cada peça tem encaixes (props) e entrega algo quando é acionada (eventos). Você monta telas encaixando peças.',
    limites: 'Peças de Lego não validam o que encaixa; componentes podem validar props.',
  },
  demo: {
    titulo: 'Validando props',
    instrucoes: 'Execute e troque os valores.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const esquema = { nome: "string", idade: "number" };\nconst props = { nome: "Ana", idade: "20" };\nconst erros = Object.keys(esquema).filter(k => typeof props[k] !== esquema[k]);\nconsole.log(erros);',
    },
  },
  tecnica: {
    titulo: 'Props são somente leitura',
    texto:
      'Nunca altere uma prop dentro do filho. Emita um evento e deixe o pai atualizar o dado; assim há uma única fonte da verdade.',
  },
  diagrama: {
    titulo: 'Fluxo entre pai e filho',
    nos: [
      { forma: 'inicio', texto: 'Pai passa props' },
      { forma: 'passo', texto: 'Filho mostra os dados' },
      { forma: 'passo', texto: 'Usuário age e o filho emite um evento' },
      { forma: 'fim', texto: 'Pai atualiza o dado e as props mudam' },
    ],
    descricao: 'O dado tem um dono só.',
  },
  exemplo: {
    titulo: 'Botão reutilizável',
    codigo: {
      linguagem: 'html',
      fonte:
        '<!-- Botao.vue -->\n<template>\n  <button :disabled="desabilitado" @click="$emit(\'clicou\')">\n    <slot>Enviar</slot>\n  </button>\n</template>\n<script setup>\ndefineProps({ desabilitado: Boolean });\ndefineEmits([\'clicou\']);\n</script>',
    },
    comentarios: [
      { linha: 3, texto: 'Usa a prop e emite um evento.' },
      { linha: 4, texto: 'O slot recebe o texto do pai.' },
      { linha: 8, texto: 'Declara a prop.' },
      { linha: 9, texto: 'Declara o evento.' },
    ],
  },
  extra: {
    contexto:
      'Uma tela de sistema é uma árvore de componentes. Bons componentes são pequenos, reutilizáveis e previsíveis.',
    fundamentos:
      '**Props:** dados do pai.\n\n**Eventos (emit):** avisos ao pai.\n\n**Slot:** conteúdo do pai no filho.\n\n**Pinia:** estado compartilhado entre muitos componentes.',
    casos:
      '**Caso 1: cartão de cliente.** Props com os dados.\n\n**Caso 2: botão de confirmar.** Emite um evento.\n\n**Caso 3: modal.** Slot para o corpo.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'const props = { nome: "Ana" };\nconsole.log(typeof props.nome);',
      ['string'],
      'typeof devolve o tipo.',
      [{ resposta: 'Ana', feedback: 'typeof devolve o nome do tipo.' }],
      [],
      'javascript',
    ),
    mc(
      'Como o filho pede ao pai para mudar um dado?',
      'Emitindo um evento',
      [
        ['Alterando a prop diretamente', 'Props são somente leitura.'],
        ['Recarregando a página', 'Isso perderia o estado.'],
      ],
      'emit sobe.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'const esquema = { a: "number", b: "string" };\nconst props = { a: 1, b: 2 };\nconsole.log(Object.keys(esquema).filter(k => typeof props[k] !== esquema[k]));',
      ["[ 'b' ]"],
      'b é número, mas deveria ser string.',
      [{ resposta: "['b']", feedback: "O console mostra [ 'b' ]." }],
      [],
      'javascript',
    ),
    mc(
      'Para que serve um slot?',
      'Para o pai colocar conteúdo dentro do filho',
      [
        ['Para validar props', 'Validação é outra coisa.'],
        ['Para emitir eventos', 'Eventos usam emit.'],
      ],
      'Slot = conteúdo.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva validarProps(props, esquema): esquema mapeia cada nome de prop para o tipo esperado em texto ("string", "number", "boolean"). Devolva a lista de mensagens de erro, uma por prop com problema, na ordem das chaves do esquema. Prop ausente: "<nome> é obrigatória". Tipo errado: "<nome> deve ser <tipo>". Sem problemas, devolva [].',
    'function validarProps(props, esquema) {\n  // seu código aqui\n}\n',
    'function validarProps(props, esquema) {\n  const erros = [];\n  for (const nome of Object.keys(esquema)) {\n    if (!(nome in props)) erros.push(nome + " é obrigatória");\n    else if (typeof props[nome] !== esquema[nome]) erros.push(nome + " deve ser " + esquema[nome]);\n  }\n  return erros;\n}\n',
    'validarProps',
    [
      {
        argumentos: [
          { nome: 'Ana', idade: 20 },
          { nome: 'string', idade: 'number' },
        ],
        esperado: [],
      },
      {
        argumentos: [{ nome: 'Ana' }, { nome: 'string', idade: 'number' }],
        esperado: ['idade é obrigatória'],
      },
      {
        argumentos: [
          { nome: 1, idade: '20' },
          { nome: 'string', idade: 'number' },
        ],
        esperado: ['nome deve ser string', 'idade deve ser number'],
      },
      { argumentos: [{}, {}], esperado: [] },
      { argumentos: [{ ativo: true }, { ativo: 'boolean' }], esperado: [] },
    ],
    [
      'Percorra Object.keys(esquema).',
      'Verifique primeiro se o nome existe em props (operador in).',
      'Compare typeof props[nome] com esquema[nome].',
    ],
    'É a validação de props que o Vue faz com defineProps.',
  ),
  rec: [
    associar(
      'Associe o recurso ao papel.',
      [
        ['props', 'Dados que o pai passa ao filho'],
        ['emit', 'Aviso do filho ao pai'],
        ['slot', 'Conteúdo que o pai coloca no filho'],
        ['Pinia', 'Estado compartilhado'],
      ],
      'Comunicação entre componentes.',
    ),
    completar(
      'Complete: o filho avisa o pai.',
      '$___("clicou")',
      [{ aceitas: ['emit'] }],
      'emit dispara o evento.',
      'javascript',
    ),
  ],
  explique: {
    enunciado: 'Explique por que não se deve alterar uma prop dentro do filho.',
    modelo:
      'Props pertencem ao pai. Se o filho as alterasse, o dado teria dois donos e o comportamento ficaria imprevisível. O correto é o filho emitir um evento e o pai atualizar o dado, mantendo uma única fonte da verdade.',
    rubrica: [
      'Disse que a prop pertence ao pai',
      'Disse que o filho deve emitir um evento',
      'Falou em uma única fonte da verdade',
    ],
  },
  resumo: [
    'Props descem, eventos sobem.',
    'Props são somente leitura.',
    'Slots recebem conteúdo.',
    'Pinia compartilha estado entre muitos componentes.',
  ],
  cards: [
    ['O que são props?', 'Dados que o pai passa ao filho.'],
    ['Como o filho avisa o pai?', 'Com emit.'],
    ['O que é slot?', 'Conteúdo do pai dentro do filho.'],
    ['Quando usar Pinia?', 'Estado compartilhado entre muitos componentes.'],
  ],
  conexoes: {
    disciplinas: [
      'POO: encapsulamento.',
      'UX: design systems e componentes.',
      'Engenharia de Software: componentização.',
    ],
    profissional: 'Design systems corporativos são bibliotecas de componentes Vue.',
  },
});
