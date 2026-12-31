import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'web.m04.a05',
  resumo:
    'Projeto final de Web: planejar e construir uma landing page responsiva com design system próprio (tokens, componentes, temas), acessível, performática e publicada, com checklist de entrega.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Tudo o que você aprendeu em um só projeto',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O projeto final reúne os quatro módulos: HTML semântico, CSS organizado, layout responsivo com Flexbox e Grid, temas, acessibilidade e desempenho. A **landing page** é o formato ideal porque tem uma meta clara (levar a pessoa a uma ação, como se inscrever ou entrar em contato), seções bem definidas e exige cuidado tanto com o visual quanto com a clareza da mensagem.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Design system',
                  texto: 'Tokens (cores, espaços, tipografia) e componentes reutilizáveis.',
                },
                {
                  termo: 'Seções',
                  texto: 'Hero, benefícios, prova social, planos, perguntas e contato.',
                },
                {
                  termo: 'Chamada para ação',
                  texto: 'O botão principal que a página existe para levar a clicar.',
                },
                { termo: 'Definição de pronto', texto: 'Checklist que o projeto precisa cumprir.' },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Escolha um tema **real e pequeno**: o serviço de um conhecido, uma ideia sua, uma versão fictícia de um produto. O realismo ajuda a decidir o que escrever e a tratar o projeto como portfólio.',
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
          titulo: 'Estrutura da página',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Seção', 'Objetivo', 'Componentes'],
              linhas: [
                [
                  'Hero',
                  'explicar o valor em 5 segundos',
                  'título, subtítulo, botão principal, imagem',
                ],
                ['Benefícios', 'mostrar por que importa', 'três a seis cartões com ícone e texto'],
                ['Como funciona', 'reduzir a dúvida', 'passos numerados'],
                ['Prova social', 'gerar confiança', 'depoimentos, números, logos'],
                ['Planos ou preços', 'facilitar a decisão', 'cartões comparáveis com destaque'],
                ['Perguntas frequentes', 'remover objeções', '`details` e `summary`'],
                ['Contato / cadastro', 'converter', 'formulário curto e acessível'],
                ['Rodapé', 'completar', 'links, privacidade, redes'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Escreva o texto **antes** de desenhar. Layouts feitos com "lorem ipsum" escondem problemas de comprimento e de mensagem.',
            },
          ],
        },
        {
          titulo: 'Design system mínimo',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '@layer tokens, base, componentes, utilitarios;\n\n@layer tokens {\n  :root {\n    color-scheme: light dark;\n    --cor-marca: oklch(0.55 0.2 260);\n    --cor-fundo: light-dark(#fff, #0b1220);\n    --cor-texto: light-dark(#0f172a, #e5e7eb);\n    --espaco-1: .5rem; --espaco-2: 1rem; --espaco-3: 2rem; --espaco-4: 4rem;\n    --raio: .75rem;\n    --fs-0: 1rem; --fs-1: 1.25rem; --fs-2: clamp(1.5rem, 1rem + 2vw, 2.25rem); --fs-3: clamp(2rem, 1.2rem + 4vw, 3.5rem);\n  }\n}',
              legenda: 'Tokens de cor, espaço, raio e tipografia em uma camada própria.',
            },
          ],
        },
        {
          titulo: 'Componentes essenciais',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Componente', 'Cuidados'],
              linhas: [
                ['`.botao` (primário, secundário)', 'foco visível, 44px, contraste, estados'],
                ['`.cartao`', 'semântica (`article`), título e ação claros'],
                ['`.secao`', 'espaçamento vertical consistente, `max-width` do conteúdo'],
                ['`.formulario`', 'labels, erros acessíveis, `autocomplete`'],
                ['`.faq`', '`details`/`summary` nativos, acessíveis por padrão'],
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
          titulo: 'Plano de trabalho',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina a meta e o público',
                  texto: 'Quem é, o que precisa decidir, qual a ação principal.',
                },
                {
                  titulo: 'Escreva o conteúdo',
                  texto: 'Título claro, benefícios objetivos, perguntas reais.',
                },
                {
                  titulo: 'Monte o esqueleto semântico',
                  texto: 'HTML sem CSS; confira a ordem e os títulos.',
                },
                {
                  titulo: 'Crie os tokens e a base',
                  texto: 'Cores, espaços, tipografia, reset, camadas.',
                },
                {
                  titulo: 'Construa mobile-first',
                  texto: 'Uma coluna, depois breakpoints guiados pelo conteúdo.',
                },
                {
                  titulo: 'Acrescente tema escuro e preferências',
                  texto: '`prefers-color-scheme` e movimento reduzido.',
                },
                {
                  titulo: 'Teste e meça',
                  texto: 'Teclado, zoom 400%, leitor de tela, Lighthouse.',
                },
                {
                  titulo: 'Publique e documente',
                  texto: 'GitHub Pages e um README com decisões e capturas de tela.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Checklist de entrega',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Área', 'Critério'],
              linhas: [
                ['HTML', 'um `h1`, títulos em ordem, landmarks, `lang`, `alt` em imagens'],
                ['CSS', 'tokens, camadas, sem `!important`, sem alturas fixas'],
                ['Responsivo', '320px a 1920px sem rolagem horizontal'],
                [
                  'Acessibilidade',
                  'foco visível, contraste AA, navegação por teclado, formulários rotulados',
                ],
                ['Desempenho', 'LCP abaixo de 2,5 s no celular simulado, imagens com dimensões'],
                ['Conteúdo', 'chamada para ação clara; texto revisado'],
                ['Publicação', 'link funcionando, README, repositório organizado'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Meta realista para uma primeira versão: Lighthouse acima de 90 em desempenho, acessibilidade, boas práticas e SEO, em modo celular.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Projetos finais como este viram a **peça central do portfólio**. Ao apresentá-lo em uma entrevista, descreva o problema, as decisões (por que Grid aqui, por que tokens ali), as métricas atingidas e o que você faria diferente. Essa narrativa mostra raciocínio e maturidade, algo que recrutadores valorizam mais que a quantidade de efeitos visuais. Se possível, registre antes e depois do Lighthouse e uma lista curta de aprendizados no README.',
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
                '**Começar pelo visual.** Sem mensagem e estrutura, a página fica bonita e inútil. Defina a meta primeiro.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Texto genérico** ("somos líderes em soluções inovadoras"). Fale do benefício concreto para a pessoa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Vários botões principais.** Se tudo é destaque, nada é. Uma ação principal por tela.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer o celular até o fim.** Teste a cada etapa, não só no final.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Dados e imagens de terceiros.** Use fotos com licença livre ou próprias; não copie o layout, o texto ou as imagens de outros sites. Em formulários reais, informe como os dados serão usados (LGPD).',
            },
          ],
        },
        {
          titulo: 'Por dentro: o que torna uma landing page eficaz',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A eficácia vem de **clareza** e **atrito baixo**. A pessoa precisa entender em poucos segundos o que é, para quem é e o que fazer; depois, a ação deve ser simples (poucos campos, botão visível, feedback imediato). Equipes testam variações (testes A/B), medem a **taxa de conversão** e iteram. Mesmo sem ferramentas de análise, você pode pedir a duas ou três pessoas que usem a página em voz alta: onde hesitam é onde a página falha. Esse teste informal, simples e barato, costuma revelar mais do que horas de ajustes visuais.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Itere em pequenas entregas: versão mínima no ar, melhorias depois.',
                'Peça feedback de pessoas reais e anote o que mudou.',
                'Guarde os tokens e componentes: eles viram o início do seu próximo projeto.',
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
                ['Meta', 'uma ação principal clara'],
                ['Seções', 'hero, benefícios, prova, planos, FAQ, contato'],
                ['Design system', 'tokens, camadas, componentes'],
                ['Qualidade', 'teclado, zoom, contraste, Lighthouse'],
                ['Publicação', 'Pages com README'],
                ['Narrativa', 'problema, decisões, resultado'],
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
                  'Por que escrever o texto antes do layout?',
                  'evita esconder problemas de mensagem e de tamanho',
                ],
                [
                  'O que são tokens de design?',
                  'valores nomeados (cor, espaço, tipografia) reutilizáveis',
                ],
                ['Quantas ações principais por tela?', 'uma'],
                ['Que ferramenta mede acessibilidade e desempenho?', 'o Lighthouse'],
                [
                  'O que mostrar numa entrevista sobre o projeto?',
                  'problema, decisões, métricas e aprendizados',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Parabéns e próximos passos',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Você concluiu a teoria de **HTML, CSS e a Web**, os 4 módulos e 20 aulas.',
                'Caminhos naturais: **JavaScript** para dar vida às páginas, **Vue** para criar interfaces em componentes e **UX** para decidir o que construir.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
