import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'claude.m03.a01',
  resumo:
    'Direção visual com o Claude: briefing visual, sensação, referências em palavras, paleta, tipografia, formas, movimento, tokens de design, variáveis CSS, identidade própria, evitar o visual genérico, estilo de assinatura, consistência, iteração.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Por que o resultado sai genérico',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando você pede "uma tela bonita", o Claude escolhe o **caminho mais provável**, e o resultado se parece com **milhares de outros**: cantos arredondados, degradê roxo, cartões brancos com sombra. Para ter **identidade própria**, você precisa dar **direção**, do mesmo jeito que faria com um designer: um **briefing visual**. A diferença entre "genérico" e "com cara própria" quase nunca está na tecnologia, e sim **nas decisões que você toma e registra**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pedir "uma tela bonita" é dizer ao **cozinheiro** "faça algo gostoso". Ele fará o prato mais comum. Se você diz "**comida de boteco mineiro, muito tempero, prato fundo, pouca sofisticação**", o resultado ganha personalidade. Quem define o **sabor** é você, quem faz a **execução** é ele.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Pergunta do briefing', 'O que responde', 'Exemplo'],
              linhas: [
                [
                  'Sensação',
                  'como a pessoa deve se sentir',
                  'calma e de confiança; ou urgente e energética',
                ],
                [
                  'Referências em palavras',
                  'o estilo, sem copiar marcas',
                  '"painel de cabine de avião", "revista impressa", "papel e tinta"',
                ],
                [
                  'Paleta',
                  '1 principal, 1 de apoio, neutros, o que evitar',
                  'azul-petróleo + âmbar; evitar roxo-degradê',
                ],
                [
                  'Tipografia',
                  'uma família para títulos, outra para texto',
                  'título largo e pesado; texto neutro',
                ],
                ['Formas', 'cantos, linhas, sombras', 'cantos retos, linhas de 2 px, sem sombra'],
                ['Movimento', 'ritmo e energia', 'seco e rápido; ou lento e suave'],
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
          titulo: 'Tokens de design',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O segredo é transformar as decisões em **tokens de design**: **variáveis nomeadas** (`--cor-principal`, `--raio`, `--duracao`) que o sistema inteiro usa. Em vez de repetir "#0F4C5C" em 200 lugares, você usa `var(--cor-principal)`. Assim, **mudar a identidade** é mudar alguns valores, e o Claude **mantém a consistência**, pois todos os pedidos passam a citar os mesmos tokens.',
            },
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '/* tokens.css: a "constituição visual" do sistema (exemplo) */\n:root {\n  /* cor */\n  --cor-fundo:      #0e1a1f;\n  --cor-superficie: #16272e;\n  --cor-texto:      #e8f1f2;\n  --cor-principal:  #f2b134;   /* âmbar: destaque */\n  --cor-apoio:      #3fa7a0;   /* verde-azulado */\n\n  /* forma */\n  --raio:   2px;               /* cantos quase retos */\n  --linha:  2px;\n\n  /* tipografia */\n  --fonte-titulo: "Fonte Larga", system-ui, sans-serif;\n  --fonte-texto:  system-ui, sans-serif;\n  --titulo: clamp(1.8rem, 4vw, 3rem);\n\n  /* movimento */\n  --duracao-curta: 150ms;\n  --duracao-media: 250ms;\n  --curva-entrada: cubic-bezier(0.2, 0.8, 0.2, 1);\n}\n\n.cartao {\n  background: var(--cor-superficie);\n  color: var(--cor-texto);\n  border: var(--linha) solid var(--cor-apoio);\n  border-radius: var(--raio);\n}',
              legenda:
                'Os valores são de exemplo. Os **papéis** (fundo, superfície, texto, principal, apoio) importam mais que as cores em si. Peça ao Claude: "**use apenas os tokens de `tokens.css`; se faltar um, proponha um novo**".',
            },
          ],
        },
        {
          titulo: 'O efeito de assinatura',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma identidade forte costuma ter **uma marca registrada** visual, o **efeito de assinatura**: o que só o seu sistema tem (uma linha que "respira", um cursor em forma de mira, números sempre em fonte de máquina de escrever). **O resto é discreto** e a serve. Muitos efeitos competindo viram ruído.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Decisão', 'Efeito na identidade'],
              linhas: [
                ['Uma cor de destaque usada pouco', 'a atenção vai para o que importa'],
                ['Uma fonte de título com personalidade', 'reconhecimento imediato'],
                [
                  'Uma forma recorrente (corte diagonal, cantos retos, círculos)',
                  'assinatura visual',
                ],
                ['Um movimento característico (entrada seca, quique)', '"jeito" do sistema'],
                ['Nada decorativo sem função', 'clareza e desempenho'],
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
          titulo: 'Um briefing visual completo (exemplo)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Crie a tela inicial de um painel de chamados de TI (dados fictícios).\n\nSENSAÇÃO: calma sob controle, como uma sala de monitoramento à noite.\nREFERÊNCIA (em palavras): painel de cabine de avião; instrumentos, números grandes, pouca decoração.\nPALETA: fundo azul-petróleo escuro (#0e1a1f), superfícies um tom acima, destaque em âmbar\n        (#f2b134) só em alertas e no número principal, apoio verde-azulado. Evite roxo e degradês.\nTIPOGRAFIA: títulos em fonte larga e pesada; números e códigos em monoespaçada; texto em sans neutra.\nFORMAS: cantos quase retos (2px), linhas finas de 2px, sem sombras; use bordas para separar.\nMOVIMENTO: seco e rápido (150 a 250 ms); os números "contam" até o valor ao entrar.\nASSINATURA: uma linha fina de âmbar que "respira" sob o título principal.\nRESTRIÇÕES: use apenas os tokens de tokens.css; contraste mínimo 4.5:1 no texto; respeite prefers-reduced-motion.\nEVITAR: cartões brancos com sombra, ícones genéricos coloridos, animação em tudo.\n\nEntregue: HTML e CSS em um arquivo, sem bibliotecas externas.',
              legenda:
                'Repare que o pedido diz **o que fazer** e **o que evitar**, e cita **tokens**, **acessibilidade** e **formato de entrega**. Exemplo sintético.',
            },
          ],
        },
        {
          titulo: 'Roteiro para criar uma identidade com o Claude',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Escreva as seis respostas do briefing',
                  texto: 'Sensação, referência em palavras, paleta, tipografia, formas, movimento.',
                },
                {
                  titulo: 'Peça os tokens primeiro',
                  texto: 'Um arquivo de variáveis, antes de qualquer tela.',
                },
                { titulo: 'Revise os tokens', texto: 'Contraste, coerência, papéis das cores.' },
                { titulo: 'Peça uma tela-modelo', texto: 'Usando só os tokens.' },
                {
                  titulo: 'Ajuste em rodadas curtas',
                  texto: 'Uma decisão por vez: "reduza o destaque", "engrosse a linha".',
                },
                {
                  titulo: 'Fixe as decisões',
                  texto: 'Guarde o briefing e os tokens (no projeto ou no `CLAUDE.md`).',
                },
                {
                  titulo: 'Reaproveite em todas as telas',
                  texto: 'Cite sempre "siga a identidade e os tokens do projeto".',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Gerando variações para comparar',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Pedido', 'Resultado esperado'],
              linhas: [
                [
                  '"Mostre 3 direções visuais diferentes para o mesmo painel: (A) cabine de avião, (B) papel e tinta, (C) neon sóbrio"',
                  'três propostas para você escolher, com tokens próprios',
                ],
                [
                  '"Mantenha a estrutura e troque só a paleta para uma mais quente"',
                  'comparação isolada de uma variável',
                ],
                [
                  '"Liste os 5 tokens que mais definem o clima e o que muda ao alterá-los"',
                  'entendimento do que controla a identidade',
                ],
              ],
              legenda:
                'Comparar **variações lado a lado** ajuda a decidir com o olho, e não na abstração.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Designers e desenvolvedores falam a mesma língua quando usam **tokens**: o design vira **dados** que o código consome. Saber **briefar** uma IA com estes elementos, e **revisar** o resultado com critério, é uma habilidade de **direção de arte aplicada**. Na prática, **quem decide o estilo continua sendo a pessoa**: a IA acelera a execução.',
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
                '**Pedir "moderno e limpo":** é o atalho para o genérico. Dê referências e restrições concretas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Copiar a marca de alguém:** peça o **estilo** descrito em palavras, não a cópia de um site, logotipo ou personagem.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Valores soltos pelo código:** cores e tempos "avulsos" quebram a identidade. Use tokens.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Efeitos demais:** sem hierarquia, nada se destaca. Escolha uma assinatura.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ignorar contraste e legibilidade** por estética.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Pedir tudo de uma vez:** refine em rodadas curtas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Mudar a direção a cada tela:** sem briefing guardado, cada conversa inventa outra identidade.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Fontes e imagens têm licenças.** Use fontes do sistema, de licença aberta ou que você possa usar, e não incorpore arquivos de terceiros sem permissão.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um time pediu telas ao Claude em várias conversas, sem tokens. Cada tela saiu com um azul levemente diferente, cantos de raios diferentes e botões com alturas distintas. Passaram a **criar um `tokens.css` e um briefing curto no projeto**, e a pedir "use só os tokens". Em poucas telas, o sistema ganhou **coerência**, e trocar o azul da marca virou **uma linha**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que tokens funcionam com IA',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um modelo de linguagem trabalha por **padrões e contexto**. Um arquivo de tokens dá um **vocabulário fechado**: em vez de inventar valores, o modelo **escolhe dentre nomes** que já existem, o que reduz a variação e facilita a revisão (você procura valores fora dos tokens). As **propriedades personalizadas do CSS** (`--nome`) também **cascateiam** e podem ser **redefinidas por contexto** (um tema escuro, uma seção especial), o que permite **modos** (claro/escuro) e **variantes** com poucas linhas. No fluxo de design, os tokens podem vir de ferramentas de design e ser exportados em formatos como JSON, e o código os consome. Mantenha **camadas**: tokens **básicos** (paleta bruta), **semânticos** (`--cor-alerta`) e de **componente** (`--botao-fundo`); trocar a paleta altera o semântico sem tocar nos componentes.',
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
                ['Briefing visual', 'sensação, referências, paleta, tipografia, formas, movimento'],
                ['Tokens', 'variáveis nomeadas para todo o sistema'],
                ['Assinatura', 'um efeito marcante; o resto discreto'],
                ['Evitar', 'cópia de marca e valores soltos'],
                ['Iteração', 'rodadas curtas, uma decisão por vez'],
                ['Guardar', 'briefing e tokens no projeto'],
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
                  'Por que "uma tela bonita" gera resultado genérico?',
                  'porque o modelo escolhe o caminho mais provável, parecido com muitos outros',
                ],
                [
                  'O que são tokens de design?',
                  'variáveis nomeadas que guardam decisões visuais usadas em todo o sistema',
                ],
                [
                  'O que é o efeito de assinatura?',
                  'um elemento visual marcante e exclusivo, com o resto discreto',
                ],
                [
                  'Como evitar copiar uma marca?',
                  'descrevendo o estilo em palavras próprias, sem pedir a cópia de marcas ou personagens',
                ],
                [
                  'Por que guardar o briefing no projeto?',
                  'para manter a identidade consistente em todas as conversas',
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
                'Próxima aula: **Animações e transições em CSS**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
