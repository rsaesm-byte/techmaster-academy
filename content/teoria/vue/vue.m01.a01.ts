import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'vue.m01.a01',
  resumo:
    'O que é o Vue.js: framework progressivo para interfaces reativas, declarativo versus imperativo, componentes de arquivo único (SFC), Composition API com script setup, criação de projeto com Vite e o ciclo básico de uma aplicação.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Interface que reage aos dados',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em uma página feita só com JavaScript puro, quando um dado muda você precisa **procurar o elemento** na tela e **atualizá-lo à mão**: troca o texto, esconde um bloco, recria uma lista. Conforme a tela cresce, esse trabalho vira uma teia de `querySelector` e `addEventListener` difícil de manter. O **Vue.js** inverte a lógica: você descreve **como a tela deve ficar para um certo estado** e o framework cuida de **atualizar o DOM sozinho** sempre que o estado muda.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É a diferença entre **imperativo** ("pegue este elemento e mude o texto") e **declarativo** ("o texto é o valor de `nome`"). No estilo declarativo, você muda os **dados**, e a **tela acompanha**.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Reatividade',
                  texto: 'O Vue observa os dados e atualiza a tela quando eles mudam.',
                },
                {
                  termo: 'Componente',
                  texto: 'Pedaço reutilizável de interface com seu HTML, CSS e JavaScript.',
                },
                {
                  termo: 'SFC',
                  texto: '*Single File Component*: arquivo `.vue` com template, script e estilo.',
                },
                {
                  termo: 'Composition API',
                  texto: 'Forma moderna de escrever a lógica com funções como `ref` e `computed`.',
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
          titulo: 'Anatomia de um componente',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'html',
              fonte:
                '<script setup>\nimport { ref } from "vue";\n\nconst nome = ref("Rick");\nconst cliques = ref(0);\n</script>\n\n<template>\n  <h1>Olá, {{ nome }}!</h1>\n  <input v-model="nome" placeholder="Seu nome" />\n  <button @click="cliques++">Cliquei {{ cliques }} vezes</button>\n</template>\n\n<style scoped>\nh1 { color: #2563eb; }\n</style>',
              legenda: 'Um arquivo, três blocos: lógica, estrutura e estilo.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Bloco', 'Função'],
              linhas: [
                [
                  '`<script setup>`',
                  'estado e funções; tudo o que for declarado fica disponível ao template',
                ],
                ['`<template>`', 'HTML com recursos do Vue (`{{ }}`, diretivas)'],
                ['`<style scoped>`', 'CSS que vale **só** para este componente'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Digite no campo e veja o título mudar sem nenhuma linha de manipulação do DOM. Isso é a reatividade funcionando: `v-model` liga o campo ao `ref`, e o `{{ nome }}` observa o mesmo valor.',
            },
          ],
        },
        {
          titulo: 'Vue em relação a outras opções',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Característica', 'Vue', 'JavaScript puro', 'Outros frameworks'],
              linhas: [
                [
                  'Curva de aprendizado',
                  'suave; HTML familiar',
                  'nenhuma, mas o código cresce',
                  'varia (React, Angular, Svelte)',
                ],
                ['Reatividade', 'embutida', 'manual', 'embutida'],
                ['Componentes', 'sim', 'manual (ou Web Components)', 'sim'],
                ['Ecossistema oficial', 'Vue Router, Pinia, Vite, Nuxt', '—', 'varia'],
              ],
              legenda:
                'Vue é chamado de **framework progressivo**: dá para usá-lo em uma parte de uma página existente ou em uma aplicação completa de página única (SPA).',
            },
          ],
        },
        {
          titulo: 'As ferramentas do ecossistema',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Ferramenta', 'Papel'],
              linhas: [
                ['Vite', 'servidor de desenvolvimento rápido e empacotador (build)'],
                ['Vue Router', 'navegação entre telas'],
                ['Pinia', 'estado compartilhado entre componentes'],
                ['Vue DevTools', 'extensão do navegador para inspecionar componentes e estado'],
                [
                  'Nuxt',
                  'framework completo sobre Vue (renderização no servidor, rotas por pastas)',
                ],
                ['Vitest', 'testes de componentes e funções'],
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
          titulo: 'Criando e rodando um projeto',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte: 'npm create vue@latest meu-app\ncd meu-app\nnpm install\nnpm run dev',
              legenda:
                'O assistente pergunta se deseja TypeScript, Router, Pinia e testes. Para começar, responda não a quase tudo.',
            },
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Crie o projeto', texto: 'O comando acima monta a estrutura com Vite.' },
                {
                  titulo: 'Abra `src/App.vue`',
                  texto: 'É o componente raiz; apague o conteúdo de exemplo.',
                },
                { titulo: 'Rode `npm run dev`', texto: 'O navegador atualiza ao salvar (HMR).' },
                {
                  titulo: 'Crie um componente',
                  texto: 'Um arquivo novo em `src/components/` e importe no `App.vue`.',
                },
                {
                  titulo: 'Gere a versão final',
                  texto: '`npm run build` produz a pasta `dist/` pronta para publicar.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Do estado à tela',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Declare o estado', texto: '`const tarefas = ref([])`.' },
                {
                  titulo: 'Descreva a tela',
                  texto: 'O template usa `v-for` para listar `tarefas`.',
                },
                {
                  titulo: 'Reaja a eventos',
                  texto: '`@click` chama uma função que altera o estado.',
                },
                {
                  titulo: 'O Vue atualiza o DOM',
                  texto: 'Só as partes que dependem do dado alterado.',
                },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Ao adicionar uma tarefa com `tarefas.value.push(nova)`, o Vue acrescenta **apenas um** item novo na lista. Ele compara o estado antes e depois (o chamado *virtual DOM*, combinado a otimizações de compilação) e altera o mínimo possível.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em empresas, o Vue costuma aparecer em painéis administrativos, sistemas internos e lojas virtuais. Quem trabalha com ele no dia a dia lida com um fluxo de componentes pequenos e bem nomeados, revisões de código, testes e integração com APIs de back-end. Se você já domina HTML, CSS e JavaScript, a curva é curta: o Vue pede que você pense em **estado** e **componentes**, e o resto é vocabulário.',
            },
          ],
        },
        {
          titulo: 'Opções API e Composition API',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Opções API (Vue 2 e 3)', 'Composition API (recomendada)'],
              linhas: [
                [
                  '`data()`, `methods`, `computed`, `watch` em um objeto',
                  'funções `ref`, `computed`, `watch` no `script setup`',
                ],
                ['lógica organizada por tipo', 'lógica organizada por assunto'],
                ['reuso por *mixins* (difícil)', 'reuso por *composables* (funções)'],
                ['mais antiga; ainda aceita', 'padrão atual dos projetos novos'],
              ],
              legenda:
                'O curso usa a **Composition API com `<script setup>`**, a forma mais curta e a mais usada hoje.',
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
                '**Misturar manipulação direta do DOM** (`document.querySelector`) com o Vue. O framework pode refazer o elemento e perder a sua alteração. Altere o **estado**, não o DOM.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer `.value`** no script. `ref` guarda o valor em `.value` no JavaScript; no template o Vue o desembrulha sozinho.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Componentes enormes.** Uma tela de 600 linhas em um arquivo só é difícil de testar. Divida em componentes pequenos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Instalar tudo "por garantia".** Router e Pinia só quando houver necessidade real; cada recurso acrescenta código e conceito.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Instalar pacotes de origem desconhecida.** Dependências npm podem trazer código malicioso. Prefira pacotes populares e mantidos, e revise o que o projeto realmente precisa.',
            },
          ],
        },
        {
          titulo: 'Por dentro: como a reatividade funciona',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O Vue 3 usa um recurso do JavaScript chamado **Proxy** para envolver seus dados. Quando o template ou uma função lê `nome.value`, o Vue **registra** que aquela parte depende desse dado; quando o valor é alterado, o Vue sabe **exatamente quais trechos** precisam ser reavaliados e reagenda sua atualização para o próximo ciclo de pintura. Esse rastreamento automático de dependências é o que dispensa avisos manuais como "re-renderize agora". Entender isso explica comportamentos aparentemente estranhos, como alterações em lote que aparecem juntas, ou a necessidade de usar `ref` para dados que você quer que o Vue observe.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Pense em **estado** primeiro e na tela depois.',
                'Mantenha componentes pequenos, com um propósito claro.',
                'Use a extensão Vue DevTools para ver o estado em tempo real.',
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
                ['Vue', 'framework progressivo, declarativo e reativo'],
                ['SFC', '`.vue` com script, template e style'],
                ['`ref`', 'estado reativo; use `.value` no script'],
                ['`<script setup>`', 'forma curta da Composition API'],
                ['Vite', 'dev server rápido e build'],
                ['Alterar', 'o estado, nunca o DOM direto'],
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
                ['O que significa declarativo?', 'descrever a tela em função do estado'],
                ['Onde ficam estilo, lógica e HTML?', 'no mesmo arquivo `.vue`'],
                ['Quando é preciso `.value`?', 'ao ler ou alterar um `ref` no script'],
                ['Para que serve o Vite?', 'servidor de desenvolvimento e empacotador'],
                [
                  'Por que não usar `querySelector` com o Vue?',
                  'o Vue pode redesenhar e sobrescrever sua alteração',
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
                'Próxima aula: **Diretivas: v-if, v-for, v-bind, v-on e v-model**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
