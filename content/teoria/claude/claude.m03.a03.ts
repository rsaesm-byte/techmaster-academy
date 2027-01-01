import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'claude.m03.a03',
  resumo:
    'Efeitos visuais que dão identidade: gradientes, malhas de cor, vidro fosco com backdrop-filter, brilho com box-shadow, textura de grão, bento grid, rolagem animada, View Transition API, contraste, desempenho, um efeito de assinatura.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Um catálogo para dar personalidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Alguns **efeitos** aparecem com frequência em sistemas com personalidade: **gradientes e malhas de cor**, **vidro fosco**, **brilho**, **textura de grão**, **bento grid**, **rolagem animada** e **transições entre telas**. Cada um tem **um uso, um custo e uma armadilha**. A regra de ouro é ter **um efeito de assinatura** (o que só o seu sistema tem) e deixar o resto **discreto**: muitos efeitos competindo viram ruído e pesam no desempenho.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Efeitos são **temperos**: um toque de pimenta define o prato; um vidro cheio de pimenta, não dá para comer. Escolha **um tempero principal** e use o resto com a mão leve.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Efeito', 'O que é', 'Cuidado'],
              linhas: [
                [
                  'Gradiente / malha de cor',
                  'fundos com mudança de tom',
                  'não disputar com o texto; conferir o contraste',
                ],
                [
                  'Vidro fosco (glassmorphism)',
                  'painel translúcido com `backdrop-filter: blur()`',
                  'precisa de fundo interessante atrás e contraste do texto; custo de desempenho',
                ],
                [
                  'Brilho (glow)',
                  '`box-shadow` colorido ou `filter: drop-shadow`',
                  'combina com interfaces escuras; cuidado com excesso',
                ],
                [
                  'Textura (grão)',
                  'ruído sutil sobre o fundo',
                  'tira o ar "plástico"; mantenha leve',
                ],
                [
                  'Bento grid',
                  'blocos de tamanhos diferentes em grade',
                  'cada bloco conta uma coisa; responsivo',
                ],
                [
                  'Rolagem animada',
                  'elementos reagem à rolagem (`animation-timeline`)',
                  'suporte varia: confira; ofereça alternativa',
                ],
                [
                  'Transições entre telas',
                  'View Transition API anima a troca de telas',
                  'suporte varia: confira; o sistema deve funcionar sem ela',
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
          titulo: 'Vidro, brilho e malha de cor',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '.painel-vidro {\n  background: rgba(255, 255, 255, 0.08);              /* branco translúcido */\n  border: 1px solid rgba(255, 255, 255, 0.18);        /* borda fina clara */\n  backdrop-filter: blur(14px) saturate(120%);         /* desfoca o que está ATRÁS */\n  -webkit-backdrop-filter: blur(14px) saturate(120%);\n  border-radius: 12px;\n  color: #f4f7fb;                                     /* texto claro com contraste */\n}\n\n.brilho {\n  box-shadow: 0 0 0 1px rgba(63, 167, 160, 0.5),\n              0 0 24px rgba(63, 167, 160, 0.35);      /* brilho suave ciano */\n}\n\n.fundo-malha {\n  background:\n    radial-gradient(40% 50% at 20% 20%, rgba(94, 92, 230, 0.55), transparent 70%),\n    radial-gradient(45% 55% at 80% 30%, rgba(0, 200, 190, 0.45), transparent 70%),\n    radial-gradient(50% 60% at 50% 90%, rgba(255, 140, 90, 0.35), transparent 70%),\n    #0b1220;                                          /* malha: várias "manchas" de cor sobrepostas */\n}',
              legenda:
                'Uma **malha de cor** é feita de vários gradientes radiais sobrepostos. O **vidro** só aparece se houver **algo atrás**. Confira sempre o contraste do texto **sobre o pior ponto** do fundo. Exemplo ilustrativo.',
            },
          ],
        },
        {
          titulo: 'Textura e bento grid',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '/* Grão: uma camada de ruído por cima, sem capturar cliques */\n.com-graos::after {\n  content: "";\n  position: fixed; inset: 0;\n  background-image: url("grao.png");      /* pequena imagem de ruído (ex.: 128×128) repetida */\n  opacity: 0.06;\n  pointer-events: none;\n}\n\n/* Bento: blocos de tamanhos diferentes em uma grade */\n.bento {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  grid-auto-rows: 140px;\n  gap: 12px;\n}\n.bento .grande { grid-column: span 2; grid-row: span 2; }\n.bento .largo  { grid-column: span 2; }\n@media (max-width: 700px) {\n  .bento { grid-template-columns: repeat(2, 1fr); }\n}',
              legenda:
                'O arquivo `grao.png` é um exemplo: use uma textura sua ou gerada por você, **leve** e livre de direitos. No bento, **cada bloco conta uma coisa** e o layout se reorganiza em telas pequenas.',
            },
          ],
        },
        {
          titulo: 'Rolagem animada e transições entre telas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Duas tecnologias modernas merecem **cautela**: a **rolagem animada** (`animation-timeline: scroll()` ou `view()`) e a **View Transition API** (`document.startViewTransition`). **O suporte dos navegadores varia e muda com o tempo**: confira na documentação da MDN antes de depender delas. O caminho seguro é **melhoria progressiva**: o sistema **funciona sem elas**, e os navegadores que suportam ganham o efeito.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                "// Transição entre telas com melhoria progressiva\nfunction trocarTela(atualizar) {\n  if (!document.startViewTransition) {\n    atualizar();                           // sem suporte: troca direta, sem animação\n    return;\n  }\n  document.startViewTransition(() => atualizar());\n}\n\n// uso\ntrocarTela(() => {\n  document.querySelector('#conteudo').innerHTML = '<h2>Detalhes do chamado</h2>';\n});",
              legenda:
                'Se o navegador não tem a API, o código **apenas atualiza a tela**. Exemplo ilustrativo; teste nos navegadores que você atende.',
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
          titulo: 'Um pedido de efeito com limites claros',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Crie um cartão de resumo em vidro fosco sobre uma malha de cor (HTML e CSS):\n\n- Fundo da página: malha escura azul-violeta e verde-azulada, com 3 manchas desfocadas.\n- Cartão: branco a 8% de opacidade, borda clara de 1px, blur de 14px, raio 12px.\n- Texto claro; garanta contraste 4.5:1 sobre o ponto mais claro do fundo (verifique).\n- Brilho suave apenas na borda do cartão ao focar com teclado ou passar o mouse.\n- Se backdrop-filter não for suportado, use fundo sólido escuro com 85% de opacidade.\n- Sem imagens externas. Sem animação contínua. Respeite prefers-reduced-motion.',
              legenda:
                'Note o **plano B** (se não houver suporte) e o **limite** de efeitos. Exemplo sintético.',
            },
          ],
        },
        {
          titulo: 'Roteiro para adotar efeitos com cuidado',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Escolha um efeito de assinatura', texto: 'O resto fica simples.' },
                { titulo: 'Defina onde ele aparece', texto: 'Em poucos lugares, com propósito.' },
                { titulo: 'Teste o contraste do texto', texto: 'No pior ponto do fundo.' },
                {
                  titulo: 'Ofereça plano B',
                  texto: 'Navegadores sem suporte e modo de movimento reduzido.',
                },
                {
                  titulo: 'Meça o desempenho',
                  texto: 'Em um celular simples; desfoques grandes pesam.',
                },
                {
                  titulo: 'Guarde os valores em tokens',
                  texto: 'Desfoque, opacidade e brilho viram variáveis.',
                },
                {
                  titulo: 'Reavalie com a tela real',
                  texto: 'Efeito bonito no teste pode atrapalhar no uso.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Avaliando o contraste por código',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function luminancia([r, g, b]) {\n  const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };\n  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);\n}\nfunction contraste(a, b) {\n  const [l1, l2] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);\n  return (l1 + 0.05) / (l2 + 0.05);\n}\nconsole.log(contraste([255, 255, 255], [0, 0, 0]).toFixed(1));        // 21.0 (máximo)\nconsole.log(contraste([244, 247, 251], [94, 92, 230]).toFixed(1));    // confira se passa de 4.5',
              legenda:
                'A razão de contraste usa a **luminância relativa** (fórmula da WCAG). O mínimo para texto comum é **4,5:1**. Preto sobre branco dá 21:1. Use a ferramenta de contraste do seu navegador para conferir de verdade. Exemplo não executado aqui.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em produtos reais, efeitos chamativos disputam espaço com **desempenho e acessibilidade**. O profissional maduro sabe dizer "**esse efeito custa X e ajuda em Y**" e propor **alternativas leves**. Peça ao Claude, sempre, o **plano B** e a **justificativa** de cada efeito.',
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
              texto: '**Vidro sem nada atrás:** vira um retângulo cinza desfocado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Texto sobre gradiente vivo sem checar o contraste.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`backdrop-filter` em muitos elementos grandes:** pesa, principalmente em celulares.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Brilho e neon em tudo:** cansa a vista e apaga a hierarquia.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Depender de recursos novos sem plano B:** o sistema pode quebrar em alguns navegadores.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Textura pesada** (imagem grande) para um efeito quase invisível.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Efeitos que competem entre si:** sem assinatura clara.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Efeitos não substituem conteúdo e usabilidade.** Se a pessoa não encontra o botão, o vidro mais bonito do mundo não ajuda.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma equipe aplicou vidro fosco em **todos** os cartões de um painel. Em notebooks simples, a rolagem ficou irregular, e o texto sobre as áreas mais claras tinha **contraste insuficiente**. A solução foi manter o vidro **apenas no cabeçalho** (o efeito de assinatura), usar **fundos sólidos** nos cartões e revisar o contraste. O sistema ficou **mais leve, legível e reconhecível**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: custo de cada efeito',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O `backdrop-filter` exige que o navegador **renderize o que está atrás** do elemento em uma camada separada e aplique o desfoque **a cada quadro** em que algo muda; por isso o custo cresce com a **área** e com o **raio** do desfoque. Sombras grandes e `filter` pesados têm custo semelhante. Já gradientes são baratos de desenhar, mas **animar** gradientes exige repintar (prefira animar uma **camada** com `transform`). A **rolagem animada** moderna (linhas do tempo de animação) tem a vantagem de rodar **fora da thread principal** em muitos casos, com fluidez maior do que escutar eventos de rolagem em JavaScript. A **View Transition API** captura "fotos" das telas antes e depois e anima entre elas; por isso é preciso cuidado com **elementos repetidos** e com **nomes de transição** únicos. Em todos os casos, **meça** com as ferramentas de desempenho do navegador (aba de desempenho, quadros por segundo) em aparelhos representativos, e guarde um **orçamento**: por exemplo, "no máximo dois efeitos pesados por tela".',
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
                ['Efeitos', 'gradiente, vidro, brilho, grão, bento, rolagem, transição'],
                ['Assinatura', 'um efeito marcante; resto discreto'],
                ['Vidro', 'precisa de fundo atrás e contraste'],
                ['Suporte', 'melhoria progressiva e plano B'],
                ['Custo', 'desfoque e sombras grandes pesam'],
                ['Contraste', 'mínimo 4,5:1 no texto'],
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
                  'O que é o efeito de assinatura?',
                  'um efeito marcante e exclusivo do sistema, com os demais discretos',
                ],
                [
                  'O que o backdrop-filter faz?',
                  'desfoca o que está atrás do elemento, criando o efeito de vidro',
                ],
                [
                  'O que fazer ao usar recursos novos do navegador?',
                  'usar melhoria progressiva, com plano B para quem não tem suporte',
                ],
                ['Qual o contraste mínimo para texto comum?', '4,5 para 1'],
                [
                  'Por que limitar efeitos pesados por tela?',
                  'porque desfoques e sombras grandes prejudicam o desempenho',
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
                'Próxima aula: **Movimento com JavaScript, Canvas e 3D**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
