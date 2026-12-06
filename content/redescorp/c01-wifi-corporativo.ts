import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const rc11 = montar({
  id: 'redescorp.m03.a01',
  titulo: 'Wi-Fi corporativo: bandas, canais e roaming',
  objetivo:
    'Entender 2,4/5/6 GHz, canais, controladoras, roaming e diagnosticar sinal fraco e quedas.',
  pre: ['redescorp.m02.a05'],
  min: 30,
  diag: mc(
    'Qual banda alcança mais longe, mas é mais congestionada?',
    '2,4 GHz',
    [
      ['5 GHz, que tem alcance menor e menos interferência', '5 GHz alcança menos.'],
      ['6 GHz, que exige equipamentos mais novos', '6 GHz alcança menos.'],
    ],
    '2,4 GHz atravessa melhor paredes, mas tem poucos canais e muita interferência.',
    0,
  ),
  simples: {
    titulo: 'Ar compartilhado',
    texto:
      '**Bandas:**\n- **2,4 GHz:** longo alcance, só 3 canais sem sobreposição (1, 6, 11), muita interferência (micro-ondas, Bluetooth).\n- **5 GHz:** mais canais e velocidade, alcance menor.\n- **6 GHz (Wi-Fi 6E/7):** mais limpo, exige dispositivos compatíveis.\n\n**Padrões:** Wi-Fi 5 (802.11ac), Wi-Fi 6 (ax), 6E, 7 (be).\n\n**Arquitetura corporativa:** **access points** gerenciados por **controladora** (local ou nuvem), com **SSIDs** mapeados a **VLANs** (corporativo, visitantes, IoT).\n\n**Roaming:** o cliente troca de AP ao se mover; 802.11k/v/r ajudam. Clientes "grudados" em AP distante ficam lentos.\n\n**Sintomas e causas:**\n- Sinal fraco: cobertura, obstáculos.\n- Quedas: interferência, canal saturado, AP sobrecarregado, driver do cliente.\n- Conecta mas sem IP: DHCP/VLAN do SSID.\n- Não autentica: 802.1X, senha expirada, certificado.\n\n**Diagnóstico:** `netsh wlan show interfaces` (SSID, BSSID, canal, sinal), `netsh wlan show wlanreport`, aplicativos de site survey.',
    essencial:
      'Banda e canal definem alcance e interferência; AP gerenciado e roaming afetam a experiência; autenticação e DHCP completam o diagnóstico.',
    guiado: 'Wi-Fi ruim:\n1. Sinal e canal.\n2. AP conectado.\n3. Autenticação.\n4. IP e VLAN.',
    tecnico:
      '**Site survey** mede cobertura antes da instalação. **Densidade** de clientes exige mais APs, não mais potência. **Potência alta** no AP não ajuda se o cliente é fraco. **DFS** em 5 GHz pode mudar de canal por radar. **Band steering** empurra clientes a 5 GHz. **Drivers** desatualizados geram quedas. **Interferências** de dispositivos próprios (micro-ondas) pioram o 2,4.',
  },
  analogia: {
    titulo: 'Sala de reunião barulhenta',
    texto:
      'Todos falando na mesma sala atrapalham uns aos outros. O Wi-Fi é o ar compartilhado: canal, banda e distância definem o barulho.',
    limites: 'Na sala você muda de lugar; no Wi-Fi, o cliente decide quando trocar de AP.',
  },
  demo: {
    titulo: 'Qualidade do sinal',
    instrucoes: 'Classifica o sinal Wi-Fi em dBm.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function qualidade(dbm) {\n  if (dbm >= -60) return "Boa";\n  if (dbm >= -70) return "Razoável";\n  return "Fraca";\n}\nconsole.log(qualidade(-55), qualidade(-68), qualidade(-80));',
    },
  },
  tecnica: {
    titulo: 'Bandas',
    texto:
      '- 2,4 GHz: alcance e interferência.\n- 5 GHz: mais velocidade.\n- 6 GHz: mais limpo.\n- Roaming: 802.11k/v/r.',
  },
  diagrama: {
    titulo: 'Wi-Fi com problema',
    nos: [
      { forma: 'inicio', texto: 'Usuário com Wi-Fi ruim' },
      { forma: 'passo', texto: 'Ver SSID, AP, canal e sinal' },
      { forma: 'decisao', texto: 'Sinal e autenticação OK?' },
      { forma: 'fim', texto: 'Corrigir cobertura, canal ou credenciais' },
    ],
    descricao: 'Meça antes de trocar.',
  },
  exemplo: {
    titulo: 'Interface Wi-Fi',
    codigo: {
      linguagem: 'shell',
      fonte:
        'netsh wlan show interfaces\n    SSID : Corp-WiFi\n    BSSID : aa:bb:cc:11:22:33\n    Canal : 6\n    Sinal : 38%',
    },
    comentarios: [
      { linha: 2, texto: 'Rede conectada.' },
      { linha: 3, texto: 'AP específico.' },
      { linha: 4, texto: 'Canal em uso.' },
      { linha: 5, texto: 'Sinal fraco.' },
    ],
  },
  guiado: [
    prever(
      'Qual canal sem sobreposição existe em 2,4 GHz?',
      'Canais não sobrepostos',
      ['1, 6 e 11', '1', '6', '11'],
      '1, 6 e 11 são os canais sem sobreposição.',
      [],
      [],
      'shell',
    ),
    mc(
      'Por que um cliente "grudado" em AP distante fica lento?',
      'Porque mantém a conexão ao AP antigo mesmo com sinal fraco',
      [
        ['Porque o AP novo está desligado', 'Não é isso.'],
        ['Porque o cabo está solto', 'É Wi-Fi.'],
      ],
      'Roaming ruim.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual comando mostra o estado do Wi-Fi no Windows?',
      'netsh wlan',
      ['netsh wlan show interfaces', 'show interfaces'],
      'Mostra SSID, canal e sinal.',
      [],
      [],
      'shell',
    ),
    mc(
      'Se conecta ao Wi-Fi mas fica sem IP, o que verificar?',
      'DHCP e VLAN do SSID',
      [
        ['A cor do roteador', 'Não tem relação.'],
        ['O papel de parede do computador', 'Não tem relação.'],
      ],
      'Autenticou, mas faltou rede.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva qualidade(dbm): >= -60 devolva "Boa"; >= -70 "Razoável"; senão "Fraca".',
    'function qualidade(dbm) {\n  // seu código aqui\n}',
    'function qualidade(dbm) {\n  if (dbm >= -60) return "Boa";\n  if (dbm >= -70) return "Razoável";\n  return "Fraca";\n}',
    'qualidade',
    [
      { argumentos: [-55], esperado: 'Boa' },
      { argumentos: [-68], esperado: 'Razoável' },
      { argumentos: [-80], esperado: 'Fraca' },
      { argumentos: [-60], esperado: 'Boa' },
    ],
    ['Ordene da melhor para a pior.', 'Use >=.'],
    'O sinal em dBm é negativo: mais perto de zero é melhor.',
  ),
  rec: [
    associar(
      'Associe o item ao significado.',
      [
        ['2,4 GHz', 'Alcance maior, mais interferência'],
        ['5 GHz', 'Mais velocidade e canais'],
        ['Controladora', 'Gerencia os APs'],
        ['Roaming', 'Troca de AP em movimento'],
      ],
      'Wi-Fi.',
    ),
    completar(
      'Complete o padrão Wi-Fi 6.',
      'Wi-Fi 6 é o 802.11___',
      [{ aceitas: ['ax'], feedback: '802.11ax.' }],
      'Dois caracteres.',
      'shell',
    ),
  ],
  explique: {
    enunciado: 'Explique por que aumentar a potência do AP nem sempre resolve problemas de Wi-Fi.',
    modelo:
      'O cliente tem potência menor e não consegue responder ao AP; mais potência pode aumentar interferência e roaming ruim. Cobertura, canais e densidade de APs são mais efetivos.',
    rubrica: [
      'Citou a limitação do cliente',
      'Citou interferência ou roaming',
      'Citou cobertura e planejamento',
    ],
  },
  resumo: [
    '2,4 GHz alcança mais; 5 GHz é mais rápido.',
    'Canais 1, 6 e 11.',
    'Roaming 802.11k/v/r.',
    'netsh wlan show interfaces.',
  ],
  cards: [
    ['Canais 2,4?', '1, 6 e 11.'],
    ['Wi-Fi 6?', '802.11ax.'],
    ['Cobertura?', 'Site survey.'],
    ['Sem IP?', 'DHCP e VLAN.'],
  ],
  conexoes: {
    disciplinas: ['Redes: sem fio.', 'Segurança: 802.1X.', 'Hardware: adaptadores.'],
    profissional: 'Wi-Fi corporativo exige planejamento e diagnóstico por etapas.',
  },
  extra: {
    contexto:
      'Wi-Fi é a forma de conexão mais usada pelos usuários, e a que mais gera reclamação ("cai", "está lento", "não conecta na sala X"). Diferente do cabo, o Wi-Fi sofre com paredes, distância, outros aparelhos e muita gente no mesmo ponto. Entender bandas, canais e roaming permite separar problema de cobertura, de capacidade e de configuração.',
    fundamentos:
      '**Bandas e padrões**\n\n- **2,4 GHz:** alcança mais longe e atravessa paredes, mas é mais lenta e **congestionada** (micro-ondas, Bluetooth, vizinhos). Só 3 canais sem sobreposição: **1, 6 e 11**.\n- **5 GHz:** mais rápida, menos congestionada, alcance menor. Muitos canais.\n- **6 GHz (Wi-Fi 6E/7):** ainda mais espaço livre, alcance curto.\n- **Padrões:** Wi-Fi 5 (802.11ac), Wi-Fi 6 (802.11ax), Wi-Fi 7 (802.11be): mais velocidade e melhor com muitos clientes.\n\n**Conceitos**\n- **SSID:** nome da rede. **BSSID:** identificação do ponto de acesso específico.\n- **Sinal (RSSI):** acima de −67 dBm costuma ser bom para trabalho; abaixo de −75 dBm, instável.\n- **Roaming:** o cliente troca de ponto ao andar. Quem decide é **o dispositivo**; por isso alguns "grudam" em um ponto distante. Padrões 802.11k/v/r ajudam.\n- **Controlador/gerenciamento central:** ajusta canais e potência automaticamente e monitora clientes.\n\n**Problemas típicos**\n1. **Cobertura:** sinal fraco em áreas sem ponto próximo.\n2. **Capacidade:** muitos clientes no mesmo ponto (auditório, refeitório).\n3. **Interferência:** canais sobrepostos, equipamentos externos.\n4. **Cliente antigo:** adaptador só 2,4 GHz ou driver desatualizado.',
    casos:
      '**Caso 1 — Wi-Fi cai só na sala de reunião.**\nO ponto mais próximo está no corredor, com sinal de −78 dBm na sala. Falta cobertura: a rede avalia adicionar um ponto ou reposicionar.\n\n**Caso 2 — lento no auditório lotado.**\n200 pessoas em 2 pontos. Problema de capacidade, não de sinal. Soluções: mais pontos, 5/6 GHz, limitar taxa por cliente.\n\n**Caso 3 — notebook "gruda" no ponto distante.**\nO sinal está fraco, mas o cliente não troca de ponto. Atualizar o driver Wi-Fi e desligar/ligar o Wi-Fi força a reconexão ao melhor ponto; a longo prazo, habilitar 802.11k/v/r.',
  },
});
