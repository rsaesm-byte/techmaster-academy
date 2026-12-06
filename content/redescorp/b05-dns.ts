import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const rc10 = montar({
  id: 'redescorp.m02.a05',
  titulo: 'DNS corporativo: registros, cache e split-DNS',
  objetivo:
    'Entender registros DNS, o papel no AD, cache, split-DNS e diagnosticar falhas de resolução.',
  pre: ['redescorp.m02.a04'],
  min: 30,
  diag: mc(
    'O que faz o DNS?',
    'Traduz nomes em endereços IP',
    [
      ['Atribui IPs automaticamente aos computadores', 'Isso é DHCP.'],
      ['Cria rotas entre filiais', 'Isso é roteamento.'],
    ],
    'DNS resolve nomes.',
    0,
  ),
  simples: {
    titulo: 'A lista telefônica da rede',
    texto:
      'O **DNS** resolve nomes (erp.empresa.com) em IPs.\n\n**Registros principais:**\n- **A / AAAA:** nome → IPv4 / IPv6.\n- **CNAME:** apelido para outro nome.\n- **MX:** servidores de e-mail.\n- **TXT:** SPF, DKIM, verificações.\n- **PTR:** IP → nome (reverso).\n- **SRV:** serviços (usado pelo AD).\n- **NS:** servidores de nome da zona.\n\n**No AD:** o DNS é **essencial**; clientes localizam controladores de domínio por registros SRV. Cliente com **DNS errado** (ex.: 8.8.8.8) não encontra o domínio.\n\n**Cache e TTL:** respostas ficam em cache pelo tempo do **TTL**. Após mudar um registro, o cache pode servir o valor antigo (`ipconfig /flushdns`).\n\n**Split-DNS:** o mesmo nome resolve para IP **interno** dentro da empresa e **externo** fora.\n\n**Encaminhadores (forwarders):** o DNS interno consulta DNS externos para nomes da internet.\n\n**Diagnóstico:** `nslookup nome`, `nslookup nome servidor`, `Resolve-DnsName`, `ipconfig /displaydns`. Compare a resposta do DNS interno e do externo.',
    essencial:
      'Cliente aponta para o DNS interno; cache e TTL explicam respostas antigas; sem DNS correto, o AD não funciona.',
    guiado:
      'Nome não resolve:\n1. DNS configurado.\n2. nslookup.\n3. flushdns.\n4. Registro no servidor.',
    tecnico:
      '**DNS dinâmico** registra clientes automaticamente. Registros **obsoletos** (scavenging) causam resoluções erradas. **DoH/DoT** criptografam consultas e podem contornar controles. **Negative caching** guarda falhas. Em **VPN**, o DNS corporativo pode não ser usado se o cliente estiver mal configurado. **Mudanças de IP** de servidores exigem atualizar o DNS e aguardar o TTL.',
  },
  analogia: {
    titulo: 'Lista telefônica',
    texto:
      'O DNS é a lista que traduz nome em número. Se a lista está desatualizada (cache), você liga para o número antigo.',
    limites: 'A lista impressa muda raramente; no DNS o TTL define quanto tempo vale a cópia.',
  },
  demo: {
    titulo: 'Resolução simples',
    instrucoes: 'Simula a busca em uma tabela DNS.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function resolver(tabela, nome) {\n  return tabela[nome] || "NXDOMAIN";\n}\nconst t = { "erp.empresa.com": "10.0.5.20" };\nconsole.log(resolver(t, "erp.empresa.com"), resolver(t, "x.empresa.com"));',
    },
  },
  tecnica: {
    titulo: 'Registros',
    texto:
      '- A/AAAA: nome para IP.\n- CNAME: apelido.\n- MX: e-mail.\n- SRV e PTR: serviços e reverso.',
  },
  diagrama: {
    titulo: 'Falha de resolução',
    nos: [
      { forma: 'inicio', texto: 'Nome não resolve' },
      { forma: 'passo', texto: 'Conferir o DNS do cliente' },
      { forma: 'decisao', texto: 'O servidor responde ao nslookup?' },
      { forma: 'fim', texto: 'Corrigir registro, cache ou servidor' },
    ],
    descricao: 'Teste direto no servidor.',
  },
  exemplo: {
    titulo: 'nslookup',
    codigo: {
      linguagem: 'shell',
      fonte:
        'nslookup erp.empresa.com\nServidor: dns1.empresa.local\nAddress: 10.0.0.5\nNome: erp.empresa.com\nAddress: 10.0.5.20',
    },
    comentarios: [
      { linha: 2, texto: 'Servidor DNS usado.' },
      { linha: 4, texto: 'Nome consultado.' },
      { linha: 5, texto: 'IP resolvido.' },
    ],
  },
  guiado: [
    prever(
      'Qual registro mapeia nome para IPv4?',
      'Registro...',
      ['a', 'registro a', 'a (address)'],
      'Registro A.',
      [],
      [],
      'shell',
    ),
    mc(
      'Por que o DNS correto no cliente é crítico no AD?',
      'Porque os clientes localizam os controladores de domínio por registros DNS',
      [
        ['Porque o DNS define a senha do usuário', 'Não define senha.'],
        ['Porque o DNS guarda os arquivos de rede', 'Não guarda arquivos.'],
      ],
      'AD depende do DNS.',
      0,
    ),
  ],
  indep: [
    prever(
      'Como limpar o cache de DNS do Windows?',
      'ipconfig',
      ['ipconfig /flushdns', 'flushdns'],
      'Limpa o cache local.',
      [],
      [],
      'shell',
    ),
    mc(
      'O que é split-DNS?',
      'Responder IP interno dentro da empresa e IP externo fora dela para o mesmo nome',
      [
        ['Dividir o servidor DNS em dois computadores', 'Não é isso.'],
        ['Bloquear todas as consultas externas', 'Não é isso.'],
      ],
      'Um nome, duas respostas.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva resolver(tabela, nome): devolva o IP da tabela ou "NXDOMAIN" se não existir.',
    'function resolver(tabela, nome) {\n  // seu código aqui\n}',
    'function resolver(tabela, nome) {\n  return tabela[nome] || "NXDOMAIN";\n}',
    'resolver',
    [
      { argumentos: [{ 'a.com': '1.1.1.1' }, 'a.com'], esperado: '1.1.1.1' },
      { argumentos: [{}, 'x.com'], esperado: 'NXDOMAIN' },
    ],
    ['Procure a chave.', 'Use || para o padrão.'],
    'O DNS é uma consulta de tabela distribuída.',
  ),
  rec: [
    associar(
      'Associe o registro ao uso.',
      [
        ['A', 'Nome para IPv4'],
        ['CNAME', 'Apelido'],
        ['MX', 'E-mail do domínio'],
        ['PTR', 'IP para nome'],
      ],
      'Registros DNS.',
    ),
    completar(
      'Complete o tempo que define a validade do cache.',
      'O ___ define a validade do cache',
      [{ aceitas: ['TTL'], feedback: 'Time To Live.' }],
      'Três letras.',
      'shell',
    ),
  ],
  explique: {
    enunciado: 'Explique como cache e TTL podem causar respostas antigas de DNS.',
    modelo:
      'O cliente e os servidores guardam respostas pelo TTL; mesmo após mudar o registro, o valor antigo pode continuar em cache até expirar ou ser limpo.',
    rubrica: ['Citou cache', 'Citou TTL', 'Concluiu pela resposta antiga'],
  },
  resumo: ['DNS traduz nomes.', 'AD depende de DNS.', 'Cache e TTL.', 'nslookup diagnostica.'],
  cards: [
    ['Nome para IPv4?', 'A.'],
    ['Limpar cache?', 'flushdns.'],
    ['Apelido?', 'CNAME.'],
    ['AD usa?', 'SRV.'],
  ],
  conexoes: {
    disciplinas: ['Redes: serviços.', 'Servidores: AD e DNS.', 'Segurança: DoH e filtragem.'],
    profissional: 'DNS é a causa de grande parte dos "não abre o sistema".',
  },
  extra: {
    contexto:
      'DNS traduz nomes (intranet.empresa.com) em IPs. Quando o DNS falha, "tudo parece cair" mesmo com a rede funcionando. É responsável por uma enorme parte de chamados de "o site não abre", e também por muito comportamento diferente entre rede interna e internet.',
    fundamentos:
      '**O que é e como funciona**\n\nQuando você digita um nome, o computador pergunta ao **servidor DNS configurado**. Se este não souber, ele consulta outros (recursão) e **guarda a resposta em cache** pelo tempo de vida (**TTL**).\n\n**Registros principais**\n- **A / AAAA:** nome para IPv4/IPv6.\n- **CNAME:** apelido para outro nome.\n- **MX:** servidores de e-mail do domínio.\n- **TXT:** textos (SPF, verificações).\n- **PTR:** IP para nome (reverso).\n- **SRV:** localiza serviços (o AD usa muito).\n\n**DNS e Active Directory:** o login no domínio **depende do DNS** (registros SRV dos controladores). Se o computador usa DNS público em vez do corporativo, não acha o domínio.\n\n**Split-DNS (split-horizon):** o mesmo nome responde com **IP interno** dentro da empresa e **IP público** fora. Por isso um site interno funciona na rede e falha por fora, e vice-versa.\n\n**Cache:** Windows (`ipconfig /displaydns`, `ipconfig /flushdns`) e navegador. Mudou o IP de um servidor e o usuário ainda vai ao antigo? Espere o TTL ou limpe o cache.\n\n**Teste:** `nslookup nome [servidor-dns]` mostra quem respondeu e o IP.',
    casos:
      '**Caso 1 — "o ERP não abre", mas o ping por IP funciona.**\n`nslookup erp.empresa.com` falha: o PC usa DNS 8.8.8.8 configurado manualmente. Voltando ao DNS automático/corporativo, resolve.\n\n**Caso 2 — servidor migrou, usuário ainda vai ao antigo.**\nCache DNS local mantém o IP antigo. `ipconfig /flushdns` atualiza. A equipe também reduz o TTL antes de futuras migrações.\n\n**Caso 3 — site interno falha na VPN.**\nCom a VPN, o computador usa o DNS público do provedor em vez do interno. Ajusta-se o split-DNS/servidor DNS da VPN para resolver nomes internos.',
  },
});
