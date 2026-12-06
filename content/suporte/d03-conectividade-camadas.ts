import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sd18 = montar({
  id: 'suporte.m04.a03',
  titulo: 'Conectividade do usuário em camadas',
  objetivo:
    'Diagnosticar falhas de conexão do usuário seguindo as camadas: física, IP, DNS, proxy, VPN e aplicação.',
  pre: ['suporte.m04.a02'],
  min: 30,
  diag: mc(
    'Qual a vantagem de diagnosticar por camadas?',
    'Isolar em que ponto a comunicação falha, sem testar tudo de uma vez',
    [
      ['Eliminar a necessidade de testar a conexão', 'Ainda é preciso testar.'],
      ['Substituir o uso de comandos de rede', 'Os comandos continuam necessários.'],
    ],
    'Camadas reduzem o espaço de busca.',
    0,
  ),
  simples: {
    titulo: 'Do cabo ao aplicativo',
    texto:
      'Siga o caminho do usuário até o serviço:\n\n**1. Física:** cabo, porta, luz do link, Wi-Fi ligado, adaptador ativo.\n**2. Enlace/IP:** o PC recebeu IP? (`ipconfig /all`). 169.254.x.x = DHCP falhou.\n**3. Gateway:** `ping` no gateway padrão.\n**4. DNS:** `nslookup site`. Se IP responde mas nome não, o DNS é o problema.\n**5. Proxy/Firewall:** o navegador tem proxy configurado? A porta está liberada?\n**6. VPN:** conectada? Rota correta? Certificado válido?\n**7. Aplicação:** o serviço está no ar? Credenciais corretas?\n\n**Wi-Fi:** sinal fraco, SSID errado, autenticação 802.1X, senha expirada.\n\n**Perguntas-chave:**\n- Funciona em outro dispositivo na mesma rede?\n- Funciona no celular com dados móveis?\n- O que mudou? (senha, VPN, política)\n\n**Reduza rápido:**\n- Cabo trocado e porta alternada.\n- `ipconfig /release` e `/renew`.\n- `ipconfig /flushdns`.\n- Reinício do adaptador.',
    essencial:
      'Do cabo ao aplicativo: a primeira camada que falha indica o caminho do diagnóstico.',
    guiado: 'Sem internet:\n1. Link e IP.\n2. Gateway.\n3. DNS.\n4. Proxy, VPN, aplicação.',
    tecnico:
      '**Proxy** pode exigir autenticação e bloquear categorias. **Wi-Fi corporativo** usa 802.1X com credenciais do domínio: senha expirada derruba o Wi-Fi. **VPN** com split tunneling muda o que passa pela empresa. **MTU** incorreto causa sites que carregam pela metade. **IP duplicado** gera quedas intermitentes. Compare com um **usuário que funciona** no mesmo local.',
  },
  analogia: {
    titulo: 'Cano de água',
    texto:
      'A água falta na torneira: pode ser a torneira, o encanamento, o registro ou a caixa. Você testa trecho por trecho até achar onde a água para.',
    limites:
      'O cano é único; na rede, vários caminhos podem existir e o problema pode ser só no DNS.',
  },
  demo: {
    titulo: 'Primeira camada com falha',
    instrucoes: 'Diz onde parar de testar.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function camada(t) {\n  const ordem = ["fisica", "ip", "gateway", "dns", "proxy", "vpn", "aplicacao"];\n  for (const c of ordem) if (!t[c]) return c;\n  return "ok";\n}\nconsole.log(camada({ fisica: true, ip: true, gateway: true, dns: false }), camada({ fisica: true, ip: true, gateway: true, dns: true, proxy: true, vpn: true, aplicacao: true }));',
    },
  },
  tecnica: {
    titulo: 'Camadas do usuário',
    texto: '- Física: cabo e Wi-Fi.\n- IP e gateway.\n- DNS.\n- Proxy, VPN e aplicação.',
  },
  diagrama: {
    titulo: 'Sem internet',
    nos: [
      { forma: 'inicio', texto: 'Usuário sem conexão' },
      { forma: 'passo', texto: 'Link e IP' },
      { forma: 'decisao', texto: 'Gateway e DNS respondem?' },
      { forma: 'fim', texto: 'Proxy, VPN ou aplicação' },
    ],
    descricao: 'Siga em ordem.',
  },
  exemplo: {
    titulo: 'Diagnóstico por camadas',
    codigo: {
      linguagem: 'powershell',
      fonte:
        'ping 10.1.1.1   # gateway: OK\nping 8.8.8.8    # internet: OK\nping google.com # nome: falha\n=> DNS',
    },
    comentarios: [
      { linha: 1, texto: 'Gateway responde.' },
      { linha: 2, texto: 'IP externo responde.' },
      { linha: 3, texto: 'Nome não resolve.' },
      { linha: 4, texto: 'Conclusão: o DNS é o problema.' },
    ],
  },
  guiado: [
    prever(
      'Se o ping por IP funciona e por nome falha, qual a causa?',
      'ping IP OK, ping nome falha',
      ['dns', 'problema de dns', 'resolução de nomes'],
      'A resolução de nomes falhou.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que a senha expirada pode derrubar o Wi-Fi corporativo?',
      'Porque o 802.1X usa as credenciais do domínio',
      [
        ['Porque o Wi-Fi guarda a senha do e-mail separadamente', 'Não é separado.'],
        ['Porque o roteador apaga o usuário ao expirar', 'Não apaga.'],
      ],
      'Autenticação do Wi-Fi depende do AD.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que significa o IP 169.254.x.x?',
      'Endereço automático',
      ['dhcp falhou', 'sem dhcp', 'apipa'],
      'O DHCP não respondeu.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Qual teste ajuda a descobrir se o problema é da rede ou do PC do usuário?',
      'Testar o mesmo local em outro dispositivo ou o mesmo PC em outra rede',
      [
        ['Reinstalar o Windows do usuário imediatamente', 'Excessivo e sem diagnóstico.'],
        ['Trocar a senha do usuário no domínio', 'Não relaciona.'],
      ],
      'Comparar isola a causa.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva camada(t): receba um objeto com chaves fisica, ip, gateway, dns, proxy, vpn, aplicacao (true/false) e devolva a primeira com valor falso, ou "ok" se todas passarem.',
    'function camada(t) {\n  // seu código aqui\n}',
    'function camada(t) {\n  const ordem = ["fisica", "ip", "gateway", "dns", "proxy", "vpn", "aplicacao"];\n  for (const c of ordem) if (!t[c]) return c;\n  return "ok";\n}',
    'camada',
    [
      { argumentos: [{ fisica: true, ip: true, gateway: true, dns: false }], esperado: 'dns' },
      {
        argumentos: [
          {
            fisica: true,
            ip: true,
            gateway: true,
            dns: true,
            proxy: true,
            vpn: true,
            aplicacao: true,
          },
        ],
        esperado: 'ok',
      },
      { argumentos: [{ fisica: false }], esperado: 'fisica' },
    ],
    ['Percorra uma lista ordenada.', 'Retorne a primeira que falhar.'],
    'A primeira falha define onde atuar.',
  ),
  rec: [
    associar(
      'Associe a camada ao teste.',
      [
        ['Física', 'Cabo, link e Wi-Fi'],
        ['IP', 'ipconfig /all'],
        ['DNS', 'nslookup'],
        ['Aplicação', 'Test-NetConnection na porta'],
      ],
      'Camadas.',
    ),
    completar(
      'Complete o teste do gateway.',
      '___ no gateway padrão',
      [{ aceitas: ['ping'], feedback: 'Teste de comunicação.' }],
      'Quatro letras.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique como saber se a falha é de DNS.',
    modelo:
      'Se o ping por IP funciona e por nome falha, ou o nslookup não resolve o nome, o problema está na resolução de nomes (DNS), não na conectividade básica.',
    rubrica: ['Citou ping por IP e por nome', 'Citou nslookup', 'Concluiu DNS'],
  },
  resumo: [
    'Do cabo à aplicação.',
    '169.254: DHCP falhou.',
    'IP funciona e nome não: DNS.',
    'Compare com quem funciona.',
  ],
  cards: [
    ['APIPA?', '169.254.'],
    ['DNS?', 'Resolve nomes.'],
    ['Wi-Fi 802.1X?', 'Credenciais do domínio.'],
    ['Isolar?', 'Comparar.'],
  ],
  conexoes: {
    disciplinas: ['Redes: modelo OSI.', 'Segurança: proxy e VPN.', 'Servidores: DHCP e DNS.'],
    profissional: 'O diagnóstico por camadas é universal.',
  },
  extra: {
    contexto:
      'Quando o usuário diz "sem internet", pode ser Wi-Fi, cabo, DHCP, DNS, proxy, VPN, o site ou até o navegador. Testar em camadas, de baixo para cima, descobre onde está o problema em 2 minutos e permite escalar para a equipe certa com evidências.',
    fundamentos:
      '**Camadas e o teste de cada uma**\n\n1. **Física/Link:** ícone de rede, cabo, Wi-Fi conectado? (`ipconfig` mostra se há adaptador conectado.)\n2. **IP:** recebeu endereço? `ipconfig /all`. Endereço **169.254.x.x** significa que **não recebeu DHCP**.\n3. **Gateway:** `ping` no gateway padrão. Se responde, a rede local está ok.\n4. **Internet por IP:** `ping 8.8.8.8` (ou o IP permitido pela empresa). Se responde, a saída existe.\n5. **DNS:** `nslookup nome-do-site`. Se o IP funciona e o nome não, é DNS.\n6. **Aplicação/Proxy:** o navegador usa proxy corporativo? Outros sites abrem?\n7. **VPN:** testar com e sem VPN, se permitido.\n\n**Regra:** o **primeiro teste que falha** mostra a camada com problema. Teste a seguinte só depois que a anterior passa.\n\n**Comandos úteis:** `ipconfig /release` e `/renew` (renovar IP), `ipconfig /flushdns` (limpar cache DNS), `tracert destino` (por onde passa), `Test-NetConnection servidor -Port 443` (porta aberta?).',
    casos:
      '**Caso 1 — IP 169.254.x.x.**\nSem DHCP. Teste outro cabo/porta; se continua, a porta pode estar em VLAN errada ou o servidor DHCP está sem endereços. Escale à rede com a evidência (porta, tomada, horário).\n\n**Caso 2 — pinga IP, mas site não abre.**\n`ping 8.8.8.8` responde e `nslookup` falha: DNS. Verifique o DNS configurado (deve ser o corporativo) e use `ipconfig /flushdns`.\n\n**Caso 3 — um site específico não abre.**\nOutros sites funcionam. Pode ser o site fora do ar, bloqueio de categoria no proxy/firewall ou certificado. Teste em outro computador/rede; se for bloqueio, a decisão é da equipe de segurança, não sua.',
  },
});
