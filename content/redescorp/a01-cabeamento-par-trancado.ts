import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const rc01 = montar({
  id: 'redescorp.m01.a01',
  titulo: 'Cabeamento de par trançado: categorias e padrões',
  objetivo:
    'Distinguir categorias de cabo, padrões T568A/B, limites de distância e problemas físicos comuns.',
  pre: ['fundamentos.m02.a03'],
  min: 30,
  diag: mc(
    'Qual o comprimento máximo de um lance de cabo de par trançado em Ethernet?',
    '100 metros no canal, sendo 90 m de cabo fixo mais 10 m de cordões',
    [
      ['300 metros em qualquer categoria de cabo', 'Isso excede o limite padrão.'],
      ['10 metros no total do canal', 'Esse é só o trecho de cordões.'],
    ],
    'O limite de 100 m vale para a maioria dos padrões de par trançado.',
    0,
  ),
  simples: {
    titulo: 'O cabo que vai a cada mesa',
    texto:
      'O **par trançado** (UTP/STP) liga computadores, telefones IP e access points ao switch. Os fios trançados reduzem interferência.\n\n**Categorias (resumo):**\n- **Cat5e:** até 1 Gbps.\n- **Cat6:** 1 Gbps (e 10 Gbps em distâncias curtas).\n- **Cat6a:** 10 Gbps até 100 m.\n- **Cat7/8:** usos específicos (datacenter).\n\n**Padrões de crimpagem:** **T568A** e **T568B** definem a ordem dos fios no conector RJ45. **Direto** = mesmo padrão nas duas pontas; **crossover** = A de um lado e B do outro (raro hoje por causa do Auto-MDIX).\n\n**Cabeamento estruturado:** área de trabalho → cabeamento horizontal (até 90 m) → patch panel → switch. Cordões de até 10 m completam 100 m.\n\n**Problemas comuns:** conector mal crimpado, cabo dobrado ou esticado, emenda, interferência (perto de elétrica), comprimento acima do limite, porta danificada.\n\n**Testes:** **testador de cabos** (continuidade, ordem dos pares) e **certificador** (desempenho e conformidade).',
    essencial:
      'Categoria define velocidade; o canal tem no máximo 100 m; crimpagem errada ou cabo maltratado derruba ou reduz o link.',
    guiado:
      'Cabo suspeito:\n1. Troque o cordão.\n2. Troque a porta.\n3. Teste o cabo.\n4. Meça o comprimento.',
    tecnico:
      '**Auto-negociação** escolhe a velocidade e o duplex; cabo ruim cai para 100 Mbps ou gera erros. **PoE** alimenta telefones e APs pelo mesmo cabo. **CCA** (alumínio) não é recomendado. **Etiquetar** pontos e portas economiza horas. **Cat6 certificado** exige componentes (patch panel, keystone) compatíveis em toda a cadeia.',
  },
  analogia: {
    titulo: 'Encanamento da rede',
    texto:
      'O cabo é o cano: diâmetro (categoria) define o fluxo, o comprimento máximo evita perda de pressão e um cano amassado reduz a vazão.',
    limites: 'Um cano amassado é visível; um cabo mal crimpado pode parecer perfeito por fora.',
  },
  demo: {
    titulo: 'Cabo dentro do limite?',
    instrucoes: 'Verifica se o canal está dentro dos 100 m.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function canalOk(horizontal, cordoes) {\n  return horizontal <= 90 && cordoes <= 10 && horizontal + cordoes <= 100;\n}\nconsole.log(canalOk(85, 8), canalOk(95, 3), canalOk(90, 10));',
    },
  },
  tecnica: {
    titulo: 'Categorias',
    texto:
      '- Cat5e: 1 Gbps.\n- Cat6: 1 Gbps (10 Gbps curto).\n- Cat6a: 10 Gbps a 100 m.\n- T568A/T568B: ordem dos fios.',
  },
  diagrama: {
    titulo: 'Cabo com defeito',
    nos: [
      { forma: 'inicio', texto: 'Link instável ou lento' },
      { forma: 'passo', texto: 'Trocar o cordão e a porta' },
      { forma: 'decisao', texto: 'Melhorou?' },
      { forma: 'fim', texto: 'Testar o cabo horizontal e certificar' },
    ],
    descricao: 'Isole o trecho.',
  },
  exemplo: {
    titulo: 'Sinais de cabo ruim',
    codigo: {
      linguagem: 'shell',
      fonte:
        'show interface Gi0/12\n  1 Gbps negociado: 100 Mbps\n  CRC errors: 3482\n  Input errors: 3482',
    },
    comentarios: [
      { linha: 2, texto: 'Velocidade abaixo do esperado.' },
      { linha: 3, texto: 'Erros de CRC indicam problema físico.' },
    ],
  },
  guiado: [
    prever(
      'O que um erro de CRC alto em uma porta costuma indicar?',
      'CRC errors: 3482',
      ['problema físico', 'cabo ruim', 'problema no cabo', 'interferência'],
      'CRC aponta corrupção de quadros, comum em cabo ou conector ruim.',
      [],
      [],
      'shell',
    ),
    mc(
      'Qual categoria atende 10 Gbps em 100 metros?',
      'Cat6a',
      [
        ['Cat5e em qualquer instalação', 'Cat5e é até 1 Gbps.'],
        ['Cat3 usado em telefonia antiga', 'Cat3 é muito antigo.'],
      ],
      'Cat6a foi projetada para 10GBASE-T.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual a distância máxima do cabo horizontal fixo?',
      'Cabeamento estruturado',
      ['90', '90 metros', '90 m'],
      '90 m fixo mais 10 m de cordões.',
      [],
      [],
      'shell',
    ),
    mc(
      'Para que serve um certificador de cabos?',
      'Medir desempenho e conformidade do cabeamento com os padrões',
      [
        ['Apenas ligar e desligar portas do switch', 'Não faz isso.'],
        ['Reiniciar o switch remotamente', 'Não é a função.'],
      ],
      'Vai além do teste de continuidade.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva canalOk(horizontal, cordoes): devolva true se horizontal <= 90, cordoes <= 10 e a soma <= 100.',
    'function canalOk(horizontal, cordoes) {\n  // seu código aqui\n}',
    'function canalOk(horizontal, cordoes) {\n  return horizontal <= 90 && cordoes <= 10 && horizontal + cordoes <= 100;\n}',
    'canalOk',
    [
      { argumentos: [85, 8], esperado: true },
      { argumentos: [95, 3], esperado: false },
      { argumentos: [90, 10], esperado: true },
      { argumentos: [80, 15], esperado: false },
    ],
    ['Verifique cada limite.', 'Combine com &&.'],
    'Os limites do cabeamento estruturado cabem em uma regra simples.',
  ),
  rec: [
    associar(
      'Associe o item ao uso.',
      [
        ['Cat6a', '10 Gbps até 100 m'],
        ['T568B', 'Padrão de ordem dos fios'],
        ['Certificador', 'Valida desempenho do cabo'],
        ['PoE', 'Energia pelo cabo de rede'],
      ],
      'Cabeamento.',
    ),
    completar(
      'Complete o comprimento máximo do cabo horizontal.',
      'O cabo horizontal fixo tem no máximo ___ metros',
      [{ aceitas: ['90'], feedback: '90 m mais 10 m de cordões.' }],
      'Dois dígitos.',
      'shell',
    ),
  ],
  explique: {
    enunciado: 'Explique como diferenciar um problema de cabo de um de porta.',
    modelo:
      'Trocar o cordão e testar em outra porta ou outro equipamento; se o problema acompanha o cabo, é o cabo; se acompanha a porta, é a porta do switch ou do dispositivo.',
    rubrica: ['Citou trocar o cabo', 'Citou testar outra porta', 'Concluiu pela comparação'],
  },
  resumo: [
    'Cat6a: 10 Gbps até 100 m.',
    '90 m fixo mais 10 m de cordões.',
    'CRC alto: problema físico.',
    'Isole cabo e porta.',
  ],
  cards: [
    ['Limite?', '100 m.'],
    ['CRC?', 'Problema físico.'],
    ['Padrões?', 'T568A/B.'],
    ['Teste completo?', 'Certificador.'],
  ],
  conexoes: {
    disciplinas: [
      'Fundamentos da Computação: hardware.',
      'Redes: camada física.',
      'Eletrônica: sinais.',
    ],
    profissional: 'A maioria das falhas de rede começa na camada física.',
  },
  extra: {
    contexto:
      'Mais da metade dos problemas de rede "misteriosos" é cabo ruim, conector mal crimpado ou uma tomada com defeito. Entender cabeamento significa distinguir rápido um problema físico de um de configuração, e saber o que pedir ao time de infraestrutura quando uma tomada do andar falha.',
    fundamentos:
      '**O cabo de par trançado**\n\nQuatro pares de fios de cobre trançados entre si: o trançado reduz **interferência** e ruído. Quanto mais forte a categoria, mais rápido e mais protegido o cabo.\n\n**Categorias (resumo prático)**\n- **Cat5e:** até 1 Gbps (100 m). Mínimo aceitável hoje.\n- **Cat6:** 1 Gbps (e 10 Gbps em até ~55 m). Padrão em escritórios.\n- **Cat6A:** 10 Gbps em 100 m, com blindagem melhor.\n- **Cat7/8:** data centers e distâncias curtas.\n\n**Limite de distância:** **100 metros** de canal (90 m de cabo fixo + 10 m de patch cords). Além disso, o sinal degrada.\n\n**Padrões de crimpagem:** T568A e T568B (ordem das cores). O importante: **as duas pontas do mesmo cabo seguem o mesmo padrão** (cabo direto). Cabo crossover (A em uma ponta, B na outra) é raro hoje, pois as portas se ajustam sozinhas (Auto-MDIX).\n\n**Ordem T568B:** laranja-branco, laranja, verde-branco, azul, azul-branco, verde, marrom-branco, marrom.\n\n**Testes:** o **testador de cabos** verifica continuidade e pares; o **certificador** mede se o cabo cumpre a categoria (atenuação, diafonia).\n\n**Sinais de problema físico:** link que cai e volta, velocidade negociada em 100 Mbps em vez de 1 Gbps, muitos erros (CRC) na porta.',
    casos:
      '**Caso 1 — porta negocia só 100 Mbps.**\nNo switch, a porta mostra 100 Mbps/full. No cabo, 2 dos 4 pares estão mal crimpados: 1 Gbps precisa dos 4 pares. Recrimpar o conector devolve 1 Gbps.\n\n**Caso 2 — link cai todo dia ao meio-dia.**\nCabo passa junto a um motor de ar-condicionado, que gera interferência quando liga. Solução: afastar ou usar cabo blindado/Cat6A; o problema é físico, não de configuração.\n\n**Caso 3 — usuário em mesa nova sem rede.**\nTestador mostra o par 5-6 aberto na tomada. Conector da tomada (keystone) mal "punchado". A infraestrutura refaz a terminação em 10 minutos.',
  },
});
