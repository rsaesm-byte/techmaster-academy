import { associar, mc, montar, ordenar, prever, programaJs } from '../fundamentos/montar';

export const dv3 = montar({
  id: 'devops.m01.a03',
  titulo: 'Entrega contínua e estratégias de implantação',
  objetivo:
    'Diferenciar entrega e implantação contínuas, conhecer os ambientes e as estratégias que reduzem o risco de uma liberação.',
  pre: ['devops.m01.a02'],
  min: 30,
  simples: {
    titulo: 'Tornar a liberação um evento banal',
    texto:
      '**Entrega contínua (CD)** significa que todo código aprovado no pipeline fica **pronto para ir à produção** a qualquer momento. Na **implantação contínua**, essa liberação também é **automática**.\n\nO caminho passa por **ambientes**: **desenvolvimento**, **homologação** (testes com dados parecidos com os reais) e **produção**.\n\nPara reduzir o risco, existem estratégias:\n- **Rolling:** atualiza os servidores aos poucos.\n- **Blue-green:** dois ambientes idênticos; troca-se o tráfego de um para o outro.\n- **Canário:** libera para uma pequena parte dos usuários e observa.\n\nE sempre um plano de **rollback** (voltar à versão anterior).',
    essencial:
      'CD deixa o código pronto para produção. Estratégias graduais e rollback tornam a liberação segura.',
    guiado:
      'Antes de liberar: 1) o pipeline está verde? 2) há plano de volta? 3) como saberemos que deu errado? 4) quem acompanha?',
    tecnico:
      'Uma técnica complementar são as **feature flags**: o código novo vai para produção **desligado** e é ativado por configuração, separando **implantar** (colocar o código no ar) de **liberar** (expor ao usuário). Isso permite liberar para um grupo, medir e desligar sem nova implantação. Atenção às **migrações de banco de dados**: devem ser compatíveis com a versão antiga e a nova durante a transição, para o rollback ser possível.',
  },
  analogia: {
    titulo: 'O teste de sabor',
    texto:
      'Uma padaria que muda a receita do pão oferece primeiro uma **amostra a alguns clientes**. Se a reação for boa, passa a vender para todos; se não, volta à receita antiga sem grande prejuízo. O canário é essa amostra.',
    limites:
      'No software, a "reação" é medida por erros, tempo de resposta e comportamento dos usuários.',
  },
  demo: {
    titulo: 'Sorteando quem vê a versão nova',
    instrucoes: 'Execute e mude o percentual do canário.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const percentual = 10;\nfunction usaCanario(idUsuario) {\n  return idUsuario % 100 < percentual;\n}\nlet novos = 0;\nfor (let id = 1; id <= 200; id++) {\n  if (usaCanario(id)) novos++;\n}\nconsole.log(novos + " de 200 usuarios veem a versao nova");',
    },
  },
  tecnica: {
    titulo: 'Liberação gradual',
    texto:
      '1. Implante a versão nova **sem expor** ao público.\n2. Libere para **1 a 5%** dos usuários.\n3. **Observe** erros e desempenho.\n4. Aumente: **25%, 50%, 100%**.\n5. Se algo piorar, **volte** (rollback) ou desligue a feature flag.',
  },
  diagrama: {
    titulo: 'Liberação com canário',
    nos: [
      { forma: 'inicio', texto: 'Versão nova pronta e testada' },
      { forma: 'passo', texto: 'Liberar para uma pequena parte dos usuários' },
      { forma: 'decisao', texto: 'Erros e desempenho estão normais?' },
      { forma: 'fim', texto: 'Sim: ampliar. Não: voltar à versão anterior' },
    ],
    descricao: 'Observar antes de ampliar é o que torna a liberação segura.',
  },
  exemplo: {
    titulo: 'Plano de liberação (conceitual)',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Liberação: versão 2.4 do portal (FICTÍCIO)\nAmbientes: desenvolvimento > homologação > produção\nEstratégia: canário\n  Fase 1:   5% dos usuários por 1 hora\n  Fase 2:  25% se erros < 1%\n  Fase 3: 100% se erros < 1%\nRollback: reativar a versão 2.3 em até 10 minutos',
    },
    comentarios: [
      { linha: 3, texto: 'Estratégia escolhida.' },
      { linha: 4, texto: 'Começa pequeno.' },
      { linha: 5, texto: 'Só avança com uma condição medida.' },
      { linha: 7, texto: 'Plano de volta definido antes de começar.' },
    ],
  },
  explique: {
    enunciado: 'Explique a diferença entre implantar e liberar uma funcionalidade.',
    modelo:
      'Implantar é colocar o código novo no ambiente de produção. Liberar é permitir que os usuários usem a funcionalidade. Com feature flags o código pode estar implantado e desligado, e a liberação acontece depois, de forma controlada e reversível.',
    rubrica: ['Definiu implantar', 'Definiu liberar', 'Citou feature flags ou liberação gradual'],
  },
  resumo: [
    'CD deixa o código pronto; implantação contínua libera sozinha.',
    'Ambientes: desenvolvimento, homologação e produção.',
    'Rolling, blue-green e canário reduzem risco.',
    'Rollback e feature flags permitem voltar rápido.',
  ],
  cards: [
    ['Homologação?', 'Ambiente de testes parecido com produção.'],
    ['Blue-green?', 'Dois ambientes idênticos com troca de tráfego.'],
    ['Canário?', 'Liberação para uma pequena parte dos usuários.'],
    ['Rollback?', 'Retorno à versão anterior.'],
  ],
  conexoes: {
    disciplinas: [
      'Redes: balanceadores e troca de tráfego.',
      'Banco de Dados: migrações compatíveis.',
      'Testes: verificação em homologação.',
    ],
    profissional:
      'Em empresas grandes, liberar em horários de baixo uso e com plano de volta é rotina de quem opera sistemas.',
  },
  diag: mc(
    'Qual estratégia libera a nova versão para só uma parte dos usuários primeiro?',
    'Canário (canary)',
    [
      ['Reversão total imediata', 'Isso é rollback, não uma liberação gradual.'],
      ['Desligar o sistema antigo antes de ligar o novo', 'Gera indisponibilidade.'],
    ],
    'O nome vem do canário nas minas de carvão.',
    1,
  ),
  guiado: [
    prever(
      'O que este código imprime?',
      'const p = 10;\nconsole.log([5, 15, 105].map((id) => id % 100 < p).join(","));',
      ['true,false,true'],
      '5 e 105 têm resto menor que 10; 15 não.',
      [{ resposta: 'true,true,true', feedback: '15 tem resto 15, que não é menor que 10.' }],
      [],
      'javascript',
    ),
    mc(
      'O que é rollback?',
      'Voltar à versão anterior que funcionava',
      [
        ['Enviar a versão nova para mais usuários', 'Isso é ampliar a liberação.'],
        ['Apagar todos os registros do banco', 'Rollback não apaga dados.'],
      ],
      'É o plano de volta.',
      2,
    ),
  ],
  indep: [
    mc(
      'Qual é a diferença entre entrega contínua e implantação contínua?',
      'Na implantação contínua a liberação para produção é automática',
      [
        ['Não há diferença entre elas', 'Há: a automação da última etapa.'],
        ['A entrega contínua nunca usa testes', 'Testes são parte das duas.'],
      ],
      'Uma deixa pronto, a outra libera sozinha.',
      1,
    ),
    mc(
      'Para que servem as feature flags?',
      'Separar implantar o código de expor a funcionalidade ao usuário',
      [
        ['Aumentar a velocidade do servidor', 'Não é o objetivo.'],
        ['Substituir os testes automatizados', 'Não substituem testes.'],
      ],
      'Código entra desligado e é ativado depois.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva usaCanario(idUsuario, percentual). Devolva true se o resto da divisão de idUsuario por 100 for menor que percentual; senão, false.',
    'function usaCanario(idUsuario, percentual) {\n  // seu código aqui\n}',
    'function usaCanario(idUsuario, percentual) {\n  return idUsuario % 100 < percentual;\n}',
    'usaCanario',
    [
      { argumentos: [7, 10], esperado: true },
      { argumentos: [10, 10], esperado: false },
      { argumentos: [105, 10], esperado: true },
      { argumentos: [50, 0], esperado: false },
      { argumentos: [99, 100], esperado: true },
    ],
    ['Use o operador % (resto).', 'Compare o resto com o percentual.'],
    'Distribuição estável por usuário evita que a versão mude a cada acesso.',
  ),
  rec: [
    associar(
      'Associe a estratégia à descrição.',
      [
        ['Rolling', 'Atualiza os servidores aos poucos'],
        ['Blue-green', 'Troca o tráfego entre dois ambientes'],
        ['Canário', 'Libera para uma pequena parte dos usuários'],
        ['Feature flag', 'Liga ou desliga funcionalidade por configuração'],
      ],
      'Cada uma reduz o risco de um jeito.',
    ),
    ordenar(
      'Ordene uma liberação gradual.',
      [
        'Implantar sem expor',
        'Liberar para poucos usuários',
        'Observar os indicadores',
        'Ampliar ou voltar',
      ],
      'Observar antes de ampliar.',
    ),
  ],
});
