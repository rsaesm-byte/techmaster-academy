import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'claude.m03.a08',
  resumo:
    'Cor, gradientes, modo escuro e atmosfera: HSL, matiz, saturação, luminosidade, paleta com papéis, tons, gradientes lineares radiais cônicos, malhas de cor, modo claro e escuro, prefers-color-scheme, grão, vinheta, contraste, daltonismo, como pedir ao Claude.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'A cor cria o clima',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **cor** cria a **atmosfera** de um sistema: uma paleta azul-petróleo com âmbar lembra uma sala de controle; tons terrosos lembram um café. Para dominar, pense em **HSL**: **matiz** (a cor em si, de 0° a 360°), **saturação** (intensidade) e **luminosidade** (claro ou escuro). Uma paleta boa nasce de **um matiz principal** e **variações de luminosidade**, com **papéis** definidos: principal, apoio, neutros e os estados (sucesso, alerta, erro), cada um com **5 a 9 tons**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em **cozinhar com um ingrediente-base**: você escolhe o sabor principal (o matiz) e o prepara em várias intensidades (tons claros e escuros). Os neutros são o **arroz e o pão** que acompanham, e as cores de estado são os **temperos de alerta** (pimenta = erro, ervas = sucesso), usados só quando precisa.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Papel', 'Função', 'Uso'],
              linhas: [
                ['Principal', 'identidade, ações primárias', 'botões, destaques, links'],
                ['Apoio', 'complementa e cria contraste de caráter', 'gráficos, detalhes'],
                ['Neutros', 'fundos, superfícies, textos, bordas', 'a maior parte da tela'],
                ['Sucesso / Alerta / Erro', 'estados do sistema', 'avisos e validações'],
                ['Superfície e elevação', 'camadas de profundidade', 'cartões, menus, diálogos'],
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
          titulo: 'Paleta em HSL com papéis',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                ':root {\n  /* matiz principal: 190 (azul-petróleo). Mude só o H e toda a identidade gira */\n  --h: 190;\n  --cor-principal-100: hsl(var(--h) 45% 92%);\n  --cor-principal-300: hsl(var(--h) 45% 72%);\n  --cor-principal-500: hsl(var(--h) 55% 42%);\n  --cor-principal-700: hsl(var(--h) 60% 26%);\n  --cor-principal-900: hsl(var(--h) 55% 12%);\n\n  --cor-destaque: hsl(40 90% 58%);       /* âmbar: usar pouco */\n  --cor-sucesso:  hsl(145 55% 40%);\n  --cor-alerta:   hsl(38 95% 50%);\n  --cor-erro:     hsl(5 75% 50%);\n}',
              legenda:
                'Em HSL, **variar só a luminosidade** gera tons consistentes. Trocar `--h` gira a paleta inteira. Ainda assim, **confira o contraste** real de cada par texto/fundo: HSL não garante legibilidade. Exemplo ilustrativo.',
            },
          ],
        },
        {
          titulo: 'Gradientes e malhas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'CSS', 'Bom para'],
              linhas: [
                ['Linear', '`linear-gradient(90deg, a, b)`', 'fundos e botões'],
                [
                  'Radial',
                  '`radial-gradient(circle at 30% 20%, a, transparent)`',
                  'manchas de luz, brilho',
                ],
                [
                  'Cônico',
                  '`conic-gradient(from 0deg, a, b, a)`',
                  'gráficos circulares, efeitos de "radar"',
                ],
                ['Malha (mesh)', 'vários radiais sobrepostos e desfocados', 'fundos atmosféricos'],
                ['Repetido', '`repeating-linear-gradient(...)`', 'listras, texturas'],
              ],
              legenda:
                'Gradientes com **transparência** sobre um fundo sólido são a base das "malhas". Para evitar faixas visíveis, use **tons próximos** e um pouco de **grão**.',
            },
          ],
        },
        {
          titulo: 'Modo escuro premium e claro',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                ':root {\n  color-scheme: light dark;              /* avisa ao navegador que a página tem os dois modos */\n  --fundo: hsl(190 25% 97%);\n  --superficie: #ffffff;\n  --texto: hsl(190 35% 12%);\n  --texto-suave: hsl(190 15% 35%);\n}\n@media (prefers-color-scheme: dark) {\n  :root {\n    --fundo: hsl(195 35% 8%);            /* quase preto COM tom: não preto puro */\n    --superficie: hsl(195 30% 12%);      /* camadas um pouco mais claras */\n    --texto: hsl(190 20% 92%);           /* cinza claro: evita branco puro ofuscante */\n    --texto-suave: hsl(190 12% 70%);\n  }\n}\nbody { background: var(--fundo); color: var(--texto); }',
              legenda:
                'No escuro, **elevação = mais claro** (ao contrário de sombras). Evite **preto puro** e **branco puro** em grandes áreas, que cansam. Ofereça também uma **escolha manual** de tema, guardada pela pessoa. Exemplo ilustrativo.',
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
          titulo: 'Atmosfera: grão, vinheta e luz que segue o mouse',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '.atmosfera { position: relative; background: var(--fundo); isolation: isolate; }\n\n/* vinheta: escurece os cantos */\n.atmosfera::before {\n  content: ""; position: absolute; inset: 0; z-index: -1;\n  background: radial-gradient(120% 90% at 50% 40%, transparent 55%, rgba(0,0,0,0.45));\n}\n\n/* luz que segue o mouse (o JS atualiza --mx e --my) */\n.luz {\n  background: radial-gradient(420px circle at var(--mx, 50%) var(--my, 30%), rgba(242,177,52,0.18), transparent 60%);\n}',
              legenda:
                'A "luz" usa duas variáveis atualizadas por um `pointermove` com `requestAnimationFrame`. **Desative em telas de toque e em movimento reduzido.** Exemplo ilustrativo.',
            },
          ],
        },
        {
          titulo: 'Estilos de cor: como descrever',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Estilo', 'Descrição para o pedido'],
              linhas: [
                [
                  'Neon',
                  'fundo escuro azulado, 2 cores de brilho saturadas (ciano e magenta), bordas luminosas',
                ],
                ['Pastel', 'saturação baixa, luminosidade alta, contraste dado pelo texto escuro'],
                ['Terroso', 'marrons, ocres e verdes-musgo, texturas e papel'],
                ['Monocromático', 'um matiz em vários tons, destaque por luminosidade'],
                ['Alto contraste', 'preto, branco e uma cor chapada; bordas grossas'],
                ['Crepúsculo', 'degradê de azul-noite a laranja, em áreas limitadas'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Sempre cite **para que serve cada cor** ("âmbar só em alertas e no número principal"). Sem papéis, o Claude espalha a cor de destaque por toda parte.',
            },
          ],
        },
        {
          titulo: 'Roteiro para pedir uma paleta',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Descreva o clima', texto: 'Em palavras e imagens mentais, sem marcas.' },
                { titulo: 'Escolha o matiz principal e a cor de destaque', texto: 'Uma cada.' },
                { titulo: 'Peça a escala de tons', texto: '5 a 9 por papel, em HSL.' },
                { titulo: 'Peça os dois modos', texto: 'Claro e escuro, com variáveis.' },
                {
                  titulo: 'Exija o contraste',
                  texto: '"Todo par texto/fundo com pelo menos 4.5:1; liste os pares."',
                },
                { titulo: 'Teste para daltonismo', texto: 'Não dependa só de vermelho e verde.' },
                { titulo: 'Fixe em tokens', texto: 'E reutilize em todas as telas.' },
              ],
            },
          ],
        },
        {
          titulo: 'Gerando e conferindo tons por código',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import colorsys\n\ndef hsl_para_rgb(h, s, l):\n    r, g, b = colorsys.hls_to_rgb(h / 360, l / 100, s / 100)\n    return round(r * 255), round(g * 255), round(b * 255)\n\ndef luminancia(rgb):\n    def f(c):\n        c /= 255\n        return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4\n    r, g, b = (f(c) for c in rgb)\n    return 0.2126 * r + 0.7152 * g + 0.0722 * b\n\ndef contraste(a, b):\n    la, lb = sorted((luminancia(a), luminancia(b)), reverse=True)\n    return (la + 0.05) / (lb + 0.05)\n\ntexto = hsl_para_rgb(190, 20, 92)\nfundo = hsl_para_rgb(195, 35, 8)\nprint(round(contraste(texto, fundo), 1))     # alto: confira o valor real ao executar',
              legenda:
                'Note que `colorsys` usa a ordem **HLS** (luminosidade antes da saturação). A função de **contraste** segue a fórmula da WCAG. Exemplo não executado aqui: rode e confira os números.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Sistemas de design profissionais trabalham com **escalas de cor** e **papéis semânticos**, e testam **contraste** automaticamente. Conhecer HSL, contraste e modos claro/escuro permite que você **corrija o que a IA entrega** (e não só aceite), e **converse em igualdade com designers**.',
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
              texto: '**Cor de destaque em todo lugar:** nada se destaca.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Só cor para indicar estado:** inclua texto e ícone.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Preto e branco puros** em áreas grandes no modo escuro.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Gradientes vivos atrás de texto** sem checar o contraste no pior ponto.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ignorar daltonismo:** vermelho e verde lado a lado para sucesso e erro.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Duas paletas diferentes** nos modos claro e escuro, sem relação.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Cores soltas no código** em vez de tokens.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Cores parecem diferentes em telas diferentes.** Teste em mais de um aparelho e em diferentes brilhos, e não dependa de distinções muito sutis.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um painel usava verde e vermelho para "dentro do prazo" e "atrasado". Um colaborador com **daltonismo** não distinguia os estados. A equipe acrescentou **ícones** (marca e relógio), **texto** ("No prazo", "Atrasado") e ajustou a **luminosidade** dos dois tons. A mudança **ajudou todos**, inclusive quem via a tela sob sol forte. Acessibilidade costuma **melhorar para todos**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: espaços de cor e percepção',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **HSL** é intuitivo, mas **não é perceptualmente uniforme**: dois tons com a mesma luminosidade "L" podem parecer mais claros ou escuros conforme o matiz (o amarelo parece bem mais claro que o azul). Espaços como **OKLCH** (suportado por CSS moderno, confira o suporte na MDN) têm luminosidade **perceptual**, e por isso facilitam gerar **escalas de tons uniformes** e garantir contraste. O **contraste WCAG** é uma aproximação simples; há métricas mais modernas (como APCA) em discussão, por isso **confira a versão** das diretrizes adotadas pela sua organização. Em **modo escuro**, a saturação das cores costuma ser **reduzida** para não "vibrar". Para **daltonismo** (cerca de 1 em 12 homens e 1 em 200 mulheres têm alguma forma de deficiência de visão de cores, segundo estimativas comuns), testar com simuladores e **usar redundância** (texto, forma, posição) é o caminho. Em **impressão**, as cores mudam (RGB para CMYK): se o material será impresso, peça uma **versão para impressão**.',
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
                ['HSL', 'matiz, saturação, luminosidade'],
                ['Papéis', 'principal, apoio, neutros, estados'],
                ['Modos', 'claro e escuro com variáveis'],
                ['Atmosfera', 'grão, vinheta, luz'],
                ['Contraste', '4,5:1; testar pares'],
                ['Daltonismo', 'redundância: texto e ícone'],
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
                ['O que significa HSL?', 'matiz, saturação e luminosidade'],
                [
                  'Por que usar papéis para as cores?',
                  'para evitar espalhar a cor de destaque e manter significado consistente',
                ],
                [
                  'Como evitar preto e branco puros no modo escuro?',
                  'usando fundos quase pretos e textos cinza claros com um leve tom',
                ],
                [
                  'Por que não usar só cor para indicar estados?',
                  'porque pessoas com daltonismo podem não distinguir; inclua texto e ícone',
                ],
                [
                  'O que é uma malha de cor?',
                  'vários gradientes radiais sobrepostos e desfocados que formam um fundo atmosférico',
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
                'Próxima aula: **Layouts e estilos com personalidade**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
