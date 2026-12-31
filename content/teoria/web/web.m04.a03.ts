import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'web.m04.a03',
  resumo:
    'Recursos modernos de CSS: container queries, :has, nesting, @layer, color-mix, subgrid, lógica de propriedades, view transitions, scroll-driven animations e como usar com segurança (feature queries).',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O CSS de hoje faz o que antes pedia JavaScript',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Nos últimos anos o CSS ganhou recursos que mudaram a forma de construir interfaces: componentes que respondem ao **espaço do próprio contêiner**, seletores que olham para os **filhos**, **aninhamento** nativo, controle de camadas, funções de cor e transições entre páginas. O resultado é **menos JavaScript, menos classes de estado e menos pré-processadores**. O desafio é saber **o que já é seguro usar** e **como ter um plano B** para navegadores que ainda não suportam.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Antes de adotar um recurso novo, consulte o **Can I Use** (caniuse.com) e a coluna "Baseline" do MDN: *Baseline* significa que o recurso funciona nos principais navegadores atuais.',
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
          titulo: 'Container queries',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Media queries olham para a **janela**; **container queries** olham para o **contêiner do componente**. Assim, o mesmo cartão se adapta tanto na barra lateral estreita quanto na área principal larga, sem saber onde está.',
            },
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '.coluna { container-type: inline-size; container-name: coluna; }\n\n.cartao { display: grid; gap: .5rem; }\n\n@container coluna (min-width: 30rem) {\n  .cartao { grid-template-columns: 8rem 1fr; }\n}',
              legenda: 'O componente reage ao espaço que recebe, não ao tamanho da tela.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Também existem as unidades `cqw` e `cqi` (porcentagem da largura do contêiner), úteis para tipografia fluida dentro de componentes.',
            },
          ],
        },
        {
          titulo: 'Nesting, :has e :is',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '.cartao {\n  padding: 1rem;\n  border: 1px solid var(--borda);\n\n  & h3 { margin: 0 0 .5rem; }\n  &:hover { border-color: var(--cor-acao); }\n  &.destaque { background: var(--fundo-suave); }\n  @media (min-width: 40rem) { padding: 1.5rem; }\n}\n\nform:has(:user-invalid) .aviso { display: block; }',
              legenda: 'Aninhamento nativo (sem Sass) e seleção pelo conteúdo.',
            },
          ],
        },
        {
          titulo: 'Outros recursos úteis',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Recurso', 'Para quê'],
              linhas: [
                ['`color-mix()`', 'misturar cores no navegador'],
                ['`light-dark()`', 'um valor para cada tema'],
                ['`aspect-ratio`', 'proporção de imagens, vídeos e cartões'],
                ['`inset`', 'atalho para top/right/bottom/left'],
                ['`text-wrap: balance`', 'títulos com linhas equilibradas'],
                ['`@starting-style`', 'estilo inicial para animar entrada de elementos'],
                ['`view-transition`', 'transições animadas entre estados e páginas'],
                ['`animation-timeline: scroll()`', 'animações guiadas pela rolagem'],
                ['`accent-color`', 'cor dos controles nativos (checkbox, radio)'],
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
          titulo: 'Usando com segurança',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '/* plano B simples: padrão que funciona em todo lugar */\n.galeria { display: flex; flex-wrap: wrap; gap: 1rem; }\n\n/* melhoria para quem suporta */\n@supports (display: grid) {\n  .galeria { display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); }\n}\n\n@supports selector(:has(*)) {\n  .cartao:has(img) { grid-template-columns: 8rem 1fr; }\n}',
              legenda: '`@supports` ativa a melhoria só onde existe; o resto continua usável.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Chama-se **melhoria progressiva**: a experiência básica funciona em tudo, e recursos novos a **incrementam**. Nunca faça algo essencial depender de um recurso recém-lançado.',
            },
          ],
        },
        {
          titulo: 'Um cartão que se adapta sozinho',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Marque o contêiner',
                  texto: '`container-type: inline-size` no elemento que muda de largura.',
                },
                {
                  titulo: 'Escreva o cartão em uma coluna',
                  texto: 'Layout padrão, o mais estreito.',
                },
                {
                  titulo: 'Acrescente a regra de contêiner',
                  texto: '`@container (min-width: 30rem)` coloca imagem e texto lado a lado.',
                },
                {
                  titulo: 'Reuse em qualquer lugar',
                  texto: 'Barra lateral, grade, modal: o cartão se ajusta.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Substituindo JavaScript por CSS',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Antes (JavaScript)', 'Agora (CSS)'],
              linhas: [
                ['alternar classe ao marcar checkbox', '`:has(:checked)`'],
                [
                  'menu acordeão com altura animada',
                  '`<details>` + `interpolate-size` ou `grid-template-rows`',
                ],
                ['rolagem suave', '`scroll-behavior: smooth`'],
                ['truncar texto em N linhas', '`line-clamp`'],
                ['travar a rolagem do fundo', '`overscroll-behavior: contain`'],
                ['validar e estilizar campo tocado', '`:user-valid` e `:user-invalid`'],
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
                '**Adotar sem checar suporte.** A experiência quebra para parte do público. Verifique o Baseline e escreva um plano B.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Container queries sem `container-type`.** A consulta simplesmente não faz efeito.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**O contêiner depende do conteúdo.** Com `inline-size`, a largura do contêiner **não pode** vir do filho (ciclo); defina a largura por fora.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Nesting com muitos níveis.** Reproduz o problema do Sass: seletores longos e frágeis.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Animações guiadas por rolagem e transições de visualização** impõem movimento. Sempre as proteja com `prefers-reduced-motion`.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Equipes de front-end acompanham a evolução do CSS por meio do MDN, do blog do web.dev e das notas de versão dos navegadores. Em projetos corporativos, é comum haver uma **política de suporte** ("os dois últimos anos de cada navegador principal") que dita o que pode ser usado. Entender como testar suporte, escrever alternativas e usar `@supports` evita retrabalho e problemas em produção.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que a evolução do CSS é lenta e cuidadosa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um recurso de CSS precisa funcionar em **todos os navegadores, sistemas e idiomas**, e nunca pode quebrar sites antigos, já que a web é construída para durar. Por isso, cada novidade passa por especificação pública, implementações experimentais e testes automatizados em um conjunto comum (as *Web Platform Tests*). Quando três grandes navegadores suportam, o recurso entra em *Baseline*. Esse processo explica o intervalo entre a proposta de uma ideia (como o `:has()`, pedido por anos) e a hora em que podemos usá-la com tranquilidade.',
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
                ['Container query', 'componente reage ao contêiner'],
                ['Nesting', 'aninhamento nativo com `&`'],
                ['`:has()`', 'seleciona pelo que contém'],
                ['`@supports`', 'plano B e melhoria progressiva'],
                ['Baseline', 'recurso seguro nos principais navegadores'],
                ['`color-mix`, `light-dark`', 'cores e temas sem pré-processador'],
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
                [
                  'Qual a diferença entre media e container query?',
                  'media olha a janela; container olha o contêiner',
                ],
                [
                  'O que `container-type: inline-size` faz?',
                  'habilita consultas pela largura do contêiner',
                ],
                [
                  'O que é melhoria progressiva?',
                  'base que funciona em tudo, com recursos novos como extra',
                ],
                ['Como checar suporte de um recurso?', 'Can I Use, MDN e `@supports`'],
                ['Para que serve o `&` no nesting?', 'referenciar o seletor pai'],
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
                'Próxima aula: **CSS e desempenho: renderização e Core Web Vitals**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
