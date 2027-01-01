import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'claude.m03.a05',
  resumo:
    'Transições entre telas e microinterações: linguagem de movimento, entrada e saída, feedback, skeleton, cascata, tokens de movimento, View Transitions, continuidade, estados de carregamento, erro, sucesso, acessibilidade e orçamento de tempo.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Uma linguagem de movimento, não animações soltas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em vez de animar cada coisa separadamente, defina uma **linguagem de movimento**: **poucas regras que valem para o sistema todo**. Assim o movimento fica **consistente**, **previsível** e **barato de manter**. As regras cobrem **entrada**, **saída**, **feedback**, **carregamento**, **cascata** e **transição entre telas**. Os números viram **tokens de movimento** (`--duracao-curta`, `--duracao-media`, `--curva-entrada`), e você pede ao Claude para **usá-los em todo lugar**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'A linguagem de movimento é como as **regras de trânsito** de uma cidade: todos os carros seguem as mesmas. Se cada motorista inventa suas regras, a cidade vira um caos; se todos seguem, o fluxo é natural, mesmo sem ninguém pensar nisso.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Situação', 'Regra (exemplo)', 'Por quê'],
              linhas: [
                [
                  'Entrada de tela ou item',
                  'sobe 8 px e surge em 250 ms, ease-out',
                  'apresenta sem chamar atenção demais',
                ],
                ['Saída', '150 ms, mais rápida que a entrada', 'a pessoa já decidiu seguir'],
                [
                  'Feedback de clique',
                  'o botão afunda (1 a 2 px) em 100 ms',
                  'confirma que a ação foi recebida',
                ],
                [
                  'Erro em campo',
                  'sacudida curta (2 ou 3 oscilações de 4 px)',
                  'chama atenção ao problema',
                ],
                [
                  'Sucesso',
                  'marca de "salvo" que aparece e some em 1,5 s',
                  'confirma sem exigir fechar',
                ],
                [
                  'Carregamento',
                  'skeleton no formato do conteúdo',
                  'evita roda girando eterna e saltos de layout',
                ],
                ['Lista', 'cascata de 30 a 40 ms por item, total ≤ 400 ms', 'ritmo sem espera'],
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
          titulo: 'Tokens de movimento',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                ':root {\n  --duracao-curta: 120ms;      /* feedback: cliques, hover */\n  --duracao-media: 250ms;      /* entradas de itens e painéis */\n  --duracao-longa: 400ms;      /* entradas de tela inteira */\n  --curva-entrada: cubic-bezier(0.2, 0.8, 0.2, 1);   /* chega rápido, freia suave */\n  --curva-saida:   cubic-bezier(0.4, 0, 1, 1);       /* acelera para sair */\n  --distancia-entrada: 8px;\n}\n@media (prefers-reduced-motion: reduce) {\n  :root { --duracao-curta: 1ms; --duracao-media: 1ms; --duracao-longa: 1ms; --distancia-entrada: 0px; }\n}',
              legenda:
                'Com tokens, **uma regra de movimento reduzido no `:root`** já desliga o movimento do sistema inteiro, **se** todas as animações usarem os tokens. Exemplo ilustrativo.',
            },
          ],
        },
        {
          titulo: 'Skeleton e estados',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '.skeleton {\n  background: linear-gradient(90deg, #1b2b32 25%, #24383f 37%, #1b2b32 63%);\n  background-size: 400% 100%;\n  animation: brilho 1400ms linear infinite;\n  border-radius: 4px;\n}\n@keyframes brilho {\n  from { background-position: 100% 0; }\n  to   { background-position: 0 0; }\n}\n.skeleton.linha  { height: 14px; margin: 10px 0; }\n.skeleton.titulo { height: 22px; width: 60%; }',
              legenda:
                'O **skeleton** reserva o **espaço do conteúdo** (evitando "saltos" de layout) e dá sensação de progresso. Anime só o brilho, e pare com movimento reduzido. Exemplo ilustrativo.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Estado', 'O que mostrar'],
              linhas: [
                ['Carregando (< 1 s)', 'nada, ou um indicador discreto'],
                ['Carregando (1 a 10 s)', 'skeleton ou indicador com contexto'],
                ['Vazio', 'mensagem e ação ("Nenhum chamado. Criar o primeiro")'],
                ['Erro', 'o que houve, o que fazer e botão para tentar de novo'],
                ['Sucesso', 'confirmação curta, sem bloquear'],
                ['Offline', 'aviso claro e o que continua funcionando'],
              ],
            },
          ],
        },
        {
          titulo: 'Transições entre telas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **continuidade** entre telas ajuda a pessoa a não se perder: o item clicado "vira" a tela de detalhe, ou o conteúdo desliza na direção lógica. Em aplicativos de uma página só, a **View Transition API** pode fazer isso com pouco código, **se houver suporte** (confira a MDN). Sem a API, a troca é **imediata**, e o sistema continua funcionando.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                "function navegar(atualizarDOM) {\n  const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;\n  if (!document.startViewTransition || semMovimento) {\n    atualizarDOM();\n    return;\n  }\n  document.startViewTransition(atualizarDOM);\n}",
              legenda:
                'A função respeita a **ausência de suporte** e o **movimento reduzido**. O CSS pode personalizar a animação com `::view-transition-old(root)` e `::view-transition-new(root)`. Exemplo ilustrativo.',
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
          titulo: 'Microinterações de feedback',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '.botao:active { transform: translateY(1px) scale(0.98); transition-duration: var(--duracao-curta); }\n\n.campo[aria-invalid="true"] { animation: sacudir var(--duracao-media) var(--curva-entrada); border-color: var(--cor-erro); }\n@keyframes sacudir {\n  20% { transform: translateX(-4px); } 40% { transform: translateX(4px); }\n  60% { transform: translateX(-3px); } 80% { transform: translateX(3px); }\n}\n\n.aviso-salvo { animation: aparecer-sumir 1500ms ease both; }\n@keyframes aparecer-sumir {\n  0%   { opacity: 0; transform: translateY(4px); }\n  15%  { opacity: 1; transform: translateY(0); }\n  85%  { opacity: 1; }\n  100% { opacity: 0; }\n}',
              legenda:
                'O erro **não depende só do movimento**: também usa **cor** e deve ter **texto** ("e-mail inválido") e `aria-invalid` para leitores de tela. Exemplo ilustrativo.',
            },
          ],
        },
        {
          titulo: 'Roteiro para orquestrar o movimento',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Liste os momentos do sistema',
                  texto: 'Entrar, sair, clicar, carregar, errar, concluir, trocar de tela.',
                },
                { titulo: 'Defina uma regra por momento', texto: 'Duração, curva, distância.' },
                { titulo: 'Crie os tokens', texto: 'Um arquivo de movimento.' },
                {
                  titulo: 'Peça ao Claude para aplicar em tudo',
                  texto: '"Use somente os tokens de movimento."',
                },
                {
                  titulo: 'Revise a coerência',
                  texto: 'Todos os botões reagem igual? Todas as listas entram igual?',
                },
                {
                  titulo: 'Defina o orçamento de tempo',
                  texto: 'Nenhuma cascata passa de 400 ms.',
                },
                { titulo: 'Teste sem movimento', texto: 'E com tecnologias assistivas.' },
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
                'Aplique a linguagem de movimento do projeto (tokens em movimento.css) a esta página:\n\n- Telas: entram com fade + subida de --distancia-entrada em --duracao-longa; saem em 150ms.\n- Lista de chamados: cascata de 35ms por item, máximo 400ms no total.\n- Botões: afundam 1px ao clicar (--duracao-curta). Mesmo efeito no foco do teclado.\n- Formulário: campo inválido sacode uma vez E mostra mensagem de texto abaixo (aria-live="polite").\n- Carregamento: skeleton no formato da lista (3 linhas), sem spinner.\n- Use SOMENTE os tokens; se faltar algum, proponha em vez de inventar um valor.\n- prefers-reduced-motion: só fades curtos, sem deslocamento.',
              legenda:
                'Este pedido **cita tokens**, **impõe limites** e exige **texto e acessibilidade** além do movimento. Exemplo sintético.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Equipes de produto mantêm **guias de movimento** como parte do sistema de design. Microinterações bem pensadas reduzem **erros e dúvidas** ("salvou?" "enviou?"), e as mal pensadas irritam e **custam desempenho**. Saber **conectar cada animação a uma função** é o que separa design de enfeite.',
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
              texto: '**Cada tela com um movimento diferente:** inconsistência gera confusão.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Entradas lentas demais:** a pessoa espera para usar o que já viu.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Cascata longa:** 30 itens × 50 ms = 1,5 s de espera.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Spinner sem fim:** prefira skeleton e mensagem se demorar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Comunicar erro só pelo movimento ou pela cor:** inclua texto e semântica.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Bloquear a interface durante a animação.**',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Ignorar movimento reduzido.**' },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Transições não corrigem navegação confusa.** Se a pessoa não sabe onde está, uma animação elegante não resolve: revise a estrutura primeiro.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma tela de formulário salvava sem qualquer sinal, e as pessoas clicavam **duas vezes** por dúvida, duplicando registros. Adicionou-se um **estado do botão** ("Salvando..."), uma **marca de "salvo"** que some em 1,5 s e o botão **desabilitado** durante o envio. As duplicidades caíram a quase zero: **microinteração é prevenção de erro**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: princípios de movimento',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Boas linguagens de movimento seguem princípios: **propósito** (cada animação responde a uma pergunta do usuário), **continuidade** (mostrar de onde veio e para onde vai), **hierarquia** (o mais importante se move primeiro ou com mais ênfase), **brevidade** (a maioria dura entre 100 e 400 ms) e **consistência** (mesmas regras para as mesmas situações). As **curvas** comunicam caráter: saídas **aceleram** (partem), entradas **freiam** (chegam), e **overshoot** sugere energia ou humor. Pesquisas de usabilidade apontam que atrasos acima de cerca de **100 ms** já são percebidos como não instantâneos, e acima de **1 s** a pessoa perde o fio; por isso o **feedback imediato** é crucial e **indicadores de progresso** entram depois de cerca de 1 s. Em acessibilidade, o atributo `aria-live` anuncia mudanças a leitores de tela, e o `prefers-reduced-motion` reduz o deslocamento. As **View Transitions entre páginas** e as **transições compartilhadas** são recursos em evolução: confira sempre o **suporte** e mantenha o **fallback**.',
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
                ['Linguagem de movimento', 'poucas regras para todo o sistema'],
                ['Tokens', 'durações, curvas e distâncias'],
                ['Feedback', 'confirmar cliques, erros e sucesso'],
                ['Skeleton', 'reserva o espaço e mostra progresso'],
                ['Cascata', 'curta: total ≤ 400 ms'],
                ['Fallback', 'sem suporte ou movimento reduzido'],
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
                  'O que é uma linguagem de movimento?',
                  'um conjunto de poucas regras de animação válidas para todo o sistema',
                ],
                [
                  'Por que a saída deve ser mais rápida que a entrada?',
                  'porque a pessoa já decidiu seguir em frente',
                ],
                [
                  'Para que serve um skeleton?',
                  'para reservar o espaço do conteúdo e indicar carregamento sem saltos de layout',
                ],
                [
                  'Por que usar tokens de movimento?',
                  'para manter consistência e poder ajustar ou desligar o movimento em um só lugar',
                ],
                [
                  'Como tratar navegadores sem View Transitions?',
                  'fazendo a troca de tela imediata, sem animação',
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
                'Próxima aula: **Qualidade visual: acessibilidade, desempenho e tendências**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
