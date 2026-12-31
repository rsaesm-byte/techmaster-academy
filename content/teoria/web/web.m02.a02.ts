import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'web.m02.a02',
  resumo:
    'O modelo de caixa em detalhe: content, padding, border, margin; box-sizing; colapso de margens; unidades absolutas e relativas (px, rem, em, %, vw, vh, ch, fr); min/max e clamp.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Tudo na web é uma caixa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Para o navegador, cada elemento é uma **caixa retangular**, até um texto em linha ou um botão redondo (o arredondamento é só um recorte). Para controlar o layout, você precisa saber **como o tamanho dessa caixa é calculado**. É por isso que um `width: 300px` às vezes resulta em 340px de largura real, e por que dois parágrafos "colam" de forma estranha.',
            },
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '.caixa {\n  width: 300px;\n  padding: 20px;\n  border: 5px solid;\n  margin: 10px;\n}\n/* content-box: largura total = 300 + 40 + 10 = 350px\n   border-box:  largura total = 300px (conteúdo encolhe para 250px) */',
              legenda: 'A diferença que mais confunde quem começa.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Camadas, de dentro para fora: **conteúdo → padding → borda → margem**. Padding e borda fazem parte da caixa visível; a margem é o "espaço de respiro" ao redor e é sempre transparente.',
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
          titulo: 'box-sizing',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Valor', '`width` mede', 'Uso'],
              linhas: [
                ['`content-box` (padrão)', 'só o conteúdo', 'confuso para layouts'],
                ['`border-box`', 'conteúdo + padding + borda', 'recomendado em todo o projeto'],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte: '*, *::before, *::after { box-sizing: border-box; }',
              legenda: 'O "reset" mais útil do CSS.',
            },
          ],
        },
        {
          titulo: 'Margens: colapso e `auto`',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Situação', 'O que acontece'],
              linhas: [
                ['margens verticais de irmãos', '**colapsam**: vale a maior, não a soma'],
                [
                  'margem do filho e do pai sem separação',
                  'a margem do filho "vaza" para fora do pai',
                ],
                ['`margin: 0 auto` com largura definida', 'centraliza o bloco horizontalmente'],
                ['flex e grid', 'margens **não** colapsam'],
                ['margens negativas', 'puxam o elemento; use com cautela'],
              ],
              legenda: 'O colapso só ocorre na **vertical** e em layout de bloco normal.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Prefira **uma direção de margem** (por exemplo, só `margin-bottom`) ou use `gap` em contêineres flex e grid. Fica mais previsível do que somar margens de cima e de baixo em elementos diferentes.',
            },
          ],
        },
        {
          titulo: 'Unidades de medida',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Unidade', 'Relativa a', 'Bom para'],
              linhas: [
                ['`px`', 'pixel de CSS', 'bordas finas, sombras, detalhes'],
                ['`rem`', 'fonte do elemento raiz', 'fontes, espaçamentos, media queries'],
                [
                  '`em`',
                  'fonte do próprio elemento',
                  'espaçamentos que acompanham o texto do componente',
                ],
                ['`%`', 'tamanho do pai', 'larguras fluidas'],
                [
                  '`vw`, `vh`',
                  '1% da largura/altura da janela',
                  'seções de tela cheia, tipografia fluida',
                ],
                ['`ch`', 'largura do caractere "0"', 'limitar linhas de texto (`max-width: 65ch`)'],
                ['`fr`', 'fração do espaço no Grid', 'colunas flexíveis'],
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
          titulo: 'Tamanhos que se adaptam',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '.conteudo {\n  width: min(100% - 2rem, 60rem);   /* nunca passa de 60rem, e sempre deixa 1rem de cada lado */\n  margin-inline: auto;\n}\n\nh1 { font-size: clamp(1.75rem, 1.2rem + 2.5vw, 3rem); }  /* mínimo, ideal, máximo */\n\n.texto { max-width: 65ch; }   /* linhas confortáveis para leitura */',
              legenda: '`min()`, `max()` e `clamp()` evitam muitas media queries.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                '`clamp(1.75rem, 1.2rem + 2.5vw, 3rem)` faz o título crescer suavemente com a tela, mas nunca ficar menor que 28px nem maior que 48px.',
            },
          ],
        },
        {
          titulo: 'Propriedades lógicas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Física', 'Lógica', 'Vantagem'],
              linhas: [
                [
                  '`margin-left`',
                  '`margin-inline-start`',
                  'funciona em idiomas da direita para a esquerda',
                ],
                [
                  '`padding-top` e `padding-bottom`',
                  '`padding-block`',
                  'atalho para os dois lados do eixo de bloco',
                ],
                ['`width`', '`inline-size`', 'segue a direção de escrita'],
                [
                  '`top`, `left`',
                  '`inset-block-start`, `inset-inline-start`',
                  'posicionamento independente de direção',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Overflow e altura',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Propriedade', 'Efeito'],
              linhas: [
                ['`overflow: auto`', 'barra de rolagem só se necessário'],
                ['`overflow: hidden`', 'corta o excesso'],
                ['`min-height`', 'altura mínima; o conteúdo pode crescer'],
                ['`height` fixa', 'perigosa: texto grande ou tradução podem estourar'],
                ['`aspect-ratio: 16 / 9`', 'mantém a proporção sem truques'],
              ],
              legenda:
                'Prefira `min-height` a `height`, e deixe o conteúdo definir a altura sempre que possível.',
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
                '**Caixas que estouram a largura.** `width: 100%` mais `padding` em `content-box` passa de 100%. Resolva com `border-box`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Contar com `vh` no celular.** A barra de endereço muda a altura visível. Use `dvh` ou `svh` para telas cheias.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Alturas fixas em `px`.** Quando o usuário amplia a fonte, o texto transborda. Use `min-height` ou deixe automático.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esperar que margens vertical se somem.** O colapso reduz o espaço, gerando "margens que somem".',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**`em` aninhado multiplica.** `1.2em` dentro de `1.2em` dentro de `1.2em` cresce a cada nível. Para fontes, prefira `rem` e deixe `em` para o espaçamento interno de componentes.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o que é um pixel de CSS',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **pixel de CSS** não é o pixel físico da tela. Em monitores de alta densidade (telas "retina", celulares modernos), um pixel de CSS pode ocupar 2 ou 3 pixels físicos; o navegador cuida da conversão por meio do **device pixel ratio**. É por isso que uma borda de `1px` continua fina e uma imagem de 300 pixels pode parecer borrada em uma tela densa: para ficar nítida, ela precisa de uma versão maior (`srcset`) ou de um formato vetorial como o SVG.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '`border-box` em tudo, desde a primeira linha do CSS.',
                'Fontes e espaçamentos em `rem`; detalhes finos em `px`.',
                'Largura de texto limitada com `ch` para boa leitura.',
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
                ['Caixa', 'conteúdo, padding, borda, margem'],
                ['`border-box`', 'width inclui padding e borda'],
                ['Colapso', 'só margens verticais em fluxo de bloco'],
                ['`rem` e `em`', 'relativas à fonte da raiz e do elemento'],
                ['`clamp()`', 'valor fluido com mínimo e máximo'],
                ['`dvh`', 'altura dinâmica no celular'],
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
                  'Por que usar `border-box`?',
                  'a largura passa a incluir padding e borda, e as contas ficam previsíveis',
                ],
                [
                  'O que é o colapso de margens?',
                  'margens verticais vizinhas se fundem; vale a maior',
                ],
                ['Que unidade limita a largura de um texto de forma ideal?', '`ch`'],
                [
                  'Qual a vantagem de `min-height` sobre `height`?',
                  'o conteúdo pode crescer sem estourar',
                ],
                ['O que `clamp(a, b, c)` faz?', 'usa `b` limitado entre `a` e `c`'],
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
                'Próxima aula: **CSS: cores, tipografia e contraste**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
