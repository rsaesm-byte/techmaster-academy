import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'github.m02.a04',
  resumo:
    'GitHub Pages, README e portfólio: publicar sites estáticos, domínio próprio e HTTPS, deploy por Actions, README eficaz, perfil do GitHub, projetos fixados, capturas, demonstrações e boas práticas de portfólio.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Sua vitrine na internet',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **GitHub Pages** hospeda **sites estáticos** (HTML, CSS, JavaScript e arquivos) direto de um repositório, de graça e com HTTPS. É perfeito para portfólios, documentação de projetos, páginas de produtos e aplicações que rodam inteiramente no navegador. Junto com um **README** bem escrito e um **perfil** organizado, forma o seu **portfólio profissional público**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É a **vitrine de uma loja**: quem passa na rua (recrutadores, colegas, clientes) vê em segundos o que você faz, e entra para ver mais se gostar do que viu.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Peça', 'Função', 'Quem vê'],
              linhas: [
                [
                  'Perfil (README do perfil)',
                  'apresentação pessoal, tecnologias, contato',
                  'todos que visitam sua conta',
                ],
                ['Projetos fixados', 'até 6 repositórios em destaque', 'idem'],
                ['README do projeto', 'o que é, como usar, como rodar', 'quem abre o repositório'],
                ['Site no Pages', 'demonstração viva do projeto', 'qualquer pessoa com o link'],
                [
                  'Releases e issues organizadas',
                  'sinais de projeto cuidado',
                  'quem avalia a qualidade',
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
          titulo: 'Como o Pages publica',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Modo', 'Como funciona', 'Quando usar'],
              linhas: [
                [
                  'A partir de um branch/pasta',
                  'publica a raiz ou `/docs` de um branch',
                  'sites simples, sem build',
                ],
                [
                  'Por GitHub Actions',
                  'o workflow gera o site (build) e o publica',
                  'React, Vite, Astro, MkDocs, Jekyll, etc.',
                ],
              ],
              legenda:
                'O endereço padrão é `https://usuario.github.io/repositorio/`. O repositório `usuario.github.io` vira o site principal da conta.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Como o site fica em `/repositorio/`, ferramentas de build precisam do **caminho base** correto (`base` no Vite, `homepage` no React, `baseurl` no Jekyll). Caminhos absolutos como `/imagem.png` quebram.',
            },
          ],
        },
        {
          titulo: 'Um bom README',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Seção', 'Conteúdo', 'Dica'],
              linhas: [
                [
                  'Título e frase de uma linha',
                  'o que é e para quem',
                  'os primeiros 30 segundos decidem se a pessoa continua',
                ],
                [
                  'Demonstração',
                  'captura de tela, GIF ou link do site',
                  'mostre antes de explicar',
                ],
                ['Funcionalidades', 'lista curta do que faz', 'só o essencial'],
                ['Tecnologias', 'linguagens e bibliotecas', 'em uma linha ou selos'],
                [
                  'Como rodar',
                  'passos de instalação e uso, que **funcionem**',
                  'teste em uma pasta limpa',
                ],
                ['Estrutura / decisões', 'organização e escolhas', 'mostra raciocínio'],
                ['Testes e status', 'como testar; selo do CI', 'mostra maturidade'],
                ['Licença e contato', 'o que é permitido; como falar com você', ''],
              ],
            },
          ],
        },
        {
          titulo: 'O perfil como cartão de visitas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Elemento', 'Boa prática'],
              linhas: [
                ['foto e nome', 'reais e profissionais'],
                ['bio', 'uma frase com sua área e foco (ex.: "Dados e automação")'],
                [
                  'README do perfil',
                  'repositório com seu nome de usuário e um `README.md`: apresentação curta, projetos, contato',
                ],
                ['projetos fixados', 'os 4 a 6 melhores, com descrição e README'],
                ['atividade', 'commits regulares, mesmo pequenos'],
                ['links', 'LinkedIn e site pessoal'],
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
          titulo: 'Publicando um site com Actions',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'name: Deploy\non:\n  push:\n    branches: [main]\npermissions:\n  contents: read\n  pages: write\n  id-token: write\nconcurrency:\n  group: pages\n  cancel-in-progress: true\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with: { node-version: 22, cache: npm }\n      - run: npm ci\n      - run: npm run build\n      - uses: actions/upload-pages-artifact@v3\n        with: { path: dist }\n  deploy:\n    needs: build\n    runs-on: ubuntu-latest\n    environment:\n      name: github-pages\n    steps:\n      - uses: actions/deploy-pages@v4',
              legenda:
                'Em Settings > Pages, escolha "GitHub Actions" como origem. A cada push no `main`, o site é refeito e publicado.',
            },
          ],
        },
        {
          titulo: 'Um README enxuto',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                '# Painel de Chamados\nAcompanhe chamados de TI em um quadro kanban que funciona offline, direto no navegador.\n\n![captura de tela](docs/captura.png)\n**Demonstração:** https://usuario.github.io/painel-chamados/\n\n## Funcionalidades\n- Quadro com colunas arrastáveis\n- Importa e exporta em JSON\n- Funciona sem internet\n\n## Tecnologias\nHTML, CSS e JavaScript (sem dependências)\n\n## Como rodar\n1. Baixe o repositório\n2. Abra `index.html` no navegador\n\n## Licença\nMIT',
              legenda: 'Curto, visual e com um caminho claro: ver, entender, testar.',
            },
          ],
        },
        {
          titulo: 'Passos para um portfólio que convence',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Escolha poucos projetos bons',
                  texto: 'Três projetos completos valem mais que vinte pela metade.',
                },
                {
                  titulo: 'Dê a cada um um README e uma demonstração',
                  texto: 'Quem avalia raramente roda o código; o site vivo ajuda muito.',
                },
                {
                  titulo: 'Use dados sintéticos',
                  texto: 'Nunca publique dados de clientes ou da empresa.',
                },
                { titulo: 'Mostre o raciocínio', texto: 'Decisões, desafios e o que aprendeu.' },
                { titulo: 'Mantenha vivo', texto: 'Corrija, atualize e responda issues.' },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Para cada projeto, escreva uma frase de **impacto**: "automatiza o relatório mensal, reduzindo o trabalho de duas horas para cinco minutos".',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Recrutadores e gestores técnicos olham o GitHub de candidatos, principalmente juniores, para avaliar **código real, organização e evolução**. Um perfil cuidado, com projetos que rodam e explicam a si mesmos, compensa a falta de experiência formal. Em empresas, o mesmo raciocínio vale para documentação interna: um README e um site de documentação (Pages, MkDocs) reduzem perguntas repetidas e aceleram a entrada de novas pessoas.',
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
                '**Publicar segredos ou dados reais** no repositório ou no site; o Pages é **público** (em planos gratuitos, mesmo de repositórios privados, o site publicado pode ser público).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**README vazio** ou só com o nome do projeto.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Instruções que não funcionam:** teste os passos do zero antes de publicar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Caminho base errado**, que deixa o site em branco no Pages (`404` nos arquivos).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Copiar projetos de tutoriais** sem personalização, sem entender o que fez.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Repositórios abandonados e bagunçados** em destaque. Arquive ou deixe privado o que não representa você.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Respeite licenças:** imagens, fontes e códigos de terceiros só podem ser usados conforme a licença. Cite a origem.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma pessoa em transição de carreira tinha 25 repositórios sem descrição. Ela fixou quatro (um painel de dados, um automatizador de planilhas, uma API e um jogo simples), escreveu um README com captura de tela e link de demonstração em cada um, arquivou o resto e criou o README do perfil. Em duas semanas passou a ser chamada para entrevistas em que as perguntas partiam dos próprios projetos: "por que escolheu essa estrutura?", "como testou?". A conversa deixou de ser sobre o currículo e passou a ser sobre o trabalho dela.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o que é um site estático',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um site estático é formado por arquivos prontos, que o servidor entrega **sem executar código no servidor**: HTML, CSS, JavaScript, imagens. Isso o torna barato, rápido e seguro (não há banco nem backend para invadir). Quando precisa de dados dinâmicos, o JavaScript do navegador chama APIs externas ou armazena no próprio navegador (`localStorage`, IndexedDB). Geradores como Vite, Astro, Jekyll e MkDocs **produzem** esses arquivos a partir de código-fonte e Markdown, e o CI/CD do GitHub Actions automatiza a publicação, fechando o ciclo: você dá push e o site atualiza.',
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
                ['Pages', 'hospeda sites estáticos grátis'],
                ['README', 'vitrine do projeto'],
                ['Perfil', 'bio, README do perfil, fixados'],
                ['Deploy', 'Actions publica a cada push'],
                ['Base path', '`/repositorio/` no endereço'],
                ['Portfólio', 'poucos projetos, bem documentados'],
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
                ['O que o GitHub Pages hospeda?', 'sites estáticos, direto de um repositório'],
                [
                  'O que um bom README precisa mostrar logo no início?',
                  'o que é o projeto e uma demonstração',
                ],
                [
                  'Por que o caminho base importa no Pages?',
                  'o site fica em /repositorio/ e caminhos absolutos quebram',
                ],
                ['Quantos projetos fixar?', 'os melhores, até seis'],
                [
                  'Que cuidado ter com dados em portfólio?',
                  'usar sempre dados sintéticos, nunca reais',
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
                'Você concluiu a teoria de **GitHub**.',
                'Pratique: publique um projeto seu com README, CI simples e site no Pages.',
                'Próximos passos naturais: **Java** e **C#**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
