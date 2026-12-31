import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'web.m03.a04',
  resumo:
    'Propriedades customizadas (variáveis CSS), escopo e herança, temas claro e escuro com prefers-color-scheme e atributo data-theme, tokens de design, color-scheme e persistência da escolha.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Valores nomeados e reutilizáveis',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'As **variáveis CSS** (propriedades customizadas) guardam valores com um nome: cores, espaços, raios, sombras. Em vez de repetir `#2563eb` em 40 lugares, você escreve `var(--cor-primaria)`. Mudou de ideia? Altera em **um** ponto. Mais que isso: ao contrário das variáveis de pré-processadores (Sass), as do CSS **existem no navegador**, respeitam a cascata e podem ser **trocadas em tempo de execução**, o que torna os temas (claro, escuro, alto contraste) quase triviais.',
            },
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                ':root {\n  --cor-primaria: #2563eb;\n  --raio: .5rem;\n  --espaco: 1rem;\n}\n.botao {\n  background: var(--cor-primaria);\n  border-radius: var(--raio);\n  padding: calc(var(--espaco) / 2) var(--espaco);\n}',
              legenda: 'Declare com `--nome`, use com `var(--nome)`.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Variáveis seguem a **herança**: se um componente redefine `--cor-primaria`, só ele e seus filhos mudam. Isso permite variações locais, como um cartão "perigo" com outra cor, sem classes novas para cada propriedade.',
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
          titulo: 'Tokens de design em camadas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Camada', 'Exemplo', 'Papel'],
              linhas: [
                [
                  'Primitiva',
                  '`--azul-500: #2563eb`',
                  'paleta bruta; não é usada direto nos componentes',
                ],
                [
                  'Semântica',
                  '`--cor-acao: var(--azul-500)`',
                  'dá **significado** (ação, perigo, texto, fundo)',
                ],
                [
                  'Componente',
                  '`--botao-fundo: var(--cor-acao)`',
                  'ajuste específico de um componente',
                ],
              ],
              legenda:
                'Para trocar o tema, mude só a camada **semântica**; os componentes seguem sem alteração.',
            },
          ],
        },
        {
          titulo: 'Tema escuro: três maneiras combinadas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Mecanismo', 'Como funciona'],
              linhas: [
                ['`prefers-color-scheme`', 'segue a configuração do sistema'],
                ['atributo `data-theme`', 'escolha manual: `<html data-theme="dark">`'],
                [
                  '`color-scheme`',
                  'faz o navegador pintar barras de rolagem e campos no tema certo',
                ],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                ':root { color-scheme: light dark; --fundo: #fff; --texto: #0f172a; }\n\n@media (prefers-color-scheme: dark) {\n  :root { --fundo: #0b1220; --texto: #e5e7eb; }\n}\n:root[data-theme="light"] { --fundo: #fff;    --texto: #0f172a; }\n:root[data-theme="dark"]  { --fundo: #0b1220; --texto: #e5e7eb; }\n\nbody { background: var(--fundo); color: var(--texto); }',
              legenda: 'Sistema por padrão, com escolha manual que prevalece.',
            },
          ],
        },
        {
          titulo: 'Recursos úteis',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Recurso', 'Uso'],
              linhas: [
                ['`var(--x, valor)`', 'valor reserva quando a variável não existe'],
                ['`calc()`', 'contas com variáveis'],
                ['`color-mix()`', 'misturar cores (hover mais escuro, fundos suaves)'],
                ['`light-dark(a, b)`', 'escolhe um valor conforme o tema'],
                ['`@property`', 'declara tipo e valor inicial: permite animar variáveis'],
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
          titulo: 'Alternar o tema e lembrar da escolha',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const raiz = document.documentElement;\nconst salvo = localStorage.getItem("tema");\nif (salvo) raiz.dataset.theme = salvo;\n\ndocument.querySelector("#alternar").addEventListener("click", () => {\n  const atual = raiz.dataset.theme ??\n    (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");\n  const novo = atual === "dark" ? "light" : "dark";\n  raiz.dataset.theme = novo;\n  localStorage.setItem("tema", novo);\n});',
              legenda: 'Lê a preferência salva, alterna e grava.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Aplique o tema **antes** de a página aparecer (um pequeno script no `head`). Senão, a pessoa vê um "piscar" branco antes do modo escuro: o chamado *flash* de tema.',
            },
          ],
        },
        {
          titulo: 'Variáveis em componentes',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '.alerta { --cor: #0369a1; border-left: .25rem solid var(--cor); background: color-mix(in srgb, var(--cor) 10%, transparent); }\n.alerta.perigo { --cor: #b91c1c; }\n.alerta.sucesso { --cor: #15803d; }',
              legenda: 'Uma variável local gera três variações.',
            },
          ],
        },
        {
          titulo: 'Alterando variáveis com JavaScript',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte: 'document.documentElement.style.setProperty("--tamanho-base", "18px");',
              legenda: 'Útil para controles de tamanho de letra e preferências do usuário.',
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
                '**Esquecer de testar o contraste no modo escuro.** Cores que passam no claro podem falhar no escuro.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Escurecer só o fundo.** Imagens, sombras e bordas também precisam de revisão; um preto puro (`#000`) cansa a vista, prefira um escuro suave.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Variável com erro de digitação.** `var(--cor-primria)` não gera erro: a propriedade fica inválida e a regra é ignorada. Use o inspetor.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar variáveis dentro de media queries.** `@media (min-width: var(--x))` **não funciona**; variáveis não valem nas condições.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Guardar o tema em `localStorage` sem tratamento.** Em navegação privada ou com bloqueio, pode lançar erro; envolva em `try/catch`.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Design systems de empresas grandes são, em essência, um conjunto de tokens e componentes alimentados por variáveis. Trocar a identidade visual de um produto, criar uma versão white-label para um cliente ou lançar o modo de alto contraste passa a ser uma questão de redefinir algumas variáveis. Isso reduz bugs e acelera entregas. Para quem está começando, praticar com um pequeno conjunto de tokens no seu portfólio já ensina o raciocínio que aparece em qualquer time de front-end.',
            },
          ],
        },
        {
          titulo: 'Por dentro: variáveis são valores calculados em tempo de execução',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Diferente de um pré-processador, que substitui o valor **antes** de gerar o CSS, o navegador resolve `var(--x)` **na hora de calcular o estilo** de cada elemento, seguindo a herança. É por isso que alterar `--fundo` na raiz repinta a página sem recompilar nada. O custo é pequeno, mas mudar variáveis muito altas na árvore pode forçar o recálculo de muitos elementos; em animações frequentes, prefira variáveis em elementos locais.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Nomeie por **função** (`--cor-texto`), não por aparência (`--cinza-claro`).',
                'Defina tudo em `:root` e especialize em componentes.',
                'Ofereça escolha manual de tema, respeitando a preferência do sistema por padrão.',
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
                ['Variável', '`--nome` e `var(--nome)`'],
                ['Herança', 'variáveis seguem a cascata'],
                ['Tokens', 'primitivos, semânticos e de componente'],
                ['Tema escuro', '`prefers-color-scheme`, `data-theme`, `color-scheme`'],
                ['Persistência', '`localStorage` com `try/catch`'],
                ['Flash de tema', 'aplique o tema antes de pintar'],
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
                ['Como declarar e usar uma variável?', '`--x: valor;` e `var(--x)`'],
                [
                  'O que é `color-scheme`?',
                  'avisa o navegador quais temas a página suporta, para campos e barras',
                ],
                [
                  'Por que nomear variáveis por função?',
                  'a aparência muda com o tema, a função não',
                ],
                ['Variáveis funcionam em `@media`?', 'não'],
                [
                  'Como evitar o piscar no modo escuro?',
                  'aplicar o tema com um script no `head`, antes de pintar',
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
                'Próxima aula: **CSS: transições e animações**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
