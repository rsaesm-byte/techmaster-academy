import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'web.m02.a03',
  resumo:
    'Cores (hex, rgb, hsl, oklch), contraste e WCAG, tipografia (fontes, pesos, line-height, fontes variáveis, carregamento), e como escolher paleta e escala tipográfica com critério.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Cor e texto são a maior parte da interface',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Mais de 90% do que se lê em uma interface é **texto**, e a **cor** guia a atenção: o que é ação, o que é aviso, o que está desabilitado. Escolhas ruins aqui não são só questão de gosto: **excluem pessoas**. Cerca de 1 em cada 12 homens tem alguma deficiência de percepção de cores, e qualquer pessoa sofre com texto de baixo contraste ao sol ou com tela fraca.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Regra de ouro: **nunca use só a cor** para transmitir informação. Acompanhe com ícone, texto ou padrão. "Campos em vermelho estão errados" falha para quem não distingue vermelho e verde.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Contraste',
                  texto: 'Razão de luminosidade entre texto e fundo; mede a legibilidade.',
                },
                {
                  termo: 'HSL / OKLCH',
                  texto: 'Modelos que descrevem cor de forma mais intuitiva que o hex.',
                },
                {
                  termo: 'Escala tipográfica',
                  texto: 'Conjunto de tamanhos com proporção consistente.',
                },
                {
                  termo: 'Fonte variável',
                  texto: 'Um arquivo com todos os pesos e larguras intermediários.',
                },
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
          titulo: 'Formas de escrever uma cor',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Formato', 'Exemplo', 'Comentário'],
              linhas: [
                ['nome', '`tomato`', 'poucos nomes, pouca precisão'],
                ['hex', '`#2563eb`', 'o mais comum; difícil de "pensar"'],
                ['`rgb()`', '`rgb(37 99 235)`', 'mistura de vermelho, verde e azul'],
                [
                  '`hsl()`',
                  '`hsl(221 83% 53%)`',
                  'matiz, saturação e luminosidade: fácil de criar variações',
                ],
                [
                  '`oklch()`',
                  '`oklch(0.55 0.2 260)`',
                  'perceptualmente uniforme; ótimo para paletas',
                ],
                ['transparência', '`rgb(0 0 0 / 50%)`', 'canal alfa depois da barra'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Com HSL, uma **paleta** vira conta: mesma matiz, luminosidades diferentes (95%, 85%, 70%, 50%, 30%, 15%). Dá para gerar tons claros e escuros sem consultar uma tabela.',
            },
          ],
        },
        {
          titulo: 'Contraste (WCAG)',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo de conteúdo', 'Mínimo AA', 'Mínimo AAA'],
              linhas: [
                ['texto normal', '4,5 : 1', '7 : 1'],
                ['texto grande (24px ou 19px negrito)', '3 : 1', '4,5 : 1'],
                ['ícones e bordas de controles', '3 : 1', 'n/d'],
                ['texto decorativo ou desabilitado', 'sem exigência', 'sem exigência'],
              ],
              legenda:
                'O nível **AA** é a meta usual de produtos e, em muitos contextos, exigência legal.',
            },
          ],
        },
        {
          titulo: 'Tipografia que se lê bem',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Propriedade', 'Valor sugerido', 'Por quê'],
              linhas: [
                ['`font-family`', '`system-ui, sans-serif`', 'rápido, nativo e familiar'],
                ['`font-size` base', '`1rem` (16px)', 'legível, respeita o usuário'],
                ['`line-height`', '1.5 a 1.7 para texto corrido', 'respiro entre linhas'],
                ['largura da linha', '45 a 75 caracteres (`max-width: 65ch`)', 'cansa menos'],
                ['`font-weight`', '400 corpo, 600 a 700 destaque', 'hierarquia sem exagero'],
                ['`letter-spacing`', 'levemente maior em MAIÚSCULAS', 'legibilidade'],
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
          titulo: 'Paleta e escala em código',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                ':root {\n  --azul-50:  hsl(221 90% 96%);\n  --azul-500: hsl(221 83% 53%);\n  --azul-900: hsl(221 60% 18%);\n\n  --texto:  hsl(222 47% 11%);\n  --fundo:  hsl(0 0% 100%);\n\n  --fs-0: 1rem;\n  --fs-1: 1.25rem;\n  --fs-2: 1.563rem;\n  --fs-3: 1.953rem;   /* proporção 1.25 */\n}\nbody { color: var(--texto); background: var(--fundo); font: var(--fs-0)/1.6 system-ui, sans-serif; }\nh2 { font-size: var(--fs-2); }',
              legenda: 'Variáveis deixam a paleta e a escala em um só lugar.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Escala com proporção **1,25** (terça maior): 1, 1.25, 1.563, 1.953... Cada degrau é 25% maior que o anterior, o que cria hierarquia visual sem tamanhos aleatórios.',
            },
          ],
        },
        {
          titulo: 'Carregando fontes sem prejudicar a página',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Considere fontes do sistema',
                  texto: 'Zero custo de carregamento, ótimo para apps.',
                },
                {
                  titulo: 'Se usar fontes web, hospede você mesmo',
                  texto: 'Evita requisição a terceiros e melhora a privacidade (LGPD).',
                },
                {
                  titulo: 'Prefira WOFF2 e fontes variáveis',
                  texto: 'Menos arquivos e menos bytes.',
                },
                {
                  titulo: 'Use `font-display: swap`',
                  texto: 'O texto aparece logo com uma fonte reserva, depois troca.',
                },
                {
                  titulo: 'Carregue só os pesos que usa',
                  texto: 'Cada peso extra custa download.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '@font-face {\n  font-family: "Inter";\n  src: url("/fontes/inter-var.woff2") format("woff2");\n  font-weight: 100 900;\n  font-display: swap;\n}',
              legenda: 'Fonte variável: um único arquivo cobre todos os pesos.',
            },
          ],
        },
        {
          titulo: 'Como medir contraste',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Painel de cores do F12 mostra a razão e se passa em AA.',
                'Extensões e sites verificadores de contraste ajudam em protótipos.',
                'Teste também o **modo escuro**: um cinza que passa no claro pode falhar no escuro.',
              ],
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
                '**Cinza claro sobre branco.** O erro de contraste mais comum. Em geral, escureça o texto antes de culpar a tela.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Texto sobre imagem sem camada de proteção.** O contraste muda conforme a foto; use um degradê escuro ou um fundo semitransparente.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Cor como único indicador** (campo vermelho, gráfico só com cores). Acrescente ícones, rótulos ou padrões.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Tudo em maiúsculas e negrito.** Perde-se a hierarquia: quando tudo grita, nada se destaca.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Fontes de terceiros enviam dados do visitante** (IP, navegador) ao provedor. Em sites no Brasil, hospede localmente ou informe na política de privacidade.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que o HSL e o OKLCH existem',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O formato RGB descreve **quanta luz** cada canal emite, o que é natural para telas, mas péssimo para raciocinar: "o mesmo azul, só mais escuro" não tem uma conta simples. O HSL reorganiza em matiz, saturação e luminosidade, mais próximo da intuição. Mas o HSL tem um defeito: duas cores com a mesma "luminosidade" podem parecer de brilhos muito diferentes (um amarelo a 50% parece muito mais claro que um azul a 50%). O **OKLCH** corrige isso, porque é calibrado pela percepção humana, e por isso as paletas feitas nele têm contraste mais previsível entre matizes.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Defina cores e tamanhos como variáveis desde o início.',
                'Verifique o contraste em todos os temas e estados (hover, foco, desabilitado).',
                'Limite-se a uma ou duas famílias de fontes e poucos pesos.',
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
                ['Contraste AA', '4,5:1 texto normal; 3:1 texto grande e ícones'],
                ['Cor sozinha', 'nunca basta para informar'],
                ['HSL', 'paletas por variação de luminosidade'],
                ['`line-height`', '1.5 a 1.7 no texto corrido'],
                ['Largura de linha', 'cerca de 65 caracteres'],
                ['Fontes web', 'WOFF2, variáveis, `font-display: swap`'],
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
                ['Qual o contraste mínimo AA para texto normal?', '4,5 para 1'],
                [
                  'Por que não usar só cor para indicar erro?',
                  'pessoas com daltonismo podem não perceber',
                ],
                ['Que vantagem tem a fonte variável?', 'um arquivo cobre vários pesos e larguras'],
                ['Qual `line-height` costuma ser confortável?', 'entre 1.5 e 1.7'],
                [
                  'Por que testar o modo escuro?',
                  'combinações que passam no claro podem falhar no escuro',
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
                'Próxima aula: **CSS: display, posicionamento e z-index**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
