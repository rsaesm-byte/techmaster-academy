import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'javascript.m02.a03',
  resumo:
    'O DOM como árvore de elementos, como selecionar, criar e alterar elementos, ouvir eventos, delegação de eventos, formulários, acessibilidade e cuidados com segurança (XSS).',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'A página como objeto',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando o navegador carrega o HTML, ele constrói uma **árvore de objetos**, o **DOM** (*Document Object Model*). Cada tag vira um nó que o JavaScript pode **encontrar**, **alterar**, **criar** e **remover**. Cada interação (clique, tecla, envio de formulário) gera um **evento** que seu código pode **ouvir**. É assim que uma página estática vira um aplicativo.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O fluxo de quase toda interface é: **evento acontece → seu código roda → o DOM muda → a tela se atualiza**. Frameworks apenas automatizam essa cadeia.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'DOM', texto: 'Árvore de elementos da página, acessível por JavaScript.' },
                {
                  termo: 'Seletor',
                  texto: 'Texto que localiza elementos (`#id`, `.classe`, `tag`).',
                },
                { termo: 'Evento', texto: 'Algo que acontece: click, input, submit, keydown.' },
                { termo: 'Listener', texto: 'Função registrada para reagir a um evento.' },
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
          titulo: 'Selecionando e alterando',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const titulo = document.querySelector("#titulo");        // primeiro que casa\nconst itens = document.querySelectorAll(".item");        // todos (NodeList)\n\ntitulo.textContent = "Olá, mundo";        // texto puro (seguro)\ntitulo.classList.add("destaque");         // classes\ntitulo.classList.toggle("oculto");\ntitulo.setAttribute("title", "dica");\ntitulo.style.color = "tomato";            // estilo inline (use classes quando der)\n\nfor (const item of itens) item.hidden = true;',
              legenda:
                'Prefira `textContent` a `innerHTML` sempre que inserir texto: `innerHTML` interpreta HTML e abre brecha para ataques.',
            },
          ],
        },
        {
          titulo: 'Criando e inserindo elementos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const lista = document.querySelector("#lista");\nconst li = document.createElement("li");\nli.textContent = "Novo item";\nli.className = "item";\nlista.append(li);                 // no fim\nlista.prepend(li.cloneNode(true)); // cópia no começo\nli.remove();                      // remove da página',
              legenda:
                'Criar com `createElement` e `textContent` é seguro e rápido; monte vários itens e insira de uma vez (`append(...itens)`).',
            },
          ],
        },
        {
          titulo: 'Eventos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const botao = document.querySelector("#salvar");\nbotao.addEventListener("click", (evento) => {\n  console.log("clicou", evento.target);\n});\n\nconst form = document.querySelector("form");\nform.addEventListener("submit", (e) => {\n  e.preventDefault();                    // impede o envio padrão (recarregar a página)\n  const dados = new FormData(form);\n  console.log(Object.fromEntries(dados)); // { nome: "...", email: "..." }\n});',
              legenda:
                '`preventDefault()` cancela o comportamento padrão do navegador; `FormData` lê todos os campos de uma vez.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Evento', 'Quando dispara'],
              linhas: [
                ['click', 'clique ou toque, ou Enter/Espaço em botão'],
                ['input', 'a cada alteração do campo'],
                ['change', 'ao confirmar a alteração'],
                ['submit', 'envio do formulário'],
                ['keydown', 'tecla pressionada'],
                ['DOMContentLoaded', 'HTML carregado'],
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
          titulo: 'Delegação de eventos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                '// Um único listener na lista, e não um por item\nlista.addEventListener("click", (e) => {\n  const botao = e.target.closest("button[data-remover]");\n  if (!botao) return;\n  const id = botao.dataset.remover;       // lê data-remover="7"\n  console.log("remover", id);\n});',
              legenda:
                'Funciona para itens que **ainda vão ser criados**, usa menos memória e simplifica a limpeza. O evento "sobe" (bubbling) do clicado até a lista.',
            },
          ],
        },
        {
          titulo: 'Renderizando uma lista a partir de dados',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function renderizar(tarefas) {\n  const itens = tarefas.map((t) => {\n    const li = document.createElement("li");\n    li.textContent = t.titulo;\n    li.classList.toggle("feita", t.feita);\n    li.dataset.id = t.id;\n    return li;\n  });\n  document.querySelector("#lista").replaceChildren(...itens);\n}\nrenderizar([{ id: 1, titulo: "Estudar", feita: false }]);',
              legenda:
                '`replaceChildren` troca todo o conteúdo de uma vez. O estado fica nos **dados**; a função só **desenha** o que recebe. É a ideia central de todo framework.',
            },
          ],
        },
        {
          titulo: 'Acessibilidade na prática',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Faça', 'Evite'],
              linhas: [
                ['Use `<button>` para ações', '`<div onclick>` (não recebe foco nem teclado)'],
                ['Associe `<label for>` aos campos', 'campos sem rótulo'],
                ['Anuncie mudanças com `aria-live="polite"`', 'mudanças silenciosas'],
                ['Mantenha o foco visível e lógico', 'remover o outline sem alternativa'],
                ['Texto alternativo em imagens', 'imagens informativas sem `alt`'],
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
                '**Script antes do HTML.** `querySelector` devolve `null` se o elemento ainda não existe. Use `<script type="module">` (adiado por padrão) ou `defer`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer `preventDefault()`** no submit: a página recarrega e o estado se perde.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar `innerHTML` com dados do usuário.** Permite injetar `<script>` ou atributos maliciosos (XSS). Use `textContent` ou sanitize.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Acumular listeners.** Registrar o mesmo `addEventListener` a cada renderização duplica as chamadas. Registre uma vez (delegação) ou remova com `removeEventListener`.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**XSS (cross-site scripting)** é uma das falhas mais comuns da web: um texto digitado por alguém vira código executado no navegador de outra pessoa. A regra simples: **dado do usuário entra como texto, nunca como HTML**.',
            },
          ],
        },
        {
          titulo: 'Escolhendo entre DOM puro e um framework',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Manipular o DOM à mão é ótimo para páginas simples, pequenos widgets e para **entender o que os frameworks fazem por baixo**. Quando a interface cresce (muitos componentes que dependem do mesmo estado), frameworks como Vue e React passam a compensar: você descreve **como a tela deve ficar para um dado estado**, e eles cuidam de atualizar o DOM. Entender eventos, seletores e a árvore do DOM continua útil mesmo assim, porque todo framework os usa por baixo e porque depurar a tela exige olhar o DOM real nas ferramentas do navegador.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o laço de eventos e o reflow',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Seu código roda em **uma única thread** que também desenha a página. Um laço longo trava cliques e animações. Alterar o DOM muitas vezes seguidas, lendo medidas entre as alterações (`offsetHeight`), força o navegador a recalcular o layout (*reflow*) repetidamente. Boa prática: agrupar as alterações (montar o conteúdo e inserir de uma vez) e delegar trabalho pesado a **Web Workers**. As ferramentas de desenvolvedor (aba Performance e Elements) mostram onde o tempo está indo.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Estado nos dados; DOM como resultado.',
                'Use classes CSS para mudar a aparência, não estilos inline.',
                'Prefira elementos nativos (`button`, `input`, `dialog`) a recriá-los com `div`.',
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
                ['querySelector / All', 'primeiro / todos que casam'],
                ['textContent', 'texto seguro; innerHTML interpreta HTML'],
                ['addEventListener', 'registra reação a um evento'],
                ['preventDefault', 'cancela o comportamento padrão'],
                ['Delegação', 'um listener no pai, use e.target.closest'],
                ['XSS', 'dado do usuário entra como texto'],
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
                ['Por que preferir textContent?', 'evita injeção de HTML (XSS)'],
                ['Como ler um formulário inteiro?', 'new FormData(form)'],
                ['Para que serve a delegação?', 'um só listener cobre itens atuais e futuros'],
                [
                  'Por que querySelector pode devolver null?',
                  'elemento ainda não existe ou seletor errado',
                ],
                ['Qual elemento usar para ações clicáveis?', 'button'],
              ],
            },
          ],
        },
        {
          titulo: 'Para continuar',
          blocos: [
            {
              tipo: 'lista',
              itens: ['Faça os exercícios e os desafios.', 'Próxima aula: **erros e try/catch**.'],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
