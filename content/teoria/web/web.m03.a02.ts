import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'web.m03.a02',
  resumo:
    'CSS Grid: linhas e colunas, unidade fr, repeat/minmax/auto-fit, áreas nomeadas, alinhamento, itens que ocupam várias trilhas e subgrid, com padrões de página e galeria.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Layout em duas dimensões',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **Grid** permite desenhar uma **grade de linhas e colunas** e dizer onde cada elemento fica. Diferente do Flexbox, que parte do conteúdo, o Grid parte do **desenho do layout**: primeiro você define a estrutura e depois encaixa os itens. É a ferramenta ideal para páginas inteiras, painéis (dashboards), galerias e formulários alinhados.',
            },
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '.pagina {\n  display: grid;\n  grid-template-columns: 16rem 1fr;\n  grid-template-areas:\n    "topo  topo"\n    "menu  conteudo"\n    "rodape rodape";\n  min-height: 100dvh;\n  gap: 1rem;\n}\n.topo     { grid-area: topo; }\n.menu     { grid-area: menu; }\n.conteudo { grid-area: conteudo; }\n.rodape   { grid-area: rodape; }',
              legenda: 'O layout "desenhado" em texto: fácil de ler e de mudar.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                '`fr` significa **fração do espaço livre**. `1fr 2fr` divide o que sobra em três partes: uma para a primeira coluna e duas para a segunda.',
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
          titulo: 'Vocabulário',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Termo', 'Significado'],
              linhas: [
                ['Trilha (track)', 'uma linha ou uma coluna da grade'],
                ['Célula', 'encontro de uma linha e uma coluna'],
                ['Área', 'conjunto retangular de células'],
                ['Linha de grade', 'as divisões numeradas a partir de 1'],
                [
                  'Grade implícita',
                  'trilhas criadas automaticamente para itens que não cabem na explícita',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Ative as **ferramentas de Grid** do navegador (ícone "grid" ao lado do elemento no inspetor) para ver linhas, números e nomes. Acelera muito a depuração.',
            },
          ],
        },
        {
          titulo: 'Definindo trilhas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Declaração', 'Resultado'],
              linhas: [
                ['`grid-template-columns: 1fr 1fr 1fr`', 'três colunas iguais'],
                ['`repeat(3, 1fr)`', 'a mesma coisa, mais curta'],
                ['`200px 1fr`', 'coluna fixa e coluna flexível'],
                ['`minmax(12rem, 1fr)`', 'nunca menor que 12rem, cresce até 1fr'],
                [
                  '`repeat(auto-fit, minmax(14rem, 1fr))`',
                  'quantas colunas couberem, **sem media query**',
                ],
                [
                  '`grid-auto-rows: minmax(6rem, auto)`',
                  'altura das linhas criadas automaticamente',
                ],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '.galeria {\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));\n}',
              legenda: 'Galeria responsiva em três linhas.',
            },
          ],
        },
        {
          titulo: 'Posicionando itens',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Propriedade', 'Exemplo', 'Efeito'],
              linhas: [
                ['`grid-column`', '`1 / 3`', 'ocupa da linha 1 até a linha 3 (duas colunas)'],
                ['`grid-column`', '`span 2`', 'ocupa duas colunas a partir da posição automática'],
                ['`grid-row`', '`2 / -1`', 'até a última linha'],
                ['`grid-area`', '`topo`', 'posiciona pela área nomeada'],
                ['`justify-self` / `align-self`', '`center`', 'alinha o item dentro da célula'],
                ['`place-items`', '`center`', 'atalho para centralizar todos os itens'],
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
          titulo: 'Padrões prontos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '/* cabeçalho, conteúdo central e rodapé que cola embaixo */\nbody { display: grid; grid-template-rows: auto 1fr auto; min-height: 100dvh; }\n\n/* painel: um cartão destaque ocupa duas colunas */\n.painel { display: grid; gap: 1rem; grid-template-columns: repeat(4, 1fr); }\n.painel .grande { grid-column: span 2; grid-row: span 2; }\n\n/* formulário alinhado: rótulos de um lado, campos do outro */\n.form { display: grid; grid-template-columns: max-content 1fr; gap: .75rem 1rem; align-items: center; }',
              legenda: 'Três situações onde o Grid brilha.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                '`auto-fit` junta as colunas vazias e estica as existentes; `auto-fill` mantém as colunas vazias reservadas. Para cartões que devem ocupar toda a largura, use `auto-fit`.',
            },
          ],
        },
        {
          titulo: 'Layout que muda por media query',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '.pagina { grid-template-columns: 1fr; grid-template-areas: "topo" "conteudo" "menu" "rodape"; }\n\n@media (min-width: 60rem) {\n  .pagina {\n    grid-template-columns: 16rem 1fr;\n    grid-template-areas: "topo topo" "menu conteudo" "rodape rodape";\n  }\n}',
              legenda: 'Basta redefinir as áreas: os elementos nem precisam mudar.',
            },
          ],
        },
        {
          titulo: 'Subgrid',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando os cartões de uma grade têm título, texto e botão, e você quer que os **títulos fiquem alinhados entre cartões** mesmo com textos de tamanhos diferentes, usa-se o **subgrid**: o cartão herda as linhas da grade do pai (`grid-template-rows: subgrid`). Está disponível nos navegadores modernos e resolve de vez o clássico "botões em alturas diferentes".',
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
                '**Usar Grid para tudo.** Para uma fileira de botões, o Flexbox é mais simples e adaptável ao conteúdo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Colunas `1fr` que estouram.** `1fr` equivale a `minmax(auto, 1fr)`; conteúdo largo pode forçar a coluna. Use `minmax(0, 1fr)`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Itens fora da ordem visual.** Posicionar com áreas pode divergir da ordem do HTML e da tabulação. Mantenha uma ordem de leitura coerente.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir linhas e trilhas.** `grid-column: 1 / 3` usa **linhas** (que são 3 para 2 colunas), não colunas.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Grades enormes com milhares de itens** (tabelas gigantes) pesam. Para tabelas de dados reais, use `<table>`, que traz semântica e acessibilidade próprias.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Painéis administrativos, páginas de produto, relatórios e formulários longos são, quase sempre, grades. Em equipes, é comum combinar o Grid para o esqueleto da página com Flexbox nos componentes internos. O ganho de manutenção é grande: para mudar o layout inteiro em telas pequenas, basta redefinir as áreas e as trilhas, sem mexer no HTML. Quem domina o Grid também revisa melhor o trabalho dos outros, porque lê o layout como um desenho declarado e não como uma pilha de truques de margens e larguras.',
            },
          ],
        },
        {
          titulo: 'Por dentro: grade explícita e implícita',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O que você declara com `grid-template-*` forma a **grade explícita**. Quando há mais itens do que células, o navegador cria **trilhas implícitas**, dimensionadas por `grid-auto-rows` e `grid-auto-columns` (por padrão, `auto`, que se ajusta ao conteúdo). O fluxo de preenchimento (`grid-auto-flow`) pode ser por linhas (padrão), por colunas ou "denso" (`dense`), que tenta preencher buracos, mas **muda a ordem visual**, algo a usar com cuidado.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Use áreas nomeadas para layouts de página: ficam legíveis.',
                'Combine `auto-fit` e `minmax` para galerias sem media query.',
                'Prefira `minmax(0, 1fr)` quando o conteúdo puder ser largo.',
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
                ['Grid', 'duas dimensões: linhas e colunas'],
                ['`fr`', 'fração do espaço livre'],
                ['`repeat(auto-fit, minmax())`', 'galeria responsiva'],
                ['Áreas nomeadas', 'layouts legíveis'],
                ['`span`', 'item ocupa várias trilhas'],
                ['Subgrid', 'alinha o interior de cartões'],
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
                ['O que `1fr 2fr` produz?', 'duas colunas, a segunda com o dobro da primeira'],
                [
                  'Qual a diferença entre `auto-fit` e `auto-fill`?',
                  'o `auto-fit` colapsa as colunas vazias',
                ],
                ['Como um item ocupa duas colunas?', '`grid-column: span 2`'],
                ['Por que usar `minmax(0, 1fr)`?', 'evita que conteúdo largo force a coluna'],
                ['Quando preferir Flexbox?', 'em fileiras de uma dimensão ajustadas ao conteúdo'],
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
                'Próxima aula: **CSS: design responsivo (mobile-first)**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
