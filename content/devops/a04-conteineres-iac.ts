import { associar, mc, montar, ordenar, prever, programaJs } from '../fundamentos/montar';

export const dv4 = montar({
  id: 'devops.m01.a04',
  titulo: 'Contêineres e infraestrutura como código',
  objetivo:
    'Compreender imagens e contêineres, o valor da infraestrutura como código e a ideia de estado desejado e idempotência.',
  pre: ['devops.m01.a03'],
  min: 30,
  simples: {
    titulo: 'Ambientes iguais em qualquer lugar',
    texto:
      'Um **contêiner** executa uma aplicação **isolada**, com tudo de que ela precisa. Ele nasce de uma **imagem**: um pacote imutável com o sistema, as bibliotecas e a configuração básica. A mesma imagem roda igual no notebook, na homologação e na produção, o que acaba com o "na minha máquina funciona".\n\nA **infraestrutura como código (IaC)** descreve servidores, redes e serviços em **arquivos versionados**, em vez de cliques manuais. Você declara o **estado desejado** ("quero 3 servidores") e a ferramenta faz o necessário para chegar lá.\n\nUma operação **idempotente** pode ser repetida sem mudar o resultado: se já está como desejado, nada acontece.',
    essencial:
      'Imagem = pacote fechado; contêiner = instância rodando. IaC = infraestrutura descrita em arquivos e idempotente.',
    guiado:
      'Ao criar uma imagem: 1) parta de uma base pequena e confiável; 2) copie só o necessário; 3) não guarde segredos dentro; 4) marque a versão com uma etiqueta clara.',
    tecnico:
      'Contêineres compartilham o **núcleo do sistema** do hospedeiro, por isso são mais leves que máquinas virtuais. Imagens são montadas em **camadas** reaproveitáveis e guardadas em um **registro** (registry). Um **orquestrador** agenda e reinicia contêineres em vários servidores. Em IaC, o modelo **declarativo** (estado desejado) difere do **imperativo** (lista de passos). O maior risco é o **drift**: a infraestrutura real mudar por ajustes manuais e divergir do que está no código.',
  },
  analogia: {
    titulo: 'A marmita padronizada',
    texto:
      'Uma marmita lacrada traz a comida e os talheres: pode ser aberta em qualquer mesa e o resultado é o mesmo. A imagem é a marmita lacrada; o contêiner é a refeição servida. A IaC é o **cardápio escrito**: qualquer cozinha consegue reproduzir o mesmo pedido.',
    limites:
      'Uma marmita é consumida; um contêiner pode ser recriado quantas vezes for preciso a partir da mesma imagem.',
  },
  demo: {
    titulo: 'Comparando estado atual e desejado',
    instrucoes: 'Execute e altere as listas para ver o plano mudar.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const atual = ["web-1", "web-2"];\nconst desejado = ["web-2", "web-3"];\nconst criar = desejado.filter((s) => !atual.includes(s));\nconst remover = atual.filter((s) => !desejado.includes(s));\nconsole.log("Criar: " + criar.join(", "));\nconsole.log("Remover: " + remover.join(", "));\nconsole.log(criar.length + remover.length === 0 ? "Nada a fazer (idempotente)" : "Mudancas a aplicar");',
    },
  },
  tecnica: {
    titulo: 'Pensando em estado desejado',
    texto:
      '1. **Descreva** como a infraestrutura deve ficar.\n2. Guarde a descrição no **repositório**.\n3. Gere um **plano** comparando atual e desejado.\n4. **Revise** o plano como um pull request.\n5. **Aplique** e confirme que nada mais diverge.',
  },
  diagrama: {
    titulo: 'Do código ao ambiente',
    nos: [
      { forma: 'inicio', texto: 'Descrição da infraestrutura no repositório' },
      { forma: 'passo', texto: 'Comparar estado atual e desejado' },
      { forma: 'decisao', texto: 'Há diferenças?' },
      { forma: 'fim', texto: 'Sim: aplicar o plano. Não: nada a fazer' },
    ],
    descricao: 'Repetir a aplicação sem diferenças não muda nada.',
  },
  exemplo: {
    titulo: 'Receita de imagem e estado desejado (conceitual)',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Imagem: portal-web, versão 2.4 (FICTÍCIO)\n  base: sistema-minimo\n  copiar: aplicação compilada\n  expor: porta 8080\n  iniciar: servidor da aplicação\n\nInfraestrutura desejada:\n  3 réplicas de portal-web versão 2.4\n  1 balanceador apontando para as réplicas',
    },
    comentarios: [
      { linha: 1, texto: 'A versão identifica a imagem.' },
      { linha: 2, texto: 'Base pequena reduz o tamanho e os riscos.' },
      { linha: 6, texto: 'O que se declara é o resultado, não os passos.' },
      { linha: 7, texto: 'Réplicas: mais de uma instância para disponibilidade.' },
    ],
  },
  explique: {
    enunciado:
      'Explique por que a infraestrutura como código ajuda a evitar o "na minha máquina funciona".',
    modelo:
      'Porque o ambiente deixa de depender de ajustes manuais e passa a ser descrito em arquivos versionados. Com imagens iguais e infraestrutura reproduzível, desenvolvimento, homologação e produção ficam parecidos e as diferenças são registradas.',
    rubrica: ['Citou ambientes iguais', 'Citou versionamento', 'Citou reprodutibilidade'],
  },
  resumo: [
    'Imagem é o pacote; contêiner é a instância.',
    'IaC descreve a infraestrutura em arquivos versionados.',
    'Estado desejado e idempotência.',
    'Evite drift e segredos na imagem.',
  ],
  cards: [
    ['Contêiner?', 'Aplicação isolada criada de uma imagem.'],
    ['Registry?', 'Repositório de imagens.'],
    ['Declarativo?', 'Descreve o resultado, não os passos.'],
    ['Orquestrador?', 'Agenda e reinicia contêineres.'],
  ],
  conexoes: {
    disciplinas: [
      'Sistemas Operacionais: isolamento de processos.',
      'Redes: portas e balanceamento.',
      'Cibersegurança: segredos e imagens confiáveis.',
    ],
    profissional:
      'Times de infraestrutura e de desenvolvimento usam contêineres e IaC para criar ambientes iguais e recuperá-los rápido.',
  },
  diag: mc(
    'O que é uma imagem de contêiner?',
    'Um pacote imutável com o sistema e suas dependências, usado para criar contêineres',
    [
      ['Uma fotografia da tela do servidor', 'Não tem relação.'],
      ['Um backup do banco de dados', 'Imagem de contêiner não é backup.'],
    ],
    'Pense em uma receita pronta e fechada.',
    1,
  ),
  guiado: [
    prever(
      'O que este código imprime?',
      'const a = ["x", "y"];\nconst d = ["y", "z"];\nconsole.log(d.filter((s) => !a.includes(s)).length);',
      ['1'],
      'Só "z" não existe ainda.',
      [{ resposta: '2', feedback: '"y" já existe no estado atual.' }],
      [],
      'javascript',
    ),
    mc(
      'O que é drift de infraestrutura?',
      'Quando o ambiente real diverge do que está descrito no código',
      [
        ['Quando um contêiner usa muita memória', 'Isso é consumo de recursos.'],
        ['Quando o pipeline demora para terminar', 'Isso é lentidão do pipeline.'],
      ],
      'Ajustes manuais geram drift.',
      1,
    ),
  ],
  indep: [
    mc(
      'Por que não guardar senhas dentro da imagem?',
      'Porque quem tiver a imagem terá acesso às senhas',
      [
        ['Porque imagens não aceitam arquivos de texto', 'Aceitam, o problema é outro.'],
        ['Porque senhas deixam o contêiner mais lento', 'Não é o motivo.'],
      ],
      'Segredos vêm de um cofre ou da configuração do ambiente.',
      1,
    ),
    mc(
      'O que significa uma operação idempotente?',
      'Repetir a operação não altera o resultado depois da primeira vez',
      [
        ['Ela só pode ser executada uma vez', 'Pode ser repetida.'],
        ['Ela apaga o que já existe antes de criar', 'Isso não define idempotência.'],
      ],
      'Aplicar duas vezes dá o mesmo resultado.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva planejar(atual, desejado). Receba duas listas de nomes e devolva uma lista de textos: primeiro "criar X" para cada nome que só existe em desejado e depois "remover Y" para cada nome que só existe em atual, mantendo a ordem original.',
    'function planejar(atual, desejado) {\n  // seu código aqui\n}',
    'function planejar(atual, desejado) {\n  const criar = desejado.filter((s) => !atual.includes(s)).map((s) => "criar " + s);\n  const remover = atual.filter((s) => !desejado.includes(s)).map((s) => "remover " + s);\n  return criar.concat(remover);\n}',
    'planejar',
    [
      {
        argumentos: [
          ['a', 'b'],
          ['b', 'c'],
        ],
        esperado: ['criar c', 'remover a'],
      },
      { argumentos: [['a'], ['a']], esperado: [] },
      { argumentos: [[], ['x']], esperado: ['criar x'] },
      { argumentos: [['m', 'n'], []], esperado: ['remover m', 'remover n'] },
    ],
    ['Use filter com includes em cada lista.', 'Junte as duas listas com concat.'],
    'Planos de IaC comparam o estado atual ao desejado.',
  ),
  rec: [
    associar(
      'Associe o conceito à descrição.',
      [
        ['Imagem', 'Pacote imutável da aplicação'],
        ['Contêiner', 'Instância em execução de uma imagem'],
        ['IaC', 'Infraestrutura descrita em arquivos'],
        ['Drift', 'Ambiente diferente do código'],
      ],
      'Quatro ideias centrais da aula.',
    ),
    ordenar(
      'Ordene o fluxo da infraestrutura como código.',
      [
        'Descrever o estado desejado',
        'Gerar o plano de mudanças',
        'Revisar o plano',
        'Aplicar as mudanças',
      ],
      'Revisão antes da aplicação.',
    ),
  ],
});
