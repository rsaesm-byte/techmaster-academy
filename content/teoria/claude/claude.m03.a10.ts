import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'claude.m03.a10',
  resumo:
    'Interação e rolagem: hover e foco, tilt 3D, elementos magnéticos, cursor personalizado, parallax, IntersectionObserver, revelações, scrollytelling, animation-timeline, acessibilidade, toque, desempenho, como pedir ao Claude.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Interfaces que reagem a quem as usa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Algumas interações fazem um sistema parecer **vivo**: **hover e foco**, **tilt 3D** (o cartão inclina conforme o mouse), **magnéticos** (o botão é atraído pelo cursor), **cursor personalizado**, **parallax** (camadas em velocidades diferentes na rolagem), **revelações** (itens que aparecem ao entrar na tela) e **scrollytelling** (a página conta uma história conforme você rola). Todas exigem as mesmas quatro regras: **nada essencial só no hover**, **áreas de toque grandes**, **poucos elementos animados por vez** e **versão sem movimento**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Uma interação bem-feita é como um **bom garçom**: percebe quando você precisa, reage sem atrapalhar e **some** quando não é necessário. O excesso é o garçom que fica em cima da mesa o tempo todo.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Interação', 'Efeito', 'Atenção'],
              linhas: [
                [
                  'Hover e foco',
                  'o elemento reage à aproximação e ao teclado',
                  'o mesmo efeito para foco',
                ],
                [
                  'Tilt 3D',
                  'cartão inclina com o mouse',
                  'só em dispositivos com ponteiro; suave e sutil',
                ],
                [
                  'Magnético',
                  'o botão é levemente atraído',
                  'deslocamento pequeno; não atrapalhar o clique',
                ],
                [
                  'Cursor personalizado',
                  'brilho ou forma que segue o mouse',
                  'só em desktop; nunca esconder o cursor real sem motivo',
                ],
                [
                  'Parallax',
                  'camadas se movem em velocidades diferentes',
                  'pouco e sutil; risco de enjoo',
                ],
                [
                  'Revelações',
                  'itens surgem ao entrar na tela',
                  'conteúdo visível sem JavaScript ou sem movimento',
                ],
                [
                  'Scrollytelling',
                  'a rolagem conduz a história',
                  'acessível por teclado; conteúdo legível sem animação',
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
          titulo: 'Revelações com IntersectionObserver',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                "const observador = new IntersectionObserver((entradas) => {\n  for (const e of entradas) {\n    if (e.isIntersecting) {\n      e.target.classList.add('visivel');\n      observador.unobserve(e.target);                // revela uma vez e para de observar\n    }\n  }\n}, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' });\n\ndocument.querySelectorAll('.revelar').forEach((el) => observador.observe(el));",
              legenda:
                'O `IntersectionObserver` avisa quando um elemento **entra na tela**, sem escutar eventos de rolagem a cada pixel (mais eficiente). No CSS: `.revelar { opacity: 0; transform: translateY(12px); }` e `.revelar.visivel { opacity: 1; transform: none; transition: ... }`. Lembre de **mostrar tudo** se o JavaScript falhar ou se o movimento for reduzido. Exemplo ilustrativo.',
            },
          ],
        },
        {
          titulo: 'Tilt 3D com o mouse',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                "const cartao = document.querySelector('.tilt');\nconst max = 8;                                           // graus máximos\n\ncartao.addEventListener('pointermove', (ev) => {\n  if (ev.pointerType !== 'mouse') return;                // só com mouse\n  const r = cartao.getBoundingClientRect();\n  const x = (ev.clientX - r.left) / r.width - 0.5;       // -0,5 a 0,5\n  const y = (ev.clientY - r.top)  / r.height - 0.5;\n  cartao.style.transform =\n    `perspective(800px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg)`;\n});\ncartao.addEventListener('pointerleave', () => { cartao.style.transform = ''; });",
              legenda:
                'A inclinação é **pequena** (até 8°) e volta ao normal ao sair. Em CSS, `transition: transform 150ms` suaviza. **Não aplique em toque**: não há "hover". Exemplo ilustrativo.',
            },
          ],
        },
        {
          titulo: 'Rolagem guiada por CSS',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '@supports (animation-timeline: view()) {\n  .revelar-css {\n    animation: surgir linear both;\n    animation-timeline: view();                 /* a animação acompanha a posição na tela */\n    animation-range: entry 0% entry 60%;\n  }\n  @keyframes surgir {\n    from { opacity: 0; transform: translateY(16px); }\n    to   { opacity: 1; transform: none; }\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .revelar-css { animation: none; opacity: 1; transform: none; }\n}',
              legenda:
                'A **rolagem animada nativa** roda com eficiência, mas o **suporte varia**: confira na MDN e mantenha o conteúdo visível no `@supports` falso. Exemplo ilustrativo.',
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
          titulo: 'Um botão magnético, com moderação',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                "const botao = document.querySelector('.magnetico');\nconst forca = 0.25;                       // fração do deslocamento do cursor\n\nbotao.addEventListener('pointermove', (ev) => {\n  if (ev.pointerType !== 'mouse') return;\n  const r = botao.getBoundingClientRect();\n  const dx = ev.clientX - (r.left + r.width / 2);\n  const dy = ev.clientY - (r.top + r.height / 2);\n  botao.style.transform = `translate(${dx * forca}px, ${dy * forca}px)`;\n});\nbotao.addEventListener('pointerleave', () => { botao.style.transform = ''; });",
              legenda:
                'O deslocamento fica em **poucos pixels**, e o botão continua **clicável e focável**. Em movimento reduzido, **não registre** os eventos. Exemplo ilustrativo.',
            },
          ],
        },
        {
          titulo: 'Roteiro para pedir interações',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Escolha a interação pelo propósito',
                  texto: 'O que ela ajuda a entender ou sentir?',
                },
                {
                  titulo: 'Defina limites numéricos',
                  texto: 'Ângulo máximo, deslocamento, duração, quantidade.',
                },
                {
                  titulo: 'Restrinja ao tipo de dispositivo',
                  texto: 'Mouse: tilt/magnético/cursor. Toque: alternativas.',
                },
                {
                  titulo: 'Garanta o equivalente de teclado',
                  texto: 'Foco = hover; navegação completa.',
                },
                {
                  titulo: 'Exija a versão sem movimento',
                  texto: 'Conteúdo igual, sem deslocamento.',
                },
                {
                  titulo: 'Cuide do desempenho',
                  texto: 'Passive listeners, `requestAnimationFrame`, poucos elementos.',
                },
                { titulo: 'Teste no celular e no teclado', texto: 'Antes de aprovar.' },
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
                'Crie uma página de "narrativa em rolagem" sobre a história de um chamado de TI (HTML, CSS e JS; dados fictícios):\n\n- 5 seções de tela cheia; cada uma revela título e texto ao entrar (IntersectionObserver, threshold 0.2).\n- Uma linha do tempo fixa na lateral que destaca a seção atual.\n- Parallax sutil no fundo: deslocamento máximo de 40px, só transform.\n- Sem JS ou com prefers-reduced-motion: tudo visível, sem deslocamento, sem parallax.\n- Navegável por teclado; a linha do tempo tem links com foco visível.\n- Em telas de toque, sem efeitos de cursor; áreas de toque de pelo menos 44px.\n- No máximo 3 elementos animados por seção; pause efeitos quando a aba estiver oculta.',
              legenda:
                'O pedido traz **limites**, **alternativas** e **acessibilidade** desde o início. Exemplo sintético.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Sites de produto, campanhas e portfólios usam essas técnicas, mas **interfaces de trabalho** (painéis, sistemas internos) pedem **sobriedade**: interações servem à **produtividade**. Saber **dosar** (e explicar por que uma página institucional pode ter parallax e um sistema de chamados não) mostra maturidade de produto.',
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
              texto: '**Informação essencial só no hover:** não funciona no toque nem no teclado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Alvos de toque pequenos:** frustram e causam erros.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Parallax exagerado:** pode causar enjoo em parte das pessoas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Eventos de rolagem pesados** sem otimização: a página engasga.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esconder o cursor do sistema** sem necessidade: a pessoa se perde.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Conteúdo invisível sem JavaScript:** revele por padrão e esconda só se o script carregar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**"Sequestrar" a rolagem:** mudar a velocidade ou a direção da rolagem confunde.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Todo efeito tem um custo de atenção.** Se a pessoa precisa entender um dado ou concluir uma tarefa, a interação **não pode atrapalhar**. Pergunte: isso ajuda ou é enfeite?',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma página de produto escondia as características em **cartões que só mostravam o texto no hover**. No celular, ninguém via as informações, e quem usava teclado também não. A correção foi **mostrar o texto sempre**, e manter o hover só para **realçar**. As conversões subiram, e o site ficou acessível. **Hover é um bônus, nunca o único caminho.**',
            },
          ],
        },
        {
          titulo: 'Por dentro: eventos, observadores e fluidez',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Escutar `scroll` dispara muitos eventos por segundo. **Boas práticas**: marcar o ouvinte como **passivo** (`{ passive: true }`) para não bloquear a rolagem; **agrupar** atualizações em `requestAnimationFrame`; usar **`IntersectionObserver`** para visibilidade e **`ResizeObserver`** para tamanhos; e mover trabalho para **CSS** sempre que possível (linhas do tempo de rolagem, `position: sticky`, `scroll-snap`). **Eventos de ponteiro** (`pointerdown`, `pointermove`, `pointerup`) unificam **mouse, toque e caneta**, e `ev.pointerType` permite diferenciar. Atualizar **variáveis CSS** por JavaScript (`--mx`, `--my`) permite que o CSS faça o desenho, simples e eficiente. O **`position: sticky`** e o **`scroll-snap`** resolvem muitas "narrativas de rolagem" **sem nenhum script**. Para **acessibilidade**, além do movimento reduzido, cuide do **foco** (não o "roube"), da **ordem lógica**, e da **rolagem com teclado** (setas, Page Down, Espaço), que não pode ser quebrada por bibliotecas de rolagem personalizada. Confira sempre **o suporte dos navegadores** das APIs mais novas.',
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
                  'Interações',
                  'hover, tilt, magnético, cursor, parallax, revelação, scrollytelling',
                ],
                ['Regras', 'nada essencial só no hover; toque; poucos efeitos; sem movimento'],
                ['Revelação', 'IntersectionObserver; conteúdo visível sem JS'],
                ['Tilt/magnético', 'só com mouse; pequenos'],
                ['Rolagem CSS', 'animation-timeline com @supports'],
                ['Desempenho', 'passive, rAF, CSS primeiro'],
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
                  'Por que não colocar informação essencial só no hover?',
                  'porque não funciona no toque nem no teclado',
                ],
                [
                  'Para que serve o IntersectionObserver?',
                  'para detectar quando um elemento entra na tela, sem escutar cada evento de rolagem',
                ],
                [
                  'Como tratar interações em telas de toque?',
                  'sem efeitos dependentes de mouse e com alvos de toque grandes',
                ],
                [
                  'O que fazer com movimento reduzido?',
                  'entregar o mesmo conteúdo, sem deslocamentos nem parallax',
                ],
                [
                  'Por que evitar "sequestrar" a rolagem?',
                  'porque muda o comportamento esperado e confunde quem usa a página',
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
                'Próxima aula: **3D, shaders e experiências imersivas**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
