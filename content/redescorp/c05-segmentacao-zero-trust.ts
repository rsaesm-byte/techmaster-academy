import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const rc15 = montar({
  id: 'redescorp.m03.a05',
  titulo: 'Segmentação, DMZ e Zero Trust',
  objetivo:
    'Entender como segmentar a rede, a DMZ, o princípio de menor privilégio e o conceito de Zero Trust.',
  pre: ['redescorp.m03.a04'],
  min: 30,
  diag: mc(
    'Qual o principal benefício da segmentação de rede?',
    'Limitar o alcance de um incidente e controlar quem fala com quem',
    [
      ['Aumentar o tamanho dos cabos de rede', 'Não tem relação.'],
      ['Eliminar a necessidade de firewall', 'Pelo contrário, usa firewalls.'],
    ],
    'Segmentar reduz o impacto de ataques.',
    0,
  ),
  simples: {
    titulo: 'Não confie, verifique',
    texto:
      '**Segmentação:** dividir a rede em zonas (usuários, servidores, visitantes, IoT, gerência) com **regras entre elas**.\n\n**DMZ:** zona para serviços expostos à internet (web, e-mail gateway), isolada da rede interna.\n\n**Princípios:**\n- **Menor privilégio:** só o acesso necessário.\n- **Defesa em profundidade:** várias camadas.\n- **Zero Trust:** nada é confiável por estar "dentro"; cada acesso é verificado por **identidade, dispositivo e contexto**.\n\n**Microssegmentação:** controle por carga de trabalho, não só por rede.\n\n**Boas práticas:**\n- Servidores críticos em zonas próprias.\n- Visitantes e IoT isolados.\n- Administração por rede de gerência.\n- Logs e monitoramento entre zonas.\n\n**Impacto no suporte:** muitos "não consigo acessar" são bloqueios **intencionais** entre zonas. O caminho correto é **solicitar liberação** com justificativa, não pedir remoção do controle.',
    essencial:
      'Zonas isoladas com regras mínimas entre elas; Zero Trust verifica identidade e dispositivo a cada acesso.',
    guiado:
      'Bloqueio entre zonas:\n1. Qual zona?\n2. A regra existe?\n3. Peça liberação.\n4. Registre.',
    tecnico:
      '**Movimento lateral** é o que a segmentação dificulta. **ZTNA** substitui VPN ampla por acesso por aplicação. **Postura do dispositivo** entra na decisão. **Rede de gerência** deve ser separada. **Auditoria** das regras elimina acessos obsoletos. **Exceções** precisam de prazo e dono.',
  },
  analogia: {
    titulo: 'Prédio com áreas restritas',
    texto:
      'Visitantes ficam na recepção, funcionários nos andares e o datacenter exige crachá especial. Mesmo dentro, o crachá é conferido em cada porta.',
    limites: 'No prédio o crachá vale por dia; no Zero Trust, cada acesso é verificado.',
  },
  demo: {
    titulo: 'Zona permitida?',
    instrucoes: 'Verifica se o tráfego entre zonas é permitido.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function permitido(regras, de, para) {\n  return regras.some((r) => r.de === de && r.para === para);\n}\nconst r = [{ de: "usuarios", para: "web" }];\nconsole.log(permitido(r, "usuarios", "web"), permitido(r, "visitantes", "servidores"));',
    },
  },
  tecnica: {
    titulo: 'Conceitos',
    texto:
      '- Zonas e regras entre elas.\n- DMZ para serviços expostos.\n- Menor privilégio.\n- Zero Trust: verificar sempre.',
  },
  diagrama: {
    titulo: 'Pedido entre zonas',
    nos: [
      { forma: 'inicio', texto: 'Acesso entre zonas bloqueado' },
      { forma: 'passo', texto: 'Confirmar que é uma regra intencional' },
      { forma: 'passo', texto: 'Justificar o acesso necessário' },
      { forma: 'fim', texto: 'Segurança aprova uma regra específica' },
    ],
    descricao: 'Não contorne o controle.',
  },
  exemplo: {
    titulo: 'Zonas e fluxos',
    codigo: {
      linguagem: 'shell',
      fonte:
        'Usuários → Servidores de aplicação: 443\nVisitantes → Internet: permitido\nVisitantes → Interna: negado\nInternet → DMZ: 443',
    },
    comentarios: [
      { linha: 1, texto: 'Fluxo permitido por necessidade.' },
      { linha: 3, texto: 'Visitantes isolados.' },
      { linha: 4, texto: 'Exposição controlada na DMZ.' },
    ],
  },
  guiado: [
    prever(
      'Onde ficam serviços expostos à internet?',
      'Zona isolada',
      ['dmz', 'na dmz'],
      'DMZ isola o que é público.',
      [],
      [],
      'shell',
    ),
    mc(
      'O que significa Zero Trust?',
      'Verificar identidade, dispositivo e contexto a cada acesso, sem confiar por estar na rede',
      [
        ['Não usar senhas em nenhum sistema', 'Não é isso.'],
        ['Bloquear todo o acesso à internet', 'Não é isso.'],
      ],
      'Confiança nunca é implícita.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que a segmentação dificulta em um ataque?',
      'Segmentação',
      ['movimento lateral', 'o movimento lateral', 'propagação'],
      'Limita a propagação.',
      [],
      [],
      'shell',
    ),
    mc(
      'Como reagir a um bloqueio entre zonas?',
      'Solicitar uma liberação específica com justificativa',
      [
        ['Desligar o firewall temporariamente', 'Inaceitável.'],
        ['Mover o servidor para a rede de visitantes', 'Quebra a segurança.'],
      ],
      'Siga o fluxo de mudança.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva permitido(regras, de, para): devolva true se existe uma regra com esse de e para.',
    'function permitido(regras, de, para) {\n  // seu código aqui\n}',
    'function permitido(regras, de, para) {\n  return regras.some((r) => r.de === de && r.para === para);\n}',
    'permitido',
    [
      { argumentos: [[{ de: 'usuarios', para: 'web' }], 'usuarios', 'web'], esperado: true },
      {
        argumentos: [[{ de: 'usuarios', para: 'web' }], 'visitantes', 'servidores'],
        esperado: false,
      },
      { argumentos: [[], 'a', 'b'], esperado: false },
    ],
    ['Use some.', 'Compare de e para.'],
    'Sem regra explícita, o acesso é negado.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['DMZ', 'Zona de serviços expostos'],
        ['Menor privilégio', 'Só o acesso necessário'],
        ['ZTNA', 'Acesso por aplicação'],
        ['Microssegmentação', 'Controle por carga de trabalho'],
      ],
      'Segmentação.',
    ),
    completar(
      'Complete a zona de serviços expostos.',
      'A ___ isola serviços expostos',
      [{ aceitas: ['DMZ'], feedback: 'Zona desmilitarizada.' }],
      'Três letras.',
      'shell',
    ),
  ],
  explique: {
    enunciado: 'Explique por que a segmentação reduz o impacto de ataques.',
    modelo:
      'Ao dividir a rede em zonas com regras mínimas entre elas, um dispositivo comprometido não alcança facilmente os demais, o que limita o movimento lateral e o alcance do incidente.',
    rubrica: ['Citou zonas e regras', 'Citou movimento lateral', 'Citou limite do incidente'],
  },
  resumo: [
    'Zonas com regras mínimas.',
    'DMZ para o exposto.',
    'Zero Trust: verificar sempre.',
    'Peça liberações específicas.',
  ],
  cards: [
    ['DMZ?', 'Serviços expostos.'],
    ['Zero Trust?', 'Verificar sempre.'],
    ['Segmentar?', 'Limitar impacto.'],
    ['Bloqueio?', 'Pedir liberação.'],
  ],
  conexoes: {
    disciplinas: ['Segurança: arquitetura.', 'Redes: zonas.', 'Governança: mudanças.'],
    profissional: 'A segmentação explica muitos bloqueios legítimos.',
  },
});
