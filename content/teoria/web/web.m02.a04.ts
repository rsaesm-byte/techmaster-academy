import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'web.m02.a04',
  resumo:
    'Como os elementos se comportam (display: block, inline, inline-block, none), posicionamento (static, relative, absolute, fixed, sticky), contextos de empilhamento e z-index.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O fluxo normal e como sair dele',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Por padrão, o navegador coloca os elementos em **fluxo normal**: blocos empilham de cima para baixo, textos correm da esquerda para a direita. Quase todo layout moderno vive **dentro** desse fluxo, ajustado por Flexbox e Grid. O **posicionamento** é a ferramenta para os casos especiais: um menu fixo no topo, um selo no canto de um cartão, uma janela modal por cima de tudo. Ele é poderoso, e justamente por isso deve ser usado **com parcimônia**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Primeiro pergunte: "isso consegue ser feito com fluxo, Flexbox ou Grid?" Se sim, faça assim. Reserve `position` para sobreposição e elementos que "flutuam" sobre o conteúdo.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: '`display`',
                  texto: 'Como a caixa participa do layout: bloco, linha, flex, grid, nenhum.',
                },
                {
                  termo: '`position`',
                  texto: 'Como o elemento é colocado: no fluxo ou fora dele.',
                },
                {
                  termo: 'Contexto de empilhamento',
                  texto: 'Grupo que define quem fica por cima de quem.',
                },
                { termo: '`z-index`', texto: 'Ordem de empilhamento dentro de um contexto.' },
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
          titulo: 'display',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Valor', 'Comportamento'],
              linhas: [
                ['`block`', 'ocupa a linha toda; aceita largura e altura (`div`, `p`, `h1`)'],
                ['`inline`', 'flui com o texto; ignora largura e altura (`span`, `a`)'],
                ['`inline-block`', 'flui como texto, mas aceita largura e altura'],
                ['`flex` / `grid`', 'o elemento vira contêiner de layout'],
                ['`none`', 'remove da tela e da árvore de acessibilidade'],
                ['`contents`', 'a caixa desaparece e os filhos sobem de nível'],
              ],
              legenda:
                'Não confunda `display:none` com `visibility:hidden` (oculta mas mantém o espaço) e com `opacity:0` (invisível, mas ainda clicável).',
            },
          ],
        },
        {
          titulo: 'position',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Valor', 'Referência', 'Observação'],
              linhas: [
                ['`static`', '—', 'padrão; `top` e `left` não funcionam'],
                [
                  '`relative`',
                  'a posição normal do elemento',
                  'mantém o espaço original; cria referência para filhos absolutos',
                ],
                [
                  '`absolute`',
                  'o ancestral posicionado mais próximo',
                  'sai do fluxo, não ocupa espaço',
                ],
                ['`fixed`', 'a janela (viewport)', 'permanece ao rolar; cuidado em mobile'],
                [
                  '`sticky`',
                  'a área de rolagem',
                  'comporta-se como relativo até atingir o limite, depois "gruda"',
                ],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '.cartao { position: relative; }\n.cartao .selo {\n  position: absolute;\n  top: .5rem;\n  right: .5rem;\n}\n\n.cabecalho {\n  position: sticky;\n  top: 0;\n  background: #fff;\n}',
              legenda:
                'Selo no canto do cartão (absolute dentro de relative) e cabeçalho que gruda no topo (sticky).',
            },
          ],
        },
        {
          titulo: 'z-index e contextos de empilhamento',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '`z-index` só funciona em elementos **posicionados** (ou itens flex e grid). E ele só compara elementos **do mesmo contexto de empilhamento**. Certas propriedades **criam um novo contexto**: `position` com `z-index` definido, `opacity` menor que 1, `transform`, `filter` e outras. Dentro de um contexto, o `z-index` dos filhos nunca escapa dele.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Por isso o clássico "coloquei `z-index: 9999` e continua atrás". O elemento está preso a um contexto cujo pai tem uma ordem menor. A solução é entender a árvore de contextos, não aumentar o número.',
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
          titulo: 'Padrões comuns',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Necessidade', 'Solução'],
              linhas: [
                ['Cabeçalho que acompanha a rolagem', '`position: sticky; top: 0`'],
                [
                  'Selo ou botão "fechar" no canto de um cartão',
                  'pai `relative`; filho `absolute` com `top` e `right`',
                ],
                [
                  'Camada escura atrás de uma janela modal',
                  '`position: fixed; inset: 0; background: rgb(0 0 0 / .5)`',
                ],
                [
                  'Centralizar algo absoluto',
                  '`inset: 0; margin: auto` com largura e altura definidas, ou `top:50%; left:50%; translate:-50% -50%`',
                ],
                [
                  'Texto longo cortado com reticências',
                  '`overflow:hidden; text-overflow:ellipsis; white-space:nowrap`',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                '`inset: 0` é o atalho de `top`, `right`, `bottom` e `left` iguais a zero. Para modais e camadas que cobrem tudo, é a forma mais limpa.',
            },
          ],
        },
        {
          titulo: 'Organizando o z-index',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                ':root {\n  --z-menu:   10;\n  --z-modal:  100;\n  --z-toast:  200;\n}\n.menu  { position: sticky; z-index: var(--z-menu); }\n.modal { position: fixed;  z-index: var(--z-modal); }',
              legenda: 'Uma escala nomeada evita a corrida por números cada vez maiores.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em interfaces reais, modais, menus suspensos e avisos disputam a mesma tela. Times experientes adotam uma **escala de camadas documentada** e, sempre que possível, usam o elemento nativo `<dialog>`, que já vem com a "camada superior" do navegador (*top layer*), dispensando a briga de `z-index`. O mesmo vale para o atributo `popover`. Menos código, menos bugs de empilhamento e melhor acessibilidade, já que o foco e a tecla Esc funcionam como esperado.',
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
                '**`position: absolute` sem pai `relative`.** O elemento se posiciona em relação à página inteira, aparecendo em lugares inesperados.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`sticky` que não gruda.** Quase sempre há um ancestral com `overflow: hidden` ou `auto`, ou falta o `top`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`display: none` em conteúdo útil.** Some também para leitores de tela. Para esconder só visualmente, use uma classe "sr-only".',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`fixed` em cabeçalhos grandes no celular.** Ocupam a tela e o teclado virtual embaralha o layout.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Sobreposição que esconde o foco.** Um cabeçalho fixo pode cobrir o elemento focado ao tabular. Use `scroll-padding-top` e `scroll-margin` para compensar.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o que "tirar do fluxo" significa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um elemento `absolute` ou `fixed` é **removido do fluxo normal**: os vizinhos agem como se ele não existisse e o pai pode até "colapsar" sua altura por não ter conteúdo no fluxo. Já `relative` e `sticky` **mantêm** o espaço original. Compreender essa diferença explica por que um cartão com tudo absoluto dentro fica com altura zero, e por que mover um item com `top` em `relative` deixa um "buraco" no lugar onde ele estava.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Use Flexbox e Grid para layout; `position` só para sobreposição.',
                'Documente a escala de `z-index` e use variáveis.',
                'Prefira `<dialog>` e `popover` nativos para camadas.',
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
                ['`display`', 'block, inline, inline-block, flex, grid, none'],
                ['`position`', 'static, relative, absolute, fixed, sticky'],
                ['Referência do `absolute`', 'ancestral posicionado mais próximo'],
                ['`sticky`', 'relativo até atingir o limite, depois gruda'],
                ['`z-index`', 'compara só dentro do mesmo contexto'],
                ['Camadas nativas', '`dialog` e `popover`'],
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
                  'Qual a diferença entre `display:none` e `visibility:hidden`?',
                  'o primeiro remove do layout; o segundo mantém o espaço',
                ],
                [
                  'Em relação a quê um `absolute` se posiciona?',
                  'ao ancestral posicionado mais próximo',
                ],
                [
                  'Por que um `z-index` alto às vezes não funciona?',
                  'o elemento está preso a um contexto de empilhamento inferior',
                ],
                ['Para que serve `inset: 0`?', 'estica o elemento sobre o pai, nos quatro lados'],
                ['Que tag nativa evita brigas de camadas em janelas?', '`<dialog>`'],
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
                'Próxima aula: **CSS: pseudo-classes e pseudo-elementos**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
