import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'vue.m01.a04',
  resumo:
    'Componentes no Vue: props (dados que entram), emits (eventos que saem), v-model em componentes, slots (conteúdo de fora), fluxo de dados unidirecional, composição e boas práticas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Dividir para entender',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma tela complexa vira **uma árvore de componentes pequenos**: um cabeçalho, uma lista, um cartão, um botão. Cada componente tem **uma responsabilidade**, pode ser reutilizado e testado separadamente. A conversa entre eles segue uma regra de ouro, o **fluxo unidirecional**: os dados **descem** do pai para o filho por **props**, e os avisos **sobem** do filho para o pai por **eventos**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                '"**Props para baixo, eventos para cima.**" O filho **não altera** o que recebeu; ele **avisa** o pai ("o usuário clicou em remover") e o pai decide mudar o seu estado. Isso torna o fluxo previsível e fácil de depurar.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Props', texto: 'Valores que o pai entrega ao filho; somente leitura.' },
                { termo: 'Emits', texto: 'Eventos que o filho dispara para avisar o pai.' },
                { termo: 'Slots', texto: 'Conteúdo que o pai injeta no template do filho.' },
                {
                  termo: 'Provide/inject',
                  texto: 'Passagem de dados a vários níveis, sem repassar prop a prop.',
                },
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
          titulo: 'Props e eventos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'html',
              fonte:
                '<!-- CartaoTarefa.vue -->\n<script setup>\nconst props = defineProps({\n  titulo: { type: String, required: true },\n  feita: { type: Boolean, default: false },\n});\nconst emit = defineEmits(["alternar", "remover"]);\n</script>\n\n<template>\n  <li class="cartao">\n    <label>\n      <input type="checkbox" :checked="feita" @change="emit(\'alternar\')" />\n      <span :class="{ feita }">{{ titulo }}</span>\n    </label>\n    <button @click="emit(\'remover\')" :aria-label="`Remover ${titulo}`">×</button>\n  </li>\n</template>',
              legenda: 'O filho recebe `titulo` e `feita` e avisa `alternar` e `remover`.',
            },
            {
              tipo: 'codigo',
              linguagem: 'html',
              fonte:
                '<!-- Lista.vue (o pai) -->\n<CartaoTarefa\n  v-for="t in tarefas" :key="t.id"\n  :titulo="t.titulo" :feita="t.feita"\n  @alternar="t.feita = !t.feita"\n  @remover="remover(t.id)" />',
              legenda: 'O pai passa dados com `:` e ouve eventos com `@`.',
            },
          ],
        },
        {
          titulo: 'Slots: conteúdo de fora para dentro',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'html',
              fonte:
                '<!-- Painel.vue -->\n<template>\n  <section class="painel">\n    <header><slot name="titulo">Sem título</slot></header>\n    <div class="corpo"><slot /></div>\n    <footer v-if="$slots.acoes"><slot name="acoes" /></footer>\n  </section>\n</template>\n\n<!-- uso -->\n<Painel>\n  <template #titulo>Resumo</template>\n  <p>Conteúdo principal do painel.</p>\n  <template #acoes><button>Salvar</button></template>\n</Painel>',
              legenda: 'Slots tornam o componente flexível sem criar dezenas de props.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo de slot', 'Uso'],
              linhas: [
                ['padrão (`<slot />`)', 'conteúdo principal'],
                ['nomeado (`#acoes`)', 'áreas específicas'],
                ['com escopo', 'o filho entrega dados ao pai (`<slot :item="item">`)'],
                ['conteúdo reserva', 'texto padrão dentro do `<slot>`'],
              ],
            },
          ],
        },
        {
          titulo: 'v-model em um componente',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'html',
              fonte:
                '<!-- CampoTexto.vue (Vue 3.4+) -->\n<script setup>\nconst modelo = defineModel({ type: String });\n</script>\n<template><input v-model="modelo" /></template>\n\n<!-- uso -->\n<CampoTexto v-model="nome" />',
              legenda: '`defineModel` simplifica a ligação de mão dupla entre pai e filho.',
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
          titulo: 'Quando criar um componente',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Sinal', 'Ação'],
              linhas: [
                ['um trecho se repete duas ou três vezes', 'extraia um componente'],
                ['um arquivo passa de uns 200 linhas', 'divida por responsabilidade'],
                ['uma parte tem estado ou lógica próprios', 'componente com seu `script setup`'],
                ['só estilo e estrutura repetidos', 'componente de apresentação, com slots'],
                ['um bloco pode ser testado isoladamente', 'componente próprio'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Nomeie com **várias palavras** (`CartaoTarefa`, não `Cartao`) para não colidir com elementos HTML, e use **PascalCase** nos arquivos e **PascalCase ou kebab-case** nos templates.',
            },
          ],
        },
        {
          titulo: 'Padrões de organização',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Responsabilidade', 'Exemplo'],
              linhas: [
                [
                  'Componentes "burros" (apresentação)',
                  'recebem props e emitem eventos; sem API',
                  '`CartaoTarefa`, `Botao`',
                ],
                [
                  'Componentes "inteligentes" (contêiner)',
                  'buscam dados, guardam estado, coordenam',
                  '`ListaTarefas`',
                ],
                ['Páginas (views)', 'uma por rota; montam os demais', '`PaginaTarefas`'],
                ['Layouts', 'estrutura comum (cabeçalho, menu, rodapé)', '`LayoutPrincipal`'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Se `CartaoTarefa` não conhece a API, você o reutiliza em outra tela, em testes e em um catálogo de componentes. O contêiner `ListaTarefas` é quem conversa com o servidor.',
            },
          ],
        },
        {
          titulo: 'Provide e inject',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                '// no ancestral\nimport { provide, ref } from "vue";\nconst tema = ref("claro");\nprovide("tema", tema);\n\n// em qualquer descendente\nimport { inject } from "vue";\nconst tema = inject("tema", ref("claro"));',
              legenda:
                'Útil para temas e configurações. Para estado de aplicação, prefira o Pinia.',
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
                '**Alterar uma prop no filho.** O Vue avisa no console. Emita um evento ou use uma cópia local (`ref(props.valor)`).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Props demais** (10 ou 15). Sinal de que o componente faz coisa demais, ou de que deveria receber um objeto ou usar slots.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Passar objeto grande só para ler um campo.** Acopla o filho à forma do dado do pai; passe só o necessário.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Evento sem nome claro.** Prefira verbos do domínio (`remover`, `salvar`), não `click` ou `mudou`.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Slots e acessibilidade:** o componente deve manter a semântica (botão como `button`, título como `h2`). Componentes de interface precisam repassar atributos como `aria-label` e permitir foco por teclado.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Times que trabalham com Vue criam bibliotecas internas de componentes (botão, campo, modal, tabela), geralmente documentadas em ferramentas como o **Storybook**. Cada componente tem uma API clara (props, eventos, slots), estados documentados e testes. O ganho é enorme: telas novas ficam prontas muito mais rápido e o produto mantém aparência e comportamento consistentes. Saber desenhar uma boa API de componente, pequena, previsível e acessível, é um dos sinais de maturidade em front-end.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que as props são somente leitura',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Se o filho pudesse alterar livremente o que o pai passou, qualquer componente da árvore mudaria dados de outro, e descobrir **quem** alterou **o quê** viraria um quebra-cabeça. Ao obrigar o dado a **descer** e o aviso a **subir**, o Vue garante que cada pedaço de estado tem **um dono**. Em equipes isso significa que, ao ver um dado mudando de forma estranha, você sabe onde procurar: no componente que o possui e nos eventos que ele ouve.',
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
                ['Props', 'dados do pai para o filho; somente leitura'],
                ['Emits', 'eventos do filho para o pai'],
                ['Slots', 'conteúdo do pai dentro do filho'],
                ['Fluxo', 'props para baixo, eventos para cima'],
                ['`defineModel`', '`v-model` em componentes'],
                ['Nomes', 'várias palavras, PascalCase'],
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
                ['Como o filho avisa o pai de algo?', 'emitindo um evento com `defineEmits`'],
                ['Para que serve um slot nomeado?', 'receber conteúdo para uma área específica'],
                [
                  'Por que não alterar props?',
                  'quebra o fluxo unidirecional e confunde o dono do dado',
                ],
                [
                  'O que são componentes de apresentação?',
                  'os que só recebem props e emitem eventos',
                ],
                [
                  'Quando usar `provide/inject`?',
                  'para dados que muitos descendentes precisam, como tema',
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
                'Faça os exercícios e os desafios da aula.',
                'Próxima aula: **Consumindo uma API e navegando entre telas**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
