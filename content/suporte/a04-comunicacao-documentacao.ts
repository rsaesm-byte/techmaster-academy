import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sd04 = montar({
  id: 'suporte.m01.a04',
  titulo: 'Comunicação, registro e base de conhecimento',
  objetivo:
    'Registrar chamados completos, comunicar-se com clareza e alimentar a base de conhecimento.',
  pre: ['suporte.m01.a03'],
  min: 30,
  diag: mc(
    'O que um bom registro de chamado deve permitir?',
    'Que outra pessoa continue o atendimento sem refazer perguntas',
    [
      [
        'Que o chamado seja fechado mais rápido no sistema',
        'O objetivo é a continuidade, não a rapidez.',
      ],
      ['Que o usuário não precise mais da ajuda da TI', 'Não é esse o objetivo.'],
    ],
    'Um registro completo economiza tempo de todos.',
    0,
  ),
  simples: {
    titulo: 'Palavras que resolvem',
    texto:
      'Um chamado bem escrito poupa horas de quem vem depois.\n\n**Campos essenciais:**\n- **Quem:** usuário, setor, matrícula, local.\n- **O quê:** sistema ou equipamento e a mensagem de erro exata.\n- **Quando:** desde quando e com que frequência.\n- **O que mudou:** atualizações, trocas, novas políticas.\n- **Testes feitos:** o que foi tentado e o resultado.\n- **Impacto:** quantas pessoas e qual processo.\n\n**Comunicação com o usuário:**\n- Use linguagem simples, sem jargão.\n- Confirme o entendimento: "Você consegue abrir o e-mail, mas não enviar, correto?"\n- Informe o próximo passo e o prazo.\n- Nunca peça a senha do usuário.\n\n**Nota de resolução:** causa, ação realizada, resultado e como evitar.\n\n**Base de conhecimento (KB):** transforme chamados repetidos em artigos curtos com sintoma, causa, passo a passo e quando escalar.\n\n**Escalonamento:** inclua tudo o que a próxima fila precisaria perguntar.',
    essencial:
      'Registre quem, o quê, quando, o que mudou e o que foi testado; comunique com clareza e transforme soluções em artigos.',
    guiado:
      'Ao fechar um chamado:\n1. Descreva a causa.\n2. Registre a ação.\n3. Confirme com o usuário.\n4. Crie ou atualize o artigo da KB.',
    tecnico:
      'Artigos de KB devem ter **título pelo sintoma** (como o usuário descreve), versões revisadas e **dono**. Use **modelos** de resposta para erros frequentes. Registre **horários** de contato com o usuário. Em incidentes maiores, mantenha **comunicados** padronizados (o que ocorre, impacto, previsão, contorno). Dados pessoais no chamado devem seguir a **LGPD**: registre só o necessário.',
  },
  analogia: {
    titulo: 'Passagem de plantão',
    texto:
      'Quem sai do plantão deixa tudo anotado para quem entra: onde parou, o que já foi feito, o que falta. Quem recebe não precisa acordar o colega para entender.',
    limites: 'Um plantão é presencial; o chamado precisa funcionar sozinho, sem você por perto.',
  },
  demo: {
    titulo: 'Chamado completo?',
    instrucoes: 'Verifica quais campos obrigatórios faltam no chamado.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function faltando(c) {\n  const campos = ["usuario", "sistema", "sintoma", "quando", "mudanca"];\n  return campos.filter((k) => !c[k]);\n}\nconsole.log(faltando({ usuario: "Ana", sistema: "ERP", sintoma: "", quando: "8h" }));',
    },
  },
  tecnica: {
    titulo: 'Checklist do registro',
    texto: '- Quem e onde.\n- Erro exato.\n- Desde quando.\n- O que mudou e o que foi testado.',
  },
  diagrama: {
    titulo: 'Ciclo da base de conhecimento',
    nos: [
      { forma: 'inicio', texto: 'Resolver um chamado repetido' },
      { forma: 'passo', texto: 'Escrever o artigo curto' },
      { forma: 'passo', texto: 'Revisar e publicar' },
      { forma: 'fim', texto: 'Reutilizar no próximo atendimento' },
    ],
    descricao: 'Quanto mais usada, mais valiosa.',
  },
  exemplo: {
    titulo: 'Nota de resolução',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Causa: perfil do Outlook corrompido\nAção: recriado o perfil e reconfigurado o OST\nResultado: e-mail abre e sincroniza\nPrevenção: orientado a não renomear o arquivo local\nConfirmado com a usuária às 11h20',
    },
    comentarios: [
      { linha: 1, texto: 'Causa em uma linha.' },
      { linha: 2, texto: 'Ação reproduzível.' },
      { linha: 5, texto: 'Confirmação registrada.' },
    ],
  },
  guiado: [
    prever(
      'Qual campo falta?',
      'Usuário: Ana\nSistema: ERP\nSintoma: erro ao salvar\nQuando: ?',
      ['quando', 'desde quando'],
      'Falta saber desde quando acontece.',
      [],
      [],
      'pseudocodigo',
    ),
    mc(
      'Por que usar linguagem simples com o usuário?',
      'Para confirmar o entendimento e evitar mal-entendidos',
      [
        ['Para esconder o que realmente está acontecendo', 'Não é transparência.'],
        ['Para reduzir o tempo de resposta do chamado', 'Não é o motivo principal.'],
      ],
      'Clareza reduz retrabalho.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que nunca se deve pedir ao usuário?',
      'Peça ao usuário para informar...',
      ['a senha', 'senha', 'sua senha'],
      'A TI não precisa da senha do usuário.',
      [],
      [],
      'pseudocodigo',
    ),
    mc(
      'O que deve ter um bom artigo de base de conhecimento?',
      'Sintoma, causa, passo a passo e quando escalar',
      [
        ['Apenas o nome do técnico que resolveu o caso', 'Não é útil para quem consulta.'],
        ['Uma cópia completa do chamado com dados pessoais', 'Dados pessoais devem ser evitados.'],
      ],
      'Curto, pesquisável e revisado.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva faltando(chamado): receba um objeto e devolva a lista dos campos vazios entre usuario, sistema, sintoma, quando e mudanca, nessa ordem.',
    'function faltando(chamado) {\n  // seu código aqui\n}',
    'function faltando(chamado) {\n  const campos = ["usuario", "sistema", "sintoma", "quando", "mudanca"];\n  return campos.filter((k) => !chamado[k]);\n}',
    'faltando',
    [
      {
        argumentos: [
          { usuario: 'Ana', sistema: 'ERP', sintoma: 'erro', quando: '8h', mudanca: 'nada' },
        ],
        esperado: [],
      },
      {
        argumentos: [{ usuario: 'Ana', sistema: '', sintoma: 'erro', quando: '', mudanca: 'x' }],
        esperado: ['sistema', 'quando'],
      },
      { argumentos: [{}], esperado: ['usuario', 'sistema', 'sintoma', 'quando', 'mudanca'] },
    ],
    ['Use a lista de campos obrigatórios.', 'Filtre os que estão vazios.'],
    'Validar o chamado evita idas e vindas.',
  ),
  rec: [
    associar(
      'Associe o item ao propósito.',
      [
        ['Nota de resolução', 'Registrar causa e ação'],
        ['Base de conhecimento', 'Reutilizar soluções'],
        ['Escalonamento', 'Passar o caso com contexto'],
        ['Comunicado de incidente', 'Informar impacto e previsão'],
      ],
      'Registro e comunicação.',
    ),
    completar(
      'Complete a sigla.',
      'Use ___ para proteger dados pessoais no chamado.',
      [{ aceitas: ['LGPD'], feedback: 'Lei Geral de Proteção de Dados.' }],
      'Quatro letras.',
      'pseudocodigo',
    ),
  ],
  explique: {
    enunciado: 'Explique por que um chamado bem registrado reduz o tempo total de atendimento.',
    modelo:
      'Porque quem recebe o chamado já tem quem, o quê, quando, o que mudou e o que foi testado, não refaz perguntas nem testes, e consegue agir imediatamente, além de alimentar a base de conhecimento.',
    rubrica: [
      'Citou as informações essenciais',
      'Citou evitar retrabalho',
      'Citou a base de conhecimento',
    ],
  },
  resumo: [
    'Registre quem, o quê, quando, o que mudou e testes.',
    'Use linguagem simples.',
    'Nunca peça a senha.',
    'Transforme chamados repetidos em artigos.',
  ],
  cards: [
    ['Nunca pedir?', 'A senha.'],
    ['KB?', 'Artigos curtos.'],
    ['Nota de resolução?', 'Causa e ação.'],
    ['Escalonar?', 'Com contexto.'],
  ],
  conexoes: {
    disciplinas: [
      'LGPD: privacidade no atendimento.',
      'Engenharia de Software: documentação.',
      'Segurança: dados sensíveis.',
    ],
    profissional: 'Boa documentação transforma o seu conhecimento em ativo da equipe.',
  },
  extra: {
    contexto:
      'O atendimento técnico tem três produtos: a solução, a **conversa** com o usuário e o **registro**. A maioria dos problemas de relacionamento (usuário irritado, chamado reaberto, colega sem contexto) vem de falha de comunicação, não técnica.\n\nO registro bem feito também protege você: prova o que foi pedido, o que foi feito e quando, e vira conhecimento que o próximo atendente reutiliza sem refazer o raciocínio.',
    fundamentos:
      '**Falando com o usuário**\n\n- **Confirme que entendeu:** "Então o problema é o Outlook que fecha ao abrir anexos, certo?".\n- **Evite jargão:** "a conexão com o servidor falhou" em vez de "timeout de socket".\n- **Diga o próximo passo e o prazo:** "Vou reiniciar o serviço; leva 2 minutos. Pode ficar na linha?".\n- **Nunca peça a senha do usuário.** Se precisar acessar, use o acesso remoto autorizado.\n\n**Registro útil (modelo)**\n\n- **Sintoma:** o que o usuário relatou, com a mensagem exata.\n- **Diagnóstico:** o que foi testado e o resultado.\n- **Causa:** o que estava errado (ou "não identificada").\n- **Solução:** o passo a passo aplicado.\n- **Confirmação:** quem confirmou e quando.\n\n**Base de conhecimento:** artigo curto, com título pelo sintoma ("Outlook não abre: erro 0x800..."), passos numerados e resultado esperado. Quem pesquisa digita o sintoma, não o nome técnico da causa.',
    casos:
      '**Caso 1 — registro ruim vs. bom.**\nRuim: "Problema no Outlook. Resolvido." Bom: "Outlook fecha ao abrir. Perfil corrompido. Criado novo perfil, e-mails sincronizados do Exchange. Usuária confirmou às 10h20." O segundo permite repetir a solução e entender se é recorrente.\n\n**Caso 2 — usuário irritado.**\n"Já é o terceiro dia e ninguém resolve!" Em vez de se defender: reconheça ("entendo o transtorno"), mostre o histórico ("vi que foi aberto na segunda e escalado ontem"), dê o prazo realista e o contorno. Isso reduz a tensão sem prometer o que não controla.\n\n**Caso 3 — passagem de turno.**\nVocê sai e o colega assume. Seu chamado diz: "Aguardando retorno do usuário desde 14h; já testado: reinício e novo perfil; próximo passo: coletar log em %temp%". Ele continua de onde você parou, sem perguntar de novo.',
  },
});
