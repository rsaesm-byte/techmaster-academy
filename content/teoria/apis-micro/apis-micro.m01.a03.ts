import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'apis-micro.m01.a03',
  resumo:
    'Segurança de APIs: autenticação, autorização, 401 e 403, tokens Bearer, JWT, OAuth 2.0, refresh token, HTTPS, CORS, rate limit, menor privilégio, OWASP API Security, segredos, logs',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Proteger a porta de entrada',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma API exposta na rede recebe chamadas de **qualquer lugar**, inclusive de quem quer abusar dela. Segurança de API responde a três perguntas: **quem é você** (autenticação), **o que você pode fazer** (autorização) e **quanto você pode usar** (limites). Tudo isso sobre um canal protegido por **HTTPS**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Imagine um **prédio comercial**: a portaria confere o documento e entrega um crachá (autenticação); o crachá só abre alguns andares (autorização); e o segurança barra quem tenta passar mil vezes (limite).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Camada', 'Pergunta', 'Ferramenta típica'],
              linhas: [
                ['Transporte', 'os dados estão protegidos no caminho?', 'HTTPS (TLS)'],
                ['Autenticação', 'quem é você?', 'senha, token, chave de API, OAuth'],
                ['Autorização', 'o que pode fazer?', 'perfis, escopos, regras por recurso'],
                ['Limites', 'usa de forma razoável?', 'rate limit, cotas'],
                ['Observação', 'o que aconteceu?', 'logs e alertas sem dados sensíveis'],
              ],
              legenda: 'Cada camada cobre uma falha diferente: **nenhuma sozinha basta**.',
            },
          ],
        },
        {
          titulo: '401 e 403',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**401** significa que a identidade não foi comprovada (sem token, token expirado). **403** significa que a identidade é válida, mas **sem permissão** para aquela ação. Essa diferença ajuda o cliente a saber se deve **entrar novamente** (401) ou **pedir acesso** (403).',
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
          titulo: 'Tokens e JWT',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em vez de enviar a senha a cada chamada, o cliente recebe um **token** após o login e o envia no cabeçalho `Authorization: Bearer <token>`. Um **JWT** é um token com três partes: cabeçalho, conteúdo (identidade, perfil, validade) e **assinatura**. A assinatura garante **integridade**: se alguém alterar o conteúdo, ela deixa de bater.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'O conteúdo de um JWT é apenas **codificado**, não secreto: qualquer pessoa pode lê-lo. **Nunca** coloque senhas ou dados sensíveis nele.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Token', 'Validade', 'Uso'],
              linhas: [
                ['Acesso (access)', 'curta (minutos)', 'enviado a cada chamada'],
                ['Renovação (refresh)', 'longa (dias)', 'troca por um novo token de acesso'],
                ['Chave de API', 'longa', 'identifica um sistema, não uma pessoa'],
              ],
              legenda: 'Validade curta **limita o estrago** de um token roubado.',
            },
          ],
        },
        {
          titulo: 'OAuth 2.0, CORS e limites',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**OAuth 2.0:** permite que um aplicativo acesse dados por você sem receber a sua senha ("Entrar com...").',
                '**CORS:** regra do **navegador** que define quais sites podem chamar sua API; não protege contra programas fora do navegador.',
                '**Rate limit:** número máximo de chamadas por período, devolvendo **429** quando excedido.',
                '**Menor privilégio:** cada chave ou perfil só recebe o acesso de que precisa.',
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function podeAtender(tempos, agora, janela, limite) {\n  const recentes = tempos.filter((t) => agora - t < janela);\n  return recentes.length < limite;\n}\nconst tempos = [1, 2, 3, 8, 9];\nconsole.log(podeAtender(tempos, 10, 5, 3));\nconsole.log(podeAtender(tempos, 10, 5, 5));',
              legenda: 'Um limitador por **janela de tempo**: só contam as chamadas recentes.',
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
          titulo: 'Um fluxo de acesso',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'GET /pedidos/42   (FICTÍCIO)\nAuthorization: Bearer <token-de-exemplo>\n\n-> 401 sem token ou token expirado\n-> 403 token válido sem permissão\n-> 429 limite de requisições excedido\n-> 200 com permissão e dentro do limite',
              legenda: 'A ordem de checagem é **identidade, permissão e limite**.',
            },
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Exija HTTPS', texto: 'Recuse ou redirecione chamadas sem TLS.' },
                { titulo: 'Valide o token', texto: 'Assinatura, validade e emissor.' },
                {
                  titulo: 'Confira a permissão',
                  texto: 'Perfil e escopo para o recurso e a ação.',
                },
                { titulo: 'Aplique o limite', texto: 'Por usuário, chave ou endereço.' },
                {
                  titulo: 'Registre o acesso',
                  texto: 'Sem senhas ou dados pessoais desnecessários.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Boas práticas de segredos',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**Nunca** coloque chaves e senhas no código nem no repositório.',
                'Use **variáveis de ambiente** ou um **cofre de segredos**.',
                '**Rode** e **gire** chaves periodicamente e revogue as vazadas.',
                'Use chaves **diferentes** para teste e produção.',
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
                '**Autorizar só pela interface**: esconder um botão não impede a chamada direta à API.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confiar em identificadores do cliente**: trocar /pedidos/42 por /pedidos/43 não deve mostrar o pedido de outra pessoa (falha de autorização por objeto).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Tokens eternos**: um vazamento vira acesso permanente.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Mensagens de erro detalhadas demais**, que ajudam quem ataca.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Logs com tokens e senhas.**' },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**OWASP API Security Top 10** reúne os riscos mais comuns; use a lista como checklist de revisão.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que o CORS não é segurança de servidor',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O CORS é aplicado **pelo navegador**: ele impede que um site malicioso, aberto no navegador da vítima, leia respostas da sua API usando o login dela. Mas um **script, um programa ou o curl** ignora o CORS completamente. Por isso **autenticação e autorização no servidor** continuam obrigatórias, e o CORS deve ser configurado para permitir **apenas as origens necessárias**, nunca `*` em APIs com login.',
            },
          ],
        },
        {
          titulo: 'Exercício para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Liste os **endpoints** de uma API de pedidos e marque quais exigem login e quais perfis podem usá-los.',
                'Defina um **limite** por minuto para cada tipo de cliente (aplicativo interno, parceiro, público) e justifique.',
                'Revise: que **informação sensível** poderia vazar em um log, em uma URL ou em uma mensagem de erro?',
                'Imagine um token roubado: em quanto tempo ele deixaria de valer e como você o revogaria?',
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
                ['Autenticação', 'prova quem é'],
                ['Autorização', 'confere o que pode'],
                ['JWT', 'assinado, mas não secreto'],
                ['Rate limit', 'limita uso por tempo; status 429'],
                ['HTTPS', 'protege o trânsito'],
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
                ['401 ou 403 sem permissão?', '403'],
                ['Um JWT guarda senha?', 'nunca'],
                ['CORS protege contra o curl?', 'não'],
                ['Onde guardar segredos?', 'variáveis de ambiente ou cofre, fora do código'],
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
                'Próxima aula: **Microsserviços: quando e como dividir**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
