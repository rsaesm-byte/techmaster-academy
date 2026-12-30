import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'fundamentos.m02.a04',
  resumo:
    'O que acontece entre digitar um endereço e ver a página: o DNS traduz nomes em números, o navegador pede a página por HTTP e o HTTPS protege a conversa.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Do nome à página',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Pessoas lembram de nomes (exemplo.com); as redes trabalham com números (endereços IP). O **DNS** é a "lista telefônica" que traduz um no outro. Depois, o navegador conversa com o servidor usando o **HTTP**, um protocolo de pedido e resposta, e o **HTTPS** adiciona criptografia a essa conversa.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Digitar uma URL dispara uma pequena cadeia de eventos: consultar o DNS, abrir uma conexão segura, enviar o pedido HTTP, receber a resposta e desenhar a página, que pode disparar novos pedidos (imagens, estilos, scripts).',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'DNS', texto: 'Sistema que converte nomes de domínio em endereços IP.' },
                { termo: 'HTTP', texto: 'Protocolo de pedido e resposta usado pela web.' },
                { termo: 'HTTPS', texto: 'HTTP dentro de uma conexão criptografada (TLS).' },
                { termo: 'URL', texto: 'O endereço completo de um recurso na web.' },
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
          titulo: 'Anatomia de uma URL',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'https://www.exemplo.com:443/curso/aula?id=7#resumo\n└─┬─┘   └───────┬───────┘└┬┘└────┬────┘└──┬──┘└──┬──┘\nesquema    domínio     porta caminho  consulta fragmento',
              legenda: 'Esquema, domínio, porta (opcional), caminho, parâmetros e fragmento.',
            },
          ],
        },
        {
          titulo: 'Como o DNS resolve um nome',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Cache local',
                  texto:
                    'O navegador e o sistema operacional olham primeiro se já sabem a resposta.',
                },
                {
                  titulo: 'Resolvedor',
                  texto:
                    'Se não sabem, perguntam ao servidor DNS configurado (do provedor ou público).',
                },
                {
                  titulo: 'Raiz, TLD e autoritativo',
                  texto:
                    'O resolvedor pergunta aos servidores raiz, depois aos do domínio de topo (.com, .br) e por fim ao servidor autoritativo do domínio, que dá a resposta oficial.',
                },
                {
                  titulo: 'Resposta com TTL',
                  texto:
                    'O IP volta e fica em cache pelo tempo indicado (TTL), para não repetir a pergunta.',
                },
              ],
            },
            {
              tipo: 'tabela',
              cabecalho: ['Registro', 'Função', 'Exemplo'],
              linhas: [
                ['A', 'nome para IPv4', 'exemplo.com → 192.0.2.10'],
                ['AAAA', 'nome para IPv6', 'exemplo.com → 2001:db8::10'],
                ['CNAME', 'apelido para outro nome', 'www → exemplo.com'],
                ['MX', 'servidor de e-mail do domínio', 'mensagens para @exemplo.com'],
                ['TXT', 'texto livre (verificações, SPF)', 'verificação de propriedade'],
                ['NS', 'servidores autoritativos', 'quem responde por este domínio'],
              ],
            },
          ],
        },
        {
          titulo: 'Pedido e resposta HTTP',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Todo pedido tem um **método** (o que fazer), um **caminho** e cabeçalhos; a resposta traz um **código de status**, cabeçalhos e, em geral, um corpo (HTML, JSON, imagem).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Método', 'Uso'],
              linhas: [
                ['GET', 'buscar um recurso'],
                ['POST', 'enviar dados para criar algo'],
                ['PUT / PATCH', 'substituir / alterar parcialmente'],
                ['DELETE', 'apagar'],
              ],
            },
            {
              tipo: 'tabela',
              cabecalho: ['Status', 'Significa'],
              linhas: [
                ['200 OK', 'deu certo'],
                ['301 / 302', 'redirecionamento (permanente / temporário)'],
                ['400', 'pedido mal formado'],
                ['401 / 403', 'não autenticado / sem permissão'],
                ['404', 'não encontrado'],
                ['500', 'erro no servidor'],
              ],
              legenda:
                'A primeira casa do status indica a família: 2xx sucesso, 3xx redirecionamento, 4xx erro de quem pediu, 5xx erro do servidor.',
            },
          ],
        },
        {
          titulo: 'Cabeçalhos, cookies e cache',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Além do corpo, pedido e resposta carregam **cabeçalhos**: pequenas linhas "nome: valor" com informações extras. Eles explicam o tipo do conteúdo, o idioma, o tamanho e como guardar a resposta.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Cabeçalho', 'Para que serve'],
              linhas: [
                ['Content-Type', 'diz o formato do corpo (text/html, application/json, image/png)'],
                [
                  'Set-Cookie / Cookie',
                  'o servidor guarda um pequeno dado no navegador, que volta em cada pedido (mantém você logado)',
                ],
                [
                  'Cache-Control',
                  'define por quanto tempo a resposta pode ser reaproveitada sem pedir de novo',
                ],
                [
                  'Authorization',
                  'leva a credencial (por exemplo, um token) em pedidos protegidos',
                ],
                ['Location', 'usado nos redirecionamentos (301 e 302) para dizer o novo endereço'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O HTTP é **sem memória**: cada pedido é independente. Cookies e tokens são o jeito de o servidor reconhecer que dois pedidos vêm da mesma pessoa.',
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
          titulo: 'Seguindo o caminho de um clique',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: '1. Resolver o nome',
                  texto: 'O navegador descobre o IP de www.exemplo.com via DNS.',
                },
                {
                  titulo: '2. Conectar',
                  texto: 'Abre uma conexão TCP com o servidor (porta 443 para HTTPS).',
                },
                {
                  titulo: '3. Proteger',
                  texto: 'TLS combina chaves e verifica o certificado do site.',
                },
                {
                  titulo: '4. Pedir',
                  texto: 'Envia GET /curso/aula?id=7 com cabeçalhos (idioma, cookies...).',
                },
                {
                  titulo: '5. Receber e montar',
                  texto:
                    'Recebe o HTML, descobre que precisa de CSS, imagens e scripts e pede cada um.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Experimentando',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'nslookup exemplo.com           # consulta o DNS\ncurl -I https://exemplo.com    # mostra só o status e os cabeçalhos da resposta',
              legenda:
                'Use domínios de exemplo e ferramentas de diagnóstico apenas em sites seus ou de treino.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                '// Um pedido HTTP em JavaScript (navegador)\nconst resposta = await fetch("https://exemplo.com/api/aulas/7");\nconsole.log(resposta.status);      // 200\nconst dados = await resposta.json();\nconsole.log(dados.titulo);',
              legenda: 'O fetch faz o GET e devolve a resposta; .json() lê o corpo.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Nas ferramentas do desenvolvedor do navegador (tecla F12), a aba **Rede** mostra cada pedido, o status, o tempo e os cabeçalhos. É a melhor aula prática sobre HTTP.',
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
          titulo: 'Problemas típicos',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Alterou o DNS e "não mudou".** O cache e o TTL fazem a mudança levar de minutos a horas para se espalhar. Planeje trocas com antecedência e reduza o TTL antes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir 401 e 403.** 401: "você não se identificou"; 403: "identificado, mas sem permissão".',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Enviar dados sensíveis por HTTP puro.** Sem criptografia, qualquer um no caminho pode ler (senhas, cookies). Use sempre HTTPS.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'O cadeado do navegador indica que a conexão é criptografada e que o certificado é válido para aquele domínio. Ele **não** garante que o site seja honesto: páginas de golpe também podem ter HTTPS.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Leia o código de status antes de culpar o programa: ele diz de quem é o problema.',
                'Use nomes de domínio, não IPs, em configurações (o IP pode mudar).',
                'Ao depurar, teste por etapas: o nome resolve? A porta abre? O servidor responde? O corpo vem certo?',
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
                ['DNS', 'nome → IP; com cache e TTL'],
                ['Registros', 'A, AAAA, CNAME, MX, TXT, NS'],
                ['HTTP', 'pedido (método + caminho) e resposta (status + corpo)'],
                ['Status', '2xx ok; 3xx redireciona; 4xx erro do cliente; 5xx erro do servidor'],
                ['HTTPS', 'HTTP + TLS (criptografia e certificado)'],
                ['Porta padrão', '80 para HTTP; 443 para HTTPS'],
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
                ['O que o DNS faz?', 'traduz nomes em endereços IP'],
                ['Qual registro aponta e-mail?', 'MX'],
                ['404 é erro de quem?', 'de quem pediu (cliente)'],
                ['Qual método busca um recurso?', 'GET'],
                ['Cadeado garante honestidade do site?', 'não, só conexão criptografada'],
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
                'Faça os exercícios e o laboratório de DNS e HTTPS.',
                'Próxima aula: **senhas e segurança**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
