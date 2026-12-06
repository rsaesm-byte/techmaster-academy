import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const rc19 = montar({
  id: 'redescorp.m04.a04',
  titulo: 'Redundância, continuidade e operadoras',
  objetivo:
    'Entender redundância de links e equipamentos, planos de continuidade e o relacionamento com operadoras.',
  pre: ['redescorp.m04.a03'],
  min: 30,
  diag: mc(
    'O que é um ponto único de falha (SPOF)?',
    'Um componente cuja falha derruba o serviço inteiro',
    [
      ['Um cabo de cor diferente da padrão', 'Não é isso.'],
      ['Um usuário com acesso privilegiado', 'Não é isso.'],
    ],
    'Redundância elimina SPOFs.',
    0,
  ),
  simples: {
    titulo: 'Quando algo cai, o negócio continua',
    texto:
      '**Redundância:**\n- **Links:** dois links de operadoras diferentes (caminhos físicos distintos).\n- **Equipamentos:** pares de firewalls/switches/roteadores (HA, HSRP/VRRP, stack).\n- **Energia:** nobreak (UPS), gerador, circuitos distintos.\n- **Caminhos:** cabeamento e fibras em rotas separadas.\n\n**Métricas:** **RTO** (tempo para restaurar) e **RPO** (perda de dados aceitável).\n\n**Plano de continuidade:** quem faz o quê, contatos, ordem de restauração, comunicação.\n\n**Operadoras:**\n- Mantenha **circuitos, contratos, SLA e contatos** documentados.\n- Ao abrir chamado: **circuito, endereço, sintoma, horário, testes feitos** (loopback, luz do equipamento).\n- Exija **protocolo**, acompanhe **prazos** e registre.\n\n**Testes:** simule falhas (failover), teste restauração e revise o plano.\n\n**No service desk:** reconheça sinais de falha de link (várias filiais ou serviços externos), informe os usuários e acione quem tem contrato com a operadora.',
    essencial:
      'Redundância evita SPOFs; plano e testes tornam a continuidade real; operadoras exigem evidências.',
    guiado: 'Queda de link:\n1. Escopo.\n2. Backup ativo?\n3. Chamado à operadora.\n4. Comunicar.',
    tecnico:
      '**Failover** pode ser automático ou manual. **Redundância sem teste** falha na hora errada. **Caminhos físicos** diferentes importam: duas operadoras na mesma rua podem cair com um mesmo corte. **Gerador** exige combustível e manutenção. **Janelas** de manutenção de operadoras devem ser comunicadas. **Pós-incidente** deve gerar melhorias.',
  },
  analogia: {
    titulo: 'Estepe do carro',
    texto:
      'O estepe só ajuda se está calibrado e se você sabe trocar. Redundância sem teste é estepe vazio.',
    limites: 'O estepe é um só; a redundância de rede pode ter vários níveis.',
  },
  demo: {
    titulo: 'Há SPOF?',
    instrucoes: 'Verifica se há ponto único de falha.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function spof(componentes) {\n  return componentes.filter((c) => c.quantidade < 2).map((c) => c.nome);\n}\nconsole.log(spof([{ nome: "firewall", quantidade: 2 }, { nome: "link", quantidade: 1 }]));',
    },
  },
  tecnica: {
    titulo: 'Conceitos',
    texto: '- SPOF.\n- RTO e RPO.\n- Failover e testes.\n- Evidências para a operadora.',
  },
  diagrama: {
    titulo: 'Queda de link',
    nos: [
      { forma: 'inicio', texto: 'Falha do link principal' },
      { forma: 'decisao', texto: 'O link de backup assumiu?' },
      { forma: 'passo', texto: 'Abrir chamado na operadora com evidências' },
      { forma: 'fim', texto: 'Comunicar e acompanhar até o retorno' },
    ],
    descricao: 'Documente tudo.',
  },
  exemplo: {
    titulo: 'Chamado à operadora',
    codigo: {
      linguagem: 'powershell',
      fonte:
        'Circuito: MPLS-SP-0142\nEndereço: Filial Sorocaba\nSintoma: sem sinal desde 08:42\nTestes: reinício do CPE, loopback no equipamento\nProtocolo: 2026-1206-8841',
    },
    comentarios: [
      { linha: 1, texto: 'Identificação do circuito.' },
      { linha: 4, texto: 'Testes que eliminam hipóteses.' },
      { linha: 5, texto: 'Protocolo para acompanhamento.' },
    ],
  },
  guiado: [
    prever(
      'O que significa RTO?',
      'Recovery Time Objective',
      ['tempo para restaurar', 'tempo de recuperação', 'tempo alvo de recuperação'],
      'Tempo máximo aceitável para restaurar.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que escolher operadoras com caminhos físicos diferentes?',
      'Para que um único corte não derrube os dois links',
      [
        ['Para o preço total ser sempre menor', 'Não é a razão.'],
        ['Para dispensar o uso de nobreak', 'Não relaciona.'],
      ],
      'Diversidade de caminho.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual componente em quantidade 1 é um SPOF?',
      'Apenas 1 firewall',
      ['o firewall', 'firewall', 'qualquer componente único'],
      'Falha dele derruba o serviço.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Qual informação ajuda a operadora a agir mais rápido?',
      'Circuito, endereço, horário e testes realizados',
      [
        ['Apenas a palavra "urgente"', 'Não é suficiente.'],
        ['O nome do usuário que reclamou', 'Não ajuda.'],
      ],
      'Evidências agilizam o reparo.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva spof(componentes): receba uma lista de {nome, quantidade} e devolva os nomes com quantidade menor que 2.',
    'function spof(componentes) {\n  // seu código aqui\n}',
    'function spof(componentes) {\n  return componentes.filter((c) => c.quantidade < 2).map((c) => c.nome);\n}',
    'spof',
    [
      {
        argumentos: [
          [
            { nome: 'firewall', quantidade: 2 },
            { nome: 'link', quantidade: 1 },
          ],
        ],
        esperado: ['link'],
      },
      { argumentos: [[{ nome: 'a', quantidade: 3 }]], esperado: [] },
      {
        argumentos: [
          [
            { nome: 'x', quantidade: 0 },
            { nome: 'y', quantidade: 1 },
          ],
        ],
        esperado: ['x', 'y'],
      },
    ],
    ['Use filter.', 'Depois map para os nomes.'],
    'Achar SPOFs é o primeiro passo da resiliência.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['RTO', 'Tempo para restaurar'],
        ['RPO', 'Perda de dados aceitável'],
        ['Failover', 'Troca automática para o backup'],
        ['SPOF', 'Ponto único de falha'],
      ],
      'Continuidade.',
    ),
    completar(
      'Complete a sigla do ponto único de falha.',
      '___ = single point of failure',
      [{ aceitas: ['SPOF'], feedback: 'SPOF.' }],
      'Quatro letras.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique por que redundância sem teste não garante continuidade.',
    modelo:
      'Porque falhas de configuração, de energia ou de caminho só aparecem na hora da falha; testes de failover validam que o backup realmente assume e que a equipe sabe agir.',
    rubrica: ['Citou falhas ocultas', 'Citou testes de failover', 'Citou preparo da equipe'],
  },
  resumo: ['Elimine SPOFs.', 'RTO e RPO.', 'Teste o failover.', 'Evidências para a operadora.'],
  cards: [
    ['SPOF?', 'Ponto único.'],
    ['RTO?', 'Tempo de restauração.'],
    ['RPO?', 'Perda aceitável.'],
    ['Failover?', 'Troca para o backup.'],
  ],
  conexoes: {
    disciplinas: ['Operações: continuidade.', 'Redes: links redundantes.', 'Governança: planos.'],
    profissional: 'Continuidade se constrói antes da falha.',
  },
  extra: {
    contexto:
      'Rede cai: fibra rompida, equipamento queima, operadora com falha. Empresas que não podem parar planejam **redundância**: caminhos, equipamentos e links duplicados. Entender isso explica por que às vezes "caiu e voltou sozinho" e o que você escala quando a falha não se recupera.',
    fundamentos:
      '**Níveis de redundância**\n\n- **Link:** dois cabos/fibras entre equipamentos (LACP) ou duas operadoras.\n- **Equipamento:** dois switches/roteadores/firewalls (alta disponibilidade, HA).\n- **Caminho:** rotas alternativas (STP/RSTP, OSPF, BGP).\n- **Energia:** nobreak, gerador e duas fontes por equipamento.\n- **Site:** segundo data center/filial de contingência.\n\n**Protocolos de primeiro salto:** **HSRP/VRRP** deixam dois roteadores compartilhar um gateway virtual; se o principal cai, o outro assume.\n\n**Operadoras**\n- **SLA contratual:** disponibilidade (ex.: 99,5% por mês), prazo de reparo.\n- **Dois links de operadoras diferentes**, por rotas físicas distintas: mais proteção que dois links da mesma operadora no mesmo cabo.\n- **Ao abrir chamado:** circuito/ID, endereço, horário, evidências (ping, traceroute, luzes) e impacto. Peça o **protocolo**.\n\n**Conceitos:** **failover** (troca automática) e **failback** (volta ao principal), RTO e RPO em recuperação.\n\n**Teste:** redundância só vale se **testada**: simulações programadas de falha.',
    casos:
      '**Caso 1 — filial segue funcionando.**\nO link principal cai, o backup 4G assume automaticamente (SD-WAN). Os usuários notam só lentidão. A equipe abre chamado na operadora enquanto isso.\n\n**Caso 2 — redundância que não funcionou.**\nDois links "diferentes" passavam pelo mesmo duto e foram cortados juntos. Lição: verificar a **diversidade de rota**.\n\n**Caso 3 — abrir chamado na operadora.**\n"Circuito XYZ-123, filial Sorocaba, sem sinal desde 09:12; roteador com luz LOS vermelha; traceroute para no gateway da operadora; 40 usuários afetados." Esse pacote de informações acelera o atendimento.',
  },
});
