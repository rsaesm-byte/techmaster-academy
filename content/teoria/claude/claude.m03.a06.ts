import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'claude.m03.a06',
  resumo:
    'Qualidade visual: acessibilidade, contraste, foco visível, teclado, prefers-reduced-motion, desempenho, 60 quadros por segundo, consistência, propósito, tendências de design de forma crítica, checklist de pedido, revisão do trabalho do Claude.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Revisar antes de aceitar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O Claude entrega rápido, e **rápido não é o mesmo que bom**. Antes de aceitar um resultado visual, passe por **quatro filtros**: **acessibilidade**, **desempenho**, **consistência** e **propósito**. Isso transforma "parece legal" em "**está pronto**". E, sobre **tendências**: elas dão **repertório**, mas **não são regra**; use-as como inspiração crítica, não como obrigação.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Revisar é como **inspecionar uma obra antes de receber as chaves**: a casa pode estar linda no folheto, e ainda assim ter a porta que não abre, a torneira que pinga e a rampa que não cabe uma cadeira de rodas. **Bonito e utilizável** são duas conferências diferentes.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Filtro', 'Perguntas', 'Como conferir'],
              linhas: [
                [
                  'Acessibilidade',
                  'contraste legível? foco visível no teclado? informação que não depende só de cor ou movimento? respeita `prefers-reduced-motion`?',
                  'ferramenta de contraste, navegar só com Tab, emular movimento reduzido, leitor de tela',
                ],
                [
                  'Desempenho',
                  'animações com transform/opacity? poucos elementos animados? pausa em aba oculta? fluido em celular simples?',
                  'aba de desempenho do navegador; meta de 60 quadros por segundo (16,7 ms por quadro)',
                ],
                [
                  'Consistência',
                  'tudo usa os tokens? há cor ou duração "avulsa"?',
                  'busca por valores fora dos tokens',
                ],
                [
                  'Propósito',
                  'o que esse efeito ajuda a pessoa a entender?',
                  'remova e veja se algo se perde',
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
          titulo: 'Acessibilidade mínima',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Item', 'Critério', 'Como testar'],
              linhas: [
                [
                  'Contraste de texto',
                  'pelo menos 4,5:1 (texto comum) e 3:1 (texto grande e componentes)',
                  'ferramenta do navegador, cálculo da razão de contraste',
                ],
                [
                  'Foco visível',
                  'contorno claro em todos os elementos interativos',
                  'navegar com a tecla Tab',
                ],
                [
                  'Teclado',
                  'tudo acessível e operável sem mouse, em ordem lógica',
                  'usar só o teclado',
                ],
                [
                  'Texto alternativo',
                  'imagens com significado têm descrição',
                  'inspecionar o HTML',
                ],
                [
                  'Cor não é o único sinal',
                  'erro tem texto/ícone, não só vermelho',
                  'simular daltonismo',
                ],
                [
                  'Movimento',
                  'respeita `prefers-reduced-motion`; sem piscar em excesso',
                  'emular a preferência',
                ],
                ['Alvos de toque', 'áreas grandes (cerca de 44×44 px)', 'teste em celular'],
              ],
              legenda:
                'Os números seguem as diretrizes **WCAG** (nível AA, em geral). Confira a versão vigente na documentação oficial. Esta aula é educativa: requisitos legais de acessibilidade variam por país e setor.',
            },
          ],
        },
        {
          titulo: 'Foco visível e contraste em CSS',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '/* Nunca remova o contorno de foco sem substituir por algo melhor */\n:focus-visible {\n  outline: 3px solid var(--cor-principal);\n  outline-offset: 2px;\n}\n\n/* Alvo de toque confortável */\n.botao { min-height: 44px; min-width: 44px; padding: 0 16px; }\n\n/* Texto legível */\nbody { font-size: 1rem; line-height: 1.6; color: var(--cor-texto); background: var(--cor-fundo); }\n.texto-secundario { color: #a9bcc2; }   /* confira o contraste contra o fundo (mínimo 4,5:1) */',
              legenda:
                'Apagar o contorno (`outline: none`) sem alternativa **deixa quem usa teclado sem saber onde está**. Exemplo ilustrativo.',
            },
          ],
        },
        {
          titulo: 'Tendências: olhar crítico',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Publicações de design de 2026 citam, entre outras, **movimento com função (microinterações)**, **estilos próprios e marcantes**, **tipografia ousada**, **tokens de design**, **3D interativo** e **acessibilidade como base**. Use isso como **mapa do que existe**, e não como lista de tarefas: uma tendência só vale se **ajuda o seu público** e cabe no **seu orçamento** de desempenho e manutenção. Tendências passam; **clareza e usabilidade** ficam.',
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
          titulo: 'Um checklist de pedido ao Claude',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'MODELO DE PEDIDO VISUAL (copie e preencha)\n\n1. OBJETIVO: o que a tela/componente faz e para quem.\n2. SENSAÇÃO E REFERÊNCIA (em palavras): ...\n3. TOKENS: use somente os de tokens.css / movimento.css (proponha novos em vez de inventar valores).\n4. ASSINATURA: um efeito marcante: ...   (o resto discreto)\n5. MOVIMENTO: durações, curvas e cascata (com números); só transform e opacity.\n6. ACESSIBILIDADE: contraste >= 4.5:1; foco visível; operável por teclado; prefers-reduced-motion.\n7. DESEMPENHO: no máximo N elementos animados; pausar fora da tela; testar em celular simples.\n8. PLANO B: sem suporte do navegador / sem movimento.\n9. EVITAR: cópia de marcas, valores soltos, efeitos decorativos sem função.\n10. ENTREGA: arquivos, comentários, como testar.',
              legenda:
                'Este modelo reúne **tudo o que a aula pede**. Guarde-o como receita e troque só os detalhes. Exemplo sintético.',
            },
          ],
        },
        {
          titulo: 'Roteiro para revisar o resultado do Claude',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Abra e use, sem mouse',
                  texto: 'Navegue com Tab e Enter; o foco aparece sempre?',
                },
                {
                  titulo: 'Confira o contraste nos pontos críticos',
                  texto: 'Texto sobre gradientes, textos secundários, botões desabilitados.',
                },
                {
                  titulo: 'Emule movimento reduzido',
                  texto: 'Nada essencial depende de animação.',
                },
                {
                  titulo: 'Meça o desempenho',
                  texto: 'Aba de desempenho; celular simples; rolagem fluida?',
                },
                {
                  titulo: 'Procure valores soltos',
                  texto: 'Cores e tempos que não vêm dos tokens.',
                },
                {
                  titulo: 'Questione cada efeito',
                  texto: 'Qual o propósito? O que se perde sem ele?',
                },
                { titulo: 'Teste em telas pequenas e grandes', texto: 'Responsivo e legível.' },
                { titulo: 'Registre os ajustes', texto: 'Vire regras no briefing e nos tokens.' },
              ],
            },
          ],
        },
        {
          titulo: 'Um verificador simples (ideia)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                "// Ferramenta de console para achar problemas rápidos na página (apenas leitura)\nconst problemas = [];\n\ndocument.querySelectorAll('img:not([alt])').forEach((i) => problemas.push(['imagem sem alt', i.src]));\ndocument.querySelectorAll('button, a, input, select, textarea').forEach((el) => {\n  const r = el.getBoundingClientRect();\n  if (r.width && r.height && (r.width < 44 || r.height < 44)) problemas.push(['alvo pequeno', el.outerHTML.slice(0, 60)]);\n});\nconst semFoco = [...document.styleSheets].length === 0;\nconsole.table(problemas);",
              legenda:
                'Um **verificador de console** ajuda a achar os problemas óbvios, mas **não substitui** ferramentas de acessibilidade (Lighthouse, axe) nem o teste com pessoas e tecnologias assistivas. Exemplo ilustrativo.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em equipes, **acessibilidade e desempenho são requisitos**, verificados em revisão e em automação (testes e auditorias). Mostrar que você **revisa o trabalho da IA com critérios** é sinal de maturidade: "passei pelo checklist de contraste, teclado, movimento e desempenho" vale mais que "ficou bonito".',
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
                '**Aceitar porque "ficou bonito":** sem testar teclado, contraste e desempenho.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**`outline: none` sem substituto.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Texto cinza claro sobre fundo claro** ("elegante" e ilegível).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Só cor para indicar erro ou estado.**',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Efeitos pesados em todas as telas.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Seguir tendência sem propósito:** gasta orçamento e não ajuda o usuário.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Testar só no seu computador potente.**',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Ferramentas automáticas detectam só uma parte dos problemas** de acessibilidade. Teste manualmente e, se possível, com pessoas que usam tecnologias assistivas.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um painel escuro elegante usava texto secundário em cinza-azulado. Na revisão com ferramenta de contraste, vários textos ficaram com **razão 3:1**, abaixo do mínimo para texto comum. Na navegação por teclado, **nenhum botão mostrava foco**. Em meia hora, ajustaram-se **3 tokens de cor** e uma regra `:focus-visible`, e a acessibilidade melhorou em **todas as telas**. Por isso o ajuste nos **tokens** é tão eficiente.',
            },
          ],
        },
        {
          titulo: 'Por dentro: como medir e automatizar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **razão de contraste** da WCAG usa a **luminância relativa** das cores; o mínimo **AA** é 4,5:1 para texto comum e 3:1 para texto grande e elementos de interface. Ferramentas como **Lighthouse** e **axe** automatizam parte das verificações e podem rodar na **integração contínua**, barrando regressões. **Leitores de tela** (NVDA, VoiceOver, TalkBack) testam a **ordem e os nomes** dos elementos, e **semântica HTML correta** (`button`, `nav`, `main`, `label`) resolve grande parte do trabalho sem ARIA. **Desempenho**: as métricas de experiência (como **LCP**, **INP** e **CLS**) quantificam carregamento, responsividade e estabilidade visual; animações que provocam **mudanças de layout** pioram o CLS. O **perfil de desempenho** indica o tempo de cada etapa por quadro; um orçamento de **16,7 ms** por quadro a 60 Hz exige que script, estilo, layout e pintura cabam nesse tempo. Lembre que **padrões e limites mudam**: consulte a documentação atual (W3C/WCAG, MDN, web.dev) e a aba **Atualizações** do curso para o que mudou em suporte de recursos.',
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
                ['Quatro filtros', 'acessibilidade, desempenho, consistência, propósito'],
                ['Contraste', '4,5:1 para texto comum'],
                ['Teclado', 'tudo operável; foco visível'],
                ['Movimento', 'respeitar prefers-reduced-motion'],
                ['Tendência', 'repertório crítico, não regra'],
                ['Checklist', 'modelo de pedido com limites'],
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
                  'Quais são os quatro filtros de revisão visual?',
                  'acessibilidade, desempenho, consistência e propósito',
                ],
                ['Qual o contraste mínimo para texto comum?', '4,5 para 1'],
                [
                  'Por que não remover o contorno de foco?',
                  'porque quem navega pelo teclado precisa saber onde está',
                ],
                [
                  'Como usar tendências de design?',
                  'como inspiração crítica, só se ajudarem o público e couberem no orçamento',
                ],
                [
                  'Por que testar em celular simples?',
                  'porque problemas de desempenho aparecem em aparelhos modestos',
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
                'Próxima aula: **Tipografia expressiva e texto em movimento**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
