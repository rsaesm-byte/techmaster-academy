import { associar, mc, montar, ordenar, prever, programaJs } from '../fundamentos/montar';

export const api3 = montar({
  id: 'apis-micro.m01.a03',
  titulo: 'Segurança de APIs: autenticação, autorização e limites',
  objetivo:
    'Diferenciar autenticação e autorização, entender tokens (JWT), CORS e limitação de requisições.',
  pre: ['apis-micro.m01.a02'],
  min: 30,
  simples: {
    titulo: 'Quem é você, e o que pode fazer?',
    texto:
      'APIs expostas na rede precisam se proteger.\n- **Autenticação:** provar a identidade (senha, token, chave de API).\n- **Autorização:** conferir a permissão para aquela ação (perfil, escopo).\n- **Token:** um "crachá" temporário enviado no cabeçalho `Authorization: Bearer ...`. O **JWT** é um formato de token assinado com dados (identidade, validade).\n- **HTTPS:** protege o trânsito dos dados.\n- **CORS:** regra do navegador sobre quais sites podem chamar a sua API.\n- **Limite de requisições (rate limit):** barra abusos.\n\nRegras de ouro: **nunca** coloque segredos no código, **sempre** use HTTPS, dê o **menor privilégio** e **valide** tudo que chega.',
    essencial:
      'Autenticar = quem é. Autorizar = o que pode. Use HTTPS, tokens com validade e limite de requisições.',
    guiado:
      'Para cada endpoint pergunte: 1) precisa de login? 2) quais perfis podem usar? 3) qual o limite de uso? 4) o que registrar em log (sem dados sensíveis)?',
    tecnico:
      'Um **JWT** tem três partes (cabeçalho, conteúdo e assinatura). A assinatura garante **integridade**, mas o conteúdo é apenas codificado, **não secreto**: não coloque senhas nele. Tokens de acesso têm **validade curta** e podem ser renovados com um **refresh token**. **OAuth 2.0** delega acesso sem compartilhar senha. Confira as práticas do **OWASP API Security Top 10**.',
  },
  analogia: {
    titulo: 'O crachá no prédio',
    texto:
      'Na portaria você mostra um documento e recebe um **crachá** (autenticação). O crachá só abre **algumas portas** (autorização) e **expira** no fim do dia. Se alguém tentar passar mil vezes por minuto, o segurança barra (limite de requisições).',
    limites: 'Crachá roubado ainda abre portas: por isso a validade curta e o registro de acessos.',
  },
  demo: {
    titulo: 'Um limitador simples',
    instrucoes: 'Execute e mude o limite e a janela.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function podeAtender(tempos, agora, janela, limite) {\n  const recentes = tempos.filter((t) => agora - t < janela);\n  return recentes.length < limite;\n}\nconst tempos = [1, 2, 3, 8, 9];\nconsole.log(podeAtender(tempos, 10, 5, 3));\nconsole.log(podeAtender(tempos, 10, 5, 5));',
    },
  },
  tecnica: {
    titulo: 'Checklist de segurança',
    texto:
      '1. **HTTPS** obrigatório.\n2. **Tokens** com validade curta.\n3. **Perfis** e escopos por endpoint.\n4. **Limite** de requisições e bloqueio de abuso.\n5. **Validação** e mensagens de erro sem detalhes internos.\n6. **Logs** sem senhas e dados pessoais.',
  },
  diagrama: {
    titulo: 'Decidindo o acesso',
    nos: [
      { forma: 'inicio', texto: 'Chega uma requisição' },
      { forma: 'decisao', texto: 'O token é válido?' },
      { forma: 'passo', texto: 'Não: responde 401. Sim: confere a permissão' },
      { forma: 'fim', texto: 'Sem permissão: 403. Com permissão e dentro do limite: atende' },
    ],
    descricao: 'Identificar primeiro, autorizar depois.',
  },
  exemplo: {
    titulo: 'Cabeçalho com token',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'GET /pedidos/42   (FICTÍCIO)\nAuthorization: Bearer <token-de-exemplo>\n\n-> 401 sem token ou token expirado\n-> 403 token válido sem permissão\n-> 200 com permissão',
    },
    comentarios: [
      { linha: 2, texto: 'O token vai no cabeçalho, não na URL.' },
      { linha: 4, texto: '401: falta identidade válida.' },
      { linha: 5, texto: '403: identificado, mas proibido.' },
      { linha: 6, texto: '200: autorizado.' },
    ],
  },
  explique: {
    enunciado: 'Explique a diferença entre 401 e 403 e cite duas proteções para uma API pública.',
    modelo:
      '401 significa que a identidade não foi comprovada ou o token é inválido; 403 significa que a pessoa foi identificada, mas não tem permissão. Proteções: HTTPS, tokens com validade curta, limite de requisições, validação de entradas e menor privilégio.',
    rubrica: ['Diferenciou 401 e 403', 'Citou duas proteções', 'Usou termos corretos'],
  },
  resumo: [
    'Autenticar é provar quem é; autorizar é conferir permissão.',
    'Tokens com validade curta; JWT não é secreto.',
    'HTTPS, limite de requisições e menor privilégio.',
    '401 sem identidade; 403 sem permissão.',
  ],
  cards: [
    ['401 x 403?', 'Sem identidade x sem permissão.'],
    ['JWT guarda segredo?', 'Não.'],
    ['Rate limit?', 'Limita requisições por tempo.'],
    ['CORS?', 'Quais sites podem chamar a API pelo navegador.'],
  ],
  conexoes: {
    disciplinas: [
      'Cibersegurança: controle de acesso e menor privilégio.',
      'Redes: HTTPS e TLS.',
      'DevOps: segredos fora do código.',
    ],
    profissional:
      'Revisar autenticação e autorização é etapa comum de qualquer integração com sistemas corporativos.',
  },
  diag: mc(
    'Qual a diferença entre autenticação e autorização?',
    'Autenticação confirma quem você é; autorização define o que você pode fazer',
    [
      [
        'Autenticação define permissões; autorização confirma a identidade',
        'Os conceitos estão invertidos.',
      ],
      ['São sinônimos e podem ser tratados juntos', 'São etapas diferentes.'],
    ],
    'Primeiro identifica, depois decide o que é permitido.',
    0,
  ),
  guiado: [
    prever(
      'O que este código imprime?',
      'const tempos = [1, 2, 8, 9];\nconst agora = 10, janela = 5;\nconsole.log(tempos.filter((t) => agora - t < janela).length);',
      ['2'],
      'Só 8 e 9 estão dentro dos últimos 5 segundos.',
      [{ resposta: '4', feedback: 'Só os mais recentes entram na janela.' }],
      [],
      'javascript',
    ),
    mc(
      'O conteúdo de um JWT é secreto?',
      'Não: é apenas codificado, por isso não se guardam segredos nele',
      [
        ['Sim, ele é totalmente criptografado', 'A assinatura garante integridade, não sigilo.'],
        ['Sim, apenas a assinatura é pública', 'O conteúdo pode ser lido.'],
      ],
      'Não coloque senhas no token.',
      1,
    ),
  ],
  indep: [
    mc(
      'Um usuário logado tenta abrir um recurso de outro perfil. Qual o status adequado?',
      '403, proibido',
      [
        ['401, não autenticado', 'Ele está autenticado.'],
        ['404, recurso não encontrado', 'Ele existe, mas o acesso é negado.'],
      ],
      'Autenticado sem permissão: 403.',
      2,
    ),
    mc(
      'Para que serve o limite de requisições?',
      'Reduzir abusos e proteger a API de sobrecarga',
      [
        ['Aumentar a velocidade de cada resposta', 'Limites não aceleram respostas.'],
        ['Substituir a autenticação dos usuários', 'Limites não identificam ninguém.'],
      ],
      'Protege a disponibilidade.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva podeAtender(tempos, agora, janela, limite). Conte quantos tempos estão dentro da janela (agora - t < janela). Devolva true se essa quantidade for menor que o limite.',
    'function podeAtender(tempos, agora, janela, limite) {\n  // seu código aqui\n}',
    'function podeAtender(tempos, agora, janela, limite) {\n  const recentes = tempos.filter((t) => agora - t < janela);\n  return recentes.length < limite;\n}',
    'podeAtender',
    [
      { argumentos: [[1, 2, 3, 8, 9], 10, 5, 3], esperado: true },
      { argumentos: [[1, 2, 3, 8, 9], 10, 5, 2], esperado: false },
      { argumentos: [[], 10, 5, 1], esperado: true },
      { argumentos: [[9, 9, 9], 10, 5, 3], esperado: false },
    ],
    ['Filtre os tempos recentes.', 'Compare o tamanho com o limite.'],
    'É a base de um limitador por janela de tempo.',
  ),
  rec: [
    associar(
      'Associe o conceito à função.',
      [
        ['Autenticação', 'Confirmar a identidade'],
        ['Autorização', 'Conferir a permissão'],
        ['HTTPS', 'Proteger o tráfego'],
        ['Rate limit', 'Barrar abuso'],
      ],
      'Camadas de proteção.',
    ),
    ordenar(
      'Ordene as checagens de uma requisição protegida.',
      [
        'Receber a requisição',
        'Validar o token',
        'Conferir a permissão',
        'Aplicar o limite e atender',
      ],
      'Identidade, depois permissão, depois uso.',
    ),
  ],
});
