import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'web.m02.a05',
  resumo:
    'Pseudo-classes de estado e estrutura (:hover, :focus-visible, :nth-child, :not, :is, :has), pseudo-elementos (::before, ::after, ::placeholder, ::selection) e quando usá-los.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Estilizando estados e partes que não existem no HTML',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Muitos estilos dependem de **estado** ("o mouse está sobre o botão", "o campo está inválido") ou de **posição** ("o primeiro item", "as linhas pares"). Outros miram **partes** de um elemento que não têm tag própria (a primeira letra, o texto de dica de um campo). O CSS cobre isso com dois recursos: **pseudo-classes** (começam com um dois-pontos: `:hover`) e **pseudo-elementos** (começam com dois: `::before`).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                '**Pseudo-classe** = "o elemento **está em** certo estado ou posição". **Pseudo-elemento** = "uma **parte** do elemento, ou um elemento **virtual** criado pelo CSS".',
            },
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                'button:hover { background: #1d4ed8; }\nbutton:focus-visible { outline: 3px solid #93c5fd; outline-offset: 2px; }\nli:nth-child(even) { background: #f1f5f9; }\n.nota::before { content: "ℹ "; }',
              legenda: 'Quatro exemplos curtos dos dois tipos.',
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
          titulo: 'Pseudo-classes de estado',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Pseudo-classe', 'Quando se aplica'],
              linhas: [
                ['`:hover`', 'ponteiro sobre o elemento'],
                ['`:focus`', 'elemento com foco'],
                ['`:focus-visible`', 'foco que deve ser **mostrado** (principalmente teclado)'],
                ['`:active`', 'durante o clique'],
                ['`:disabled` / `:checked`', 'campo desabilitado / marcado'],
                ['`:valid` / `:invalid`', 'resultado da validação nativa'],
                ['`:placeholder-shown`', 'campo vazio com dica visível'],
                ['`:visited`', 'link já visitado (estilos limitados, por privacidade)'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Use **`:focus-visible`** em vez de `:focus` para o contorno: ele aparece para quem navega com teclado, sem incomodar quem clica com o mouse.',
            },
          ],
        },
        {
          titulo: 'Pseudo-classes de estrutura e lógica',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Pseudo-classe', 'Exemplo', 'Efeito'],
              linhas: [
                ['`:first-child` / `:last-child`', '`li:last-child`', 'primeiro e último irmão'],
                [
                  '`:nth-child(n)`',
                  '`tr:nth-child(2n)`',
                  'posições por fórmula: par, ímpar, a cada três',
                ],
                ['`:not()`', '`a:not([class])`', 'exclui o que combina'],
                ['`:is()`', '`:is(h1,h2,h3) a`', 'agrupa seletores, reduz repetição'],
                ['`:where()`', '`:where(ul,ol) li`', 'igual ao `:is`, com especificidade zero'],
                ['`:has()`', '`.cartao:has(img)`', 'seleciona o **pai** conforme o que ele contém'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                '`label:has(input:checked)` estiliza o rótulo quando seu campo está marcado. Isso antes exigia JavaScript.',
            },
          ],
        },
        {
          titulo: 'Pseudo-elementos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Pseudo-elemento', 'Uso'],
              linhas: [
                [
                  '`::before` / `::after`',
                  'conteúdo gerado antes/depois (ícones, aspas, decorações)',
                ],
                ['`::first-letter` / `::first-line`', 'capitular e primeira linha'],
                ['`::placeholder`', 'aparência da dica do campo'],
                ['`::selection`', 'cor do texto selecionado'],
                ['`::marker`', 'marcadores de lista'],
                ['`::backdrop`', 'fundo atrás de um `dialog`'],
              ],
              legenda:
                'Os dois primeiros exigem a propriedade `content`, mesmo vazia (`content: ""`).',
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
          titulo: 'Receitas úteis',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '/* ícone decorativo sem poluir o HTML */\n.externo::after { content: " ↗"; }\n\n/* separador entre itens, menos no último */\n.migalhas li + li::before { content: "/"; margin: 0 .5rem; }\n\n/* tabela zebrada */\ntbody tr:nth-child(even) { background: color-mix(in srgb, currentColor 6%, transparent); }\n\n/* formulário: erro só depois que a pessoa mexeu */\ninput:user-invalid { border-color: #dc2626; }\n\n/* cartão com imagem tem layout diferente */\n.cartao:has(img) { grid-template-columns: 8rem 1fr; }',
              legenda: 'Cada linha substitui classes extras ou JavaScript.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '`::before` e `::after` com `content` de texto **podem ser lidos por leitores de tela**. Use-os só para decoração; informação importante fica no HTML.',
            },
          ],
        },
        {
          titulo: 'Estados de interação completos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Estado', 'Pergunta de design'],
              linhas: [
                ['padrão', 'está claro que é clicável?'],
                ['hover', 'muda de forma perceptível?'],
                ['foco', 'dá para ver onde estou pelo teclado?'],
                ['ativo', 'confirma o clique?'],
                ['desabilitado', 'está claro por que, e passa contraste mínimo de ícones?'],
                ['carregando / erro', 'há texto e não só cor?'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Em telas de toque não existe "hover". Não esconda informação essencial atrás dele; use `@media (hover: hover)` para aplicar efeitos só onde fazem sentido.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Pseudo-classes bem usadas diminuem o JavaScript e o HTML de um projeto: menos classes de estado para alternar, menos chances de inconsistência. Em design systems, cada componente documenta **todos os estados** (padrão, hover, foco, ativo, desabilitado, erro), geralmente com um quadro visual. Fazer o mesmo no seu projeto, mesmo pequeno, já eleva muito a qualidade percebida e a acessibilidade.',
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
                '**Remover o contorno de foco** com `outline: none` sem substituir. Quem usa teclado fica perdido.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir `:` e `::`.** `a:hover` é pseudo-classe; `a::before` é pseudo-elemento. Pseudo-classes não geram conteúdo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Depender de `:hover` no celular.** Menus que só abrem ao passar o mouse não funcionam em telas de toque.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`:nth-child` contando filhos errados.** Ele conta **todos** os irmãos, de qualquer tipo; para contar só um tipo, use `:nth-of-type`.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**`:has()` em seletores muito amplos pode ser pesado.** Use-o com contexto (`.cartao:has(img)`), não solto (`:has(a)` na página inteira).',
            },
          ],
        },
        {
          titulo: 'Por dentro: como o navegador avalia seletores',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O navegador lê seletores **da direita para a esquerda**: em `nav ul li a:hover`, ele parte de todos os `a` e vai descartando os que não combinam. Por isso o último pedaço (a "chave") importa muito para o desempenho: `*` ou `[class]` como chave obrigam a avaliar muitos elementos. Na prática, em páginas comuns isso é irrelevante; só vale a atenção em páginas gigantes e com seletores muito complexos, especialmente com `:has()`, cuja avaliação exige olhar para baixo na árvore.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Estilize **todos** os estados interativos, principalmente o foco.',
                'Use pseudo-elementos para decoração, não para informação.',
                'Prefira `:focus-visible` e `:where()` para bases fáceis de sobrescrever.',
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
                ['Pseudo-classe', 'estado ou posição: `:hover`, `:nth-child`'],
                ['Pseudo-elemento', 'parte ou conteúdo virtual: `::before`'],
                ['Foco visível', '`:focus-visible`, nunca remover sem substituir'],
                [
                  '`:is`, `:where`, `:not`, `:has`',
                  'agrupar, zerar peso, excluir, selecionar o pai',
                ],
                ['`content`', 'obrigatório em `::before` e `::after`'],
                ['Toque', 'não existe hover; `@media (hover:hover)`'],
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
                  'Qual a diferença de `:` e `::`?',
                  '`:` é estado/posição; `::` é parte ou elemento virtual',
                ],
                ['Para que serve o `:has()`?', 'selecionar um elemento pelo que ele contém'],
                [
                  'Por que usar `:focus-visible`?',
                  'mostra o foco para quem usa teclado sem incomodar o mouse',
                ],
                ['Que propriedade é necessária em `::before`?', '`content`'],
                ['Por que não esconder informação só no hover?', 'telas de toque não têm hover'],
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
                'Você concluiu o **módulo 2 de Web**. A seguir vêm Flexbox em profundidade, Grid, responsivo, temas e animações.',
                'Pratique refazendo o seu portfólio com estados completos e foco visível.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
