import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'javascript.m03.a02',
  resumo:
    'Projeto do app de tarefas, parte 2: desenhar o estado no DOM com uma função render, ligar formulário e eventos por delegação, atualizar a tela após cada ação e cuidar de foco e acessibilidade.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Do estado à tela',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Com o estado e as ações prontos, falta a **interface**. O padrão é simples e poderoso: uma função `renderizar(estado)` que **desenha tudo** a partir do estado, e **eventos** que chamam uma ação, guardam o **novo estado** e **renderizam de novo**. Você nunca "mexe em pedaços" da tela manualmente: muda o estado e redesenha.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É o mesmo ciclo dos frameworks: **evento → ação → novo estado → renderizar**. Aqui você o faz com algumas dezenas de linhas, e entende por que Vue e React existem: para tornar o passo "renderizar" eficiente e automático.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'renderizar', texto: 'Função que traduz o estado em elementos do DOM.' },
                {
                  termo: 'Delegação',
                  texto: 'Um listener no pai cobre os filhos atuais e futuros.',
                },
                { termo: 'data-*', texto: 'Atributos que guardam dados no elemento (`data-id`).' },
                { termo: 'Estado vazio', texto: 'Mensagem para quando não há itens.' },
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
          titulo: 'O HTML de base',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'html',
              fonte:
                '<main>\n  <h1>Minhas tarefas</h1>\n  <form id="form-nova">\n    <label for="titulo">Nova tarefa</label>\n    <input id="titulo" name="titulo" maxlength="200" required />\n    <button type="submit">Adicionar</button>\n  </form>\n  <p id="resumo" aria-live="polite"></p>\n  <nav aria-label="Filtros">\n    <button data-filtro="todas">Todas</button>\n    <button data-filtro="pendentes">Pendentes</button>\n    <button data-filtro="feitas">Feitas</button>\n  </nav>\n  <ul id="lista"></ul>\n</main>',
              legenda:
                '`label` ligado ao campo, `aria-live` para anunciar mudanças, botões reais para ações: acessível desde o começo.',
            },
          ],
        },
        {
          titulo: 'A função renderizar',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'import { tarefasVisiveis, resumo } from "./estado.js";\n\nconst lista = document.querySelector("#lista");\nconst textoResumo = document.querySelector("#resumo");\n\nexport function renderizar(estado) {\n  const visiveis = tarefasVisiveis(estado);\n  const itens = visiveis.map((t) => {\n    const li = document.createElement("li");\n    li.dataset.id = t.id;\n    li.className = t.feita ? "feita" : "";\n\n    const marcar = document.createElement("input");\n    marcar.type = "checkbox";\n    marcar.checked = t.feita;\n    marcar.dataset.acao = "alternar";\n    marcar.setAttribute("aria-label", `Concluir: ${t.titulo}`);\n\n    const texto = document.createElement("span");\n    texto.textContent = t.titulo;          // texto seguro\n\n    const apagar = document.createElement("button");\n    apagar.textContent = "Remover";\n    apagar.dataset.acao = "remover";\n\n    li.append(marcar, texto, apagar);\n    return li;\n  });\n  lista.replaceChildren(...itens);\n  if (visiveis.length === 0) lista.textContent = "Nada por aqui. Adicione sua primeira tarefa!";\n  const r = resumo(estado);\n  textoResumo.textContent = `${r.pendentes} pendente(s) de ${r.total}`;\n}',
              legenda:
                'Tudo vem do `estado`. Títulos entram por `textContent`: nada de HTML injetado.',
            },
          ],
        },
        {
          titulo: 'Ligando eventos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'import { adicionar, alternar, remover, mudarFiltro } from "./estado.js";\nimport { renderizar } from "./tela.js";\n\nlet estado = { tarefas: [], filtro: "todas", proximoId: 1 };\n\nfunction aplicar(novoEstado) {\n  estado = novoEstado;\n  renderizar(estado);\n}\n\ndocument.querySelector("#form-nova").addEventListener("submit", (e) => {\n  e.preventDefault();\n  const campo = e.target.elements.titulo;\n  aplicar(adicionar(estado, campo.value));\n  campo.value = "";\n  campo.focus();\n});\n\ndocument.querySelector("#lista").addEventListener("click", (e) => {\n  const alvo = e.target.closest("[data-acao]");\n  if (!alvo) return;\n  const id = Number(alvo.closest("li").dataset.id);\n  if (alvo.dataset.acao === "alternar") aplicar(alternar(estado, id));\n  if (alvo.dataset.acao === "remover") aplicar(remover(estado, id));\n});\n\ndocument.querySelector("nav").addEventListener("click", (e) => {\n  const f = e.target.dataset.filtro;\n  if (f) aplicar(mudarFiltro(estado, f));\n});\n\nrenderizar(estado);',
              legenda:
                'Um ponto único (`aplicar`) atualiza o estado e redesenha. Os três listeners usam delegação.',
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
          titulo: 'Passo a passo para montar',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'HTML', texto: 'Estrutura com formulário, resumo, filtros e lista.' },
                { titulo: 'estado.js', texto: 'Funções puras, testadas no console.' },
                { titulo: 'tela.js', texto: '`renderizar(estado)` e nada mais.' },
                { titulo: 'principal.js', texto: 'Estado atual, `aplicar`, e os eventos.' },
                {
                  titulo: 'Estilo',
                  texto: 'Classes CSS (`.feita` com texto riscado); foco visível.',
                },
                {
                  titulo: 'Teste manual',
                  texto:
                    'Adicionar, concluir, filtrar, remover, lista vazia, título vazio, título muito longo.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Melhorando a experiência',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Melhoria', 'Como'],
              linhas: [
                ['Foco volta ao campo após adicionar', '`campo.focus()`'],
                ['Enter adiciona', 'é o comportamento nativo do `<form>`'],
                ['Contador anunciado', '`aria-live="polite"` no resumo'],
                ['Editar título', 'duplo clique troca por `<input>`; Enter confirma, Esc cancela'],
                ['Desfazer remoção', 'guardar a tarefa removida e oferecer botão "Desfazer"'],
                [
                  'Atalhos de teclado',
                  '`keydown` em `document`, ignorando quando o foco está em um campo',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Quando a lista cresce',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Redesenhar a lista inteira a cada ação é simples e suficiente para centenas de itens. Com milhares, o custo aparece. As saídas, em ordem de simplicidade: **paginar** ou limitar o que aparece, **atualizar só o item que mudou** (usando o `id` para achar o `li`), **virtualizar a lista** (renderizar só o que está visível) ou adotar um framework que faça esse trabalho. Meça antes de otimizar: na grande maioria dos apps pessoais, o redesenho completo é imperceptível.',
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
                '**`innerHTML` com o título.** `li.innerHTML = t.titulo` permite que alguém digite `<img src=x onerror=...>` e execute código (XSS). Use `textContent`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Um listener por item, registrado a cada render.** Os listeners se acumulam e o clique dispara várias vezes. Use delegação.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ler o estado do DOM.** O DOM é só a **projeção**; a verdade está em `estado`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**ID como texto.** `dataset.id` é sempre `string`; compare com `Number(...)` ou guarde os IDs como texto de forma consistente.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Perda de foco ao redesenhar.** Se `replaceChildren` recria o checkbox em que a pessoa acabou de clicar, o foco do teclado some. Para listas interativas, devolva o foco ao elemento equivalente ou atualize apenas o item alterado.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que frameworks existem',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Redesenhar tudo é fácil de entender, mas desperdiça trabalho e perde estados do DOM (foco, rolagem, texto digitado). Os frameworks resolvem comparando a descrição **nova** da tela com a **anterior** e aplicando só as diferenças (o *virtual DOM* do React, a reatividade do Vue). O seu `renderizar(estado)` é a mesma ideia sem a otimização. Quando você entende isso, "magia" dá lugar a um modelo mental claro, e problemas como "por que minha tela não atualizou?" passam a ter resposta: provavelmente o estado foi **alterado** em vez de **substituído**.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Um único `aplicar(novoEstado)`: atualiza, renderiza e salva.',
                'HTML semântico e acessível: formulário, rótulos, botões.',
                'Teste com teclado: dá para usar o app sem mouse?',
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
                ['Ciclo', 'evento, ação, novo estado, renderizar'],
                ['renderizar(estado)', 'só desenha; não decide'],
                ['Delegação', 'um listener na lista, closest([data-acao])'],
                ['textContent', 'sempre para dados do usuário'],
                ['aria-live', 'anuncia mudanças a leitores de tela'],
                ['Estado vazio', 'mensagem amigável'],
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
                ['Por que usar textContent no título?', 'evita XSS'],
                [
                  'Qual a vantagem da delegação?',
                  'funciona para itens novos e evita listeners repetidos',
                ],
                ['Onde fica a verdade do app?', 'no estado, não no DOM'],
                ['Por que dataset.id exige conversão?', 'é sempre texto'],
                ['O que é um estado vazio?', 'mensagem exibida quando não há itens'],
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
                'Faça os exercícios e os desafios.',
                'Próxima aula: **salvar dados no navegador**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
