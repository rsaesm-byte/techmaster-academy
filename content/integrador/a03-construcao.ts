import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const ig03 = montar({
  id: 'integrador.m01.a03',
  titulo: 'Construir em pequenos passos e acompanhar o progresso',
  objetivo:
    'Dividir a construção em marcos, acompanhar o progresso ponderado e manter o projeto sempre funcionando.',
  pre: ['integrador.m01.a02', 'engsoft.m01.a01'],
  min: 30,
  diag: mc(
    'Por que entregar em passos pequenos e funcionais ajuda?',
    'Porque o projeto sempre tem uma versão que funciona e os erros aparecem cedo',
    [
      ['Porque dispensa testes', 'Passos pequenos pedem testes frequentes.'],
      ['Porque o código fica mais curto', 'O tamanho do código não é o ponto.'],
    ],
    'Pense em integração contínua e feedback.',
  ),
  simples: {
    titulo: 'Sempre com algo funcionando',
    texto:
      'Construir bem é uma sequência de **marcos pequenos**, cada um deixando o projeto **funcionando**:\n1. Estrutura mínima que roda ("olá, mundo" do seu sistema).\n2. Uma história de ponta a ponta (tela → lógica → dados).\n3. Mais histórias, uma por vez, com testes.\n4. Ajustes e polimento.\n\nUse **Git** com commits pequenos e mensagens claras. E acompanhe o **progresso ponderado**: marcos maiores valem mais do que os pequenos.',
    essencial:
      'Passos pequenos, versão sempre funcionando, commits frequentes e testes junto do código.',
    guiado:
      'Em cada marco:\n1. Escolha uma história.\n2. Escreva um teste simples do critério de aceite.\n3. Faça passar.\n4. Faça commit com uma mensagem clara.\n5. Atualize o progresso e mostre o resultado a alguém.',
    tecnico:
      'Boas práticas: ramos curtos, commits atômicos, revisão do próprio código antes de integrar, integração contínua (lint, testes e build a cada push), feature flags para esconder o que ainda não está pronto e implantação frequente. O progresso real se mede por funcionalidades prontas (valor entregue), não por linhas de código ou horas gastas.',
  },
  analogia: {
    titulo: 'Construir uma ponte por trechos',
    texto:
      'Em vez de levantar a ponte inteira para só então testar, constrói-se um trecho de cada vez, verificando a base. Se algo estiver errado, descobre-se no primeiro trecho, não no último.',
    limites:
      'Em software é possível desfazer e refazer a baixo custo, o que reforça a abordagem incremental.',
  },
  demo: {
    titulo: 'Progresso ponderado',
    instrucoes: 'Execute e marque "Tela" como feita para ver o percentual subir.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const marcos = [\n  { nome: "Estrutura", peso: 1, feito: true },\n  { nome: "Cadastro", peso: 3, feito: true },\n  { nome: "Relatório", peso: 2, feito: false },\n  { nome: "Tela", peso: 4, feito: false },\n];\nconst total = marcos.reduce((s, m) => s + m.peso, 0);\nconst pronto = marcos.filter((m) => m.feito).reduce((s, m) => s + m.peso, 0);\nconsole.log(Math.round((pronto / total) * 100) + "% concluído");',
    },
  },
  tecnica: {
    titulo: 'Mensagens de commit',
    texto:
      'Uma boa mensagem diz **o que mudou e por quê**, em uma linha: "Adiciona busca de cliente por telefone". Evite "ajustes" e "arrumei". Elas se tornam o histórico do projeto.',
  },
  diagrama: {
    titulo: 'Ciclo de um marco',
    nos: [
      { forma: 'inicio', texto: 'Escolher a próxima história' },
      { forma: 'passo', texto: 'Testar, implementar e commitar' },
      { forma: 'decisao', texto: 'Os critérios de aceite passam?' },
      { forma: 'fim', texto: 'Sim: marcar como pronto; não: corrigir' },
    ],
    descricao: 'Só se conta como pronto o que passou nos critérios.',
  },
  exemplo: {
    titulo: 'Teste simples do critério',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'function soDigitos(t) {\n  return t.replace(/\\D/g, "");\n}\nconsole.log(soDigitos("(15) 99999-0000") === "15999990000");',
    },
    comentarios: [
      { linha: 4, texto: 'O teste verifica o comportamento esperado e imprime true se passar.' },
    ],
  },
  extra: {
    contexto:
      'Muitos projetos pessoais "quase prontos" nunca rodam fora da máquina de quem os fez. Manter sempre uma versão funcional e publicada evita esse destino.',
    fundamentos:
      '**Marco:** ponto de verificação com algo pronto.\n\n**Commit atômico:** uma mudança com uma intenção.\n\n**Integração contínua:** verificar automaticamente a cada envio.\n\n**Progresso ponderado:** peso por tamanho do marco.\n\n**Pronto:** passou nos critérios de aceite.',
    casos:
      '**Caso 1: grande bang.** Tudo é integrado na véspera e nada funciona.\n\n**Caso 2: commit gigante.** Um commit com 40 arquivos impossibilita voltar atrás.\n\n**Caso 3: 90% pronto.** Quase pronto há semanas, porque faltava "só o final".',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'console.log(Math.round((3 / 4) * 100));',
      ['75'],
      '3 de 4 é 75%.',
      [{ resposta: '0.75', feedback: 'Multiplicamos por 100.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual é uma boa mensagem de commit?',
      'Adiciona busca de cliente por telefone',
      [
        ['ajustes', 'Não diz o que mudou.'],
        ['funcionou finalmente', 'Não descreve a mudança.'],
      ],
      'Diga o que mudou.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'console.log("(15) 99999-0000".replace(/\\D/g, ""));',
      ['15999990000'],
      'Remove tudo que não é dígito.',
      [{ resposta: '(15) 99999-0000', feedback: 'O replace remove os não dígitos.' }],
      [],
      'javascript',
    ),
    mc(
      'Quando uma história conta como pronta?',
      'Quando passa nos critérios de aceite',
      [
        ['Quando o código foi escrito', 'Escrever não garante que funcione.'],
        ['Quando o desenvolvedor acha que está bom', 'O critério é objetivo.'],
      ],
      'Verificável.',
    ),
  ],
  desafio: programaJs(
    'Escreva progressoPonderado(marcos): recebe uma lista de { peso, feito } e devolve o percentual concluído (soma dos pesos feitos ÷ soma de todos os pesos × 100), arredondado para inteiro (Math.round). Lista vazia ou peso total 0 devolve 0.',
    'function progressoPonderado(marcos) {\n  // seu código aqui\n}',
    'function progressoPonderado(marcos) {\n  const total = marcos.reduce((s, m) => s + m.peso, 0);\n  if (total === 0) return 0;\n  const pronto = marcos.filter((m) => m.feito).reduce((s, m) => s + m.peso, 0);\n  return Math.round((pronto / total) * 100);\n}',
    'progressoPonderado',
    [
      {
        argumentos: [
          [
            { peso: 1, feito: true },
            { peso: 3, feito: true },
            { peso: 2, feito: false },
            { peso: 4, feito: false },
          ],
        ],
        esperado: 40,
      },
      { argumentos: [[]], esperado: 0 },
      { argumentos: [[{ peso: 5, feito: true }]], esperado: 100 },
      {
        argumentos: [
          [
            { peso: 1, feito: true },
            { peso: 2, feito: false },
          ],
        ],
        esperado: 33,
      },
      { argumentos: [[{ peso: 0, feito: true }]], esperado: 0 },
    ],
    [
      'Some todos os pesos.',
      'Some só os pesos dos marcos feitos.',
      'Divida, multiplique por 100 e arredonde; trate o total zero.',
    ],
    'O progresso ponderado reflete melhor o trabalho entregue do que contar tarefas.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Marco', 'Ponto de verificação com algo pronto'],
        ['Commit atômico', 'Uma mudança com uma só intenção'],
        ['Integração contínua', 'Verificação automática a cada envio'],
        ['Critério de aceite', 'Condição verificável de pronto'],
      ],
      'Vocabulário de construção.',
    ),
    completar(
      'Complete: um commit deve ter uma mensagem que diz o que ___.',
      '// mensagem = "Adiciona busca" // diz o que ___',
      [{ aceitas: ['mudou'], feedback: 'O que mudou, e por quê.' }],
      'Mudou.',
      'javascript',
    ),
  ],
  explique: {
    enunciado:
      'Explique por que manter sempre uma versão funcionando reduz os riscos de um projeto.',
    modelo:
      'Com passos pequenos e testados, os erros aparecem logo e são fáceis de corrigir, e o projeto sempre tem algo que roda e pode ser mostrado. Evita-se integrar tudo no fim, quando problemas pequenos já viraram grandes, e o progresso fica visível e verificável.',
    rubrica: [
      'Citou detecção precoce de erros',
      'Mencionou ter algo sempre funcionando ou mostrável',
      'Contrastou com integrar tudo no fim',
    ],
  },
  resumo: [
    'Construa em marcos pequenos e funcionais.',
    'Commits atômicos e mensagens claras.',
    'Progresso ponderado reflete valor entregue.',
    'Pronto é o que passou nos critérios.',
  ],
  cards: [
    ['O que é marco?', 'Ponto de verificação com algo pronto.'],
    ['Boa mensagem de commit?', 'Diz o que mudou e por quê.'],
    ['O que é integração contínua?', 'Verificar automaticamente a cada envio.'],
    ['Como medir progresso?', 'Por funcionalidades prontas, com pesos.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: testes e integração contínua.',
      'Desenvolvimento Web: publicação.',
      'Gestão de Projetos: acompanhamento.',
    ],
    profissional:
      'Equipes modernas entregam em passos pequenos, com testes e publicação frequente.',
  },
});
