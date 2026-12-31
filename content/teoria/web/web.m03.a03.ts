import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'web.m03.a03',
  resumo:
    'Design responsivo aprofundado: mobile-first, breakpoints guiados pelo conteúdo, media queries de largura e de preferência, imagens responsivas (srcset, picture), tipografia fluida e testes.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Um site, muitos dispositivos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Hoje as pessoas acessam sites por celulares pequenos, tablets, notebooks, monitores gigantes e até televisores, com conexões boas e ruins. **Design responsivo** é projetar de modo que a **mesma página** funcione bem em todos eles. Não é um recurso extra: é o padrão esperado. Buscadores como o Google avaliam primeiro a versão **mobile** da sua página.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Mobile-first',
                  texto: 'Projetar primeiro para a tela pequena e ampliar.',
                },
                { termo: 'Breakpoint', texto: 'Largura em que o layout muda.' },
                { termo: 'Fluido', texto: 'Medidas relativas que se adaptam sem pontos fixos.' },
                {
                  termo: 'Preferências do usuário',
                  texto: 'Escuro/claro, movimento reduzido, tamanho de fonte.',
                },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'A ordem de trabalho é: **conteúdo e hierarquia primeiro**, depois o layout de uma coluna, depois as melhorias para telas maiores. Quem começa pelo desktop acaba "espremendo" tudo depois, com muito retrabalho.',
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
          titulo: 'Media queries',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Consulta', 'Quando vale'],
              linhas: [
                ['`(min-width: 48rem)`', 'a partir de 768px (mobile-first)'],
                ['`(max-width: 47.99rem)`', 'até 767px (desktop-first, evite)'],
                ['`(orientation: landscape)`', 'tela deitada'],
                ['`(prefers-color-scheme: dark)`', 'usuário prefere tema escuro'],
                ['`(prefers-reduced-motion: reduce)`', 'usuário quer menos animação'],
                ['`(hover: hover)` / `(pointer: coarse)`', 'tem mouse / toque impreciso'],
                ['`print`', 'impressão'],
              ],
              legenda:
                'Use **`rem`** nos breakpoints: eles acompanham a fonte aumentada pelo usuário.',
            },
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '.layout { display: grid; gap: 1rem; }\n\n@media (min-width: 40rem) { .layout { grid-template-columns: 1fr 1fr; } }\n@media (min-width: 64rem) { .layout { grid-template-columns: 16rem 1fr 1fr; } }',
              legenda: 'Camadas crescentes: cada consulta só acrescenta.',
            },
          ],
        },
        {
          titulo: 'Escolhendo breakpoints',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Comece em 320px',
                  texto: 'A menor tela comum; o conteúdo deve caber sem rolagem horizontal.',
                },
                {
                  titulo: 'Aumente a largura devagar',
                  texto: 'Observe onde o texto fica com linhas longas demais ou o espaço sobra.',
                },
                {
                  titulo: 'Crie o breakpoint nesse ponto',
                  texto: 'Escolhido pelo conteúdo, não por um aparelho.',
                },
                {
                  titulo: 'Repita até a tela grande',
                  texto: 'Limite a largura do conteúdo (`max-width`); não estique tudo.',
                },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Valores comuns (40, 48, 64, 80rem) servem como ponto de partida, mas o que vale é onde **o seu** layout pede ajuda.',
            },
          ],
        },
        {
          titulo: 'Imagens responsivas',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'html',
              fonte:
                '<img\n  src="capa-800.jpg"\n  srcset="capa-400.jpg 400w, capa-800.jpg 800w, capa-1600.jpg 1600w"\n  sizes="(min-width: 60rem) 50vw, 100vw"\n  alt="Equipe reunida na sala de TI"\n  width="800" height="450" loading="lazy" decoding="async" />\n\n<picture>\n  <source type="image/avif" srcset="capa.avif" />\n  <source type="image/webp" srcset="capa.webp" />\n  <img src="capa.jpg" alt="Equipe reunida na sala de TI" width="800" height="450" />\n</picture>',
              legenda:
                '`srcset` entrega o tamanho certo; `picture` oferece formatos modernos com reserva.',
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
          titulo: 'Tipografia e espaçamento fluidos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                ':root {\n  --pad: clamp(1rem, 4vw, 3rem);\n  --fs-titulo: clamp(1.75rem, 1.25rem + 2vw, 3rem);\n}\n.secao { padding-block: var(--pad); }\nh1 { font-size: var(--fs-titulo); }',
              legenda: '`clamp()` elimina vários breakpoints só de tamanho.',
            },
          ],
        },
        {
          titulo: 'Preferências do usuário',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '@media (prefers-reduced-motion: reduce) {\n  * { animation: none !important; transition: none !important; scroll-behavior: auto !important; }\n}\n\n@media (prefers-color-scheme: dark) {\n  :root { --fundo: #0b1220; --texto: #e5e7eb; }\n}',
              legenda: 'Respeitar essas escolhas é acessibilidade e conforto.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Em um app com **botões A+ e A−** de tamanho de letra, tudo em `rem` acompanha automaticamente a escolha. É mais um motivo para evitar `px` em fontes e espaçamentos.',
            },
          ],
        },
        {
          titulo: 'Como testar',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Ferramenta', 'Para quê'],
              linhas: [
                ['modo responsivo do F12', 'larguras, orientação e toque simulados'],
                ['redimensionar a janela devagar', 'achar o ponto em que quebra'],
                ['celular real', 'toque, teclado virtual, desempenho de verdade'],
                ['Lighthouse (mobile)', 'desempenho, acessibilidade e boas práticas'],
                ['limitador de rede (3G lento)', 'ver a experiência com conexão fraca'],
              ],
              legenda:
                'O emulador não substitui um aparelho real: dedos grandes, sol na tela e rede instável só aparecem no mundo real.',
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
                '**Esquecer a meta viewport.** Tudo parece "diminuído" e as media queries não casam.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Desabilitar o zoom** (`user-scalable=no`). Impede quem precisa ampliar; é falha de acessibilidade.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Alvos de toque pequenos.** Mínimo recomendado: 44 por 44 pixels, com espaço entre eles.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Rolagem horizontal.** Normalmente é uma imagem, tabela ou palavra longa sem restrição. Procure o elemento que ultrapassa.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Imagem gigante em celular.** Uma foto de 4000px servida a todos desperdiça dados e deixa a página lenta. Use `srcset`, compressão e formatos modernos.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em projetos reais, o design responsivo se torna uma conversa entre design, desenvolvimento e produto: quais telas importam mais, qual a conexão média dos usuários, quais ações precisam estar sempre ao alcance do polegar. Muitas equipes acompanham os acessos por largura de tela e ajustam as prioridades conforme os dados. Também é prática comum definir um orçamento de desempenho, por exemplo limitar o peso das imagens da página inicial, para que a versão mobile continue rápida mesmo com novos conteúdos.',
            },
          ],
        },
        {
          titulo: 'Por dentro: viewport e pixels de CSS',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Os celulares usam um **viewport virtual**. Sem a meta `viewport`, o navegador finge que a tela tem cerca de 980px e depois reduz tudo para caber. Com `width=device-width`, a largura em **pixels de CSS** passa a ser a real do aparelho (por exemplo, 390px), mesmo que a tela tenha mais pixels físicos. Por isso, um celular com tela de 1170 pixels reais aparece para o CSS como 390px de largura: é essa a medida que as media queries enxergam.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Teste em 320px, 768px e 1280px, no mínimo.',
                'Reserve espaço para imagens com `width` e `height` e evite saltos de layout.',
                'Respeite `prefers-reduced-motion` e `prefers-color-scheme`.',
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
                ['Mobile-first', '`min-width` crescente'],
                ['Breakpoints', 'pelo conteúdo, em `rem`'],
                ['`srcset` e `sizes`', 'imagem do tamanho certo'],
                ['`picture`', 'formatos modernos com reserva'],
                ['`clamp()`', 'tamanhos fluidos'],
                ['Preferências', 'movimento reduzido, tema escuro'],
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
                  'O que significa mobile-first?',
                  'escrever o CSS base para o celular e ampliar com `min-width`',
                ],
                [
                  'Por que usar `rem` em media queries?',
                  'acompanham o tamanho de fonte do usuário',
                ],
                ['Para que serve o `srcset`?', 'o navegador escolhe a imagem de tamanho adequado'],
                ['Por que não bloquear o zoom?', 'prejudica quem precisa ampliar'],
                ['Qual o tamanho mínimo de alvo de toque?', 'cerca de 44 por 44 pixels'],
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
                'Próxima aula: **CSS: variáveis, temas e modo escuro**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
