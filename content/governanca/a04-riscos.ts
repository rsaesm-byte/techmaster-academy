import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const gv04 = montar({
  id: 'governanca.m01.a04',
  titulo: 'Gestão de riscos e matriz de riscos',
  objetivo: 'Avaliar um risco por probabilidade e impacto e escolher como tratá-lo.',
  pre: ['governanca.m01.a02'],
  min: 30,
  diag: mc(
    'Um risco é...',
    'A chance de algo ruim acontecer e o quanto custaria',
    [
      ['Algo que já aconteceu', 'Já ocorrido é um incidente.'],
      ['Um erro de digitação', 'Risco é um evento futuro incerto.'],
    ],
    'Pense em probabilidade e consequência.',
  ),
  simples: {
    titulo: 'Probabilidade vezes impacto',
    texto:
      '**Risco** é a possibilidade de um evento incerto afetar os objetivos. Mede-se por:\n- **Probabilidade:** quão provável (1 a 5).\n- **Impacto:** quão grave seria (1 a 5).\n\n**Nível do risco = probabilidade × impacto.** A **matriz de riscos** agrupa o resultado em baixo, médio, alto e crítico para priorizar.\n\n**Tratamentos:** **mitigar** (reduzir), **evitar** (eliminar a atividade), **transferir** (seguro, terceiros) ou **aceitar** (conscientemente).',
    essencial: 'Risco = probabilidade × impacto; trate primeiro os mais altos.',
    guiado:
      'Para uma análise rápida:\n1. Liste o que pode dar errado.\n2. Dê notas de 1 a 5 para probabilidade e impacto.\n3. Multiplique.\n4. Ordene do maior para o menor.\n5. Escolha o tratamento e um responsável para cada risco alto.',
    tecnico:
      'A análise qualitativa usa escalas ordinais; a quantitativa usa valores monetários (por exemplo, perda esperada = probabilidade anual × perda por ocorrência). O risco residual é o que sobra depois dos controles. O apetite ao risco define até onde a organização aceita. A ISO 31000 é a referência geral; a ISO 27005 trata de riscos de segurança da informação.',
  },
  analogia: {
    titulo: 'Previsão do tempo para a viagem',
    texto:
      'Chuva fraca com chance de 10% quase não muda o plano. Tempestade com 60% de chance faz você mudar a rota, levar proteção ou adiar. Probabilidade e impacto juntos decidem o que fazer.',
    limites: 'Em TI, as probabilidades são estimativas, não medições exatas.',
  },
  demo: {
    titulo: 'Calculando níveis de risco',
    instrucoes: 'Execute e mude as notas para ver como o nível muda.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const riscos = [\n  { nome: "queda de energia", p: 3, i: 4 },\n  { nome: "vazamento de dados", p: 2, i: 5 },\n  { nome: "erro de digitação", p: 5, i: 1 },\n];\nfor (const r of riscos) {\n  console.log(r.nome, "→", r.p * r.i);\n}',
    },
  },
  tecnica: {
    titulo: 'Qual tratamento escolher',
    texto:
      '**Alto e barato de reduzir:** mitigue. **Alto e atividade dispensável:** evite. **Alto e cobrível por seguro:** transfira. **Baixo:** aceite e monitore. Registre sempre a decisão e o responsável.',
  },
  diagrama: {
    titulo: 'Ciclo da gestão de riscos',
    nos: [
      { forma: 'inicio', texto: 'Identificar riscos' },
      { forma: 'passo', texto: 'Avaliar: probabilidade × impacto' },
      { forma: 'passo', texto: 'Tratar: mitigar, evitar, transferir ou aceitar' },
      { forma: 'fim', texto: 'Monitorar e revisar' },
    ],
    descricao: 'Os riscos mudam; o ciclo recomeça periodicamente.',
  },
  exemplo: {
    titulo: 'Risco alto?',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const risco = { p: 4, i: 5 };\nconst nivel = risco.p * risco.i;\nconsole.log(nivel >= 17 ? "crítico" : "tratar depois");',
    },
    comentarios: [
      { linha: 2, texto: 'Multiplica probabilidade e impacto.' },
      { linha: 3, texto: '20 passa do limite crítico.' },
    ],
  },
  extra: {
    contexto:
      'Orçamento e tempo são limitados. A matriz de riscos mostra onde gastar primeiro, em vez de tentar proteger tudo igual.',
    fundamentos:
      '**Ativo:** o que tem valor (dados, sistema, pessoas).\n**Ameaça:** o que pode causar dano. **Vulnerabilidade:** fraqueza que a ameaça explora.\n**Risco residual:** o que sobra depois do controle.\n**Apetite ao risco:** quanto a organização aceita.',
    casos:
      '**Caso 1: backup.** Probabilidade média, impacto alto: mitigar com backup testado.\n\n**Caso 2: sistema legado.** Risco alto sem correção possível: isolar na rede (mitigar) ou descontinuar (evitar).\n\n**Caso 3: notebook perdido.** Disco criptografado reduz o impacto.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'const p = 3;\nconst i = 4;\nconsole.log(p * i);',
      ['12'],
      'Probabilidade vezes impacto: 3 × 4 = 12.',
      [{ resposta: '7', feedback: '7 é a soma; o nível é o produto.' }],
      [],
      'javascript',
    ),
    mc(
      'Comprar um seguro contra incêndio é qual tratamento?',
      'Transferir o risco',
      [
        ['Evitar o risco', 'Evitar seria não ter o imóvel ou a atividade.'],
        ['Aceitar o risco', 'Aceitar é não fazer nada, de forma consciente.'],
      ],
      'O prejuízo passa para a seguradora.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'const nivel = 2 * 5;\nconsole.log(nivel > 9 ? "alto" : "baixo");',
      ['alto'],
      '2 × 5 = 10, maior que 9.',
      [{ resposta: 'baixo', feedback: '10 é maior que 9.' }],
      [],
      'javascript',
    ),
    mc(
      'O que é risco residual?',
      'O risco que sobra depois dos controles',
      [
        ['O risco antes de qualquer controle', 'Esse é o risco inerente.'],
        ['Um risco já resolvido', 'Residual é o que ainda resta.'],
      ],
      'Nenhum controle zera o risco.',
    ),
  ],
  desafio: programaJs(
    'Escreva nivelRisco(prob, impacto): multiplique os dois (de 1 a 5) e devolva "baixo" se o resultado for até 4, "medio" até 9, "alto" até 16 e "critico" acima disso.',
    'function nivelRisco(prob, impacto) {\n  // seu código aqui\n}',
    'function nivelRisco(prob, impacto) {\n  const n = prob * impacto;\n  if (n <= 4) return "baixo";\n  if (n <= 9) return "medio";\n  if (n <= 16) return "alto";\n  return "critico";\n}',
    'nivelRisco',
    [
      { argumentos: [1, 1], esperado: 'baixo' },
      { argumentos: [2, 2], esperado: 'baixo' },
      { argumentos: [3, 3], esperado: 'medio' },
      { argumentos: [2, 5], esperado: 'alto' },
      { argumentos: [4, 4], esperado: 'alto' },
      { argumentos: [5, 5], esperado: 'critico' },
    ],
    [
      'Calcule o produto primeiro.',
      'Compare do menor limite para o maior: 4, 9, 16.',
      'O que passar de 16 é crítico.',
    ],
    'Um risco 2×5 (rara, mas devastadora) já é alto: impacto grande pesa mesmo com baixa probabilidade.',
  ),
  rec: [
    associar(
      'Associe o tratamento ao exemplo.',
      [
        ['Mitigar', 'Instalar backup e antivírus'],
        ['Evitar', 'Desativar um serviço desnecessário'],
        ['Transferir', 'Contratar seguro'],
        ['Aceitar', 'Conviver com um risco baixo e monitorar'],
      ],
      'Quatro respostas possíveis a um risco.',
    ),
    completar(
      'Complete: nível do risco = probabilidade ___ impacto.',
      'nivel = prob ___ impacto;',
      [
        {
          aceitas: ['*', 'x', '×', 'vezes', 'multiplicado por'],
          feedback: 'É o produto das duas notas.',
        },
      ],
      'Multiplicar.',
    ),
  ],
  explique: {
    enunciado: 'Explique como uma matriz de riscos ajuda a decidir o que proteger primeiro.',
    modelo:
      'Ela dá a cada risco um nível, multiplicando probabilidade e impacto. Assim a equipe ordena os riscos e investe primeiro nos mais altos, escolhendo mitigar, evitar, transferir ou aceitar, em vez de tentar proteger tudo igual com orçamento limitado.',
    rubrica: ['Citou probabilidade e impacto', 'Citou priorização', 'Citou os tratamentos'],
  },
  resumo: [
    'Risco = probabilidade × impacto.',
    'Matriz: baixo, médio, alto, crítico.',
    'Tratar: mitigar, evitar, transferir ou aceitar.',
    'Risco residual sobra depois dos controles.',
  ],
  cards: [
    ['Fórmula do risco?', 'Probabilidade × impacto.'],
    ['Quatro tratamentos?', 'Mitigar, evitar, transferir, aceitar.'],
    ['O que é risco residual?', 'O que sobra depois dos controles.'],
    ['O que é vulnerabilidade?', 'Fraqueza que uma ameaça pode explorar.'],
  ],
  conexoes: {
    disciplinas: [
      'Cibersegurança: ameaças e vulnerabilidades.',
      'Engenharia de Software: riscos de projeto (aula de estimativas e riscos).',
      'Infraestrutura: redundância e continuidade do negócio.',
    ],
    profissional:
      'Analistas de segurança e gerentes de projeto mantêm um registro de riscos e o revisam periodicamente.',
  },
});
