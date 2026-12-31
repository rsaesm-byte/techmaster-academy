import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'web.m03.a01',
  resumo:
    'Flexbox em profundidade: eixos, flex-grow, shrink e basis, quebra de linha, alinhamento em várias linhas, centralização, padrões de interface e diagnóstico dos problemas mais comuns.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Uma dimensão, controle total',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O Flexbox foi desenhado para **organizar itens ao longo de um eixo** e distribuir o espaço entre eles. Na aula de introdução você viu o básico; aqui entra o **modelo mental completo**, que explica por que os itens crescem, encolhem e se alinham do jeito que fazem. Entender a matemática por trás de `flex-grow`, `flex-shrink` e `flex-basis` é o que separa quem "tenta até funcionar" de quem acerta de primeira.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O Flexbox funciona em três passos: (1) calcula o tamanho **ideal** de cada item (`flex-basis`); (2) soma tudo e compara com o espaço do contêiner; (3) **distribui a sobra** (`flex-grow`) ou **tira o excesso** (`flex-shrink`) proporcionalmente.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Eixo principal',
                  texto: 'Direção do fluxo, definida por `flex-direction`.',
                },
                { termo: 'Eixo transversal', texto: 'Perpendicular ao principal.' },
                { termo: '`flex-basis`', texto: 'Tamanho inicial do item antes da distribuição.' },
                { termo: 'Linha flex', texto: 'Cada "faixa" de itens quando há `flex-wrap`.' },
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
          titulo: 'A matemática de grow, shrink e basis',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Propriedade', 'Padrão', 'Quando atua'],
              linhas: [
                ['`flex-grow`', '0', 'há **sobra** de espaço; define a parte de cada item'],
                ['`flex-shrink`', '1', 'há **falta** de espaço; define quanto cada item cede'],
                ['`flex-basis`', '`auto`', 'sempre; ponto de partida do cálculo'],
              ],
              legenda:
                'O atalho `flex: 1` equivale a `flex: 1 1 0%`. Já `flex: auto` é `1 1 auto` e `flex: none` é `0 0 auto`.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Contêiner de 600px com três itens de basis 100px: sobram 300px. Com `flex-grow` 1, 1 e 2, as partes são 75, 75 e 150, então os itens ficam com 175px, 175px e 250px.',
            },
          ],
        },
        {
          titulo: 'Alinhamento',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Propriedade', 'Atua em', 'Valores úteis'],
              linhas: [
                [
                  '`justify-content`',
                  'eixo principal, a linha inteira',
                  '`flex-start`, `center`, `space-between`, `space-around`, `space-evenly`',
                ],
                [
                  '`align-items`',
                  'eixo transversal, cada item',
                  '`stretch`, `center`, `flex-start`, `baseline`',
                ],
                [
                  '`align-content`',
                  'eixo transversal, **várias linhas**',
                  'só funciona com `flex-wrap` e sobra de altura',
                ],
                ['`align-self`', 'um item', 'sobrescreve o `align-items`'],
                ['`place-content: center`', 'atalho', 'centraliza nos dois eixos'],
              ],
            },
          ],
        },
        {
          titulo: 'Direção e ordem',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Valor', 'Efeito'],
              linhas: [
                ['`row`', 'da esquerda para a direita (padrão)'],
                ['`row-reverse`', 'invertida'],
                ['`column`', 'de cima para baixo'],
                ['`column-reverse`', 'de baixo para cima'],
              ],
              legenda:
                'Ao trocar a direção, o que era "principal" vira "transversal". Muitos erros vêm de esquecer isso.',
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
          titulo: 'Padrões de interface',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '/* barra: logo à esquerda, ações à direita */\n.barra { display: flex; align-items: center; gap: 1rem; }\n.barra .acoes { margin-inline-start: auto; display: flex; gap: .5rem; }\n\n/* cartões que quebram de linha, mínimo de 16rem cada */\n.grade { display: flex; flex-wrap: wrap; gap: 1rem; }\n.grade > * { flex: 1 1 16rem; }\n\n/* rodapé sempre embaixo */\nbody { min-height: 100dvh; display: flex; flex-direction: column; }\nmain { flex: 1; }\n\n/* texto com ícone alinhado */\n.item { display: flex; align-items: center; gap: .5rem; }',
              legenda: 'Quatro padrões que resolvem boa parte das telas.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Para **o último item** ocupar o restante da linha, use `flex: 1` nele e deixe os outros com tamanho natural.',
            },
          ],
        },
        {
          titulo: 'Diagnóstico rápido',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Sintoma', 'Causa provável', 'Correção'],
              linhas: [
                [
                  'itens não ficam lado a lado',
                  'falta `display:flex` no **pai** certo',
                  'ative no contêiner direto',
                ],
                [
                  'itens estouram o contêiner',
                  'texto ou imagem não encolhem',
                  '`min-width: 0` no item; `overflow-wrap:anywhere`',
                ],
                [
                  'itens esticados na altura',
                  '`align-items: stretch` (padrão)',
                  '`align-items: flex-start`',
                ],
                [
                  '`align-content` sem efeito',
                  'falta `flex-wrap: wrap` ou sobra',
                  'habilite a quebra e defina altura',
                ],
                [
                  '`gap` ignorado em navegador antigo',
                  'suporte antigo',
                  'use margens como alternativa',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Quando usar Flexbox e quando usar Grid',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Flexbox', 'Grid'],
              linhas: [
                ['uma dimensão (linha **ou** coluna)', 'duas dimensões (linhas **e** colunas)'],
                ['o conteúdo define o layout', 'o layout define onde o conteúdo vai'],
                [
                  'barras, menus, botões, cartões lado a lado',
                  'páginas, painéis, galerias, formulários alinhados',
                ],
                ['alinhamento e distribuição entre itens', 'alinhamento em trilhas e áreas'],
              ],
              legenda:
                'Eles se combinam: é comum usar Grid para a página e Flexbox dentro de cada componente.',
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
                '**Largura fixa nos itens com `flex-shrink` padrão.** Eles encolhem sem avisar. Se não quiser, use `flex-shrink: 0`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`height: 100%` em filhos.** Se o pai não tem altura definida, o percentual não funciona. Prefira `align-items` e `flex`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Margens automáticas esquecidas.** `margin: auto` em um item flex absorve toda a sobra, ótimo, mas surpreende quem não sabe.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar `order` demais.** Torna a ordem visual diferente da ordem de leitura, prejudicando o teclado e os leitores de tela.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Imagens dentro de flex** podem esticar ou deformar com `align-items: stretch`. Defina `object-fit: cover` ou `align-self: start`.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o tamanho mínimo automático',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Itens flex têm `min-width: auto`, o que significa que **não encolhem abaixo do conteúdo mínimo** (a palavra mais longa, uma imagem grande). Esse comportamento protege o conteúdo, mas é a origem da maioria dos estouros horizontais. Colocar `min-width: 0` (ou `overflow: hidden`) no item libera o encolhimento. O mesmo vale para o eixo vertical em colunas (`min-height: 0`), o que é essencial para áreas de rolagem dentro de layouts flex, como um painel de chat com altura da tela.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Use `gap` em vez de margens entre itens.',
                'Prefira `flex: 1 1 <tamanho>` com `flex-wrap` a muitas media queries.',
                'Teste com textos longos, palavras compridas e fontes aumentadas.',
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
                ['Eixos', 'principal e transversal; trocam com a direção'],
                ['`flex: 1`', '`1 1 0%`: divide o espaço'],
                ['Sobra x falta', 'grow distribui; shrink retira'],
                ['`min-width: 0`', 'libera o encolhimento'],
                ['`align-content`', 'só com várias linhas'],
                ['Flex x Grid', 'uma dimensão x duas'],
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
                  'O que `flex: 1` significa?',
                  'crescer, encolher e começar de zero: divide o espaço',
                ],
                ['Como colocar um item no fim da linha?', '`margin-inline-start: auto`'],
                [
                  'Por que um item flex estoura com texto longo?',
                  'o tamanho mínimo automático impede o encolhimento',
                ],
                ['Quando `align-content` funciona?', 'com `flex-wrap` e várias linhas'],
                ['Quando preferir Grid?', 'em layouts de duas dimensões'],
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
                'Próxima aula: **CSS: Grid Layout**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
