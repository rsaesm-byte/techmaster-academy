import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'web.m02.a01',
  resumo:
    'Seletores em profundidade (combinadores, atributos, agrupamento), a cascata (origem, especificidade, ordem), herança, como calcular a especificidade e estratégias para CSS previsível.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Quem recebe qual estilo, e por quê',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Escrever CSS é, no fundo, **responder a duas perguntas**: *quais elementos* quero atingir (o **seletor**) e *qual regra vence* quando várias se aplicam (a **cascata**). Quem domina as duas escreve estilos curtos, previsíveis e fáceis de mudar. Quem não domina acaba usando `!important` e seletores quilométricos, e cada ajuste futuro vira uma batalha.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em um **concurso de pesos**: cada regra que mira um elemento entra na disputa com uma "pontuação" (a especificidade). Se empatar, vence a que aparece **por último**. Conhecer o placar evita surpresas.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Seletor',
                  texto: 'Padrão que escolhe os elementos que recebem as declarações.',
                },
                {
                  termo: 'Combinador',
                  texto: 'Relação entre seletores: descendente, filho, irmão.',
                },
                { termo: 'Especificidade', texto: 'Peso do seletor na hora do conflito.' },
                { termo: 'Cascata', texto: 'Critérios de desempate entre regras concorrentes.' },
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
          titulo: 'Seletores e combinadores',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Seletor', 'Significa', 'Exemplo'],
              linhas: [
                ['`a b`', '`b` descendente de `a`', '`nav a`'],
                ['`a > b`', '`b` filho direto de `a`', '`ul > li`'],
                ['`a + b`', '`b` irmão imediatamente após `a`', '`h2 + p`'],
                ['`a ~ b`', 'todos os irmãos `b` após `a`', '`h2 ~ p`'],
                ['`[attr]`', 'tem o atributo', '`[disabled]`'],
                ['`[attr="x"]`', 'atributo com valor exato', '`input[type="email"]`'],
                ['`[attr^="x"]`', 'valor começa com', '`a[href^="https"]`'],
                ['`a, b`', 'grupo', '`h1, h2, h3`'],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '/* só os links externos dentro do rodapé */\nfooter a[href^="https"] { text-decoration: underline; }\n\n/* o primeiro parágrafo depois de cada h2 */\nh2 + p { font-size: 1.125rem; }',
              legenda:
                'Combinadores e atributos permitem mirar com precisão sem criar classes extras.',
            },
          ],
        },
        {
          titulo: 'A cascata, em ordem de critérios',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Origem e importância',
                  texto: 'Estilos do autor vencem os do navegador; `!important` inverte a ordem.',
                },
                {
                  titulo: 'Camadas (`@layer`)',
                  texto:
                    'Camadas declaradas depois vencem as anteriores (veremos na aula de arquitetura).',
                },
                { titulo: 'Especificidade', texto: 'O seletor mais específico vence.' },
                {
                  titulo: 'Ordem no código',
                  texto: 'Em empate total, vale a regra escrita por último.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Calculando a especificidade',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo de seletor', 'Peso (id, classe, tipo)', 'Exemplo', 'Resultado'],
              linhas: [
                ['elemento e pseudo-elemento', '0-0-1', '`p`, `::before`', '0,0,1'],
                ['classe, atributo, pseudo-classe', '0-1-0', '`.a`, `[type]`, `:hover`', '0,1,0'],
                ['id', '1-0-0', '`#topo`', '1,0,0'],
                ['atributo `style`', 'acima de tudo', '`style="..."`', '1,0,0,0'],
                ['`*`, `:where()`', 'zero', '`*`', '0,0,0'],
              ],
              legenda:
                'Compare coluna por coluna, da esquerda para a direita: 1 id vale mais que **qualquer** número de classes.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                '`nav ul li a.ativo` = 1 classe + 4 tipos = **0,1,4**. Já `#menu a` = 1 id + 1 tipo = **1,0,1**, que vence o anterior, mesmo sendo bem mais curto.',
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
          titulo: 'Depurando "meu estilo não pega"',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Inspecione o elemento', texto: 'F12, aba Estilos.' },
                {
                  titulo: 'Procure sua regra',
                  texto: 'Se estiver riscada, outra venceu; o painel mostra qual.',
                },
                { titulo: 'Compare as especificidades', texto: 'Calcule os pesos das duas.' },
                {
                  titulo: 'Corrija com o menor remédio',
                  texto:
                    'Reduza o peso da regra vencedora ou ajuste a sua, antes de pensar em `!important`.',
                },
                {
                  titulo: 'Confira a herança',
                  texto:
                    'Talvez a propriedade nem seja herdada, ou o seletor tenha um erro de digitação.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Herança: o que passa e o que não passa',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Costuma herdar', 'Não herda'],
              linhas: [
                [
                  '`color`, `font-*`, `line-height`, `text-align`, `visibility`',
                  '`margin`, `padding`, `border`, `background`, `width`, `display`',
                ],
                ['`cursor`, `list-style`', '`position`, `overflow`, `z-index`'],
              ],
              legenda:
                'Você pode forçar com `inherit`, voltar ao padrão com `initial` ou ao herdado com `unset`.',
            },
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte: 'a { color: inherit; text-decoration: none; }',
              legenda: 'Links com a mesma cor do texto ao redor, usando herança.',
            },
          ],
        },
        {
          titulo: 'Estratégia de seletores previsíveis',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Faça', 'Evite'],
              linhas: [
                ['classes curtas e com nome claro (`.cartao`, `.btn`)', 'ids para estilo'],
                ['uma ou duas classes por regra', 'cadeias de cinco níveis (`div div ul li a`)'],
                [
                  'estilo do componente separado do layout da página',
                  'depender de onde o elemento está no HTML',
                ],
                ['`:where()` para zerar o peso em resets', '`!important` para resolver conflitos'],
              ],
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em projetos grandes, ninguém lembra de cada regra escrita há seis meses. O que mantém o CSS saudável são **convenções**: nomes padronizados (como o BEM, que veremos adiante), seletores de baixa especificidade e uma ordem de arquivos previsível. Quando um time adota isso, qualquer pessoa consegue alterar um botão sem medo de quebrar outra tela. Quando não adota, nasce o chamado **CSS de medo**: ninguém apaga nada, e o arquivo só cresce.',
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
                '**Seletores acoplados ao HTML.** `div > div > p` quebra se alguém trocar uma `div` por `section`. Use uma classe no próprio elemento.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar id para estilizar.** O peso 1-0-0 é difícil de sobrescrever, e ids não podem se repetir. Reserve ids para âncoras e rótulos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Escrever a regra "no final do arquivo" para vencer.** Funciona hoje, e quebra quando alguém reordenar os arquivos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir `a b` e `a > b`.** O primeiro pega descendentes em qualquer nível; o segundo só filhos diretos.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**`!important` em estilo de terceiros:** às vezes é necessário para sobrescrever bibliotecas, mas registre o motivo em um comentário e restrinja o alcance.',
            },
          ],
        },
        {
          titulo: 'Por dentro: a "escala" da especificidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A especificidade **não é um número decimal**: é uma tupla comparada da esquerda para a direita. Por isso 11 classes **não** superam 1 id, e `0,1,0` perde para `1,0,0` mesmo com muitos tipos somados. Os seletores modernos `:is()`, `:not()` e `:has()` assumem a especificidade do **seu argumento mais específico**, enquanto `:where()` sempre vale zero. Essa diferença torna o `:where()` ideal para resets e bases de design system, que precisam ser fáceis de sobrescrever.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Mantenha a especificidade baixa e uniforme: quase tudo no nível de uma classe.',
                'Use o inspetor antes de adivinhar.',
                'Adote uma convenção de nomes e documente-a no repositório.',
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
                ['Combinadores', 'espaço, `>`, `+`, `~`'],
                ['Atributos', '`[type="email"]`, `^=`, `$=`, `*=`'],
                ['Especificidade', 'id > classe/atributo/pseudo-classe > tipo'],
                ['Cascata', 'importância, camadas, especificidade, ordem'],
                ['Herança', 'cor e fonte passam; caixa não'],
                ['`:where()`', 'peso zero'],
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
                ['Qual vence: `.a .b` ou `#c`?', '`#c`, pois 1 id vale mais que duas classes'],
                ['O que `ul > li` seleciona?', 'os `li` filhos diretos de `ul`'],
                ['Em empate de especificidade, quem vence?', 'a regra escrita por último'],
                ['Por que evitar `!important`?', 'cria guerras de peso difíceis de desfazer'],
                [
                  'O que o `:where()` faz com a especificidade?',
                  'zera, torna a regra fácil de sobrescrever',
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
                'Próxima aula: **CSS: modelo de caixa, unidades e box-sizing**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
