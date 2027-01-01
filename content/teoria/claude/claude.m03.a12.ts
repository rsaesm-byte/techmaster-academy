import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'claude.m03.a12',
  resumo:
    'Biblioteca de pedidos visuais: estrutura fixa de pedido, receitas por estilo, efeito e movimento, iteração, refinamento em rodadas, variações, diff de pedidos, tokens, restrições, avaliação visual, guardar receitas, como chegar a algo único.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Um pedido completo tem sempre as mesmas partes',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **pedido visual completo** reúne sempre as mesmas partes: **estilo**, **sensação**, **paleta**, **tipografia**, **efeito de assinatura**, **movimento**, **restrições** e **o que evitar**. Em vez de reescrever tudo a cada vez, **guarde seus pedidos como receitas** e troque só os detalhes. Esta aula reúne as ideias do módulo em uma **biblioteca** e em um **método de iteração**: pedir, olhar, ajustar **uma decisão por vez**, até chegar a algo **único**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Uma biblioteca de pedidos é um **caderno de receitas**: o molho base está anotado, e você só muda o tempero para cada ocasião. Ninguém cozinha bem improvisando tudo do zero todos os dias; e quem anota o que deu certo **melhora a cada prato**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Parte do pedido', 'Pergunta', 'Exemplo'],
              linhas: [
                ['Estilo', 'qual o gênero visual?', '"editorial com acento brutalista"'],
                ['Sensação', 'o que a pessoa sente?', '"confiança e calma"'],
                ['Paleta', 'quais cores e papéis?', '"petróleo + âmbar só em alertas"'],
                ['Tipografia', 'qual par e escala?', '"título largo e pesado; texto neutro"'],
                ['Assinatura', 'qual o efeito marcante?', '"linha fina que respira"'],
                ['Movimento', 'qual o ritmo?', '"seco, 150 a 250 ms"'],
                [
                  'Restrições',
                  'o que deve valer sempre?',
                  '"tokens, contraste, teclado, movimento reduzido"',
                ],
                [
                  'Evitar',
                  'o que não fazer?',
                  '"cópia de marcas, degradê roxo, efeitos sem função"',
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
          titulo: 'Receitas curtas (ponto de partida)',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Receita', 'Pedido resumido'],
              linhas: [
                [
                  'Vidro e luz',
                  '"painéis de vidro fosco sobre malha de cor azul e violeta, bordas finas claras, brilho suave, entrada de 300 ms"',
                ],
                [
                  'Neo-brutalismo',
                  '"bordas de 3 px, sombra dura, cores chapadas, fonte larga e pesada, o hover desloca 2 px"',
                ],
                [
                  'CRT retrô',
                  '"fundo quase preto, texto âmbar, fonte monoespaçada, linhas de varredura sutis, cursor piscante"',
                ],
                [
                  'Editorial',
                  '"grade de 12 colunas, títulos serifados grandes, muito espaço em branco, legendas pequenas"',
                ],
                [
                  'Dark neon',
                  '"fundo escuro azulado, brilhos ciano e magenta, números monoespaçados, movimento seco"',
                ],
                [
                  'Handmade',
                  '"traços irregulares, texturas de papel, carimbos e recortes, cores de tinta"',
                ],
                [
                  'Minimalismo cálido',
                  '"tons de areia, poucos elementos, linhas finas, muito espaço, movimento lento e suave"',
                ],
              ],
              legenda:
                'São **pontos de partida**: adapte cores, números e clima ao **seu** projeto e **não peça a cópia de marcas**.',
            },
          ],
        },
        {
          titulo: 'Efeitos e movimentos em uma linha',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Quero...', 'Peça assim'],
              linhas: [
                [
                  'Entrada suave de itens',
                  '"fade + subida de 8 px em 250 ms, ease-out, cascata de 35 ms (máximo 400 ms)"',
                ],
                [
                  'Botão com peso',
                  '"afunda 1 px ao clicar em 120 ms; mesmo efeito no foco do teclado"',
                ],
                [
                  'Fundo vivo',
                  '"malha de cor com 3 manchas que se movem lentamente (20 s), pausa em movimento reduzido"',
                ],
                ['Cartão inclinado', '"tilt de até 8°, só com mouse, volta ao normal em 150 ms"'],
                [
                  'Números que contam',
                  '"conta de 0 até o valor em 800 ms, ease-out, ao entrar na tela"',
                ],
                [
                  'Rolagem que conta história',
                  '"5 seções; revelação ao entrar; linha do tempo fixa; tudo visível sem JS"',
                ],
                [
                  'Carregamento elegante',
                  '"skeleton no formato da lista, brilho de 1,4 s, sem spinner"',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Um gabarito reutilizável',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                '[RECEITA: nome] ______________________________\n\nOBJETIVO: o que cria e para quem.\nESTILO: (dominante) ___  + acento: ___\nSENSAÇÃO: ___\nPALETA (com papéis): principal ___ | apoio ___ | neutros ___ | destaque (uso raro) ___\nTIPOGRAFIA: título ___ | texto ___ | escala: clamp(___)\nFORMAS: cantos ___ | linhas ___ | sombras ___\nASSINATURA: ___   (um só)\nMOVIMENTO: entrada ___ | feedback ___ | carregamento ___ | cascata ___\nRESTRIÇÕES: usar apenas tokens; contraste >= 4.5:1; foco visível; teclado; prefers-reduced-motion;\n            desempenho: só transform/opacity; pausar fora da tela; plano B.\nEVITAR: cópia de marcas/personagens; valores soltos; efeito sem função; ___\nENTREGA: arquivos, comentários, como testar.',
              legenda:
                'Copie, preencha e guarde cada **receita** que funcionar (no projeto, no `CLAUDE.md` ou em um arquivo de notas). O mesmo gabarito serve a **qualquer** tela.',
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
          titulo: 'O método de iteração',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Comece com o pedido completo',
                  texto: 'Use o gabarito; não peça em partes desconexas.',
                },
                {
                  titulo: 'Olhe o resultado com critério',
                  texto: 'Identidade? Legibilidade? Teclado? Movimento? Desempenho?',
                },
                {
                  titulo: 'Ajuste uma decisão por vez',
                  texto: '"Reduza o destaque do âmbar", "engrosse a linha", "encurte a cascata".',
                },
                {
                  titulo: 'Use números nos ajustes',
                  texto: '"de 250 ms para 180 ms", "de 16 px para 12 px".',
                },
                {
                  titulo: 'Peça 2 ou 3 variações quando estiver em dúvida',
                  texto: 'Compare lado a lado, com o mesmo conteúdo.',
                },
                {
                  titulo: 'Registre a decisão',
                  texto: 'O que mudou e por quê; atualize tokens e receita.',
                },
                {
                  titulo: 'Repita até o "único"',
                  texto: 'A originalidade nasce do acúmulo de decisões suas.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Bons e maus ajustes',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Ajuste fraco', 'Ajuste forte'],
              linhas: [
                [
                  '"deixe mais bonito"',
                  '"aumente o contraste do texto secundário para 4.5:1 e reduza o brilho da borda"',
                ],
                [
                  '"mais moderno"',
                  '"troque a fonte do título por uma mais larga e diminua a altura de linha para 1.05"',
                ],
                [
                  '"mais animado"',
                  '"acrescente cascata de 35 ms nos itens da lista, no máximo 400 ms no total"',
                ],
                [
                  '"está pesado"',
                  '"remova o desfoque dos cartões, mantenha só no cabeçalho, e reduza as partículas de 200 para 80"',
                ],
                [
                  '"faça outro"',
                  '"mostre 3 variações só da paleta, mantendo o layout e os tokens de forma"',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Quanto **mais concreto** o ajuste (o que, quanto e por quê), **menos voltas** de correção.',
            },
          ],
        },
        {
          titulo: 'Organizando a biblioteca',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'biblioteca-visual/\n├── README.md                ← como usar o gabarito e quando cada receita serve\n├── gabarito-pedido.md       ← o modelo em branco\n├── tokens/\n│   ├── tokens-base.css      ← cores, formas, tipografia\n│   └── tokens-movimento.css ← durações, curvas, distâncias\n├── receitas/\n│   ├── vidro-e-luz.md\n│   ├── neo-brutalismo.md\n│   ├── crt-retro.md\n│   └── editorial.md\n├── componentes/             ← botões, cartões, formulários já aprovados\n└── checklist-qualidade.md   ← acessibilidade, desempenho, consistência, propósito',
              legenda:
                'Uma pasta assim serve como **contexto de projeto** (no aplicativo ou no Claude Code): cada pedido novo já nasce **alinhado** à identidade. Estrutura sugerida; adapte ao seu fluxo.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Equipes criam **bibliotecas de receitas e sistemas de design** para trabalhar mais rápido **sem perder a identidade**. Quem sabe **briefar, revisar e iterar** com IA, guardando o que aprende, tem produtividade e consistência muito acima de quem "pede do zero" a cada vez. Isso vale para **sites, apps, apresentações e jogos**.',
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
              texto: '**Recomeçar do zero a cada pedido:** perde a identidade e o tempo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Mudar dez coisas por rodada:** você não sabe qual ajuste melhorou ou piorou.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Aceitar a primeira versão** sem revisão de qualidade.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ajustes vagos:** "mais bonito" não orienta ninguém.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Receitas copiadas sem adaptar:** o resultado fica parecido com o de todo mundo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Acumular efeitos** a cada ajuste: o sistema engorda e perde o foco.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Pedir a cópia de uma marca ou personagem:** descreva o estilo com suas próprias palavras.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**A originalidade é sua responsabilidade.** A IA acelera a execução, mas **a direção, o gosto e o "não"** vêm de você: diga o que remover, não só o que adicionar.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um estudante fazia um site de portfólio e pedia "refaça mais bonito" a cada rodada; o resultado mudava totalmente toda vez. Ele passou a escrever o **gabarito**, a fixar **tokens** e a pedir **um ajuste por rodada**, anotando o que mudava. Em poucas rodadas, o site ganhou **identidade reconhecível**, e ele ficou com uma **receita reutilizável** para o próximo projeto. A diferença foi **método**, e não sorte.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que a iteração converge',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada pedido **reduz o espaço de possibilidades**: o gabarito elimina os caminhos genéricos, os tokens eliminam valores soltos, e cada ajuste numérico elimina ambiguidades. Isso **aproxima** o resultado do que você imagina. Em termos de engenharia, a biblioteca funciona como **"contexto versionado"**: você pode **comparar versões** (o que mudou entre a receita v1 e v2), **reverter** (voltar a uma receita anterior) e **compartilhar** (o time inteiro usa as mesmas). Por isso vale guardá-la em um **repositório Git**. Quando trabalhar com **agentes de código**, inclua no `CLAUDE.md` as regras permanentes (usar tokens, respeitar movimento reduzido, rodar a verificação) e mantenha as **receitas** como arquivos que o agente **lê sob demanda**. Por fim, lembre que as **tendências e os recursos de navegador mudam**: reveja a biblioteca periodicamente, confira o **suporte** das APIs na documentação e acompanhe a aba **Atualizações** deste curso.',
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
                  'Pedido completo',
                  'estilo, sensação, paleta, tipografia, assinatura, movimento, restrições, evitar',
                ],
                ['Receitas', 'pontos de partida para adaptar'],
                ['Iteração', 'um ajuste por vez, com números'],
                ['Variações', '2 ou 3 para comparar'],
                ['Biblioteca', 'gabarito, tokens, receitas, checklist'],
                ['Responsabilidade', 'direção e gosto são seus'],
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
                  'Quais as partes de um pedido visual completo?',
                  'estilo, sensação, paleta, tipografia, efeito de assinatura, movimento, restrições e o que evitar',
                ],
                [
                  'Por que ajustar uma decisão por vez?',
                  'para saber qual mudança melhorou ou piorou o resultado',
                ],
                ['O que torna um ajuste forte?', 'ser concreto: o que mudar, quanto e por quê'],
                [
                  'Para que serve guardar receitas e tokens?',
                  'para manter a identidade e reaproveitar o que funcionou',
                ],
                [
                  'De quem é a direção criativa ao usar IA?',
                  'de quem pede e revisa: a IA acelera a execução',
                ],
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
                'Você concluiu a teoria de **Claude: do primeiro uso aos agentes**, dos modelos e prompts à API, aos agentes, à qualidade e ao visual com identidade própria.',
                'Pratique montando sua biblioteca: um gabarito de pedido, um arquivo de tokens e duas receitas testadas, guardadas em um repositório.',
                'Fique de olho na aba **Atualizações**: o conteúdo do Claude muda com frequência.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
