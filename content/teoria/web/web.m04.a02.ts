import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'web.m04.a02',
  resumo:
    'Acessibilidade no CSS: foco visível, contraste, tamanhos e zoom, movimento reduzido, ocultar de forma correta, alvos de toque, modo de alto contraste e como testar com teclado e leitor de tela.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Acessível é para todos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Acessibilidade na web é garantir que **qualquer pessoa** consiga usar o seu site: quem tem baixa visão, daltonismo, surdez, limitações motoras, dislexia, quem usa leitor de tela ou só o teclado, quem está com uma mão ocupada ou sob o sol forte. No Brasil, a **Lei Brasileira de Inclusão** e normas como o **WCAG** (as diretrizes internacionais) fazem disso um requisito, e não um "extra". O HTML semântico resolve metade do trabalho; o **CSS decide a outra metade**: o que se vê, quanto se vê e se dá para perceber onde estamos.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Os quatro princípios do WCAG formam a sigla **POUR**: conteúdo **Perceptível**, **Operável**, **Compreensível** e **Robusto**. Vários deles dependem diretamente de decisões de CSS.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Foco visível', texto: 'Indica qual elemento está ativo no teclado.' },
                { termo: 'Contraste', texto: 'Razão entre texto e fundo; exigência mínima 4,5:1.' },
                { termo: 'Reflow e zoom', texto: 'O conteúdo se adapta a 200%-400% sem perda.' },
                { termo: 'Movimento reduzido', texto: 'Respeitar a preferência do sistema.' },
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
          titulo: 'Foco visível',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                ':focus-visible {\n  outline: 3px solid #2563eb;\n  outline-offset: 2px;\n}\n/* nunca faça isto sem substituto */\n/* button:focus { outline: none; } */',
              legenda: 'Contorno com bom contraste e distância do elemento.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Critério', 'Mínimo'],
              linhas: [
                ['contraste do indicador de foco', '3:1 contra o fundo'],
                ['espessura', '2px ou mais'],
                ['elemento com foco coberto por outros', 'não permitido (cabeçalho fixo!)'],
                ['ordem de foco', 'segue a ordem lógica de leitura'],
              ],
              legenda:
                'Em temas escuros, o foco azul escuro desaparece: defina a cor do foco por variável e teste nos dois temas.',
            },
          ],
        },
        {
          titulo: 'Zoom, texto e reflow',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Requisito', 'Como atender'],
              linhas: [
                ['texto ampliável até 200% sem perda', 'fontes em `rem`; sem alturas fixas'],
                [
                  'reflow em 320px de largura (zoom de 400%)',
                  'layout fluido, sem rolagem horizontal',
                ],
                [
                  'espaçamento de texto ajustável',
                  'não dependa de caixas fixas; `line-height` em número',
                ],
                ['não bloquear o zoom', 'nunca `user-scalable=no`'],
                ['linhas de leitura confortáveis', '`max-width` em `ch`'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Teste em **400% de zoom** no desktop: é o mesmo que uma tela de 320px. Se o site funciona ali, funciona no celular.',
            },
          ],
        },
        {
          titulo: 'Ocultar do jeito certo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Objetivo', 'Técnica'],
              linhas: [
                ['esconder de todos (visual e leitor de tela)', '`display:none` ou `hidden`'],
                ['esconder só visualmente, manter para o leitor', 'classe `.sr-only`'],
                ['esconder da tela e do foco, mantendo layout', '`visibility:hidden`'],
                ['bloquear interação e leitura', 'atributo `inert`'],
                ['decoração sem significado', '`aria-hidden="true"` (nunca em elemento focável)'],
              ],
              legenda:
                'Elementos "escondidos" com `opacity:0` ou fora da tela continuam focáveis: cuidado.',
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
          titulo: 'Alvos de toque e espaçamento',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '.btn, .link-acao {\n  min-height: 2.75rem;   /* 44px */\n  min-width: 2.75rem;\n  padding-inline: 1rem;\n  display: inline-flex; align-items: center; justify-content: center;\n}',
              legenda: 'Ao menos 44 por 44 pixels, com folga entre alvos vizinhos.',
            },
          ],
        },
        {
          titulo: 'Alto contraste e preferências do sistema',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '@media (forced-colors: active) {\n  .btn { border: 2px solid ButtonText; }\n  .card { border: 1px solid CanvasText; }\n}\n@media (prefers-contrast: more) {\n  :root { --borda: #000; --texto: #000; }\n}\n@media (prefers-reduced-motion: reduce) {\n  * { animation: none !important; transition: none !important; }\n}',
              legenda:
                'No modo de cores forçadas do Windows, só bordas e texto sobrevivem; planeje contornos reais.',
            },
          ],
        },
        {
          titulo: 'Roteiro de teste de 10 minutos',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Só teclado',
                  texto:
                    'Navegue com Tab, Shift+Tab, Enter, Espaço e Esc. Dá para fazer tudo? O foco é visível?',
                },
                { titulo: 'Zoom 200% e 400%', texto: 'O texto cresce? Há rolagem horizontal?' },
                { titulo: 'Contraste', texto: 'Use o painel do F12 em textos, ícones e bordas.' },
                {
                  titulo: 'Leitor de tela',
                  texto:
                    'NVDA (Windows), VoiceOver (Mac e iPhone) ou TalkBack (Android): a ordem de leitura faz sentido?',
                },
                {
                  titulo: 'Movimento reduzido',
                  texto: 'Ative a opção no sistema e veja se as animações param.',
                },
                {
                  titulo: 'Lighthouse e axe',
                  texto:
                    'Ferramentas automáticas pegam cerca de um terço dos problemas, não todos.',
                },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Ferramentas automáticas **não substituem** o teste manual: nenhuma sabe se o texto alternativo faz sentido ou se a ordem do foco é lógica.',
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
              texto: '**`outline: none` global.** Torna o site inutilizável pelo teclado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Texto em imagem.** Não amplia, não é lido e não se adapta. Use texto real.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Informação só por cor** (gráficos, campos de erro, status). Some para daltônicos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Área de clique minúscula** (ícone de 16px sem padding). Frustra quem tem tremores e qualquer pessoa no celular.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Animações automáticas que não param** (carrosséis, vídeos de fundo) violam critérios do WCAG. Dê controle de pausar e respeite a preferência de movimento.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Acessibilidade costuma ser exigida em licitações, contratos com grandes empresas e produtos financeiros. Equipes maduras a incluem na **definição de pronto**: nenhum componente é entregue sem foco visível, contraste conferido e teste de teclado. Corrigir depois custa várias vezes mais. Além do aspecto legal e ético, há ganho prático: sites acessíveis são mais fáceis de usar para todos, rendem melhor em buscadores e são mais fáceis de testar de forma automática.',
            },
          ],
        },
        {
          titulo: 'Por dentro: a árvore de acessibilidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Além do DOM, o navegador constrói uma **árvore de acessibilidade**, versão simplificada que expõe a cada tecnologia assistiva o **papel** (botão, link, título), o **nome** (o texto do rótulo) e o **estado** (marcado, expandido, desabilitado) de cada elemento. Tags semânticas preenchem isso sozinhas. Quando você usa `div` para tudo, precisa recriar à mão com atributos ARIA o que o HTML já daria de graça, e é comum errar. A regra de ouro do ARIA é: **se existe um elemento nativo, use-o**; ARIA só complementa quando não há alternativa.',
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
                ['Foco visível', 'contorno com contraste 3:1, nunca removido'],
                ['Zoom', 'texto em `rem`; funciona a 400% sem rolagem horizontal'],
                ['Contraste', '4,5:1 para texto; 3:1 para ícones'],
                ['Movimento', 'respeitar `prefers-reduced-motion`'],
                ['Esconder', '`hidden`, `.sr-only`, `inert`'],
                ['Alvos de toque', 'pelo menos 44px'],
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
                ['Quais os princípios POUR?', 'perceptível, operável, compreensível e robusto'],
                ['Como ocultar só visualmente?', 'classe `.sr-only`'],
                ['Qual o tamanho mínimo de alvo de toque?', 'cerca de 44 por 44 pixels'],
                ['Por que não remover o outline?', 'quem usa teclado perde o foco'],
                [
                  'Ferramentas automáticas bastam?',
                  'não; faltam testes manuais de teclado e leitor de tela',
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
                'Próxima aula: **CSS moderno: container queries, :has, nesting e mais**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
