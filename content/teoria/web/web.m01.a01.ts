import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'web.m01.a01',
  resumo:
    'HTML como estrutura e significado: documento básico, elementos semânticos, títulos, listas, links, imagens com texto alternativo, atributos e como o navegador monta a página.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O esqueleto de toda página',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Toda página da web, do blog pessoal à loja gigante, começa com **HTML** (*HyperText Markup Language*). Ele não é uma linguagem de programação: é uma linguagem de **marcação**. Você envolve o conteúdo com **etiquetas (tags)** que dizem **o que cada pedaço é**: isto é um título, isto é um parágrafo, isto é uma lista, isto é um link. O navegador lê essas marcações e monta a página; o CSS cuida da aparência e o JavaScript, do comportamento.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em um **documento do Word com estilos**: "Título 1", "Parágrafo", "Lista". O HTML faz esse papel na web. A pergunta central é sempre **"o que é isto?"**, e não "como deve parecer?". A aparência vem depois, no CSS.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Elemento',
                  texto:
                    'Etiqueta de abertura + conteúdo + etiqueta de fechamento: `<p>texto</p>`.',
                },
                {
                  termo: 'Atributo',
                  texto: 'Informação extra na abertura: `href`, `src`, `alt`, `class`, `id`.',
                },
                {
                  termo: 'Semântica',
                  texto: 'Escolher a tag que descreve o significado do conteúdo.',
                },
                {
                  termo: 'DOM',
                  texto: 'A árvore de elementos que o navegador constrói a partir do HTML.',
                },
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
          titulo: 'Anatomia de um documento',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'html',
              fonte:
                '<!DOCTYPE html>\n<html lang="pt-BR">\n<head>\n  <meta charset="UTF-8" />\n  <meta name="viewport" content="width=device-width, initial-scale=1" />\n  <title>Meu portfólio</title>\n</head>\n<body>\n  <header><h1>Ricardo Saes</h1></header>\n  <main>\n    <p>Estudante de Sistemas de Informação.</p>\n  </main>\n  <footer><small>2026</small></footer>\n</body>\n</html>',
              legenda: 'O mínimo de um documento bem formado.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Parte', 'Função'],
              linhas: [
                ['`<!DOCTYPE html>`', 'avisa o navegador: use o HTML moderno'],
                ['`lang="pt-BR"`', 'idioma; ajuda leitores de tela, tradutores e buscadores'],
                ['`<head>`', 'informações **sobre** a página (não aparecem nela)'],
                ['`charset UTF-8`', 'acentos e símbolos corretos'],
                ['`viewport`', 'sem ela, o celular exibe a página "encolhida"'],
                ['`<body>`', 'tudo o que o usuário vê'],
              ],
            },
          ],
        },
        {
          titulo: 'Elementos semânticos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tag', 'Significado'],
              linhas: [
                ['`header`', 'cabeçalho da página ou da seção'],
                ['`nav`', 'conjunto de links de navegação'],
                ['`main`', 'conteúdo principal (um por página)'],
                ['`section`', 'seção temática, normalmente com título'],
                ['`article`', 'conteúdo independente (notícia, post)'],
                ['`aside`', 'conteúdo relacionado, lateral'],
                ['`footer`', 'rodapé'],
                ['`h1` a `h6`', 'hierarquia de títulos'],
              ],
              legenda:
                'Compare com `div` e `span`: são genéricos e **não dizem nada** sobre o conteúdo.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Use **um `h1` por página** e não pule níveis (de `h2` direto para `h4`). Leitores de tela usam os títulos como "sumário" para navegar.',
            },
          ],
        },
        {
          titulo: 'Texto, listas, links e imagens',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'html',
              fonte:
                '<h2>Contato</h2>\n<p>Me escreva em <a href="mailto:oi@exemplo.com">oi@exemplo.com</a>.</p>\n<ul>\n  <li>Sorocaba, SP</li>\n  <li>Python e automação</li>\n</ul>\n<ol>\n  <li>Estudar</li>\n  <li>Praticar</li>\n</ol>\n<img src="foto.jpg" alt="Ricardo sorrindo diante de um quadro branco" width="320" height="240" />',
              legenda: '`ul` lista sem ordem, `ol` lista numerada, `a` link, `img` imagem.',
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
          titulo: 'Escolhendo a tag certa',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Conteúdo', 'Tag adequada', 'Tag errada comum'],
              linhas: [
                ['Menu do site', '`nav` com `ul` de links', 'vários `div` com cliques'],
                ['Botão que executa ação', '`button`', '`div` estilizado como botão'],
                ['Link para outra página', '`a href`', '`span` com JavaScript'],
                ['Título da seção', '`h2`', '`p` em negrito grande'],
                ['Dados em linhas e colunas', '`table`', '`div` alinhados'],
                ['Citação', '`blockquote`', '`p` com aspas'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Um `button` ganha **de graça** foco por teclado, tecla Enter e Espaço, e é anunciado como botão. Um `div` com `onclick` não ganha nada disso: você teria de reconstruir tudo à mão.',
            },
          ],
        },
        {
          titulo: 'Texto alternativo em imagens',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Situação', '`alt` recomendado'],
              linhas: [
                ['Foto que informa algo', 'descreva o que mostra e por que importa'],
                ['Imagem decorativa', '`alt=""` (vazio), para ser ignorada'],
                ['Imagem que é um link', 'descreva o **destino** ("Ir para a página inicial")'],
                ['Gráfico', 'resuma a conclusão e ofereça os dados em texto'],
              ],
            },
            {
              tipo: 'texto',
              texto:
                'O `alt` aparece quando a imagem falha, é lido por leitores de tela e é usado pelos buscadores. Escrever `alt="imagem"` ou `alt="foto1.jpg"` não ajuda ninguém.',
            },
          ],
        },
        {
          titulo: 'Como o navegador monta a página',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Baixa o HTML', texto: 'Recebe o texto da página pela rede.' },
                {
                  titulo: 'Constrói o DOM',
                  texto: 'Transforma as marcações em uma árvore de elementos.',
                },
                { titulo: 'Baixa CSS, imagens e scripts', texto: 'Referenciados no HTML.' },
                { titulo: 'Calcula o layout', texto: 'Define tamanho e posição de cada caixa.' },
                {
                  titulo: 'Pinta na tela',
                  texto: 'Desenha o resultado e reage a cliques e rolagem.',
                },
              ],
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
                '**`div` para tudo ("divite").** Páginas sem semântica funcionam mal em leitores de tela, SEO e manutenção.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Escolher título pelo tamanho.** `h3` não é "um título menor"; é o terceiro nível da hierarquia. Ajuste o tamanho no CSS.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer de fechar tags** ou aninhar errado (`<b><i></b></i>`). O navegador tenta consertar, mas de forma imprevisível.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Imagem sem `width` e `height`.** O texto "pula" quando a imagem carrega, prejudicando a experiência.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Links "clique aqui".** Leitores de tela listam os links fora de contexto; use textos que façam sentido sozinhos ("Baixar o currículo em PDF").',
            },
          ],
        },
        {
          titulo: 'Por dentro: o HTML é tolerante',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Diferente de muitas linguagens, o HTML **não dá erro de sintaxe**: o navegador segue regras de recuperação e entrega **alguma** página. Isso é conveniente e perigoso, porque um erro passa despercebido e aparece só em outro navegador ou em outra situação. Por isso vale usar um **validador** (o W3C Validator), um editor com formatação automática e revisar o DOM nas **ferramentas do desenvolvedor** (F12), onde você vê a árvore **como o navegador a entendeu**, não como você a escreveu.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Comece pelo conteúdo e pela estrutura, sem se preocupar com a aparência.',
                'Teste navegando só com o teclado (Tab) e veja se faz sentido.',
                'Mantenha um `h1` e uma hierarquia de títulos lógica.',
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
                ['HTML', 'linguagem de marcação: dá significado ao conteúdo'],
                ['Elemento e atributo', 'tag de abertura e fechamento; informações extras'],
                ['Semântica', 'header, nav, main, section, article, footer'],
                ['Imagens', 'sempre com `alt` adequado'],
                ['`lang` e `viewport`', 'idioma e exibição correta no celular'],
                ['DOM', 'árvore que o navegador constrói'],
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
                ['HTML é linguagem de programação?', 'não, é de marcação'],
                ['Por que usar `button` e não `div`?', 'teclado, foco e acessibilidade de graça'],
                ['Quantos `h1` por página?', 'um, com hierarquia lógica abaixo'],
                ['Qual `alt` usar em imagem decorativa?', 'vazio: `alt=""`'],
                ['O que é o DOM?', 'a árvore de elementos montada pelo navegador'],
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
                'Próxima aula: **CSS: cores, texto, a caixa e a cascata**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
