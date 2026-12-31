import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'web.m04.a01',
  resumo:
    'Arquitetura de CSS: convenção BEM, camadas com @layer, organização de arquivos, reset e base, componentes e utilitários, e como evitar CSS que só cresce.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Por que CSS precisa de arquitetura',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em um projeto pequeno, qualquer organização serve. Em um site com dezenas de telas e várias pessoas mexendo, o CSS vira um **terreno minado**: ninguém sabe se pode apagar uma regra, mudar um botão altera outra página, e a solução é sempre acrescentar mais uma linha (e mais um `!important`). **Arquitetura de CSS** é o conjunto de **convenções** que torna o estilo previsível: onde cada coisa fica, como se chama e qual o seu alcance.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O objetivo não é "código bonito": é poder **mudar sem medo**. Uma boa arquitetura faz com que alterar o botão afete **só botões**, e que apagar um componente apague também o seu CSS.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'BEM', texto: 'Convenção de nomes: Bloco, Elemento, Modificador.' },
                {
                  termo: 'Camadas',
                  texto: '`@layer` define a ordem de prioridade independente da especificidade.',
                },
                { termo: 'Componente', texto: 'Unidade visual com estilo autocontido.' },
                { termo: 'Utilitário', texto: 'Classe de uma única função (`.sr-only`, `.mt-4`).' },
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
          titulo: 'BEM: Bloco, Elemento, Modificador',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Parte', 'Notação', 'Exemplo'],
              linhas: [
                ['Bloco', '`.bloco`', '`.cartao`'],
                ['Elemento (parte do bloco)', '`.bloco__elemento`', '`.cartao__titulo`'],
                ['Modificador (variação)', '`.bloco--modificador`', '`.cartao--destaque`'],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'html',
              fonte:
                '<article class="cartao cartao--destaque">\n  <h3 class="cartao__titulo">Plano Pro</h3>\n  <p class="cartao__texto">Tudo do básico e mais.</p>\n  <a class="cartao__acao" href="/assinar">Assinar</a>\n</article>',
              legenda: 'O nome da classe já conta onde ela vive e o que ela é.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'No BEM, **toda classe tem o mesmo peso de especificidade** (uma classe). Sem aninhamento profundo, sem briga: vence a que vier por último ou a que estiver na camada superior.',
            },
          ],
        },
        {
          titulo: 'Camadas com @layer',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '@layer reset, base, componentes, utilitarios;\n\n@layer reset {\n  *, *::before, *::after { box-sizing: border-box; }\n  body { margin: 0; }\n}\n@layer base {\n  body { font: 1rem/1.6 system-ui, sans-serif; }\n}\n@layer componentes {\n  .botao { padding: .5rem 1rem; border-radius: .5rem; }\n}\n@layer utilitarios {\n  .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }\n}',
              legenda:
                'A ordem da primeira linha define quem vence: a **última camada** ganha, **independente da especificidade** dentro delas.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Com `@layer`, um utilitário simples como `.mt-4` vence um seletor complicado como `main .cartao > p` do componente, porque a camada de utilitários vem depois. Acabaram os `!important` defensivos.',
            },
          ],
        },
        {
          titulo: 'Estrutura de arquivos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Pasta ou arquivo', 'Conteúdo'],
              linhas: [
                ['`base/`', 'reset, variáveis, tipografia, elementos puros'],
                ['`layout/`', 'grades, contêineres, cabeçalho e rodapé'],
                ['`componentes/`', 'botão, cartão, formulário, modal (um arquivo cada)'],
                ['`utilitarios/`', 'classes de uso geral'],
                ['`temas/`', 'claro, escuro, alto contraste'],
              ],
              legenda:
                'O importante não é seguir um modelo famoso, e sim **escolher um e documentar**.',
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
          titulo: 'Refatorando um CSS bagunçado',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Liste os componentes',
                  texto: 'Botões, cartões, formulários, menus: o que se repete?',
                },
                {
                  titulo: 'Dê nomes por função',
                  texto: '`.botao`, `.cartao`, não `.azul-grande`.',
                },
                {
                  titulo: 'Reduza a especificidade',
                  texto: 'Troque cadeias por uma classe no elemento.',
                },
                { titulo: 'Agrupe por camada', texto: 'Reset, base, componentes, utilitários.' },
                {
                  titulo: 'Apague o que não é usado',
                  texto: 'Ferramentas de cobertura do F12 mostram CSS não aplicado.',
                },
                { titulo: 'Documente', texto: 'Um `README` com convenções e exemplos de uso.' },
              ],
            },
            {
              tipo: 'tabela',
              cabecalho: ['Antes', 'Depois'],
              linhas: [
                ['`div.topo ul li a.ativo`', '`.menu__link--ativo`'],
                ['`#principal .lista p span`', '`.lista__descricao`'],
                ['`.azul-grande { ... }`', '`.botao--primario`'],
                ['`.btn { color: red !important }`', 'regra em camada correta, sem `!important`'],
              ],
            },
          ],
        },
        {
          titulo: 'Quando escolher cada abordagem',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Abordagem', 'Ponto forte', 'Ponto de atenção'],
              linhas: [
                ['BEM + CSS puro', 'simples, sem ferramentas', 'nomes longos'],
                [
                  'Utilitários (Tailwind)',
                  'rápido, consistente, CSS final pequeno',
                  'HTML cheio de classes; aprender o vocabulário',
                ],
                ['CSS Modules', 'escopo automático por arquivo', 'exige ferramenta de build'],
                [
                  'CSS-in-JS',
                  'estilo ligado ao componente e a dados',
                  'custo em execução; menos usado hoje',
                ],
                ['Web Components + Shadow DOM', 'isolamento total', 'mais complexidade'],
              ],
              legenda:
                'Não existe a "melhor": escolha pela equipe, pelo projeto e pelo que ela já domina.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em equipes, a arquitetura de CSS aparece em **revisões de código**: um pull request que cria uma classe nova quando já havia um componente igual, ou que usa `!important`, é questionado. Muitas empresas mantêm um **guia de estilo vivo** (como o Storybook) mostrando cada componente e seus estados. Quem entra no time lê essa documentação antes de escrever qualquer linha, e o resultado é um produto com aparência consistente, mesmo com dezenas de pessoas contribuindo.',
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
                '**Nomes pela aparência** (`.vermelho`, `.grande`). Quando o design mudar, o nome mente. Prefira nomes por função.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Aninhamento profundo** (Sass ou CSS nesting com 5 níveis). Gera seletores pesados e acoplados à estrutura do HTML.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Estilos globais por engano.** Seletores de tipo soltos (`p { ... }` em um componente) vazam para o resto do site.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**CSS morto acumulado.** Ninguém apaga porque "pode ser usado em algum lugar". Meça a cobertura e remova.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Misturar convenções.** BEM em uma parte, utilitários em outra e estilos inline em uma terceira confundem quem chega. Escolha e avise o time.',
            },
          ],
        },
        {
          titulo: 'Por dentro: como as camadas decidem a ordem',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Na cascata, as camadas entram **antes da especificidade**: primeiro compara-se a camada (a declarada por último vence), e só depois, dentro da mesma camada, a especificidade e a ordem. Estilos **sem camada** vencem os que estão em camada (para declarações normais), o que serve como "válvula de escape". Com `!important`, a ordem das camadas se **inverte**: a camada mais antiga vence. Esse desenho permite que bibliotecas externas fiquem em uma camada baixa, sempre fáceis de sobrescrever pelo seu código.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Escolha uma convenção de nomes e escreva no README.',
                'Use `@layer` para controlar a ordem em vez de brigar com especificidade.',
                'Revise o CSS não usado a cada ciclo de entregas.',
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
                ['BEM', 'bloco, elemento (`__`), modificador (`--`)'],
                ['`@layer`', 'ordem entre camadas vence a especificidade'],
                ['Camadas comuns', 'reset, base, componentes, utilitários'],
                ['Nomes', 'por função, não por aparência'],
                ['Escopo', 'estilo de componente não vaza'],
                ['Documentação', 'convenções no README'],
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
                ['O que significa BEM?', 'bloco, elemento e modificador'],
                [
                  'Qual vence: a camada declarada por último ou a mais específica?',
                  'a camada declarada por último',
                ],
                ['Por que nomear por função?', 'a aparência muda; a função permanece'],
                ['Como achar CSS não usado?', 'ferramenta de cobertura do navegador'],
                ['Por que aninhar pouco?', 'evita acoplar ao HTML e seletores pesados'],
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
                'Próxima aula: **CSS e acessibilidade: foco, contraste e movimento**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
