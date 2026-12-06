import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const ia20 = montar({
  id: 'ia.m04.a05',
  titulo: 'Projeto final: plano de adoção de IA',
  objetivo:
    'Montar um plano de adoção de IA para uma equipe de suporte, priorizando casos, riscos e métricas.',
  pre: ['ia.m04.a04'],
  min: 40,
  diag: mc(
    'No início de um plano de adoção de IA, qual passo vem primeiro?',
    'Mapear processos e escolher casos de uso de alto valor e baixo risco',
    [
      [
        'Comprar a ferramenta mais cara para garantir o melhor resultado',
        'Sem caso de uso claro, o gasto não se justifica.',
      ],
      [
        'Liberar todos os recursos para toda a empresa de uma vez',
        'Sem piloto e regras, o risco cresce.',
      ],
    ],
    'Comece por casos de uso claros e de baixo risco.',
    0,
  ),
  simples: {
    titulo: 'Do entusiasmo ao plano',
    texto:
      'Um **plano de adoção de IA** organiza o uso com segurança e resultado:\n\n1. **Casos de uso:** liste tarefas candidatas (triagem de chamados, resumo de reuniões, base de conhecimento).\n2. **Priorização:** impacto alto e risco baixo primeiro.\n3. **Ferramenta:** compare Claude, ChatGPT e outras por **qualidade, privacidade, custo e integrações** com testes reais.\n4. **Regras de uso:** dados permitidos, contas aprovadas, revisão humana, o que **não** fazer.\n5. **Piloto:** grupo pequeno, prazo curto, **métricas** definidas.\n6. **Treinamento:** boas práticas de prompt e de verificação.\n7. **Medição e ajuste:** tempo economizado, qualidade, incidentes, satisfação.\n8. **Escala:** só depois de resultados e controles.\n\n**Exemplo (suporte de TI):** triagem de chamados com revisão humana, rascunho de respostas e base de conhecimento com RAG.',
    essencial:
      'Liste casos, priorize impacto alto e risco baixo, defina regras, rode um piloto com métricas e só então escale.',
    guiado:
      'Roteiro do plano:\n1. Casos de uso.\n2. Prioridade.\n3. Regras e ferramenta.\n4. Piloto e métricas.\n5. Escala.',
    tecnico:
      'Métricas úteis: **tempo médio de atendimento**, **taxa de acerto da triagem**, **retrabalho**, **custo por tarefa**, **satisfação** e **incidentes de privacidade**. Use um **grupo de controle** ou o histórico anterior para comparar. Defina **critérios de parada** do piloto, **responsáveis** e um processo de **revisão periódica** (modelos e preços mudam). Documente **decisões e riscos** (matriz de risco) para auditoria.',
  },
  analogia: {
    titulo: 'Reforma de uma casa',
    texto:
      'Antes de quebrar paredes, você planeja, prioriza os cômodos, testa uma parte e só depois reforma o resto. Adotar IA segue a mesma lógica: planejar, testar pequeno e ampliar.',
    limites:
      'Em uma casa o resultado é físico; na IA é preciso medir benefícios e riscos continuamente.',
  },
  demo: {
    titulo: 'Priorizando casos',
    instrucoes:
      'Execute: o código ordena casos por impacto (maior primeiro) e risco (menor primeiro).',
    simulacao: {
      tipo: 'js',
      codigo:
        'const casos = [\n  { nome: "triagem", impacto: 8, risco: 2 },\n  { nome: "resumo", impacto: 8, risco: 1 },\n  { nome: "decisao-rh", impacto: 9, risco: 9 },\n];\nconst ordem = [...casos].sort((a, b) => b.impacto - a.impacto || a.risco - b.risco).map((c) => c.nome);\nconsole.log(ordem.join(", "));',
    },
  },
  tecnica: {
    titulo: 'Estrutura do documento do plano',
    texto:
      '- Objetivo e escopo.\n- Casos de uso priorizados.\n- Regras de uso e privacidade.\n- Piloto, métricas e responsáveis.\n- Riscos e plano de revisão.',
  },
  diagrama: {
    titulo: 'Adoção em fases',
    nos: [
      { forma: 'inicio', texto: 'Mapear e priorizar casos' },
      { forma: 'passo', texto: 'Definir regras e escolher a ferramenta' },
      { forma: 'passo', texto: 'Piloto com métricas' },
      { forma: 'fim', texto: 'Ajustar e escalar' },
    ],
    descricao: 'Pequeno, medido, ampliado.',
  },
  exemplo: {
    titulo: 'Resumo do plano',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Objetivo: reduzir o tempo de triagem em 30%.\nCaso 1: triagem de chamados (revisão humana abaixo de 80% de confiança).\nRegras: sem dados pessoais em contas pessoais.\nPiloto: 4 semanas, 5 analistas.\nMétricas: tempo, acerto, retrabalho, incidentes.',
    },
    comentarios: [
      { linha: 1, texto: 'Objetivo mensurável.' },
      { linha: 2, texto: 'Revisão humana definida.' },
      { linha: 3, texto: 'Regra de privacidade.' },
      { linha: 4, texto: 'Piloto pequeno e curto.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'const c = [{ n: "a", i: 1 }, { n: "b", i: 5 }];\nconsole.log([...c].sort((x, y) => y.i - x.i)[0].n);',
      ['b'],
      'Ordem decrescente de i: "b" vem primeiro.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Por que rodar um piloto antes de escalar?',
      'Para medir resultados e riscos em pequena escala',
      [
        [
          'Para atrasar a decisão até o assunto perder importância',
          'Pilotos geram evidência, não atraso.',
        ],
        [
          'Para evitar a necessidade de qualquer regra de uso',
          'Regras continuam necessárias no piloto.',
        ],
      ],
      'Evidência antes de investimento.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'console.log([3, 1, 2].sort((a, b) => a - b).join());',
      ['1,2,3'],
      'Ordem crescente.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Qual métrica ajuda a medir o ganho de uma triagem com IA?',
      'Tempo médio de atendimento e taxa de acerto da triagem',
      [
        [
          'Quantidade de reuniões de apresentação realizadas no mês',
          'Não mede o resultado da triagem.',
        ],
        ['Número de cores usadas na interface da ferramenta', 'Não mede o resultado.'],
      ],
      'Métricas ligadas ao objetivo.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva priorizarCasos(casos): receba objetos {nome, impacto, risco} e devolva a lista de nomes ordenada por impacto (maior primeiro); em empate, por risco (menor primeiro). Não altere a lista original.',
    'function priorizarCasos(casos) {\n  // seu código aqui\n}',
    'function priorizarCasos(casos) {\n  return [...casos]\n    .sort((a, b) => b.impacto - a.impacto || a.risco - b.risco)\n    .map((c) => c.nome);\n}',
    'priorizarCasos',
    [
      {
        argumentos: [
          [
            { nome: 'a', impacto: 8, risco: 2 },
            { nome: 'b', impacto: 8, risco: 1 },
            { nome: 'c', impacto: 9, risco: 9 },
          ],
        ],
        esperado: ['c', 'b', 'a'],
      },
      { argumentos: [[]], esperado: [] },
      { argumentos: [[{ nome: 'x', impacto: 1, risco: 1 }]], esperado: ['x'] },
    ],
    [
      'Copie com [...casos] antes de ordenar.',
      'Use b.impacto - a.impacto e, no empate, a.risco - b.risco.',
    ],
    'Priorização objetiva evita decidir por entusiasmo.',
  ),
  rec: [
    associar(
      'Associe a etapa do plano ao objetivo.',
      [
        ['Casos de uso', 'Escolher onde a IA gera valor'],
        ['Regras de uso', 'Proteger dados e definir limites'],
        ['Piloto', 'Testar em pequena escala'],
        ['Métricas', 'Medir o ganho real'],
      ],
      'Etapas do plano de adoção.',
    ),
    completar(
      'Complete: antes de escalar, rode um ___ com métricas definidas.',
      'Antes de escalar, rode um ___ com métricas definidas.',
      [{ aceitas: ['piloto'], feedback: 'Teste pequeno e medido.' }],
      'Evidência antes de escalar.',
    ),
  ],
  explique: {
    enunciado: 'Resuma um plano de adoção de IA para uma equipe de suporte de TI.',
    modelo:
      'Mapeio e priorizo casos como triagem e resumos por impacto e risco, defino regras de privacidade e revisão humana, comparo ferramentas por testes, rodo um piloto curto com métricas como tempo e acerto, treino a equipe e só escalo depois de medir e ajustar.',
    rubrica: [
      'Priorizou casos por impacto e risco',
      'Definiu regras e revisão humana',
      'Incluiu piloto e métricas',
    ],
  },
  resumo: [
    'Comece por casos de alto valor e baixo risco.',
    'Defina regras de uso e privacidade.',
    'Faça piloto com métricas.',
    'Escale depois de medir e ajustar.',
  ],
  cards: [
    ['Primeiro passo?', 'Mapear e priorizar casos.'],
    ['Como priorizar?', 'Impacto alto, risco baixo.'],
    ['Por que piloto?', 'Evidência em pequena escala.'],
    ['Quando escalar?', 'Depois de medir e ajustar.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Prompt: projeto final de avaliação e produção.',
      'Engenharia de Software: gestão de projeto e métricas.',
      'Infraestrutura e Servidores: operação e custos.',
    ],
    profissional: 'Saber propor e conduzir a adoção de IA é uma competência de liderança técnica.',
  },
  extra: {
    contexto:
      'O projeto final junta tudo: escolher um problema real, decidir **onde a IA ajuda**, medir resultado e gerenciar riscos. É o tipo de documento que mostra maturidade profissional.',
    fundamentos:
      '**Estrutura do projeto de adoção de IA**\n1. **Problema e objetivo:** qual dor real? Como saberemos que melhorou (métrica)?\n2. **Processo atual:** mapa passo a passo, tempo e custo hoje.\n3. **Onde a IA entra:** quais etapas, qual ferramenta/modelo, por quê (prompt, RAG, agente?).\n4. **Dados:** quais são usados, de onde vêm, **sensibilidade** (LGPD), anonimização.\n5. **Riscos:** erros, viés, vazamento, dependência; **mitigações** e humano no circuito.\n6. **Piloto:** pequeno, com grupo definido, prazo e critérios de sucesso.\n7. **Avaliação:** comparar antes e depois (tempo, qualidade, satisfação, custo).\n8. **Decisão:** ampliar, ajustar ou parar.\n9. **Governança e treinamento:** política de uso, responsáveis, capacitação.\n\n**Boas práticas**\n- Comece por **tarefas de baixo risco e alto volume**.\n- Defina **critérios de qualidade** antes.\n- Documente **prompts e versões**.\n- Colete **feedback** dos usuários.\n- Seja honesto sobre limitações.\n\n**Entregável:** documento curto (1–3 páginas) + demonstração do piloto.',
    casos:
      '**Caso 1 — suporte ao cliente.**\nPiloto de respostas sugeridas para as 10 perguntas mais comuns; agentes revisam; mede-se tempo de resposta e satisfação.\n\n**Caso 2 — relatório semanal.**\nIA resume planilhas e redige; analista confere os números.\n\n**Caso 3 — projeto sem métrica.**\nSem medir o antes, não se prova o ganho. Defina a métrica primeiro.',
  },
});
