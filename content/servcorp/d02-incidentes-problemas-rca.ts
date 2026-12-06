import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sv17 = montar({
  id: 'servcorp.m04.a02',
  titulo: 'Incidentes, problemas e análise de causa raiz',
  objetivo:
    'Aplicar gestão de incidentes e problemas, comunicar e fazer análise de causa raiz (RCA).',
  pre: ['servcorp.m04.a01'],
  min: 30,
  diag: mc(
    'Qual o objetivo principal de um incidente?',
    'Restaurar o serviço o mais rápido possível',
    [
      ['Descobrir o culpado', 'Não é o foco.'],
      ['Documentar a causa em detalhes antes de agir', 'A causa vem depois da restauração.'],
    ],
    'Primeiro restaurar; depois investigar.',
    0,
  ),
  simples: {
    titulo: 'Restaurar e depois entender',
    texto:
      '**Incidente:** restaurar o serviço (contorno aceito).\n**Problema:** encontrar e eliminar a **causa raiz**.\n\n**Gestão de incidentes:**\n1. Detectar e registrar.\n2. Classificar e priorizar.\n3. **Incidente maior:** comandante, canal, comunicação regular.\n4. Diagnosticar e restaurar.\n5. Encerrar e registrar.\n6. **Pós-incidente.**\n\n**Comunicação:** o que ocorre, quem é afetado, previsão, próxima atualização; **frequência combinada**.\n\n**RCA (análise de causa raiz):**\n- **5 Porquês:** perguntar "por quê" até a causa sistêmica.\n- **Linha do tempo** de eventos.\n- **Diagrama de causa e efeito (Ishikawa).**\n- **Fatores:** pessoas, processo, tecnologia, ambiente.\n\n**Pós-incidente sem culpa:** foco em processos e controles.\n\n**Ações corretivas:** com **dono** e **prazo**; acompanhar até o fim.\n\n**Exemplo (5 porquês):** ERP lento → banco sem espaço → logs sem rotação → rotina não existia → ninguém era dono → definir dono e rotina.',
    essencial:
      'Incidente restaura; problema elimina a causa; RCA e ações corretivas evitam reincidência.',
    guiado:
      'Após o incidente:\n1. Linha do tempo.\n2. 5 porquês.\n3. Ações com dono.\n4. Acompanhar.',
    tecnico:
      '**Workaround** deve ser registrado como **erro conhecido**. **Reincidência** indica RCA fraca. **Métricas:** MTTD, MTTR, reincidência. **Comunicação** transparente preserva a confiança. **Post-mortem** é compartilhado. **Ações** sem dono não saem do papel.',
  },
  analogia: {
    titulo: 'Bombeiros e perícia',
    texto:
      'Os bombeiros apagam o fogo; a perícia descobre a causa e o que mudar no prédio para não repetir.',
    limites: 'Bombeiros e perícia são equipes diferentes; na TI, a mesma equipe alterna os papéis.',
  },
  demo: {
    titulo: '5 porquês',
    instrucoes: 'Percorre uma cadeia de causas até a última.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function raiz(causas) {\n  return causas[causas.length - 1];\n}\nconsole.log(raiz(["ERP lento", "Banco sem espaço", "Logs sem rotação", "Sem dono da rotina"]));',
    },
  },
  tecnica: {
    titulo: 'Conceitos',
    texto:
      '- Incidente restaura.\n- Problema elimina a causa.\n- RCA e 5 porquês.\n- Ações com dono e prazo.',
  },
  diagrama: {
    titulo: 'Pós-incidente',
    nos: [
      { forma: 'inicio', texto: 'Serviço restaurado' },
      { forma: 'passo', texto: 'Montar a linha do tempo' },
      { forma: 'passo', texto: 'Fazer RCA' },
      { forma: 'fim', texto: 'Definir ações com dono e prazo' },
    ],
    descricao: 'Sem culpa.',
  },
  exemplo: {
    titulo: 'Linha do tempo',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        '08:42 alerta de lentidão no ERP\n08:50 incidente aberto, prioridade P1\n09:10 identificado disco cheio no banco\n09:25 espaço liberado, serviço normalizado',
    },
    comentarios: [
      { linha: 1, texto: 'Detecção.' },
      { linha: 2, texto: 'Registro e prioridade.' },
      { linha: 3, texto: 'Diagnóstico.' },
      { linha: 4, texto: 'Restauração.' },
    ],
  },
  guiado: [
    prever(
      'Qual técnica pergunta "por quê" repetidamente?',
      'Técnica',
      ['5 porquês', 'cinco porquês'],
      '5 Porquês.',
      [],
      [],
      'pseudocodigo',
    ),
    mc(
      'Por que ações corretivas precisam de dono e prazo?',
      'Para que sejam realmente executadas e acompanhadas',
      [
        ['Para punir a equipe', 'Não é objetivo.'],
        ['Para diminuir o registro', 'Não é objetivo.'],
      ],
      'Ação sem dono não acontece.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que é um erro conhecido?',
      'Registro',
      [
        'problema com contorno documentado',
        'causa conhecida com workaround',
        'problema com solução temporária',
      ],
      'Causa conhecida com contorno.',
      [],
      [],
      'pseudocodigo',
    ),
    mc(
      'O que um comunicado de incidente deve ter?',
      'O que ocorre, o impacto, a previsão e a próxima atualização',
      [
        ['Somente o nome do responsável', 'Insuficiente.'],
        ['Detalhes técnicos sem relação com o usuário', 'Não ajuda.'],
      ],
      'Transparência e previsibilidade.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva raiz(causas): devolva o último elemento da lista de causas.',
    'function raiz(causas) {\n  // seu código aqui\n}',
    'function raiz(causas) {\n  return causas[causas.length - 1];\n}',
    'raiz',
    [
      { argumentos: [['a', 'b', 'c']], esperado: 'c' },
      { argumentos: [['x']], esperado: 'x' },
    ],
    ['Use o último índice.', 'length - 1.'],
    'A última resposta é a causa mais profunda.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Incidente', 'Interrupção a restaurar'],
        ['Problema', 'Causa raiz a eliminar'],
        ['RCA', 'Análise de causa raiz'],
        ['Erro conhecido', 'Causa com contorno'],
      ],
      'Gestão de incidentes.',
    ),
    completar(
      'Complete a técnica de causa e efeito.',
      'Diagrama de ___ (espinha de peixe)',
      [{ aceitas: ['Ishikawa'], feedback: 'Ishikawa.' }],
      'Oito letras.',
      'pseudocodigo',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre restaurar o serviço e eliminar a causa raiz.',
    modelo:
      'Restaurar o serviço resolve o incidente rapidamente, muitas vezes com um contorno; eliminar a causa raiz exige análise e ações corretivas para evitar que o incidente se repita.',
    rubrica: ['Citou restaurar', 'Citou causa raiz', 'Citou reincidência'],
  },
  resumo: [
    'Incidente restaura; problema elimina.',
    '5 porquês.',
    'Ações com dono.',
    'Comunicação regular.',
  ],
  cards: [
    ['RCA?', 'Causa raiz.'],
    ['Ishikawa?', 'Causa e efeito.'],
    ['Reincidência?', 'RCA fraca.'],
    ['Ação?', 'Dono e prazo.'],
  ],
  conexoes: {
    disciplinas: ['Operações: ITIL.', 'Qualidade: melhoria contínua.', 'Segurança: pós-incidente.'],
    profissional: 'RCA transforma falhas em melhorias.',
  },
  extra: {
    contexto:
      'A diferença entre **incidente** e **problema** é a diferença entre "apagar incêndio" e "evitar que o incêndio volte". A análise de causa raiz (RCA) transforma a falha de hoje em melhoria permanente e é uma habilidade muito valorizada em TI.',
    fundamentos:
      '**Relembrando**\n- **Incidente:** restaurar o serviço o mais rápido possível (contorno aceito).\n- **Problema:** descobrir e eliminar a **causa raiz** para não repetir.\n\n**Técnicas de RCA**\n- **5 Porquês:** perguntar "por quê?" repetidamente até a causa de processo/sistema.\n  Ex.: o servidor caiu > disco cheio > logs sem rotação > rotação nunca foi configurada > não estava no checklist de instalação.\n- **Diagrama de Ishikawa (espinha de peixe):** agrupa causas em pessoas, processo, tecnologia, ambiente, fornecedor.\n- **Linha do tempo:** o que mudou antes da falha? (mudanças, patches, picos).\n- **Análise de mudanças:** a maioria dos incidentes vem de **mudanças recentes**.\n\n**Princípios**\n- **Sem culpa (blameless):** busca falhas de **processo**, não de pessoas.\n- **Evidência acima de opinião:** logs, métricas, horários.\n- **Causa raiz ≠ gatilho:** o gatilho é o que disparou; a raiz é o que permitiu.\n\n**Registro de problema:** descrição, incidentes ligados, causa, **solução definitiva** ou **erro conhecido** com contorno, dono e prazo.\n\n**Pós-incidente (post-mortem):** resumo, linha do tempo, impacto, causa, ações com responsável e data.',
    casos:
      '**Caso 1 — VPN cai toda segunda.**\nIncidentes se repetem. A RCA descobre que o certificado do concentrador é renovado por um script que roda no domingo e reinicia o serviço. A solução definitiva: ajustar a janela e o procedimento.\n\n**Caso 2 — 5 Porquês no disco cheio.**\nChega-se a "rotação de logs não configurada". A ação definitiva não é limpar o disco de novo, e sim **padronizar a configuração** em todos os servidores.\n\n**Caso 3 — erro conhecido.**\nQuando a correção definitiva depende do fornecedor, registra-se o **erro conhecido** com o contorno para o suporte aplicar com rapidez.',
  },
});
