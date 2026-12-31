import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'vue.m01.a02',
  resumo:
    'Diretivas do Vue: interpolação, v-bind, v-on, v-if/v-else/v-show, v-for com key, v-model (e modificadores), classes e estilos dinâmicos, e o que cada diretiva realmente faz.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O vocabulário do template',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'As **diretivas** são atributos especiais que começam com `v-` e dizem ao Vue **o que fazer com o elemento**: mostrar ou esconder, repetir, ligar a um dado, reagir a um clique. Junto da interpolação `{{ }}`, formam todo o vocabulário do template. Elas cobrem quase tudo o que você faria à mão com JavaScript em uma página, mas de forma declarativa e legível.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Diretiva', 'Atalho', 'Para quê'],
              linhas: [
                ['`v-bind:atributo`', '`:atributo`', 'ligar um atributo a um dado'],
                ['`v-on:evento`', '`@evento`', 'reagir a eventos'],
                ['`v-if` / `v-else-if` / `v-else`', '—', 'renderização condicional'],
                ['`v-show`', '—', 'mostrar/esconder com CSS'],
                ['`v-for`', '—', 'repetir elementos de uma lista'],
                ['`v-model`', '—', 'ligação de mão dupla em campos'],
                ['`v-html`', '—', 'inserir HTML bruto (perigoso)'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Regra prática: **`{{ }}`** coloca **texto**; **`:`** coloca **valor em atributo**; **`@`** liga **eventos**. O que está dentro das aspas dessas diretivas é uma **expressão JavaScript**.',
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
          titulo: 'Ligando dados e eventos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'html',
              fonte:
                '<script setup>\nimport { ref } from "vue";\nconst url = ref("https://vuejs.org");\nconst desabilitado = ref(false);\nconst ativo = ref(true);\nfunction salvar() { desabilitado.value = true; }\n</script>\n\n<template>\n  <a :href="url" target="_blank" rel="noopener">Site do Vue</a>\n  <button :disabled="desabilitado" @click="salvar">Salvar</button>\n  <p :class="{ destaque: ativo, apagado: !ativo }" :style="{ fontSize: \'1.2rem\' }">Texto</p>\n</template>',
              legenda: '`:class` e `:style` aceitam objetos e listas; `@click` chama uma função.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Modificador', 'Efeito'],
              linhas: [
                ['`@click.prevent`', 'chama `preventDefault()`'],
                ['`@click.stop`', 'impede a propagação'],
                ['`@keyup.enter`', 'só quando a tecla Enter for solta'],
                ['`@click.once`', 'dispara uma única vez'],
              ],
            },
          ],
        },
        {
          titulo: 'Condicionais e listas',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'html',
              fonte:
                '<template>\n  <p v-if="carregando">Carregando...</p>\n  <p v-else-if="erro">Falhou: {{ erro }}</p>\n  <ul v-else>\n    <li v-for="item in itens" :key="item.id">\n      {{ item.nome }}\n    </li>\n  </ul>\n  <p v-if="itens.length === 0">Nenhum item.</p>\n</template>',
              legenda: '`v-for` sempre com `:key` único e estável.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['`v-if`', '`v-show`'],
              linhas: [
                ['adiciona e remove o elemento do DOM', 'sempre no DOM; alterna `display: none`'],
                ['custo maior ao alternar', 'custo maior no carregamento'],
                ['bom para o que raramente muda', 'bom para o que alterna muito'],
                ['funciona com `v-else`', 'não funciona com `v-else`'],
              ],
            },
          ],
        },
        {
          titulo: 'v-model e campos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Campo', 'Valor ligado'],
              linhas: [
                ['`<input type="text">`', 'texto'],
                ['`<input type="checkbox">`', 'booleano (ou lista)'],
                ['`<input type="radio">`', 'valor do botão marcado'],
                ['`<select>`', 'valor da opção escolhida'],
                ['`<textarea>`', 'texto longo'],
              ],
              legenda:
                'Modificadores: `v-model.trim` remove espaços, `v-model.number` converte para número, `v-model.lazy` atualiza no `change`.',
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
          titulo: 'Uma lista de tarefas completa',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'html',
              fonte:
                '<script setup>\nimport { ref, computed } from "vue";\nconst texto = ref("");\nconst tarefas = ref([{ id: 1, titulo: "Estudar Vue", feita: false }]);\nlet proximo = 2;\n\nfunction adicionar() {\n  const titulo = texto.value.trim();\n  if (!titulo) return;\n  tarefas.value.push({ id: proximo++, titulo, feita: false });\n  texto.value = "";\n}\nfunction remover(id) { tarefas.value = tarefas.value.filter(t => t.id !== id); }\nconst pendentes = computed(() => tarefas.value.filter(t => !t.feita).length);\n</script>\n\n<template>\n  <form @submit.prevent="adicionar">\n    <label for="nova">Nova tarefa</label>\n    <input id="nova" v-model="texto" />\n    <button>Adicionar</button>\n  </form>\n  <p>{{ pendentes }} pendente(s)</p>\n  <ul>\n    <li v-for="t in tarefas" :key="t.id">\n      <label><input type="checkbox" v-model="t.feita" />\n        <span :class="{ feita: t.feita }">{{ t.titulo }}</span></label>\n      <button @click="remover(t.id)" :aria-label="`Remover ${t.titulo}`">×</button>\n    </li>\n  </ul>\n</template>',
              legenda:
                'Mostra `v-model`, `v-for`, `:class`, `@submit.prevent` e `computed` juntos.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Repare: o formulário usa `<label>` e `<form @submit>` (Enter funciona), e o botão de remover tem `aria-label`. Acessibilidade se constrói junto, não depois.',
            },
          ],
        },
        {
          titulo: 'Escolhendo a diretiva certa',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Quero...', 'Use'],
              linhas: [
                ['mostrar uma mensagem de erro às vezes', '`v-if`'],
                ['alternar um painel várias vezes por segundo', '`v-show`'],
                ['criar uma tabela a partir de um array', '`v-for` com `:key`'],
                ['desabilitar um botão enquanto carrega', '`:disabled="carregando"`'],
                ['aplicar classe conforme o estado', '`:class="{ nome: condicao }"`'],
                ['ler o que a pessoa digitou', '`v-model`'],
                ['executar ao apertar Enter', '`@keyup.enter`'],
              ],
            },
          ],
        },
        {
          titulo: 'Combinações a evitar',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**`v-if` e `v-for` no mesmo elemento** não é uma boa ideia: a prioridade mudou entre versões. Filtre a lista em uma `computed` e itere sobre o resultado.',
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
                '**`v-for` sem `key` (ou com o índice).** O Vue pode reaproveitar elementos errados quando a lista muda de ordem, bagunçando campos digitados. Use um id único do dado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer o `:`** em `:href="url"`. Sem ele, o texto "url" literal vai para o atributo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Expressões complexas no template.** Ficam ilegíveis. Mova a conta para uma `computed`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Alterar um objeto sem reatividade** (por exemplo, um objeto comum fora de `ref` ou `reactive`). O Vue não percebe e a tela não muda.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**`v-html` com conteúdo de usuário abre brecha de XSS** (injeção de scripts). Use somente com HTML confiável e saneado; para texto, prefira `{{ }}`, que escapa tudo.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Revisões de código em times de Vue costumam procurar exatamente esses vícios: `key` ausente, expressões grandes no template, `v-html` sem cuidado, e `v-if` espalhado onde bastaria um componente. Ter o hábito de extrair lógica para `computed` e funções nomeadas também facilita os **testes automáticos**, já que funções puras são simples de testar sem abrir um navegador.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o que o compilador faz com o template',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O template **não é executado como texto**: o compilador do Vue o transforma em **funções de renderização** que descrevem a árvore de elementos. Durante esse passo, ele marca quais partes são **estáticas** (nunca mudam) e quais são **dinâmicas** (dependem de dados), e na atualização o Vue só reavalia as dinâmicas. É por isso que o Vue pode ser rápido mesmo sem você fazer nada de especial, e também a razão de o template aceitar apenas **expressões** (que produzem um valor), e não **instruções** como `if` e `for` do JavaScript: ele precisa analisar o que o template faz antes de rodar.',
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
                ['Interpolação', '`{{ }}` para texto'],
                ['`:` e `@`', 'atributos dinâmicos e eventos'],
                ['`v-if` x `v-show`', 'remove do DOM x esconde com CSS'],
                ['`v-for`', 'sempre com `:key` único'],
                ['`v-model`', 'ligação de mão dupla em campos'],
                ['`v-html`', 'só com conteúdo confiável'],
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
                ['Qual o atalho de `v-bind`?', 'os dois-pontos'],
                [
                  'Para que serve `:key` no `v-for`?',
                  'identificar cada item para atualizar corretamente',
                ],
                [
                  'Qual a diferença entre `v-if` e `v-show`?',
                  'o primeiro remove do DOM; o segundo só esconde',
                ],
                ['Por que evitar `v-html`?', 'pode permitir injeção de scripts'],
                ['O que faz `@submit.prevent`?', 'impede o recarregamento padrão do formulário'],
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
                'Faça os exercícios e os desafios da aula.',
                'Próxima aula: **Reatividade: ref, computed e watch**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
