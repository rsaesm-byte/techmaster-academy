import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const rc05 = montar({
  id: 'redescorp.m01.a05',
  titulo: 'Método de diagnóstico da camada física',
  objetivo:
    'Aplicar um roteiro unificado de diagnóstico físico, do usuário ao switch, e saber quando acionar a infraestrutura.',
  pre: ['redescorp.m01.a04'],
  min: 30,
  diag: mc(
    'Qual a primeira pergunta para um usuário sem rede?',
    'Há luz de link no equipamento e na porta?',
    [
      ['Qual é a versão do Office instalada?', 'Não é o primeiro passo.'],
      ['Quando o computador foi comprado?', 'Não é prioridade.'],
    ],
    'O link físico vem antes de IP e DNS.',
    0,
  ),
  simples: {
    titulo: 'Do cabo do usuário ao rack',
    texto:
      '**Roteiro:**\n1. **Dispositivo:** adaptador ativo? LED de link? Wi-Fi desligado?\n2. **Cordão do usuário:** troque.\n3. **Tomada:** teste outro equipamento.\n4. **Patch panel e switch:** a porta está ativa? VLAN?\n5. **Outros usuários:** só um ou todo o andar?\n6. **Uplink:** switch do andar alcança o core?\n\n**Escalar a quem?**\n- **Um ponto:** técnico de campo/cabeamento.\n- **Vários pontos de um switch:** rede (switch ou uplink).\n- **Andar/prédio inteiro:** rede/NOC; possível queda de energia, switch ou link.\n- **Dúvida elétrica:** facilities.\n\n**Boa evidência:** ponto/tomada, patch panel, porta, print do status, horário e testes feitos.\n\n**Segurança no campo:** não force cabos, desligue o equipamento antes de manusear, use EPI se necessário e siga a política de acesso a racks.',
    essencial:
      'Do usuário ao switch: troque o cabo, teste outro equipamento, veja a porta e meça o escopo.',
    guiado:
      'Antes de escalar:\n1. Cabo trocado.\n2. Outra tomada.\n3. Estado da porta.\n4. Quantos afetados.',
    tecnico:
      '**Mapas de rede** e **etiquetas** reduzem o tempo. **NOC** monitora enlaces e alarmes. **Janelas de manutenção** podem explicar quedas. **Energia** (nobreak/UPS) e **temperatura** do rack causam falhas aleatórias. Ao devolver uma porta ao uso, **teste e registre** o resultado.',
  },
  analogia: {
    titulo: 'Procurar um vazamento',
    texto:
      'Você fecha registros por trecho para achar onde o vazamento começa. Cada teste elimina uma parte do caminho.',
    limites: 'No encanamento você fecha registros; na rede, troca peças e compara.',
  },
  demo: {
    titulo: 'Quem acionar?',
    instrucoes: 'Indica a equipe conforme o escopo.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function equipe(afetados, predio) {\n  if (predio) return "NOC";\n  if (afetados > 1) return "Rede";\n  return "Campo";\n}\nconsole.log(equipe(1, false), equipe(12, false), equipe(80, true));',
    },
  },
  tecnica: {
    titulo: 'Escopo e equipe',
    texto:
      '- 1 ponto: campo.\n- Vários pontos: rede.\n- Prédio: NOC.\n- Dúvida elétrica: facilities.',
  },
  diagrama: {
    titulo: 'Roteiro físico',
    nos: [
      { forma: 'inicio', texto: 'Usuário sem rede' },
      { forma: 'passo', texto: 'Cordão, tomada e outro equipamento' },
      { forma: 'passo', texto: 'Porta do switch e escopo' },
      { forma: 'fim', texto: 'Corrigir ou escalar com evidências' },
    ],
    descricao: 'Elimine por trechos.',
  },
  exemplo: {
    titulo: 'Chamado de campo',
    codigo: {
      linguagem: 'shell',
      fonte:
        'Local: 3º andar, mesa 3-14\nTomada: 3-14-A / patch 3A-22 / SW-3A Gi0/22\nTestes: cordão trocado, outro notebook, porta notconnect\nSuspeita: cabo horizontal rompido',
    },
    comentarios: [
      { linha: 2, texto: 'Rastreamento completo do ponto.' },
      { linha: 3, texto: 'Testes que eliminam hipóteses.' },
      { linha: 4, texto: 'Conclusão apoiada em evidência.' },
    ],
  },
  guiado: [
    prever(
      'Se 12 pontos do mesmo switch caíram, a quem escalar?',
      '12 pontos afetados',
      ['rede', 'equipe de rede'],
      'Provável problema do switch ou uplink.',
      [],
      [],
      'shell',
    ),
    mc(
      'Por que etiquetar tomadas e portas?',
      'Para localizar rapidamente o caminho físico durante um incidente',
      [
        ['Para aumentar a velocidade do cabo', 'Não afeta velocidade.'],
        ['Para evitar o uso de VLANs', 'Não relaciona.'],
      ],
      'Documentação acelera o reparo.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que pode causar falhas aleatórias em um rack?',
      'Rack',
      ['energia', 'temperatura', 'nobreak', 'superaquecimento'],
      'Energia e calor instabilizam equipamentos.',
      [],
      [],
      'shell',
    ),
    mc(
      'O que registrar ao concluir um reparo físico?',
      'O que foi feito, o resultado do teste e o horário',
      [
        ['Apenas o nome do usuário atendido', 'Insuficiente.'],
        ['Nada, pois o reparo é óbvio', 'Sem registro, não há histórico.'],
      ],
      'Histórico ajuda no futuro.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva equipe(afetados, predio): se predio for true devolva "NOC"; se afetados > 1 devolva "Rede"; senão "Campo".',
    'function equipe(afetados, predio) {\n  // seu código aqui\n}',
    'function equipe(afetados, predio) {\n  if (predio) return "NOC";\n  if (afetados > 1) return "Rede";\n  return "Campo";\n}',
    'equipe',
    [
      { argumentos: [1, false], esperado: 'Campo' },
      { argumentos: [12, false], esperado: 'Rede' },
      { argumentos: [80, true], esperado: 'NOC' },
      { argumentos: [5, true], esperado: 'NOC' },
    ],
    ['Teste o prédio primeiro.', 'Depois a contagem.'],
    'O escopo define o direcionamento.',
  ),
  rec: [
    associar(
      'Associe a situação à equipe.',
      [
        ['1 ponto sem rede', 'Campo'],
        ['12 pontos de um switch', 'Rede'],
        ['Prédio inteiro', 'NOC'],
        ['Falta de energia', 'Facilities'],
      ],
      'Direcionamento físico.',
    ),
    completar(
      'Complete o nome do centro de monitoramento.',
      'O ___ monitora enlaces e alarmes',
      [{ aceitas: ['NOC'], feedback: 'Network Operations Center.' }],
      'Três letras.',
      'shell',
    ),
  ],
  explique: {
    enunciado: 'Explique o roteiro de diagnóstico da camada física.',
    modelo:
      'Verificar o dispositivo, trocar o cordão, testar a tomada com outro equipamento, ver o estado da porta e o escopo de afetados para decidir entre campo, rede ou NOC, sempre registrando evidências.',
    rubrica: ['Citou dispositivo e cabo', 'Citou porta e escopo', 'Citou direcionamento'],
  },
  resumo: [
    'Do usuário ao switch.',
    'Meça o escopo.',
    'Registre evidências.',
    'Etiquetas aceleram.',
  ],
  cards: [
    ['1 ponto?', 'Campo.'],
    ['Vários?', 'Rede.'],
    ['Prédio?', 'NOC.'],
    ['Energia?', 'Facilities.'],
  ],
  conexoes: {
    disciplinas: ['Redes: infraestrutura.', 'Operações: NOC.', 'Facilities: energia e clima.'],
    profissional: 'Um roteiro físico padronizado reduz o tempo de reparo.',
  },
  extra: {
    contexto:
      'Este método é o "roteiro de bolso" de qualquer problema de rede: começar pela camada física antes de olhar IP, DNS ou firewall. Ele economiza horas, porque a maioria das causas é simples e está embaixo.',
    fundamentos:
      '**Roteiro da camada física em 6 passos**\n\n1. **Luzes:** a placa de rede e a porta do switch têm link? Qual cor/velocidade?\n2. **Cabo e tomada:** troque o patch cord por um bom; teste outra tomada com o mesmo equipamento.\n3. **Equipamento do usuário:** teste um notebook diferente no mesmo ponto. Se funciona, o problema é o equipamento original.\n4. **Porta do switch:** estado, velocidade, erros e VLAN.\n5. **Caminho (uplink):** se vários usuários do mesmo switch falham, olhe o link de subida (fibra/SFP, cabo para o núcleo).\n6. **Ambiente:** energia, calor, interferência, obras recentes (cabo pisado, dobrado, rompido).\n\n**Princípio da substituição:** troque **uma peça por vez** por uma comprovadamente boa; quando o problema some, achou a causa.\n\n**Escala por abrangência:** 1 usuário = ponto/cabo/equipamento; vários no mesmo switch = switch ou uplink; um andar inteiro = rack/energia/uplink; vários prédios = backbone/operadora.',
    casos:
      '**Caso 1 — 20 usuários do 3º andar sem rede.**\nTodos conectam no mesmo switch; o switch está apagado: disjuntor do rack desarmou. Religado, a rede volta. Sem o roteiro, você investigaria DHCP em vão.\n\n**Caso 2 — só uma mesa com rede lenta.**\nO cabo do patch cord foi pisado e está achatado. Trocado, a velocidade normaliza.\n\n**Caso 3 — uplink com perda de sinal.**\nOs usuários do switch têm lentidão e quedas; a porta do uplink mostra erros e o SFP está quente. Troca do SFP e limpeza da fibra eliminam o problema.',
  },
});
