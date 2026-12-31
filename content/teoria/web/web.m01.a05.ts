import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'web.m01.a05',
  resumo:
    'Projeto final do módulo: planejar e construir um portfólio (estrutura, seções, estilo responsivo), versionar com Git e publicar gratuitamente no GitHub Pages, com checklist de qualidade.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Juntando tudo em algo seu',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Aprender HTML e CSS só vira habilidade quando você **constrói e publica** algo. O **portfólio** é o projeto ideal: é pequeno, é seu, serve de vitrine para vagas e estágios e exercita estrutura, estilo, responsividade e acessibilidade. O objetivo não é ficar perfeito: é **publicar uma primeira versão** e melhorar aos poucos.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Estrutura', texto: 'header, main com seções, footer.' },
                {
                  termo: 'Estilo',
                  texto: 'tipografia legível, cores com bom contraste, layout flexível.',
                },
                {
                  termo: 'Versionamento',
                  texto: 'Git guarda o histórico; GitHub hospeda o código.',
                },
                { termo: 'Publicação', texto: 'GitHub Pages serve o site gratuitamente.' },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Um portfólio bom responde em **10 segundos**: quem é você, o que faz, o que já fez (com links) e como falar com você.',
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
          titulo: 'Estrutura sugerida',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Seção', 'Conteúdo', 'Tag principal'],
              linhas: [
                ['Cabeçalho', 'nome, cargo e navegação por âncoras', '`header` + `nav`'],
                ['Sobre', '2 a 3 frases e uma foto com `alt`', '`section`'],
                [
                  'Projetos',
                  'cartões com título, descrição, tecnologias e link',
                  '`section` + `article`',
                ],
                ['Habilidades', 'lista curta, sem barras de porcentagem', '`ul`'],
                ['Contato', 'e-mail, LinkedIn, GitHub', '`address` ou `ul`'],
                ['Rodapé', 'ano e links', '`footer`'],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'html',
              fonte:
                '<section id="projetos" aria-labelledby="t-proj">\n  <h2 id="t-proj">Projetos</h2>\n  <article class="cartao">\n    <h3>Gestor de salas</h3>\n    <p>App web para registrar atendimentos. HTML, CSS e JavaScript.</p>\n    <a href="https://github.com/usuario/projeto">Ver código</a>\n  </article>\n</section>',
              legenda: 'Cada projeto é um `article` com título e link.',
            },
          ],
        },
        {
          titulo: 'Estilo mínimo que funciona',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '* { box-sizing: border-box; }\nbody { margin: 0; font: 1rem/1.6 system-ui, sans-serif; color: #0f172a; }\nmain { max-width: 60rem; margin: 0 auto; padding: 1rem; }\n.projetos { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr)); }\n.cartao { border: 1px solid #cbd5e1; border-radius: .5rem; padding: 1rem; }\na:focus-visible, button:focus-visible { outline: 3px solid #2563eb; outline-offset: 2px; }',
              legenda: 'Grid com colunas automáticas: responsivo sem media queries.',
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
          titulo: 'Do arquivo ao ar',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Crie o repositório',
                  texto: 'No GitHub, um repositório público, por exemplo `meu-portfolio`.',
                },
                {
                  titulo: 'Envie os arquivos',
                  texto: '`git init`, `git add .`, `git commit -m "Primeira versão"`, `git push`.',
                },
                {
                  titulo: 'Ative o Pages',
                  texto: 'Em Settings, Pages: escolha a branch `main` e a pasta raiz.',
                },
                {
                  titulo: 'Aguarde alguns minutos',
                  texto: 'O endereço fica no formato `usuario.github.io/meu-portfolio`.',
                },
                {
                  titulo: 'Teste no celular',
                  texto: 'Abra o link, navegue com o teclado e rode o Lighthouse.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'git init\ngit add .\ngit commit -m "Primeira versão do portfólio"\ngit branch -M main\ngit remote add origin https://github.com/usuario/meu-portfolio.git\ngit push -u origin main',
              legenda: 'Troque `usuario` pelo seu nome de usuário.',
            },
          ],
        },
        {
          titulo: 'Checklist de qualidade antes de publicar',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Item', 'Como verificar'],
              linhas: [
                ['Título e `lang` definidos', 'olhar o `head`'],
                ['Um `h1` e títulos em ordem', 'inspecionar a estrutura'],
                ['Imagens com `alt`', 'revisar uma a uma'],
                ['Contraste suficiente', 'extensão ou ferramentas do navegador'],
                ['Funciona sem rolagem horizontal em 320px', 'modo responsivo do F12'],
                ['Navegável por teclado', 'Tab por toda a página'],
                ['Links funcionam', 'clicar em todos'],
                ['Sem dados pessoais indevidos', 'telefone e endereço só se quiser'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Rode o **Lighthouse** (aba no F12) em modo celular. Acessibilidade, SEO e boas práticas acima de 90 já é um ótimo ponto de partida.',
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
                '**Esperar o site perfeito para publicar.** Publique a versão mínima e itere; o histórico do Git mostra sua evolução.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Caminhos de arquivo quebrados.** No Pages, o site vive em `/nome-do-repositório/`. Use caminhos **relativos** (`css/estilo.css`), sem barra inicial.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Diferença de maiúsculas e minúsculas.** `Foto.JPG` funciona no Windows e falha no servidor, que diferencia. Padronize em minúsculas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Projetos sem descrição e sem link.** Quem avalia não adivinha o que você fez. Diga o problema, a solução e a tecnologia.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Segredos no repositório público.** Senhas, chaves de API e dados reais de clientes **nunca** devem ir para o Git. Mesmo se apagados, ficam no histórico.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Recrutadores e gestores costumam olhar o portfólio por poucos minutos, então a clareza vale mais do que o enfeite. Eles procuram evidências: código no GitHub com histórico de commits, projetos que funcionam no ar, texto objetivo sobre o problema resolvido e o seu papel. Mostrar a evolução, mesmo com projetos pequenos, conta muito. Vale também escrever um README que explique como rodar cada projeto e quais decisões você tomou. Esse hábito de documentar e publicar é o mesmo que será pedido em qualquer equipe de tecnologia.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o que é o GitHub Pages',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O GitHub Pages é um serviço de **hospedagem estática**: ele entrega seus arquivos HTML, CSS, JS e imagens exatamente como estão, sem executar código no servidor. Por isso é gratuito, rápido e seguro para portfólios e documentação. Cada `push` na branch publicada dispara uma nova publicação automática. Para algo que precise de banco de dados ou login próprio, você acrescenta uma API externa; o site continua estático.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Mantenha um `README` curto explicando o projeto.',
                'Faça commits pequenos com mensagens claras.',
                'Atualize o portfólio a cada projeto novo que concluir.',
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
                ['Portfólio', 'quem sou, o que fiz, como falar comigo'],
                ['Estrutura', 'header, seções, footer, semântica'],
                ['Layout', 'grid com `auto-fit` e `minmax`'],
                ['Publicar', 'Git, GitHub, Pages'],
                ['Caminhos', 'relativos e em minúsculas'],
                ['Segredos', 'nunca no repositório'],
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
                  'Por que usar caminhos relativos no Pages?',
                  'o site fica dentro de uma subpasta do domínio',
                ],
                [
                  'O que é hospedagem estática?',
                  'entrega arquivos prontos, sem código no servidor',
                ],
                [
                  'Por que não publicar chaves de API?',
                  'ficam expostas, inclusive no histórico do Git',
                ],
                ['Que ferramenta mede acessibilidade e SEO?', 'o Lighthouse do navegador'],
                [
                  'O que cada projeto do portfólio deve ter?',
                  'título, descrição, tecnologias e link',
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
                'Você concluiu o **módulo 1 de Web**. Os módulos 2, 3 e 4 aprofundam CSS: seletores, caixa, Flexbox, Grid, responsivo, temas, animações, arquitetura e desempenho.',
                'Depois, vá para **JavaScript** ou **Vue** para dar vida às páginas.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
