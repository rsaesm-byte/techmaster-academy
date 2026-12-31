import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ux.m01.a04',
  resumo:
    'Tipografia (famílias, hierarquia, legibilidade), layout (grid, espaçamento, alinhamento, proximidade, repetição), princípios de composição e design systems (tokens, componentes, documentação e governança).',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Ordem visual que a pessoa entende sem pensar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando uma tela "parece organizada", quase sempre é porque segue princípios simples e consistentes: **hierarquia** (o que é mais importante aparece primeiro), **alinhamento** (tudo em linhas invisíveis), **proximidade** (o que é relacionado fica junto), **contraste** (a diferença chama a atenção) e **repetição** (o mesmo padrão, em todo lugar). Em equipes, esses princípios são formalizados em um **design system**: um conjunto compartilhado de regras, valores e componentes que garante **consistência e velocidade**.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Hierarquia visual',
                  texto: 'Ordem de importância transmitida por tamanho, peso, cor e posição.',
                },
                {
                  termo: 'Grid',
                  texto: 'Estrutura de colunas e margens que orienta o alinhamento.',
                },
                { termo: 'Token', texto: 'Valor de design nomeado (cor, espaço, fonte).' },
                {
                  termo: 'Componente',
                  texto: 'Peça reutilizável de interface com estados e regras de uso.',
                },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Comparação útil: um design system é como um **conjunto de peças de LEGO com manual**. As peças (componentes) e as regras de encaixe (princípios) permitem que dezenas de pessoas montem telas diferentes que, ainda assim, parecem do mesmo produto.',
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
          titulo: 'Tipografia',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Decisão', 'Boa prática'],
              linhas: [
                [
                  'Famílias',
                  'uma para títulos e outra para o texto, no máximo duas; ou uma só com vários pesos',
                ],
                ['Tamanho do texto corrido', '16px ou mais no celular e no desktop'],
                ['Entrelinha', '1,4 a 1,7 vezes o tamanho da fonte'],
                ['Largura da linha', '45 a 75 caracteres'],
                ['Escala', 'proporção fixa (1,2 ou 1,25) entre os níveis'],
                ['Peso', '400 corpo, 600 a 700 destaque; evite muitos pesos'],
                [
                  'Alinhamento',
                  'à esquerda para textos longos; evite justificado e centralizado em parágrafos',
                ],
              ],
              legenda:
                'Prefira fontes **sem serifa** na tela, de bom reconhecimento de letras (I maiúsculo e l minúsculo distintos) e com variantes de peso.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Para testar a hierarquia, **semicerre os olhos** ou desfoque a tela. Se você ainda enxerga o que é mais importante, a hierarquia funciona.',
            },
          ],
        },
        {
          titulo: 'Layout e espaçamento',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'Como aplicar'],
              linhas: [
                [
                  'Grid de 12 colunas (web)',
                  'alinha seções e permite adaptar a larguras diferentes',
                ],
                ['Escala de espaçamento', 'múltiplos de 4 ou 8 pixels (4, 8, 16, 24, 32, 48)'],
                ['Margens e respiro', 'espaço em branco guia o olhar e não é desperdício'],
                ['Proximidade', 'espaço **menor dentro** de um grupo e **maior entre** grupos'],
                ['Alinhamento', 'um eixo comum para rótulos, campos e botões'],
                ['Ordem de leitura', 'em padrão "F" ou "Z", no Ocidente: topo à esquerda primeiro'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Em um formulário, o rótulo fica **mais perto do seu campo** do que do campo anterior. Parece detalhe, mas é isso que faz o olho entender a quem cada rótulo pertence.',
            },
          ],
        },
        {
          titulo: 'Design system: do que é feito',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Camada', 'Conteúdo', 'Exemplo'],
              linhas: [
                [
                  'Fundamentos (tokens)',
                  'cores, tipografia, espaçamento, sombras, raios, movimento',
                  '`cor-acao`, `espaco-2`, `fonte-titulo`',
                ],
                [
                  'Componentes',
                  'botão, campo, cartão, modal, tabela, aviso',
                  'com estados: padrão, foco, ativo, desabilitado, erro',
                ],
                [
                  'Padrões',
                  'combinações de componentes para tarefas',
                  'formulário de login, busca com filtros',
                ],
                [
                  'Princípios e conteúdo',
                  'como decidir e como escrever',
                  'tom de voz, regras de uso',
                ],
                [
                  'Documentação e código',
                  'um catálogo vivo, com exemplos e código',
                  'Storybook, Figma',
                ],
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
          titulo: 'Anatomia de um componente bem definido: o botão',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Aspecto', 'Definição'],
              linhas: [
                ['Variantes', 'primário, secundário, perigoso, texto'],
                ['Tamanhos', 'pequeno, médio, grande (altura mínima de 44px em toque)'],
                ['Estados', 'padrão, hover, foco visível, pressionado, desabilitado, carregando'],
                ['Conteúdo', 'verbo + objeto: "Salvar alterações", não "OK"'],
                ['Regras', 'um primário por tela; perigoso nunca como padrão'],
                ['Acessibilidade', 'elemento `button`, contraste AA, nome acessível em ícones'],
              ],
              legenda:
                'Documentar **quando usar** e **quando não usar** é tão importante quanto o visual.',
            },
          ],
        },
        {
          titulo: 'Montando um design system enxuto',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Audite o que existe',
                  texto:
                    'Capture telas e liste cores, fontes e botões diferentes (o "inventário de inconsistências").',
                },
                {
                  titulo: 'Defina os tokens',
                  texto: 'Cores semânticas, escala de texto e espaçamento.',
                },
                {
                  titulo: 'Construa os 5 componentes mais usados',
                  texto: 'Botão, campo de texto, cartão, aviso, navegação.',
                },
                {
                  titulo: 'Documente com exemplos',
                  texto: 'Visual, código e regras de uso e acessibilidade.',
                },
                {
                  titulo: 'Adote aos poucos',
                  texto: 'Use nas telas novas e migre as antigas por prioridade.',
                },
                {
                  titulo: 'Dê dono e processo',
                  texto: 'Quem aprova mudanças? Como pedir um componente novo?',
                },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Comece pequeno: **10 tokens e 5 componentes bem feitos** valem mais que 100 componentes pela metade.',
            },
          ],
        },
        {
          titulo: 'Do design ao código',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                ':root {\n  --cor-acao: #2563eb;\n  --cor-acao-texto: #ffffff;\n  --espaco-2: 1rem;\n  --raio: .5rem;\n}\n.botao {\n  background: var(--cor-acao);\n  color: var(--cor-acao-texto);\n  padding: calc(var(--espaco-2) / 2) var(--espaco-2);\n  border-radius: var(--raio);\n  min-height: 2.75rem;\n}\n.botao:focus-visible { outline: 3px solid color-mix(in srgb, var(--cor-acao) 60%, white); outline-offset: 2px; }',
              legenda:
                'Os tokens do design viram variáveis CSS: a mesma linguagem em design e código.',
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
                '**Fontes demais.** Mais de duas famílias e muitos pesos criam ruído e pesam no carregamento.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Tudo em destaque.** Se tudo é grande, negrito e colorido, nada se destaca.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Espaçamentos aleatórios** (13px aqui, 17px ali). Use a escala; o olho percebe a desordem mesmo sem saber por quê.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Design system virar burocracia.** Se criar um componente novo leva meses, as equipes o ignoram e fazem os seus.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Copiar o design de outra marca.** Inspirar-se em princípios é ótimo; reproduzir layout, identidade e imagens de terceiros é cópia e pode infringir direitos autorais e de marca. Crie a sua própria linguagem.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em empresas, o design system é um **produto interno**, com equipe, roteiro de evolução, métricas (adoção, redução de retrabalho) e atendimento às equipes que o usam. Bem mantido, reduz o tempo de entrega, evita bugs de acessibilidade (corrige-se uma vez, no componente) e mantém a identidade coerente em dezenas de aplicações. Mesmo em um projeto pessoal, aplicar essa mentalidade, com tokens, componentes e documentação curta no README, melhora muito o resultado e o valor no portfólio.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que a consistência economiza esforço mental',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando um botão **sempre** se comporta do mesmo jeito, a pessoa não precisa **reaprender** a cada tela. O cérebro identifica o padrão e passa a agir de forma automática, o que libera atenção para a tarefa. É a base do princípio de consistência: **consistência interna** (dentro do produto) e **externa** (com convenções que as pessoas conhecem de outros produtos). Quebrar uma convenção é permitido, mas deve ter uma boa razão, pois cada quebra custa atenção e gera dúvidas.',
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
                ['Hierarquia', 'tamanho, peso, cor e posição'],
                ['Tipografia', 'até 2 famílias; 16px+; linha de 45 a 75 caracteres'],
                ['Espaçamento', 'escala de múltiplos de 4 ou 8'],
                ['Proximidade', 'junto o que é relacionado'],
                ['Tokens', 'valores de design nomeados'],
                ['Design system', 'tokens, componentes, padrões e documentação'],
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
                ['O que é um token de design?', 'valor nomeado (cor, espaço, fonte) reutilizável'],
                ['Quantas famílias de fonte usar em geral?', 'no máximo duas'],
                ['Por que usar uma escala de espaçamento?', 'traz ordem e consistência'],
                [
                  'O que um componente bem definido documenta?',
                  'variantes, estados, regras de uso e acessibilidade',
                ],
                [
                  'Por que consistência ajuda o usuário?',
                  'reduz o esforço de reaprender a cada tela',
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
                'Próxima aula: **Prototipação e teste de usabilidade**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
