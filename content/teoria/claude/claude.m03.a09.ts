import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'claude.m03.a09',
  resumo:
    'Layouts e estilos com personalidade: bento grid, neo-brutalismo, vidro e luz, retrô-futurista CRT, editorial, minimalismo cálido, maximalismo, handmade, dark neon, CSS Grid, flexbox, como descrever estilos sem copiar marcas, responsividade.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Um repertório de estilos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Conhecer um **repertório de estilos** ajuda a **nomear o que você quer** e a **combinar** referências de um jeito próprio. Os estilos citados em tendências de 2026 incluem: **bento grid**, **neo-brutalismo**, **vidro e luz**, **retrô-futurista/CRT**, **editorial**, **minimalismo cálido**, **maximalismo**, **feito à mão** e **dark neon**. Descreva-os **sempre em palavras suas**, sem pedir a cópia de uma marca, um site ou um personagem.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Estilos são como **gêneros musicais**: conhecer rock, samba, jazz e eletrônica ajuda você a **descrever o que quer ouvir** ("um samba com guitarra distorcida"). Mas ninguém pede "toque **exatamente** a música de fulano": você pede o **gênero e o clima**, e cria algo seu.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Estilo', 'Características', 'Em uma linha para o pedido'],
              linhas: [
                [
                  'Bento grid',
                  'blocos de tamanhos variados, cantos arredondados, um assunto por bloco',
                  '"grade de blocos desiguais, cada um com uma única informação"',
                ],
                [
                  'Neo-brutalismo',
                  'bordas grossas pretas, sombras duras, cores chapadas, tipografia pesada',
                  '"bordas de 3 px, sombra dura deslocada, cores chapadas, fonte larga"',
                ],
                [
                  'Vidro e luz',
                  'painéis translúcidos, desfoque, brilho',
                  '"painéis de vidro fosco sobre malha de cor, bordas finas claras"',
                ],
                [
                  'Retrô-futurista / CRT',
                  'linhas de varredura, fósforo verde ou âmbar, monoespaçada',
                  '"fundo quase preto, texto âmbar, linhas de varredura sutis"',
                ],
                [
                  'Editorial',
                  'grade de revista, serifas elegantes, muito espaço em branco',
                  '"12 colunas, títulos serifados grandes, legendas pequenas"',
                ],
                [
                  'Minimalismo cálido',
                  'poucas cores, espaço generoso, detalhes finos',
                  '"poucos elementos, tons de areia, linhas finas"',
                ],
                [
                  'Maximalismo',
                  'cores fortes, camadas, texturas, sobreposição',
                  '"camadas sobrepostas, cores saturadas, texturas de papel"',
                ],
                [
                  'Feito à mão',
                  'traços irregulares, ilustrações, recortes, carimbos',
                  '"contornos irregulares, texturas de papel, carimbos"',
                ],
                [
                  'Dark neon',
                  'fundo escuro com brilhos coloridos',
                  '"fundo azulado, brilhos ciano e magenta, números monoespaçados"',
                ],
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
          titulo: 'Bento grid com CSS Grid',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '.bento {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  grid-auto-rows: minmax(120px, auto);\n  gap: 14px;\n}\n.bento > * { background: var(--superficie); border-radius: 16px; padding: 18px; }\n.bento .destaque { grid-column: span 2; grid-row: span 2; }\n.bento .largo    { grid-column: span 2; }\n\n@media (max-width: 720px) {\n  .bento { grid-template-columns: 1fr 1fr; }\n  .bento .destaque { grid-column: span 2; grid-row: span 1; }\n}\n@media (max-width: 460px) {\n  .bento { grid-template-columns: 1fr; }\n  .bento .largo, .bento .destaque { grid-column: span 1; }\n}',
              legenda:
                'O **CSS Grid** posiciona em **duas dimensões**. O bento funciona quando **cada bloco conta uma coisa** e a grade **se reorganiza** em telas menores. Exemplo ilustrativo.',
            },
          ],
        },
        {
          titulo: 'Neo-brutalismo e CRT',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '/* Neo-brutalismo */\n.nb-cartao {\n  background: #ffd84a;                      /* cor chapada */\n  border: 3px solid #111;\n  box-shadow: 6px 6px 0 #111;               /* sombra dura: sem desfoque */\n  font-family: system-ui, sans-serif; font-weight: 800;\n  transition: transform 120ms, box-shadow 120ms;\n}\n.nb-cartao:hover { transform: translate(2px, 2px); box-shadow: 4px 4px 0 #111; }\n\n/* Retrô CRT */\n.crt {\n  background: #0a0f0a; color: #ffb000;      /* âmbar sobre quase preto */\n  font-family: ui-monospace, "Courier New", monospace;\n  text-shadow: 0 0 6px rgba(255, 176, 0, 0.5);\n  background-image: repeating-linear-gradient(0deg, rgba(0,0,0,0.25) 0 1px, transparent 1px 3px);   /* linhas de varredura */\n}',
              legenda:
                'O estilo mora em **poucas regras coerentes**: bordas, sombra e cor chapada (neo-brutalismo); cor de fósforo, fonte monoespaçada e varredura (CRT). Exemplo ilustrativo; confira o contraste do âmbar no fundo.',
            },
          ],
        },
        {
          titulo: 'Layouts úteis',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Layout', 'Quando usar', 'Ferramenta'],
              linhas: [
                ['Grade editorial', 'textos longos e imagens', 'Grid de 12 colunas'],
                ['Barra lateral + conteúdo', 'painéis e documentação', 'Grid `240px 1fr`'],
                ['Cartões fluidos', 'catálogos', '`repeat(auto-fill, minmax(220px, 1fr))`'],
                ['Coluna única centrada', 'leitura', '`max-width: 65ch; margin-inline: auto`'],
                [
                  'Sobreposição e camadas',
                  'maximalismo, destaques',
                  '`position`, `z-index`, Grid com áreas sobrepostas',
                ],
                ['Alinhamento de linha', 'barras e cabeçalhos', 'Flexbox'],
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
          titulo: 'Misturando estilos com critério',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Estilos **combinam** melhor quando você define **um dominante** e **um ou dois acentos**. Exemplo: **editorial** (grade e tipografia) com **toques de neo-brutalismo** (uma borda grossa e uma sombra dura nos botões). Evite misturar **três estilos fortes** na mesma tela: eles brigam.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Mistura', 'Resultado provável'],
              linhas: [
                ['Editorial + brutalismo nos botões', 'sério com personalidade'],
                ['Vidro + CRT', 'confuso: dois "materiais" concorrentes'],
                ['Minimalismo + neon em um único elemento', 'sóbrio com uma assinatura'],
                ['Bento + qualquer estilo de cor', 'funciona: o bento é estrutura, não "pele"'],
              ],
            },
          ],
        },
        {
          titulo: 'Roteiro para escolher e pedir um estilo',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina o público e o uso',
                  texto:
                    'Um painel de dados pede clareza; uma página de evento aceita mais ousadia.',
                },
                { titulo: 'Escolha um estilo dominante', texto: 'E no máximo um acento de outro.' },
                {
                  titulo: 'Descreva em palavras suas',
                  texto: 'Cores, formas, tipografia e movimento.',
                },
                {
                  titulo: 'Defina o que evitar',
                  texto: '"Sem degradês roxos, sem sombras suaves, sem ícones genéricos."',
                },
                { titulo: 'Peça os tokens do estilo', texto: 'Antes das telas.' },
                { titulo: 'Exija responsividade', texto: 'Mostre em celular, tablet e desktop.' },
                {
                  titulo: 'Revise acessibilidade e desempenho',
                  texto: 'Passo obrigatório em estilos ousados.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Exemplo de pedido',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Crie uma página de agenda de evento (HTML e CSS) em estilo NEO-BRUTALISTA, dados fictícios:\n\n- Cores chapadas: amarelo #ffd84a, azul #3b5bff, rosa #ff7ab8, papel #f6f1e7; texto #111.\n- Bordas de 3px pretas; sombra dura de 6px; cantos retos; fonte larga e pesada em títulos.\n- Layout: bento de 4 colunas (1 bloco grande com o palestrante, 2 largos, 3 pequenos).\n- Hover nos cartões: deslocam 2px e a sombra encolhe 2px (120ms). Mesmo efeito no foco do teclado.\n- Responsivo: 2 colunas abaixo de 720px e 1 abaixo de 460px.\n- Contraste mínimo de 4.5:1 no texto; teste o texto sobre o amarelo, o azul e o rosa.\n- Não copie a identidade de nenhuma marca. Sem bibliotecas externas.',
              legenda:
                'Cores e regras **explícitas** reduzem a adivinhação, e o pedido exige **responsividade e contraste**. Exemplo sintético.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em projetos reais, o estilo nasce do **público, da marca e do uso**. A habilidade valorizada é **traduzir um clima em decisões concretas** (cores, grade, bordas, tipografia, movimento) e **justificá-las**. Isso torna a **conversa com a IA**, com clientes e com a equipe muito mais produtiva.',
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
                '**Pedir para copiar um site, marca ou personagem:** descreva o estilo em palavras próprias.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Misturar estilos fortes demais:** a tela fica confusa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Estilo acima da usabilidade:** o brutalismo não é licença para ilegibilidade.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Layout só para desktop:** bentos quebram se não forem responsivos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Contraste ignorado** em cores chapadas vibrantes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Retrô demais:** efeitos de CRT que cansam a vista (tremores, brilho excessivo).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Decoração sem função** no estilo maximalista.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Tendências envelhecem.** Escolha o estilo pela **sua necessidade**, e guarde as decisões em tokens para poder **mudar depois** sem refazer tudo.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um time pediu "um estilo retrô de terminal" para um painel de monitoramento. A primeira versão tinha texto verde com brilho forte, **efeito de tremor** e linhas de varredura intensas: bonito na captura, **cansativo** após 10 minutos. Ajustaram: **âmbar mais suave**, varredura quase invisível, **sem tremor** e opção de **desligar efeitos**. O estilo permaneceu, e o uso diário ficou confortável.',
            },
          ],
        },
        {
          titulo: 'Por dentro: Grid, Flexbox e responsividade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **Flexbox** organiza itens em **uma dimensão** (linha ou coluna), e o **Grid** em **duas**; eles se combinam (grid para o esqueleto, flex dentro dos blocos). Funções como `minmax()`, `auto-fit/auto-fill`, `clamp()` e **container queries** (`@container`, confira o suporte) permitem layouts que respondem ao **espaço disponível**, e não só à largura da janela. As **áreas nomeadas** (`grid-template-areas`) deixam o layout legível. Para **sobreposição**, colocar vários itens na mesma célula do grid evita posicionamento absoluto frágil. Em **desempenho**, layouts com muitas camadas, sombras e filtros exigem mais da pintura; meça. Em **acessibilidade**, a **ordem visual** deve acompanhar a **ordem do código** (não reposicione com `order` ou grid de um jeito que confunda o teclado e os leitores de tela). Quanto aos estilos, eles são **linguagens visuais** que se repetem, e a originalidade vem da **combinação e da consistência**, não de uma técnica secreta.',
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
                [
                  'Estilos',
                  'bento, neo-brutalismo, vidro, CRT, editorial, minimalismo, maximalismo, handmade, neon',
                ],
                ['Descrição', 'em palavras suas, sem marcas'],
                ['Mistura', 'um dominante e um acento'],
                ['Bento', 'Grid responsivo; um assunto por bloco'],
                ['Acessibilidade', 'contraste e teclado em qualquer estilo'],
                ['Tokens', 'guardar o estilo para poder mudar'],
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
                  'Como pedir um estilo sem copiar uma marca?',
                  'descrevendo cores, formas, tipografia e clima em palavras próprias',
                ],
                [
                  'Por que definir um estilo dominante?',
                  'porque estilos fortes misturados demais brigam e confundem a tela',
                ],
                [
                  'O que é um bento grid?',
                  'uma grade de blocos de tamanhos variados, cada um com uma informação',
                ],
                [
                  'O que caracteriza o neo-brutalismo?',
                  'bordas grossas, sombras duras, cores chapadas e tipografia pesada',
                ],
                [
                  'Por que o layout precisa ser responsivo?',
                  'porque a tela se reorganiza em aparelhos menores, e o bento quebraria sem isso',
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
                'Próxima aula: **Interação e rolagem**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
