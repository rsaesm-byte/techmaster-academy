import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'web.m01.a03',
  resumo:
    'Layout moderno: display flex, eixo principal e transversal, justify-content, align-items, gap, quebra de linha, e design responsivo com viewport, mobile-first e media queries.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Organizando elementos em linha ou coluna',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Durante anos, fazer um layout em CSS era brigar com `float` e truques. O **Flexbox** resolveu o caso mais comum: **distribuir itens em uma direção** (linha ou coluna), com controle simples de alinhamento, espaçamento e quebra. Basta declarar `display: flex` no **contêiner** e os **filhos diretos** viram itens flexíveis.',
            },
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '.menu {\n  display: flex;\n  gap: 1rem;\n  justify-content: space-between;\n  align-items: center;\n}',
              legenda:
                'Itens lado a lado, com 1rem entre eles, espalhados e centralizados na vertical.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Flexbox tem um **eixo principal** (a direção do fluxo, por padrão horizontal) e um **eixo transversal** (perpendicular). `justify-content` alinha no principal; `align-items` alinha no transversal.',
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
          titulo: 'Propriedades do contêiner',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Propriedade', 'Valores comuns', 'Efeito'],
              linhas: [
                ['`display`', '`flex`', 'ativa o flexbox'],
                ['`flex-direction`', '`row`, `column`', 'define o eixo principal'],
                [
                  '`justify-content`',
                  '`start`, `center`, `space-between`, `space-around`',
                  'distribuição no eixo principal',
                ],
                [
                  '`align-items`',
                  '`stretch`, `center`, `start`, `end`',
                  'alinhamento no eixo transversal',
                ],
                ['`flex-wrap`', '`wrap`', 'permite quebrar em várias linhas'],
                ['`gap`', '`1rem`', 'espaço entre itens'],
              ],
            },
          ],
        },
        {
          titulo: 'Propriedades dos itens',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Propriedade', 'Efeito'],
              linhas: [
                ['`flex-grow`', 'quanto o item cresce para ocupar sobras'],
                ['`flex-shrink`', 'quanto encolhe quando falta espaço'],
                ['`flex-basis`', 'tamanho inicial antes de crescer ou encolher'],
                ['`flex: 1`', 'atalho: crescer e dividir o espaço igualmente'],
                ['`align-self`', 'alinhamento individual'],
                ['`order`', 'muda a ordem visual (cuidado com acessibilidade)'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                '`margin-left: auto` em um item o empurra para o fim da linha. É o truque clássico para colocar o botão "Entrar" à direita do menu.',
            },
          ],
        },
        {
          titulo: 'Design responsivo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Responsivo** significa que a mesma página se adapta a telas pequenas e grandes, sem versões separadas. Os ingredientes são três: a meta `viewport`, **medidas flexíveis** (porcentagens, `rem`, `fr`, `max-width`) e **media queries**, que aplicam regras apenas em certas larguras.',
            },
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '.cartoes { display: flex; flex-direction: column; gap: 1rem; }\n\n@media (min-width: 48rem) {\n  .cartoes { flex-direction: row; }\n}',
              legenda: 'Mobile-first: o padrão é coluna; a partir de 48rem (768px) vira linha.',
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
          titulo: 'Receitas prontas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Objetivo', 'Como'],
              linhas: [
                [
                  'Centralizar algo na tela',
                  '`display:flex; justify-content:center; align-items:center; min-height:100vh`',
                ],
                [
                  'Menu com logo à esquerda e links à direita',
                  'flex + `margin-left:auto` no primeiro link',
                ],
                [
                  'Três cartões que quebram de linha',
                  '`display:flex; flex-wrap:wrap; gap:1rem` e `flex:1 1 15rem` nos cartões',
                ],
                [
                  'Rodapé colado embaixo',
                  '`body` flex em coluna com `min-height:100vh` e `main` com `flex:1`',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                '`flex: 1 1 15rem` significa: cresça (1), encolha (1) e comece com 15rem. Em tela larga cabem vários por linha; em tela estreita, vira um por linha, **sem nenhuma media query**.',
            },
          ],
        },
        {
          titulo: 'Estratégia mobile-first',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Desenhe para o celular',
                  texto: 'Uma coluna, textos legíveis, botões grandes (mínimo 44px).',
                },
                {
                  titulo: 'Teste o conteúdo, não o aparelho',
                  texto: 'Redimensione o navegador e procure o ponto em que o layout "quebra".',
                },
                {
                  titulo: 'Adicione breakpoints onde precisar',
                  texto: 'Pontos escolhidos pelo conteúdo, não por modelos de celular.',
                },
                {
                  titulo: 'Evite rolagem horizontal',
                  texto: 'É o sintoma mais comum de erro responsivo.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Imagens flexíveis',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte: 'img { max-width: 100%; height: auto; display: block; }',
              legenda: 'Impede que a imagem estoure o contêiner e preserva a proporção.',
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
                '**Aplicar `display:flex` ao elemento errado.** Só os **filhos diretos** viram itens; netos não.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer a meta `viewport`.** O celular finge ter 980px de largura e reduz tudo, e suas media queries parecem não funcionar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Larguras fixas em `px`** nos contêineres. Prefira `max-width` com `width:100%`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir `justify` e `align`.** Se mudar `flex-direction` para `column`, os eixos **trocam**.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**`order` altera só o visual**, não a ordem de leitura e de tabulação. Quem navega por teclado ou leitor de tela vê um caos. Prefira reorganizar o HTML.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quase todo site que você usa no dia a dia é responsivo, e quem constrói interfaces precisa testar em larguras e aparelhos diferentes. Equipes experientes não escolhem breakpoints por modelo de celular, e sim pelo ponto em que o conteúdo deixa de caber bem. Também medem o impacto real: parte importante dos acessos de um site brasileiro vem de celulares simples, com conexão instável. Layouts leves, imagens bem dimensionadas e Flexbox bem aplicado fazem diferença direta em retenção e conversão. Dominar esses fundamentos é o que separa uma página que apenas "abre" de uma experiência confortável para qualquer pessoa.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que tantos itens "não encolhem"',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um item flex tem um **tamanho mínimo automático**: ele não encolhe abaixo do conteúdo (uma palavra longa, uma imagem). Por isso, às vezes, textos compridos estouram o contêiner. A solução padrão é `min-width: 0` no item, que libera o encolhimento, ou `overflow-wrap: anywhere` para quebrar palavras. Entender esse mínimo explica a maioria dos "bugs" misteriosos de flexbox.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Use `gap` em vez de margens entre os itens.',
                'Teste em larguras pequenas (320px) e muito grandes.',
                'Defina breakpoints com `rem` ou `em`, que respeitam o zoom de texto.',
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
                ['Flexbox', 'layout em uma dimensão: linha ou coluna'],
                ['Eixos', 'principal (`justify`) e transversal (`align`)'],
                ['`flex: 1`', 'divide o espaço disponível'],
                ['Responsivo', 'viewport + medidas flexíveis + media queries'],
                ['Mobile-first', 'base para celular, `min-width` para ampliar'],
                ['`gap`', 'espaço entre itens, sem margens'],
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
                ['Que propriedade ativa o flexbox?', '`display:flex` no contêiner'],
                ['O que `justify-content` alinha?', 'os itens no eixo principal'],
                [
                  'Por que a meta viewport é necessária?',
                  'sem ela o celular simula uma tela larga',
                ],
                [
                  'O que significa mobile-first?',
                  'começar pelo layout do celular e ampliar com `min-width`',
                ],
                [
                  'Por que `order` pode prejudicar a acessibilidade?',
                  'muda só o visual, não a ordem de leitura',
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
                'Próxima aula: **Formulários e acessibilidade**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
