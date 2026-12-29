import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const vu01 = montar({
  id: 'vue.m01.a01',
  titulo: 'Vue.js: interface que reage aos dados',
  objetivo:
    'Entender o que o Vue resolve, como um componente é organizado e como a interpolação mostra dados na tela.',
  pre: ['javascript.m02.a01'],
  min: 40,
  diag: mc(
    'O que significa dizer que a tela "reage" aos dados?',
    'Quando o dado muda, a tela se atualiza sozinha',
    [
      ['A tela só muda quando a página é recarregada', 'Isso é o comportamento sem reatividade.'],
      ['O usuário precisa atualizar cada campo à mão', 'Em Vue o framework cuida da atualização.'],
    ],
    'Dado muda, tela muda.',
    0,
  ),
  simples: {
    titulo: 'Dado de um lado, tela do outro',
    texto:
      '**Vue.js** é um framework JavaScript para construir interfaces. Você descreve **como a tela deve ficar** para cada estado dos dados, e o Vue atualiza a página sozinho quando os dados mudam.\n\nUm **componente** reúne três coisas em um arquivo `.vue`: o `<template>` (HTML), o `<script>` (dados e lógica) e o `<style>` (aparência). Para mostrar um dado no template você usa a **interpolação**: `{{ nome }}`.',
    essencial:
      'Vue liga os dados à tela. Mudou o dado, mudou a tela. Um componente = template + script + style.',
    guiado:
      'Para o primeiro componente:\n1. Declare o dado no script.\n2. Mostre no template com {{ }}.\n3. Mude o dado e observe a tela.\n4. Repare que você não mexeu no HTML à mão.',
    tecnico:
      'Por baixo, o Vue compila o template em funções de renderização e usa um sistema de reatividade baseado em Proxy para saber quais dados cada parte da tela usa. Quando um dado muda, só os trechos que dependem dele são recalculados e o DOM virtual aplica o mínimo de mudanças.',
  },
  analogia: {
    titulo: 'Planilha',
    texto:
      'Numa planilha, se você muda uma célula, as fórmulas que dependem dela recalculam sozinhas. O Vue faz o mesmo com a tela.',
    limites: 'Na planilha tudo é número; no Vue a "fórmula" é um pedaço de HTML.',
  },
  demo: {
    titulo: 'Interpolação simples',
    instrucoes: 'Execute e troque os valores do objeto.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const dados = { nome: "Ana", cidade: "Sorocaba" };\nconst template = "Olá, {{ nome }} de {{ cidade }}!";\nconsole.log(template.replace(/\\{\\{\\s*(\\w+)\\s*\\}\\}/g, (_, k) => dados[k]));',
    },
  },
  tecnica: {
    titulo: 'Componentes pequenos',
    texto:
      'Prefira componentes pequenos, cada um com uma responsabilidade. Um componente que faz tudo vira difícil de testar e de reaproveitar.',
  },
  diagrama: {
    titulo: 'Do dado à tela',
    nos: [
      { forma: 'inicio', texto: 'Dado reativo muda' },
      { forma: 'passo', texto: 'Vue descobre o que depende dele' },
      { forma: 'passo', texto: 'Recalcula só esse trecho do template' },
      { forma: 'fim', texto: 'DOM atualizado' },
    ],
    descricao: 'A atualização é automática e mínima.',
  },
  exemplo: {
    titulo: 'Componente mínimo',
    codigo: {
      linguagem: 'html',
      fonte:
        '<template>\n  <p>Olá, {{ nome }}!</p>\n</template>\n\n<script setup>\nimport { ref } from "vue";\nconst nome = ref("Ana");\n</script>',
    },
    comentarios: [
      { linha: 1, texto: 'O template descreve a tela.' },
      { linha: 2, texto: '{{ nome }} mostra o valor do dado.' },
      { linha: 6, texto: 'ref cria um dado reativo.' },
      { linha: 7, texto: 'Mudar nome.value atualiza a tela.' },
    ],
  },
  extra: {
    contexto:
      'Empresas usam Vue para telas de sistemas internos, painéis e aplicativos web porque ele é fácil de adotar aos poucos, até dentro de uma página que já existe.',
    fundamentos:
      '**Componente:** peça reutilizável da interface.\n\n**Template:** HTML com marcações do Vue.\n\n**Reatividade:** dado muda, tela atualiza.\n\n**SFC:** arquivo de componente único, .vue.',
    casos:
      '**Caso 1: contador.** O número na tela acompanha uma variável.\n\n**Caso 2: formulário.** O texto digitado aparece em outro lugar na hora.\n\n**Caso 3: lista.** Adicionar um item atualiza a lista sem recarregar.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'const t = "Oi, {{ nome }}!";\nconsole.log(t.replace("{{ nome }}", "Rick"));',
      ['Oi, Rick!'],
      'replace troca o marcador pelo valor.',
      [{ resposta: 'Oi, {{ nome }}!', feedback: 'O marcador foi substituído.' }],
      [],
      'javascript',
    ),
    mc(
      'Onde fica o HTML de um componente Vue?',
      'No bloco <template>',
      [
        ['No bloco <style>', 'O style guarda a aparência.'],
        ['No bloco <script>', 'O script guarda dados e lógica.'],
      ],
      'Template = HTML.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'const d = { a: 2, b: 3 };\nconsole.log("{{ a }}+{{ b }}".replace(/\\{\\{\\s*(\\w+)\\s*\\}\\}/g, (_, k) => d[k]));',
      ['2+3'],
      'Cada marcador é trocado pelo valor da chave.',
      [{ resposta: '5', feedback: 'Não há soma, só texto.' }],
      [],
      'javascript',
    ),
    mc(
      'O que é reatividade?',
      'A tela se atualiza quando o dado muda',
      [
        ['Uma forma de deixar o site mais bonito', 'Reatividade não é aparência.'],
        ['Um tipo de banco de dados', 'É um conceito do front-end.'],
      ],
      'Dado muda, tela muda.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva renderizar(template, dados): troque cada marcador {{ chave }} do texto pelo valor de dados[chave]. Aceite espaços dentro das chaves ({{nome}} e {{ nome }}). Se a chave não existir em dados, troque por texto vazio.',
    'function renderizar(template, dados) {\n  // seu código aqui\n}\n',
    'function renderizar(template, dados) {\n  return template.replace(/\\{\\{\\s*(\\w+)\\s*\\}\\}/g, (_, k) => (k in dados ? String(dados[k]) : ""));\n}\n',
    'renderizar',
    [
      { argumentos: ['Olá, {{ nome }}!', { nome: 'Ana' }], esperado: 'Olá, Ana!' },
      { argumentos: ['{{a}} e {{ b }}', { a: 1, b: 2 }], esperado: '1 e 2' },
      { argumentos: ['sem marcador', {}], esperado: 'sem marcador' },
      { argumentos: ['Oi {{ x }}.', {}], esperado: 'Oi .' },
      { argumentos: ['{{ n }}{{ n }}', { n: 'ab' }], esperado: 'abab' },
    ],
    [
      'Use replace com uma expressão regular global: /\\{\\{\\s*(\\w+)\\s*\\}\\}/g.',
      'Passe uma função como segundo argumento do replace.',
      'Use "k in dados" para saber se a chave existe.',
    ],
    'É a ideia por trás da interpolação do Vue: o texto do template é uma função dos dados.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Componente', 'Peça reutilizável da interface'],
        ['Template', 'HTML com marcações do Vue'],
        ['{{ }}', 'Interpolação de um dado'],
        ['Reatividade', 'Dado muda, tela atualiza'],
      ],
      'Vocabulário do Vue.',
    ),
    completar(
      'Complete: mostrar o dado nome no template.',
      '<p>Olá, ___ nome ___!</p>',
      [{ aceitas: ['{{'] }, { aceitas: ['}}'] }],
      'A interpolação usa chaves duplas.',
      'html',
    ),
  ],
  explique: {
    enunciado: 'Explique com suas palavras o que o Vue faz por você.',
    modelo:
      'O Vue liga os dados à tela. Você descreve como a tela fica para cada valor dos dados, e quando um dado muda o Vue atualiza só o trecho afetado, sem você mexer no DOM à mão. Um componente reúne template, script e estilo.',
    rubrica: [
      'Disse que a tela acompanha os dados',
      'Disse que o Vue atualiza só o necessário ou que não é preciso mexer no DOM',
      'Mencionou componente ou template',
    ],
  },
  resumo: [
    'Vue liga dados e tela.',
    'Componente = template + script + style.',
    '{{ }} mostra um dado.',
    'A atualização é automática e mínima.',
  ],
  cards: [
    ['O que é Vue.js?', 'Framework JavaScript para interfaces reativas.'],
    ['O que tem um componente?', 'Template, script e style.'],
    ['Como mostrar um dado?', 'Com {{ nome }}.'],
    ['O que é reatividade?', 'Dado muda, tela atualiza.'],
  ],
  conexoes: {
    disciplinas: [
      'JavaScript: a linguagem do Vue.',
      'Web: HTML e CSS dentro do componente.',
      'Engenharia de Software: componentização.',
    ],
    profissional: 'Vue é o front-end moderno de muitas equipes corporativas.',
  },
});
