import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'web.m04.a04',
  resumo:
    'Desempenho de páginas: Core Web Vitals (LCP, INP, CLS), caminho crítico de renderização, CSS que bloqueia, imagens, fontes, cache, medição com Lighthouse e orçamento de desempenho.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Rápido é uma funcionalidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Páginas lentas perdem visitantes, vendas e posições em buscadores. Estudos de grandes sites mostram que **cada fração de segundo a mais** reduz conversões, e parte importante do público brasileiro usa celulares simples e redes instáveis. A pergunta de desempenho não é "carrega rápido no meu computador?", e sim **"carrega bem no celular modesto com 4G fraco?"**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O Google resumiu a experiência em três métricas, os **Core Web Vitals**: **LCP** (quão rápido o conteúdo principal aparece), **INP** (quão rápido a página responde aos toques e cliques) e **CLS** (quanto o layout "pula" enquanto carrega).',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'LCP', texto: '*Largest Contentful Paint*: bom abaixo de 2,5 s.' },
                { termo: 'INP', texto: '*Interaction to Next Paint*: bom abaixo de 200 ms.' },
                { termo: 'CLS', texto: '*Cumulative Layout Shift*: bom abaixo de 0,1.' },
                { termo: 'Caminho crítico', texto: 'Tudo o que bloqueia a primeira pintura.' },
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
          titulo: 'O que acontece até a primeira pintura',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'HTML chega', texto: 'O navegador começa a ler e a montar o DOM.' },
                {
                  titulo: 'CSS bloqueia a pintura',
                  texto:
                    'Ele só pinta depois de conhecer o CSS que se aplica; CSS no `head` é **bloqueante**.',
                },
                {
                  titulo: 'Scripts podem bloquear',
                  texto: 'Um `script` comum interrompe a leitura do HTML até baixar e executar.',
                },
                {
                  titulo: 'Fontes e imagens',
                  texto: 'Chegam depois e podem mudar o layout (CLS) ou o texto (troca de fonte).',
                },
                { titulo: 'Primeira pintura e LCP', texto: 'Aparece o maior elemento visível.' },
              ],
            },
            {
              tipo: 'tabela',
              cabecalho: ['Recurso', 'Efeito', 'Como mitigar'],
              linhas: [
                ['CSS grande', 'atrasa tudo', 'dividir; entregar só o crítico primeiro; minificar'],
                ['`script` no `head`', 'bloqueia o HTML', '`defer` ou `type="module"`'],
                [
                  'imagem enorme',
                  'LCP lento',
                  'tamanho certo, AVIF/WebP, `fetchpriority="high"` na principal',
                ],
                [
                  'fonte web',
                  'texto invisível ou salto',
                  '`font-display: swap`, pré-carregar a principal, subconjunto',
                ],
                [
                  'sem `width`/`height` nas imagens',
                  'CLS alto',
                  'reservar o espaço com atributos ou `aspect-ratio`',
                ],
                ['muito JavaScript', 'INP ruim', 'dividir código, adiar o que não é urgente'],
              ],
            },
          ],
        },
        {
          titulo: 'Camadas de cache e compressão',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Técnica', 'O que faz'],
              linhas: [
                ['compressão (gzip, Brotli)', 'reduz o tamanho de texto em até 70-80%'],
                ['cache do navegador', '`Cache-Control` longo para arquivos com hash no nome'],
                ['CDN', 'entrega a partir de um servidor próximo do visitante'],
                ['HTTP/2 e HTTP/3', 'várias requisições em paralelo'],
                ['Service Worker', 'cache offline controlado pelo app'],
              ],
              legenda:
                'Arquivos com hash no nome (`app.4f3a2b.js`) podem ser guardados "para sempre": quando o conteúdo muda, o nome muda.',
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
          titulo: 'Boas práticas de carregamento',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'html',
              fonte:
                '<link rel="preload" href="/fontes/inter-var.woff2" as="font" type="font/woff2" crossorigin />\n<link rel="stylesheet" href="/css/app.css" />\n<script src="/js/app.js" defer></script>\n\n<img src="/img/capa-800.avif" alt="..." width="800" height="450"\n     fetchpriority="high" />        <!-- imagem principal -->\n<img src="/img/depoimento.avif" alt="..." width="120" height="120"\n     loading="lazy" decoding="async" /> <!-- as demais, sob demanda -->',
              legenda: 'Prioridade para o que aparece primeiro, preguiça para o resto.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Não use `loading="lazy"` na imagem principal da página: ela deve carregar logo. Use apenas nas que ficam abaixo da dobra.',
            },
          ],
        },
        {
          titulo: 'Medindo de verdade',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Ferramenta', 'Para quê'],
              linhas: [
                ['Lighthouse (F12)', 'auditoria em laboratório, com notas e sugestões'],
                ['PageSpeed Insights', 'mostra também dados de **usuários reais** (CrUX)'],
                ['aba Rede (F12)', 'tamanho, ordem e duração de cada arquivo'],
                ['aba Desempenho (F12)', 'onde o navegador gasta tempo, quadro a quadro'],
                ['WebPageTest', 'testa em aparelhos e redes específicos'],
                ['`web-vitals` (biblioteca)', 'mede os Core Web Vitals no seu próprio site'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Dados de **laboratório** (simulados) e dados **de campo** (usuários reais) costumam divergir. Decida pelos de campo quando estiverem disponíveis.',
            },
          ],
        },
        {
          titulo: 'Orçamento de desempenho',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Item', 'Exemplo de limite'],
              linhas: [
                ['JavaScript inicial', 'até 170 KB comprimido'],
                ['CSS crítico', 'até 50 KB'],
                ['Imagem principal', 'até 150 KB'],
                ['LCP em celular médio', 'até 2,5 s'],
                ['Total da página inicial', 'até 1 MB'],
              ],
              legenda:
                'Os números dependem do público e do produto. O importante é **ter um limite escrito** e checar a cada entrega, como num teste automatizado.',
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
                '**Otimizar sem medir.** Muito esforço em algo que não era o gargalo. Meça, ache o maior problema, corrija e meça de novo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Bibliotecas inteiras para uma função.** Uma dependência de 300 KB para formatar uma data pesa para todos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Imagens sem dimensões ou fontes sem reserva.** Causam saltos de layout que irritam e derrubam o CLS.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Carrossel de imagens na primeira tela.** Em geral piora o LCP e raramente é visto além do primeiro slide.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Terceiros** (analytics, chats, pixels de anúncios) são os maiores vilões silenciosos: cada um traz scripts, requisições e riscos de privacidade (LGPD). Carregue só os necessários e adie o restante.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Desempenho é tratado como requisito de produto. Equipes definem metas (por exemplo, LCP abaixo de 2,5 s para 75% dos acessos), monitoram continuamente e **bloqueiam entregas** que estouram o orçamento, por meio de verificações no pipeline de integração contínua. Em lojas virtuais, cada centésimo de segundo se traduz em receita; em sistemas internos, em produtividade. Saber ler o relatório do Lighthouse e priorizar correções é uma habilidade valorizada em qualquer vaga de front-end.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que o CSS é bloqueante',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O navegador evita mostrar uma página "sem estilo" que depois muda de aparência; por isso **adia a primeira pintura** até ter o CSS que se aplica ao conteúdo visível. É também por isso que o `link rel="stylesheet"` no `head` atrasa tudo, e que dividir o CSS em arquivos por tela ou por componente (carregando só o necessário) ajuda. Técnicas como o **CSS crítico em linha** (inserir no HTML só o estilo da parte visível inicial) aceleram a primeira pintura, ao custo de um pouco mais de complexidade no processo de build.',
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
                ['LCP', 'conteúdo principal visível; bom abaixo de 2,5 s'],
                ['INP', 'resposta às interações; bom abaixo de 200 ms'],
                ['CLS', 'estabilidade visual; bom abaixo de 0,1'],
                ['Bloqueantes', 'CSS no head e scripts sem `defer`'],
                ['Imagens', 'dimensões, formato moderno, `lazy` nas secundárias'],
                ['Medir', 'Lighthouse, PageSpeed, dados de campo'],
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
                ['O que mede o CLS?', 'quanto o layout muda de posição durante o carregamento'],
                ['Para que serve o `defer`?', 'executa o script depois do HTML, sem bloquear'],
                ['Por que não usar `lazy` na imagem principal?', 'atrasaria o LCP'],
                [
                  'Dados de laboratório e de campo são iguais?',
                  'não; os de campo vêm de usuários reais',
                ],
                [
                  'O que é um orçamento de desempenho?',
                  'limites escritos de tamanho e tempo, checados a cada entrega',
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
                'Próxima aula: **Projeto final: landing page responsiva com design system**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
