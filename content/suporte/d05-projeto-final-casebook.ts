import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sd20 = montar({
  id: 'suporte.m04.a05',
  titulo: 'Projeto final: casebook de cenários e indicadores',
  objetivo:
    'Aplicar o método completo a cenários reais de service desk e acompanhar indicadores de qualidade do atendimento.',
  pre: ['suporte.m04.a04'],
  min: 30,
  diag: mc(
    'Qual indicador mede a resolução no primeiro contato?',
    'FCR (First Contact Resolution)',
    [
      ['MTTR, o tempo médio para restaurar um serviço', 'MTTR mede o tempo.'],
      ['CSAT, a satisfação do cliente', 'CSAT mede satisfação.'],
    ],
    'FCR mostra eficiência do N1.',
    0,
  ),
  simples: {
    titulo: 'Juntando tudo',
    texto:
      'Casos práticos para treinar o método (triagem, diagnóstico, comando, escalonamento):\n\n**Caso 1: "Não consigo logar no computador."**\nCheque bloqueio, expiração, conta desabilitada, relógio, rede/VPN. Evento 4740 aponta a origem.\n\n**Caso 2: "Outlook pede senha toda hora."**\nTeste o OWA, credencial em cache, MFA, perfil, autenticação moderna.\n\n**Caso 3: "Citrix não abre aplicativo."**\nWorkspace, outra rede, grupo do AD, sessão no Director.\n\n**Caso 4: "Impressora não imprime."**\nFila e spooler, driver, IP e porta, permissão.\n\n**Caso 5: "Site interno com erro de certificado."**\nValidade, nome, raiz, data do PC.\n\n**Indicadores:**\n- **FCR:** resolvidos no primeiro contato.\n- **TMA/MTTR:** tempo de atendimento ou restauração.\n- **Reabertura:** chamados que voltam.\n- **Backlog e SLA cumprido.**\n- **CSAT:** satisfação.\n- **Chamados mal direcionados:** taxa de reclassificação (meta: baixar).\n\n**Melhoria contínua:** transforme chamados repetidos em KB, em automação ou em problema (causa raiz).',
    essencial: 'Resolver bem é aplicar o método e medir: o indicador mostra onde melhorar.',
    guiado:
      'Para cada caso:\n1. Escopo.\n2. Camada.\n3. Hipótese simples.\n4. Evidência.\n5. Escalar ou resolver.',
    tecnico:
      'Indicadores devem ser lidos com **contexto**: pressionar só pelo tempo reduz a qualidade. **Reabertura alta** indica resolução superficial. A **taxa de reclassificação** mede a qualidade da triagem. **Automação** (scripts, portal de autoatendimento) tira o repetitivo do N1. Compartilhe **post-mortems** simples dos incidentes maiores.',
  },
  analogia: {
    titulo: 'Treino de piloto',
    texto:
      'O piloto treina cenários no simulador até o procedimento virar hábito. Você treina os casos até o método ficar natural.',
    limites:
      'O simulador é seguro; no trabalho real há pressão, então o hábito precisa ser sólido.',
  },
  demo: {
    titulo: 'Calculando o FCR',
    instrucoes: 'Calcula o FCR e a taxa de reabertura.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function indicadores(total, primeiro, reabertos) {\n  return { fcr: Math.round((primeiro / total) * 100), reabertura: Math.round((reabertos / total) * 100) };\n}\nconsole.log(indicadores(200, 120, 10));',
    },
  },
  tecnica: {
    titulo: 'Indicadores',
    texto: '- FCR e TMA.\n- Reabertura e backlog.\n- SLA e CSAT.\n- Taxa de reclassificação.',
  },
  diagrama: {
    titulo: 'Rotina de melhoria',
    nos: [
      { forma: 'inicio', texto: 'Chamados repetidos' },
      { forma: 'passo', texto: 'Analisar causa e criar KB' },
      { forma: 'passo', texto: 'Automatizar ou abrir problema' },
      { forma: 'fim', texto: 'Medir a queda dos chamados' },
    ],
    descricao: 'Melhoria contínua.',
  },
  exemplo: {
    titulo: 'Relatório do mês',
    codigo: {
      linguagem: 'powershell',
      fonte:
        'Total de chamados: 200\nResolvidos no primeiro contato: 120 (FCR 60%)\nReabertos: 10 (5%)\nReclassificados: 14 (7%)',
    },
    comentarios: [
      { linha: 2, texto: 'FCR em percentual.' },
      { linha: 3, texto: 'Reabertura baixa indica resolução sólida.' },
      { linha: 4, texto: 'Reclassificação mede a triagem.' },
    ],
  },
  guiado: [
    prever(
      'Um aumento de reabertura indica o quê?',
      'Reabertura subindo',
      [
        'resolução superficial',
        'soluções que não resolvem',
        'resolução incompleta',
        'solução incompleta',
      ],
      'Os chamados estão sendo fechados sem resolver a causa.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que olhar só o tempo de atendimento pode ser um erro?',
      'Porque pressionar o tempo pode reduzir a qualidade e aumentar reaberturas',
      [
        ['Porque o tempo de atendimento não pode ser medido', 'Pode ser medido.'],
        ['Porque o SLA não considera tempo', 'O SLA considera tempo.'],
      ],
      'Equilibre velocidade e qualidade.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual indicador mede a qualidade da triagem?',
      'Chamados reclassificados',
      ['taxa de reclassificação', 'reclassificação', 'reclassificados'],
      'Menos reclassificação, melhor a triagem.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Para que serve transformar chamados repetidos em KB?',
      'Para reduzir o tempo de resolução e permitir autoatendimento',
      [
        ['Para aumentar a quantidade de chamados abertos', 'Esse não é o objetivo.'],
        ['Para eliminar a necessidade de documentação', 'A KB é documentação.'],
      ],
      'Conhecimento compartilhado.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva fcr(total, primeiro): devolva o percentual arredondado de chamados resolvidos no primeiro contato (0 se total for 0).',
    'function fcr(total, primeiro) {\n  // seu código aqui\n}',
    'function fcr(total, primeiro) {\n  if (total === 0) return 0;\n  return Math.round((primeiro / total) * 100);\n}',
    'fcr',
    [
      { argumentos: [200, 120], esperado: 60 },
      { argumentos: [0, 0], esperado: 0 },
      { argumentos: [3, 1], esperado: 33 },
      { argumentos: [10, 10], esperado: 100 },
    ],
    ['Trate o caso total igual a zero.', 'Arredonde com Math.round.'],
    'Indicadores simples orientam melhorias.',
  ),
  rec: [
    associar(
      'Associe o indicador ao que mede.',
      [
        ['FCR', 'Resolução no primeiro contato'],
        ['Reabertura', 'Chamados que voltaram'],
        ['CSAT', 'Satisfação do usuário'],
        ['MTTR', 'Tempo médio para restaurar'],
      ],
      'Indicadores.',
    ),
    completar(
      'Complete a sigla de resolução no primeiro contato.',
      '___ = First Contact Resolution',
      [{ aceitas: ['FCR'], feedback: 'FCR.' }],
      'Três letras.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique como os indicadores ajudam a melhorar o service desk.',
    modelo:
      'Mostram onde há gargalos, como reabertura alta ou muitos chamados reclassificados, orientam criação de KB e automações, e permitem medir se as melhorias reduziram chamados e aumentaram a satisfação.',
    rubrica: ['Citou indicadores', 'Citou ações de melhoria', 'Citou a medição do resultado'],
  },
  resumo: [
    'Aplique o método a cada caso.',
    'FCR mede o primeiro contato.',
    'Reabertura mostra qualidade.',
    'Chamados repetidos viram KB ou problema.',
  ],
  cards: [
    ['FCR?', 'Primeiro contato.'],
    ['Reclassificação?', 'Qualidade da triagem.'],
    ['Chamado repetido?', 'KB ou problema.'],
    ['Satisfação?', 'CSAT.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: melhoria contínua.',
      'Servidores: gestão de incidentes.',
      'Segurança: casos de segurança.',
    ],
    profissional: 'O método e os indicadores transformam o atendimento em melhoria contínua.',
  },
  extra: {
    contexto:
      'Este é o momento de juntar tudo: ciclo do chamado, triagem, diagnóstico, comunicação, ferramentas, AD, sistemas e segurança. Um **casebook** é seu álbum de casos resolvidos: cada cenário com sintoma, método, solução e aprendizado. Ele vira seu portfólio, sua cola de consulta e a base para treinar colegas.',
    fundamentos:
      '**Como montar um bom caso**\n\n1. **Título pelo sintoma:** o que o usuário diz ("Outlook não abre").\n2. **Contexto:** versão, ambiente, quantas pessoas afetadas.\n3. **Hipóteses testadas** em ordem, com o resultado de cada teste.\n4. **Causa** e **solução**, com comandos e telas relevantes.\n5. **Prevenção:** o que evitaria o problema.\n6. **Quando escalar:** a partir de que ponto sai do seu nível e para quem.\n\n**Indicadores que mostram evolução**\n- **FCR (resolução no primeiro contato):** % de chamados resolvidos de primeira.\n- **TMA:** tempo médio de atendimento.\n- **Reabertura:** % de chamados que voltaram. Reabrir muito indica encerramento sem confirmação ou causa não tratada.\n- **Satisfação (CSAT):** nota dada pelo usuário.\n\nUse os números **para melhorar**, não para se comparar: um TMA baixo com muita reabertura é um falso bom resultado.',
    casos:
      '**Caso 1 — um caso completo em 6 linhas.**\nSintoma: "Não consigo imprimir". Contexto: 1 usuária, impressora do andar. Testes: impressora ok, fila com erro, driver correto. Causa: documento corrompido travando a fila. Solução: limpar a fila e reiniciar o spooler. Prevenção: orientar a cancelar jobs com erro.\n\n**Caso 2 — lendo indicadores.**\nSua equipe tem FCR de 45% e reabertura de 20%. Muitas reaberturas vêm de chamados encerrados sem confirmação. Ação: exigir confirmação, melhorar a base de conhecimento dos 3 sintomas mais reabertos.\n\n**Caso 3 — usando o casebook para treinar.**\nUm colega novo recebe o caso "Citrix travada". Ele segue as camadas do seu registro e resolve sozinho em 10 minutos, sem precisar interromper você.',
  },
});
