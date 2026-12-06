import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const rc13 = montar({
  id: 'redescorp.m03.a03',
  titulo: 'Firewall, proxy e NAT',
  objetivo: 'Entender como firewall, proxy e NAT afetam o acesso e diagnosticar bloqueios.',
  pre: ['redescorp.m03.a02'],
  min: 30,
  diag: mc(
    'O que um firewall faz?',
    'Permite ou bloqueia tráfego conforme regras',
    [
      ['Traduz nomes em endereços IP', 'Isso é DNS.'],
      ['Atribui IPs aos computadores', 'Isso é DHCP.'],
    ],
    'Firewalls aplicam políticas de acesso.',
    0,
  ),
  simples: {
    titulo: 'Quem passa e quem não passa',
    texto:
      '**Firewall:** filtra tráfego por origem, destino, porta e aplicação. **NGFW** (next-gen) inspeciona aplicações, usuários e ameaças.\n\n**Regras:** avaliadas **em ordem**; a primeira que casa vale; no final há um **bloqueio implícito**.\n\n**Proxy:** intermediário para navegação web; aplica **categorias**, autenticação e cache. Pode exigir configuração no navegador/PAC.\n\n**NAT:** traduz IPs privados em públicos na saída.\n\n**Inspeção TLS:** o firewall/proxy abre o HTTPS para inspecionar e reemite com certificado da empresa (exige a **CA** confiada no PC).\n\n**Problemas comuns:**\n- Site bloqueado por **categoria** ou reputação.\n- **Porta** não liberada.\n- Aplicação funcionando só com **proxy** configurado.\n- Erros de **certificado** com inspeção TLS.\n- **NAT** impedindo conexões de entrada.\n\n**Diagnóstico:**\n- `Test-NetConnection destino -Port N`.\n- Verificar a página de bloqueio (indica categoria e política).\n- Comparar com outro usuário ou rede.\n- Solicitar **liberação** com justificativa (origem, destino, porta, motivo, prazo).\n\n**Cuidado:** nunca peça abertura ampla ("any-any"); prefira regras específicas.',
    essencial:
      'Regras em ordem com bloqueio implícito; proxy e inspeção TLS aplicam políticas web; peça liberações específicas com justificativa.',
    guiado:
      'Acesso bloqueado:\n1. Página de bloqueio.\n2. Teste da porta.\n3. Outro usuário.\n4. Pedido de liberação.',
    tecnico:
      '**Logs do firewall** mostram o bloqueio exato. **PAC/WPAD** configuram o proxy automaticamente. **Listas de permissão** limitam destinos. **Aprovação de segurança** é parte do fluxo de liberação. **VPN** muda o caminho do tráfego. Regras **temporárias** devem ter prazo para expirar.',
  },
  analogia: {
    titulo: 'Controle de acesso do prédio',
    texto:
      'Cada porta tem uma lista de quem pode entrar. A primeira regra que se aplica vale; quem não está em nenhuma lista fica fora.',
    limites: 'No prédio, o segurança lê a lista; no firewall, a avaliação é automática, em ordem.',
  },
  demo: {
    titulo: 'Regras em ordem',
    instrucoes: 'Aplica regras em ordem; a primeira que casa vale.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function decidir(regras, porta) {\n  for (const r of regras) if (r.porta === porta || r.porta === "any") return r.acao;\n  return "bloquear";\n}\nconst r = [{ porta: 443, acao: "permitir" }, { porta: "any", acao: "bloquear" }];\nconsole.log(decidir(r, 443), decidir(r, 25));',
    },
  },
  tecnica: {
    titulo: 'Peças',
    texto:
      '- Firewall: filtra por regras.\n- Proxy: web com políticas.\n- NAT: privado para público.\n- Inspeção TLS: exige CA da empresa.',
  },
  diagrama: {
    titulo: 'Pedido de liberação',
    nos: [
      { forma: 'inicio', texto: 'Acesso bloqueado' },
      { forma: 'passo', texto: 'Identificar origem, destino e porta' },
      { forma: 'passo', texto: 'Justificar e abrir pedido' },
      { forma: 'fim', texto: 'Segurança aprova e valida' },
    ],
    descricao: 'Seja específico.',
  },
  exemplo: {
    titulo: 'Solicitação de regra',
    codigo: {
      linguagem: 'shell',
      fonte:
        'Origem: 10.20.30.0/24 (Financeiro)\nDestino: api.fornecedor.com (203.0.113.10)\nPorta: 443/TCP\nMotivo: integração de cobrança\nPrazo: permanente',
    },
    comentarios: [
      { linha: 1, texto: 'Origem específica.' },
      { linha: 2, texto: 'Destino específico.' },
      { linha: 3, texto: 'Porta e protocolo.' },
      { linha: 4, texto: 'Justificativa de negócio.' },
    ],
  },
  guiado: [
    prever(
      'Em um firewall, o que acontece se nenhuma regra permitir o tráfego?',
      'Bloqueio implícito',
      ['é bloqueado', 'bloqueio', 'bloqueia'],
      'O padrão é negar.',
      [],
      [],
      'shell',
    ),
    mc(
      'Por que a inspeção TLS exige a CA da empresa no PC?',
      'Para que o PC confie nos certificados reemitidos pelo equipamento',
      [
        ['Para acelerar a navegação', 'Não é o objetivo.'],
        ['Para desligar o antivírus do PC', 'Não tem relação.'],
      ],
      'Sem a raiz, aparecem erros de certificado.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que informar ao pedir liberação de acesso?',
      'Pedido',
      ['origem, destino, porta e motivo', 'origem destino porta', 'origem, destino, porta'],
      'Informações específicas agilizam a análise.',
      [],
      [],
      'shell',
    ),
    mc(
      'Por que evitar regras "any-any"?',
      'Porque abrem demais e aumentam o risco de segurança',
      [
        ['Porque deixam a rede mais lenta sempre', 'Não é regra.'],
        ['Porque o NAT deixa de funcionar', 'Não relaciona.'],
      ],
      'Privilégio mínimo.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva decidir(regras, porta): percorra as regras em ordem e devolva a acao da primeira com porta igual ou "any"; se nenhuma casar devolva "bloquear".',
    'function decidir(regras, porta) {\n  // seu código aqui\n}',
    'function decidir(regras, porta) {\n  for (const r of regras) if (r.porta === porta || r.porta === "any") return r.acao;\n  return "bloquear";\n}',
    'decidir',
    [
      {
        argumentos: [
          [
            { porta: 443, acao: 'permitir' },
            { porta: 'any', acao: 'bloquear' },
          ],
          443,
        ],
        esperado: 'permitir',
      },
      {
        argumentos: [
          [
            { porta: 443, acao: 'permitir' },
            { porta: 'any', acao: 'bloquear' },
          ],
          25,
        ],
        esperado: 'bloquear',
      },
      { argumentos: [[], 80], esperado: 'bloquear' },
    ],
    ['Percorra em ordem.', 'Retorne na primeira que casar.'],
    'A ordem das regras importa.',
  ),
  rec: [
    associar(
      'Associe o item à função.',
      [
        ['Firewall', 'Filtra tráfego por regras'],
        ['Proxy', 'Intermedia a navegação web'],
        ['NAT', 'Traduz endereços privados'],
        ['NGFW', 'Firewall com inspeção de aplicações'],
      ],
      'Segurança de rede.',
    ),
    completar(
      'Complete a tradução de endereços.',
      '___ traduz IPs privados em públicos',
      [{ aceitas: ['NAT'], feedback: 'NAT.' }],
      'Três letras.',
      'shell',
    ),
  ],
  explique: {
    enunciado: 'Explique como pedir uma liberação de firewall corretamente.',
    modelo:
      'Informar origem, destino, porta e protocolo, justificativa de negócio e prazo, evitando regras amplas, para que a segurança avalie e aprove com o mínimo de acesso necessário.',
    rubrica: ['Citou origem, destino e porta', 'Citou justificativa', 'Citou mínimo necessário'],
  },
  resumo: [
    'Regras em ordem.',
    'Bloqueio implícito.',
    'Inspeção TLS exige a CA.',
    'Peça regras específicas.',
  ],
  cards: [
    ['Padrão?', 'Negar.'],
    ['Proxy?', 'Navegação com política.'],
    ['NAT?', 'Privado para público.'],
    ['Liberação?', 'Origem, destino, porta, motivo.'],
  ],
  conexoes: {
    disciplinas: [
      'Segurança: firewalls.',
      'Redes: portas e protocolos.',
      'Governança: aprovação de mudanças.',
    ],
    profissional: 'Entender bloqueios economiza idas e vindas com a segurança.',
  },
  extra: {
    contexto:
      'Firewall, proxy e NAT são o "portão" entre sua rede e o resto: controlam o que sai, o que entra e como os endereços aparecem lá fora. Muitos chamados do tipo "um site/sistema não abre" são bloqueios intencionais ou regras faltando, e saber ler isso evita perder tempo mexendo no computador.',
    fundamentos:
      '**Firewall**\n\nAvalia cada conexão contra **regras** (origem, destino, porta, protocolo, ação). Regras são lidas **em ordem**; a primeira que casa vale. No final há geralmente um **"negar tudo"** implícito.\n\n- **Stateful:** lembra conexões, então a resposta de uma conexão permitida volta automaticamente.\n- **NGFW (próxima geração):** reconhece aplicações, usuários e ameaças, não só portas.\n\n**Proxy**\nIntermediário que busca o conteúdo pelo usuário: aplica **filtro por categoria**, autenticação e registro. Pode ser configurado no navegador (PAC/WPAD) ou transparente.\n\n**NAT (Network Address Translation)**\n- **SNAT/PAT:** muitos IPs privados saem com **um IP público** (a porta distingue cada conexão).\n- **DNAT (port forward):** publica um serviço interno (ex.: porta 443 externa para servidor interno).\n\n**Portas úteis:** 80 HTTP, 443 HTTPS, 53 DNS, 25/587 SMTP, 3389 RDP, 22 SSH, 445 SMB.\n\n**Diagnóstico**\n- `Test-NetConnection destino -Port 443`: a porta responde?\n- Se o ping falha mas a porta abre, ICMP está bloqueado (normal).\n- Logs do firewall mostram **negado** com a regra responsável.\n\n**Importante:** liberar regra de firewall é decisão de segurança: exige justificativa e aprovação.',
    casos:
      '**Caso 1 — sistema novo de fornecedor não abre.**\n`Test-NetConnection` na porta 8443 falha. O log do firewall mostra "deny" para essa porta. Abre-se requisição de regra com justificativa e aprovação.\n\n**Caso 2 — site bloqueado por categoria.**\nO proxy exibe "bloqueado: redes sociais". É política corporativa; se há necessidade de negócio, o gestor solicita exceção.\n\n**Caso 3 — acesso externo ao servidor falha.**\nA regra de DNAT apontava para o IP antigo do servidor. Ajustada para o novo IP, o serviço volta.',
  },
});
