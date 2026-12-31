import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'vue.m01.a05',
  resumo:
    'Consumindo APIs com fetch no Vue (carregando, erro e dados), organização em composables e serviços, Vue Router (rotas, parâmetros, navegação, guardas), estado compartilhado com Pinia e publicação.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'De tela isolada a aplicação',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Aplicações reais buscam dados em **servidores (APIs)** e têm **várias telas**. Aqui entram duas peças: o `fetch` (ou uma biblioteca equivalente) para conversar com a API, e o **Vue Router** para trocar de tela **sem recarregar a página**. Junto delas, o **Pinia** guarda estado que várias telas compartilham, como o usuário logado ou o carrinho.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'API REST',
                  texto: 'Servidor que entrega e recebe dados em JSON por URLs e verbos HTTP.',
                },
                { termo: 'Rota', texto: 'Associação entre uma URL e um componente de página.' },
                {
                  termo: 'SPA',
                  texto: 'Aplicação de página única: troca o conteúdo sem recarregar.',
                },
                { termo: 'Store', texto: 'Estado global e suas ações (Pinia).' },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Toda chamada de API tem **três estados** que a tela precisa tratar: **carregando**, **erro** e **sucesso** (que pode ser "lista vazia"). Esquecer qualquer um deles é a causa da maioria das telas que "travam" ou ficam em branco.',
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
          titulo: 'Buscando dados',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'html',
              fonte:
                '<script setup>\nimport { ref, onMounted } from "vue";\n\nconst usuarios = ref([]);\nconst carregando = ref(true);\nconst erro = ref(null);\n\nasync function carregar() {\n  carregando.value = true; erro.value = null;\n  try {\n    const resp = await fetch("https://jsonplaceholder.typicode.com/users");\n    if (!resp.ok) throw new Error(`Servidor respondeu ${resp.status}`);\n    usuarios.value = await resp.json();\n  } catch (e) {\n    erro.value = e.message;\n  } finally {\n    carregando.value = false;\n  }\n}\nonMounted(carregar);\n</script>\n\n<template>\n  <p v-if="carregando" role="status">Carregando...</p>\n  <div v-else-if="erro" role="alert">\n    <p>Não foi possível carregar: {{ erro }}</p>\n    <button @click="carregar">Tentar de novo</button>\n  </div>\n  <ul v-else>\n    <li v-for="u in usuarios" :key="u.id">{{ u.name }}</li>\n  </ul>\n</template>',
              legenda:
                'Carregando, erro com nova tentativa e sucesso, com papéis ARIA para leitores de tela.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '`fetch` **não** lança erro em respostas 404 ou 500: confira `resp.ok`, como acima.',
            },
          ],
        },
        {
          titulo: 'Vue Router',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                '// router/index.js\nimport { createRouter, createWebHistory } from "vue-router";\nimport PaginaInicio from "../views/PaginaInicio.vue";\n\nexport default createRouter({\n  history: createWebHistory(import.meta.env.BASE_URL),\n  routes: [\n    { path: "/", name: "inicio", component: PaginaInicio },\n    { path: "/usuarios/:id", name: "usuario", component: () => import("../views/PaginaUsuario.vue") },\n    { path: "/:pathMatch(.*)*", name: "nao-encontrada", component: () => import("../views/NaoEncontrada.vue") },\n  ],\n});',
              legenda: 'Rotas com parâmetro (`:id`), carregamento sob demanda e uma página 404.',
            },
            {
              tipo: 'codigo',
              linguagem: 'html',
              fonte:
                '<template>\n  <nav>\n    <RouterLink to="/">Início</RouterLink>\n    <RouterLink :to="{ name: \'usuario\', params: { id: 3 } }">Usuário 3</RouterLink>\n  </nav>\n  <RouterView />\n</template>',
              legenda:
                '`RouterLink` navega sem recarregar; `RouterView` mostra a página da rota atual.',
            },
          ],
        },
        {
          titulo: 'Parâmetros e navegação por código',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'import { useRoute, useRouter } from "vue-router";\nconst route = useRoute();    // dados da rota atual: route.params.id, route.query.q\nconst router = useRouter();  // navegação: router.push, router.back\n\nrouter.push({ name: "inicio" });',
              legenda: '`useRoute` lê; `useRouter` navega.',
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
          titulo: 'Extraindo o padrão de busca para um composable',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                '// useBusca.js\nimport { ref, watchEffect, toValue } from "vue";\n\nexport function useBusca(url) {\n  const dados = ref(null);\n  const erro = ref(null);\n  const carregando = ref(false);\n\n  watchEffect(async (onCleanup) => {\n    const controle = new AbortController();\n    onCleanup(() => controle.abort());          // cancela a chamada anterior\n    carregando.value = true; erro.value = null;\n    try {\n      const r = await fetch(toValue(url), { signal: controle.signal });\n      if (!r.ok) throw new Error(`HTTP ${r.status}`);\n      dados.value = await r.json();\n    } catch (e) {\n      if (e.name !== "AbortError") erro.value = e.message;\n    } finally { carregando.value = false; }\n  });\n  return { dados, erro, carregando };\n}',
              legenda: 'Reaproveitável em qualquer tela; cancela buscas obsoletas ao mudar a URL.',
            },
          ],
        },
        {
          titulo: 'Estado compartilhado com Pinia',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                '// stores/carrinho.js\nimport { defineStore } from "pinia";\nimport { computed, ref } from "vue";\n\nexport const useCarrinho = defineStore("carrinho", () => {\n  const itens = ref([]);\n  const total = computed(() => itens.value.reduce((s, i) => s + i.preco, 0));\n  function adicionar(item) { itens.value.push(item); }\n  return { itens, total, adicionar };\n});',
              legenda:
                'Qualquer componente usa `const carrinho = useCarrinho()` e enxerga o mesmo estado.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Só use uma store para o que **realmente** é compartilhado (usuário, carrinho, preferências). O estado local de uma tela fica no próprio componente.',
            },
          ],
        },
        {
          titulo: 'Publicando um app Vue',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina a base',
                  texto:
                    'Em sites hospedados em subpasta (GitHub Pages), configure `base` no `vite.config`.',
                },
                { titulo: 'Rode `npm run build`', texto: 'Gera a pasta `dist/`.' },
                {
                  titulo: 'Trate as rotas no servidor',
                  texto:
                    'Com histórico de navegação, redirecione tudo para `index.html` (ou use `createWebHashHistory`).',
                },
                {
                  titulo: 'Publique',
                  texto: 'GitHub Pages, Netlify, Vercel ou um servidor próprio.',
                },
                {
                  titulo: 'Teste no endereço final',
                  texto: 'Recarregue uma subrota e confira se não dá 404.',
                },
              ],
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
                '**Esquecer os estados de erro e vazio.** A tela fica em branco e ninguém entende o que houve.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Condição de corrida.** O usuário troca de tela e a resposta antiga chega depois, sobrescrevendo a nova. Cancele com `AbortController`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Segredos no front-end.** Chaves de API colocadas no código do navegador ficam visíveis a qualquer pessoa. Chamadas privilegiadas pertencem ao **servidor**.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**404 ao recarregar subrotas** em produção, por falta do redirecionamento para `index.html`.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Dados pessoais e LGPD:** ao consumir e guardar dados de pessoas, guarde só o necessário, evite `localStorage` para dados sensíveis e use HTTPS sempre.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Na rotina de um time, a camada de API costuma ficar isolada em **serviços ou composables** (um lugar só que sabe a URL, os cabeçalhos e o tratamento de erro). Mudou o endereço do servidor? Altera-se um arquivo. Ferramentas como o **TanStack Query** ou o **VueUse** acrescentam cache, repetição de tentativas e atualização em segundo plano. Em apps maiores, os testes simulam a API (*mocks*), de modo que a tela é verificada sem depender de servidor real.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o que o roteador faz',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Com `createWebHistory`, o Vue Router usa a **History API** do navegador (`pushState`) para mudar a URL **sem recarregar** a página, e escuta o evento `popstate` para reagir aos botões voltar e avançar. A cada mudança de URL, ele compara o endereço com a tabela de rotas, escolhe o componente correspondente e o renderiza no `RouterView`. Por isso o servidor precisa devolver o mesmo `index.html` para qualquer caminho: quem resolve a rota é o JavaScript do navegador, e não o servidor.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Trate sempre carregando, erro, vazio e sucesso.',
                'Carregue páginas sob demanda (`import()`), reduzindo o tamanho inicial.',
                'Isole a comunicação com a API em um só lugar.',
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
                ['`fetch`', 'confira `resp.ok`; trate erro, carregamento e vazio'],
                ['Condição de corrida', 'cancele com `AbortController`'],
                ['Vue Router', '`RouterLink`, `RouterView`, `useRoute`, `useRouter`'],
                ['Rotas sob demanda', '`() => import()`'],
                ['Pinia', 'estado compartilhado em stores'],
                ['Publicação', '`base`, `dist/` e redirecionamento para `index.html`'],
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
                ['Quais os três estados de uma chamada de API?', 'carregando, erro e sucesso'],
                ['O `fetch` lança erro em 404?', 'não; é preciso conferir `resp.ok`'],
                ['Para que serve o `RouterView`?', 'mostrar o componente da rota atual'],
                ['Quando usar Pinia?', 'para estado realmente compartilhado entre telas'],
                [
                  'Por que subrotas dão 404 ao recarregar?',
                  'o servidor precisa devolver o `index.html` para qualquer caminho',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Parabéns e próximos passos',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Você concluiu a teoria de **Vue.js**.',
                'Pratique montando um app de tarefas ou de catálogo que consome uma API pública, com duas rotas e uma store.',
                'Próximos passos naturais: **UX** (decidir o que construir) e **Estruturas de dados**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
