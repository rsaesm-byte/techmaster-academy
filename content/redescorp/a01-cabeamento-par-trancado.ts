import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const rc01 = montar({
  id: 'redescorp.m01.a01',
  titulo: 'Cabeamento de par trançado: categorias e padrões',
  objetivo:
    'Distinguir categorias de cabo, padrões T568A/B, limites de distância e problemas físicos comuns.',
  pre: [],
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
});
