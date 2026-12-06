import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const rc16 = montar({
  id: 'redescorp.m04.a01',
  titulo: 'Modelo OSI como roteiro de diagnóstico',
  objetivo:
    'Usar as camadas OSI para localizar falhas e escolher a ferramenta certa em cada camada.',
  pre: ['redescorp.m03.a05'],
  min: 30,
  diag: mc(
    'Em qual camada OSI atua o endereço IP?',
    'Camada 3 (rede)',
    [
      ['Camada 2 (enlace), do endereço MAC', 'MAC é camada 2.'],
      ['Camada 7 (aplicação), do HTTP', 'HTTP é camada 7.'],
    ],
    'IP é camada de rede.',
    0,
  ),
  simples: {
    titulo: 'Sete camadas, um roteiro',
    texto:
      '**Camadas e o que testar:**\n1. **Física:** cabo, link, Wi-Fi.\n2. **Enlace:** MAC, VLAN, switch, ARP.\n3. **Rede:** IP, máscara, gateway, rotas, ping.\n4. **Transporte:** TCP/UDP, portas, firewall (`Test-NetConnection -Port`).\n5. **Sessão:** conexões e sessões (Citrix, RDP).\n6. **Apresentação:** criptografia, certificados, TLS.\n7. **Aplicação:** DNS, HTTP, e-mail, o sistema em si.\n\n**Estratégias:**\n- **De baixo para cima:** quando há suspeita física.\n- **De cima para baixo:** quando o aplicativo é o suspeito.\n- **Dividir ao meio:** testar na camada 3 (ping) para saber se o problema está acima ou abaixo.\n\n**Ferramentas por camada:**\n- L1: LEDs, testador de cabos.\n- L2: `arp -a`, `show mac address-table`.\n- L3: `ipconfig`, `ping`, `tracert`.\n- L4: `Test-NetConnection`, `netstat -ano`.\n- L6: `certmgr.msc`, navegador.\n- L7: `nslookup`, logs do sistema.\n\n**Exemplo:** ping por IP funciona, ping por nome falha → camada 7 (DNS), não 3.',
    essencial: 'Localize a camada: se o ping funciona, o problema está em cima; se não, embaixo.',
    guiado: 'Aplique:\n1. Ping no IP.\n2. Teste de porta.\n3. Certificado.\n4. Aplicação.',
    tecnico:
      '**ARP** liga IP a MAC na rede local. **Tabela ARP** errada causa conflito. **TCP** estabelece sessão (handshake de três vias); **UDP** não. **Timeouts** indicam bloqueio ou falta de resposta; **reset** indica recusa ativa. **Capturas de pacotes** confirmam a hipótese. O modelo é **didático**: a prática usa TCP/IP, mas as camadas ajudam a pensar.',
  },
  analogia: {
    titulo: 'Cadeia de entrega',
    texto:
      'Para uma encomenda chegar: estrada, endereço, transportadora, protocolo de recebimento e o conteúdo. Se falha, você identifica em qual etapa.',
    limites: 'A entrega tem etapas visíveis; na rede, usamos testes para cada camada.',
  },
  demo: {
    titulo: 'Qual camada?',
    instrucoes: 'Mapeia sintomas às camadas.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function camada(s) {\n  const m = { cabo: 1, vlan: 2, ip: 3, porta: 4, certificado: 6, dns: 7 };\n  return m[s] || 0;\n}\nconsole.log(camada("cabo"), camada("ip"), camada("dns"), camada("x"));',
    },
  },
  tecnica: {
    titulo: 'Camadas e ferramentas',
    texto:
      '- L1: cabo e link.\n- L2: MAC, VLAN.\n- L3: IP, ping, tracert.\n- L4: portas. L7: DNS, aplicação.',
  },
  diagrama: {
    titulo: 'Dividir ao meio',
    nos: [
      { forma: 'inicio', texto: 'Sintoma de acesso' },
      { forma: 'passo', texto: 'Ping por IP' },
      { forma: 'decisao', texto: 'Responde?' },
      { forma: 'fim', texto: 'Sim: camadas 4 a 7; não: camadas 1 a 3' },
    ],
    descricao: 'Reduza o espaço de busca.',
  },
  exemplo: {
    titulo: 'Teste de camada 4',
    codigo: {
      linguagem: 'powershell',
      fonte:
        'Test-NetConnection erp.empresa.local -Port 443\nPingSucceeded    : True\nTcpTestSucceeded : False',
    },
    comentarios: [
      { linha: 2, texto: 'Camada 3 OK (ping).' },
      { linha: 3, texto: 'Camada 4 falhou: porta bloqueada ou serviço parado.' },
    ],
  },
  guiado: [
    prever(
      'Ping OK, mas a porta 443 não abre. Em qual camada está a falha?',
      'PingSucceeded True, TcpTestSucceeded False',
      ['camada 4', 'transporte', '4', 'firewall ou serviço parado'],
      'A conectividade IP existe; a porta não responde.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que "dividir ao meio" é eficiente?',
      'Porque elimina metade das hipóteses com um único teste',
      [
        ['Porque dispensa qualquer ferramenta de rede', 'Ainda usa ferramentas.'],
        ['Porque garante resolver o problema sempre', 'Nenhum método garante.'],
      ],
      'Busca binária aplicada à rede.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual camada trata de MAC e VLAN?',
      'Camada...',
      ['2', 'camada 2', 'enlace'],
      'Camada 2, enlace.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Qual a diferença entre timeout e reset?',
      'Timeout indica ausência de resposta; reset indica recusa ativa da conexão',
      [
        ['São exatamente a mesma coisa', 'São diferentes.'],
        ['Timeout só ocorre no Wi-Fi', 'Ocorre em qualquer meio.'],
      ],
      'Interpretar o erro ajuda a achar a causa.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva camada(s): "cabo" devolve 1, "vlan" 2, "ip" 3, "porta" 4, "certificado" 6, "dns" 7; outro valor devolve 0.',
    'function camada(s) {\n  // seu código aqui\n}',
    'function camada(s) {\n  const m = { cabo: 1, vlan: 2, ip: 3, porta: 4, certificado: 6, dns: 7 };\n  return m[s] || 0;\n}',
    'camada',
    [
      { argumentos: ['cabo'], esperado: 1 },
      { argumentos: ['ip'], esperado: 3 },
      { argumentos: ['dns'], esperado: 7 },
      { argumentos: ['x'], esperado: 0 },
    ],
    ['Use um objeto.', 'Retorne 0 se não achar.'],
    'Mapear sintomas às camadas direciona o teste.',
  ),
  rec: [
    associar(
      'Associe a camada ao teste.',
      [
        ['L1', 'Cabo e link'],
        ['L3', 'ping e tracert'],
        ['L4', 'Test-NetConnection na porta'],
        ['L7', 'nslookup e logs da aplicação'],
      ],
      'Camadas.',
    ),
    completar(
      'Complete o nome da camada 3.',
      'A camada 3 é a camada de ___',
      [{ aceitas: ['rede'], feedback: 'Camada de rede.' }],
      'Quatro letras.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique como dividir o problema ao meio usando o ping.',
    modelo:
      'Se o ping por IP ao destino funciona, as camadas 1 a 3 estão boas e a falha está acima (porta, certificado, DNS ou aplicação); se não funciona, a falha está em cabo, enlace ou IP/rota.',
    rubrica: ['Citou o ping por IP', 'Citou camadas inferiores e superiores', 'Concluiu a divisão'],
  },
  resumo: [
    'Camadas 1 a 7.',
    'Ping divide em dois grupos.',
    'L4: portas. L7: DNS e aplicação.',
    'Timeout x reset.',
  ],
  cards: [
    ['IP?', 'Camada 3.'],
    ['MAC e VLAN?', 'Camada 2.'],
    ['Portas?', 'Camada 4.'],
    ['DNS?', 'Camada 7.'],
  ],
  conexoes: {
    disciplinas: ['Redes: modelos.', 'Diagnóstico: método.', 'Segurança: análise de falhas.'],
    profissional: 'O modelo OSI organiza o raciocínio do diagnóstico.',
  },
  extra: {
    contexto:
      'Quando a rede falha, o difícil não é saber comandos, é saber **por onde começar**. O modelo OSI divide a comunicação em 7 camadas. Usá-lo como roteiro (de baixo para cima ou de cima para baixo) transforma um problema vago em uma sequência de testes.',
    fundamentos:
      '**As camadas e o que testar em cada uma**\n\n1. **Física:** cabo, luz do link, energia, fibra. Teste: link up? troca de cabo.\n2. **Enlace (Ethernet/Wi-Fi/VLAN):** MAC, switch, VLAN, 802.1X. Teste: porta, VLAN, tabela MAC.\n3. **Rede (IP):** endereço, máscara, gateway, rota. Teste: `ipconfig`, `ping` ao gateway, `tracert`.\n4. **Transporte (TCP/UDP):** portas e conexões. Teste: `Test-NetConnection -Port`, `netstat`.\n5. **Sessão/6. Apresentação:** sessões, criptografia (TLS), certificados. Teste: certificado válido, hora correta.\n7. **Aplicação:** o serviço em si (HTTP, SMTP, DNS, ERP). Teste: nslookup, abrir a aplicação, logs.\n\n**Dois jeitos de percorrer**\n- **De baixo para cima:** começa pelo cabo; ótimo quando "nada funciona".\n- **De cima para baixo:** começa pela aplicação; bom quando só um sistema falha.\n- **Dividir ao meio:** testa a camada 3 (ping) para saber se o problema está abaixo ou acima.\n\n**Regra de ouro:** o **primeiro teste que falha** indica a camada; corrija e retorne a testar as de cima.\n\n**Sintoma → camada provável:** sem link = 1; IP 169.254 = 2/3 (DHCP); ping IP ok e nome falha = 7 (DNS); ping ok e porta fechada = 4 (firewall/serviço); certificado inválido = 5/6.',
    casos:
      '**Caso 1 — "o sistema não abre".**\nPing ao servidor: responde (camadas 1–3 ok). `Test-NetConnection -Port 443`: falha (camada 4). Firewall ou serviço parado. Você leva isso ao time responsável, com o teste que falhou.\n\n**Caso 2 — "internet lenta".**\nPing ao gateway: 2 ms; para 8.8.8.8: 300 ms. O problema está **depois** do gateway, no link de saída. Não é cabo nem Wi-Fi do usuário.\n\n**Caso 3 — "site mostra aviso de segurança".**\nCamada 5/6: certificado expirado ou hora do computador errada. Corrigir hora/certificado, não a rede.',
  },
});
