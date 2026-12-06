import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const rc14 = montar({
  id: 'redescorp.m03.a04',
  titulo: 'VPN: acesso remoto seguro',
  objetivo: 'Entender VPN de acesso remoto e site-to-site e diagnosticar falhas de conexão.',
  pre: ['redescorp.m03.a03'],
  min: 30,
  diag: mc(
    'Para que serve uma VPN?',
    'Criar um túnel criptografado para acessar a rede da empresa com segurança',
    [
      ['Aumentar a velocidade da internet doméstica', 'Não é objetivo.'],
      ['Limpar vírus do computador', 'Não é antivírus.'],
    ],
    'Protege o tráfego e dá acesso interno.',
    0,
  ),
  simples: {
    titulo: 'Túnel seguro',
    texto:
      '**VPN de acesso remoto:** o usuário se conecta de casa à rede da empresa.\n**VPN site-to-site:** liga duas redes (filial e matriz).\n\n**Tecnologias:** **IPsec**, **SSL/TLS VPN** (via 443), **WireGuard** (em alguns ambientes).\n\n**Elementos:** cliente VPN, gateway/concentrador, autenticação (AD + **MFA**), **certificado**, política de rotas (**túnel total** ou **split tunneling**) e **DNS interno**.\n\n**Problemas comuns:**\n- **Credencial ou MFA** inválidos.\n- **Certificado** expirado ou ausente.\n- **Rede do usuário** bloqueando as portas da VPN (hotéis, redes públicas).\n- **IP do cliente** em conflito com a rede interna (ex.: casa em 192.168.1.0/24 e rede interna igual).\n- **DNS** que não resolve nomes internos.\n- **Latência** alta.\n- **Cliente** desatualizado ou conflito com outra VPN.\n\n**Diagnóstico:**\n1. Há internet? (abra um site.)\n2. A VPN autentica? Mensagem de erro.\n3. Depois de conectar: IP da VPN (`ipconfig /all`), rota e DNS.\n4. `Test-NetConnection` ao recurso interno.\n5. Logs do cliente e do gateway.\n\n**Boas práticas:** nunca compartilhe credenciais, mantenha o cliente atualizado e desconecte ao terminar.',
    essencial:
      'VPN autentica, abre o túnel e entrega rota e DNS; falhas estão em credencial, rede, certificado, rota ou DNS.',
    guiado:
      'VPN não funciona:\n1. Internet OK?\n2. Autentica?\n3. IP da VPN e DNS.\n4. Rota ao recurso.',
    tecnico:
      '**Split tunneling** manda para a VPN só o tráfego corporativo. **Always-on VPN** reconecta sozinha. **MTU** inadequado causa lentidão ou sites travados. **Zero Trust** substitui o acesso amplo por acesso por aplicação. **Sessões** são limitadas por tempo e dispositivo. **Logs** do gateway mostram o motivo da recusa.',
  },
  analogia: {
    titulo: 'Túnel entre prédios',
    texto:
      'A VPN é um túnel privado atravessando a rua: quem passa por dentro não é visto de fora, mas a entrada e a saída precisam estar abertas.',
    limites:
      'O túnel físico é fixo; a VPN depende da internet e pode ser bloqueada em redes públicas.',
  },
  demo: {
    titulo: 'Falha da VPN',
    instrucoes: 'Indica a etapa que falhou.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function etapa(s) {\n  if (!s.internet) return "Internet";\n  if (!s.autenticou) return "Autenticação";\n  if (!s.dns) return "DNS";\n  return s.rota ? "OK" : "Rota";\n}\nconsole.log(etapa({ internet: true, autenticou: true, dns: false }), etapa({ internet: true, autenticou: true, dns: true, rota: true }));',
    },
  },
  tecnica: {
    titulo: 'Tipos e termos',
    texto:
      '- Acesso remoto e site-to-site.\n- IPsec e SSL VPN.\n- Split tunneling.\n- MFA e certificado.',
  },
  diagrama: {
    titulo: 'Diagnóstico de VPN',
    nos: [
      { forma: 'inicio', texto: 'VPN não conecta ou sem acesso' },
      { forma: 'passo', texto: 'Internet e autenticação' },
      { forma: 'passo', texto: 'IP, DNS e rota após conectar' },
      { forma: 'fim', texto: 'Logs do gateway e escalonar' },
    ],
    descricao: 'Etapa por etapa.',
  },
  exemplo: {
    titulo: 'Conectado, sem acesso',
    codigo: {
      linguagem: 'shell',
      fonte:
        'ipconfig /all\n  Adaptador VPN\n  IPv4: 10.99.0.15\n  DNS: 192.168.1.1\nnslookup erp.empresa.local\n  *** Não foi possível localizar erp.empresa.local',
    },
    comentarios: [
      { linha: 3, texto: 'IP da VPN obtido.' },
      { linha: 4, texto: 'DNS ainda é o doméstico.' },
      { linha: 5, texto: 'Nome interno não resolve.' },
    ],
  },
  guiado: [
    prever(
      'Conectou na VPN, mas não resolve nomes internos. Qual a suspeita?',
      'DNS errado',
      ['dns', 'dns interno', 'servidor dns'],
      'O DNS interno não está sendo usado.',
      [],
      [],
      'shell',
    ),
    mc(
      'Por que conflito de faixa de IP entre casa e empresa causa problema?',
      'Porque o PC não distingue qual rede é a interna e a doméstica',
      [
        ['Porque o roteador de casa bloqueia a VPN sempre', 'Não é regra.'],
        ['Porque o IP de casa vence o certificado', 'Não relaciona.'],
      ],
      'Sobreposição de faixas confunde as rotas.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o MFA adiciona à VPN?',
      'MFA',
      ['segundo fator', 'segundo fator de autenticação', 'mais segurança'],
      'Exige uma prova além da senha.',
      [],
      [],
      'shell',
    ),
    mc(
      'O que é split tunneling?',
      'Enviar para a VPN apenas o tráfego destinado à empresa',
      [
        ['Dividir a VPN em duas senhas', 'Não é isso.'],
        ['Usar duas VPNs ao mesmo tempo', 'Não é isso.'],
      ],
      'Reduz carga na VPN.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva etapa(s): receba um objeto com internet, autenticou, dns e rota (true/false) e devolva "Internet", "Autenticação", "DNS" ou "Rota" na primeira falha, ou "OK".',
    'function etapa(s) {\n  // seu código aqui\n}',
    'function etapa(s) {\n  if (!s.internet) return "Internet";\n  if (!s.autenticou) return "Autenticação";\n  if (!s.dns) return "DNS";\n  return s.rota ? "OK" : "Rota";\n}',
    'etapa',
    [
      { argumentos: [{ internet: false }], esperado: 'Internet' },
      { argumentos: [{ internet: true, autenticou: false }], esperado: 'Autenticação' },
      { argumentos: [{ internet: true, autenticou: true, dns: false }], esperado: 'DNS' },
      {
        argumentos: [{ internet: true, autenticou: true, dns: true, rota: false }],
        esperado: 'Rota',
      },
      { argumentos: [{ internet: true, autenticou: true, dns: true, rota: true }], esperado: 'OK' },
    ],
    ['Teste em ordem.', 'Retorne na primeira falha.'],
    'Diagnóstico em etapas.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Site-to-site', 'Liga duas redes'],
        ['Acesso remoto', 'Usuário conecta à empresa'],
        ['IPsec', 'Protocolo de túnel'],
        ['Split tunneling', 'Parte do tráfego pela VPN'],
      ],
      'VPN.',
    ),
    completar(
      'Complete o segundo fator.',
      'O ___ adiciona um segundo fator',
      [{ aceitas: ['MFA'], feedback: 'Multi-factor Authentication.' }],
      'Três letras.',
      'shell',
    ),
  ],
  explique: {
    enunciado: 'Explique como diagnosticar uma VPN conectada sem acesso aos sistemas internos.',
    modelo:
      'Verificar IP e DNS recebidos, se nomes internos resolvem, rotas para a rede interna e se a porta do sistema abre, além de logs do gateway e eventuais conflitos de faixa de IP.',
    rubrica: ['Citou IP e DNS', 'Citou rota ou porta', 'Citou logs ou conflito'],
  },
  resumo: [
    'VPN cria túnel seguro.',
    'IPsec ou SSL.',
    'Conectou sem acesso: DNS e rota.',
    'MFA e certificado.',
  ],
  cards: [
    ['Site-to-site?', 'Duas redes.'],
    ['Sem nomes?', 'DNS.'],
    ['MFA?', 'Segundo fator.'],
    ['Parte do tráfego?', 'Split tunneling.'],
  ],
  conexoes: {
    disciplinas: [
      'Segurança: acesso remoto.',
      'Redes: túneis e rotas.',
      'Servidores: autenticação.',
    ],
    profissional: 'Muitos problemas de trabalho remoto são de DNS, rota ou credencial.',
  },
});
