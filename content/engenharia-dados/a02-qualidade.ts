import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const en02 = montar({
  id: 'engenharia-dados.m01.a02',
  titulo: 'Qualidade de dados: regras e validação',
  objetivo:
    'Aplicar regras de qualidade (obrigatório, faixa, duplicidade) e contar os problemas encontrados.',
  pre: ['engenharia-dados.m01.a01'],
  min: 40,
  diag: mc(
    'Por que validar os dados antes de usá-los?',
    'Dado ruim gera análises e decisões erradas',
    [
      ['Para deixar o arquivo menor', 'Validar não serve para compactar.'],
      ['Porque o computador exige', 'Computador aceita dado ruim sem reclamar.'],
    ],
    'Lixo entra, lixo sai.',
  ),
  simples: {
    titulo: 'Conferir antes de confiar',
    texto:
      '**Qualidade de dados** é conferir se o dado serve: campos obrigatórios preenchidos, valores dentro de uma faixa plausível, sem duplicatas. Cada conferência é uma **regra**.\n\nUm bom pipeline não esconde problemas: ele conta quantos registros falharam em cada regra e avisa.',
    essencial: 'Regras checam o dado; o pipeline reporta quantos falharam.',
    guiado:
      'Para validar:\n1. Liste as regras.\n2. Passe cada registro pelas regras.\n3. Some as falhas por regra.\n4. Reporte o resultado.',
    tecnico:
      'Dimensões comuns de qualidade: completude, validade, unicidade, consistência, atualidade e precisão. Ferramentas de testes de dados rodam essas regras a cada execução do pipeline e podem bloquear a carga quando os limites são violados.',
  },
  analogia: {
    titulo: 'Inspeção na fábrica',
    texto:
      'Antes de embalar, um inspetor confere cada peça por uma lista: tamanho, cor, defeito. Peças reprovadas são contadas.',
    limites:
      'Na fábrica a peça ruim sai da linha; nos dados você decide se descarta, corrige ou isola.',
  },
  demo: {
    titulo: 'Contar nulos',
    instrucoes: 'Execute e mude os dados.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const linhas = [{v: 3}, {v: null}, {v: 5}];\nconsole.log(linhas.filter(l => l.v === null).length);',
    },
  },
  tecnica: {
    titulo: 'Falhe alto',
    texto:
      'Se muitos registros falham, pare o pipeline em vez de carregar dado quebrado em silêncio. Um limite de falhas protege quem consome os dados.',
  },
  diagrama: {
    titulo: 'Validação',
    nos: [
      { forma: 'inicio', texto: 'Registros transformados' },
      { forma: 'passo', texto: 'Aplicar regras' },
      { forma: 'decisao', texto: 'Falhas acima do limite?' },
      { forma: 'fim', texto: 'Carregar ou parar' },
    ],
    descricao: 'Contar e decidir.',
  },
  exemplo: {
    titulo: 'Checar faixa',
    codigo: {
      linguagem: 'python',
      fonte: 'idade = 130\nvalida = 0 <= idade <= 120\nprint(valida)',
    },
    comentarios: [
      { linha: 1, texto: 'Idade vinda de um cadastro.' },
      { linha: 2, texto: 'Regra de faixa plausível.' },
      { linha: 3, texto: 'Imprime False.' },
    ],
  },
  extra: {
    contexto:
      'Dados de má qualidade custam caro: relatórios errados, modelos ruins e perda de confiança na equipe de dados.',
    fundamentos:
      '**Completude:** campo preenchido.\n\n**Validade:** valor dentro da regra.\n\n**Unicidade:** sem duplicatas.\n\n**Consistência:** dados concordam entre fontes.',
    casos:
      '**Caso 1: idade 999.** Fora da faixa.\n\n**Caso 2: e-mail em branco.** Incompleto.\n\n**Caso 3: mesmo cliente duas vezes.** Duplicado.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'print(0 <= 130 <= 120)',
      ['False'],
      '130 passa de 120.',
      [{ resposta: 'True', feedback: '130 é maior que 120.' }],
      [],
      'python',
    ),
    mc(
      'Qual regra detecta o mesmo cliente repetido?',
      'Unicidade',
      [
        ['Completude', 'Completude olha campos vazios.'],
        ['Validade', 'Validade olha faixas e formatos.'],
      ],
      'Sem repetição.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'dados = [1, None, 3]\nprint(dados.count(None))',
      ['1'],
      'Há um None na lista.',
      [{ resposta: '0', feedback: 'O None conta.' }],
      [],
      'python',
    ),
    mc(
      'O que fazer quando a maioria dos registros falha numa regra?',
      'Parar e investigar antes de carregar',
      [
        ['Carregar mesmo assim', 'Espalharia dado quebrado.'],
        ['Apagar a regra', 'Esconderia o problema.'],
      ],
      'Falhe alto.',
    ),
  ],
  desafio: programaPy(
    'Escreva validar(registros): cada registro é um dicionário com "id" e "idade". Devolva um dicionário com as contagens {"sem_idade": n, "fora_da_faixa": n, "duplicados": n}. Sem idade: idade é None. Fora da faixa: idade fora de 0 a 120 (ignore os None). Duplicados: registros cujo id já apareceu antes na lista.',
    'def validar(registros):\n    # seu código vai aqui\n    pass\n',
    'def validar(registros):\n    sem_idade = 0\n    fora = 0\n    dup = 0\n    vistos = set()\n    for r in registros:\n        if r["id"] in vistos:\n            dup = dup + 1\n        vistos.add(r["id"])\n        if r["idade"] is None:\n            sem_idade = sem_idade + 1\n        elif r["idade"] < 0 or r["idade"] > 120:\n            fora = fora + 1\n    return {"sem_idade": sem_idade, "fora_da_faixa": fora, "duplicados": dup}\n',
    'validar',
    [
      {
        argumentos: [
          [
            { id: 1, idade: 30 },
            { id: 2, idade: null },
            { id: 1, idade: 200 },
          ],
        ],
        esperado: { sem_idade: 1, fora_da_faixa: 1, duplicados: 1 },
      },
      { argumentos: [[]], esperado: { sem_idade: 0, fora_da_faixa: 0, duplicados: 0 } },
      {
        argumentos: [
          [
            { id: 1, idade: -5 },
            { id: 2, idade: 120 },
            { id: 3, idade: 0 },
          ],
        ],
        esperado: { sem_idade: 0, fora_da_faixa: 1, duplicados: 0 },
      },
      {
        argumentos: [
          [
            { id: 7, idade: null },
            { id: 7, idade: null },
          ],
        ],
        esperado: { sem_idade: 2, fora_da_faixa: 0, duplicados: 1 },
      },
      {
        argumentos: [[{ id: 1, idade: 40 }]],
        esperado: { sem_idade: 0, fora_da_faixa: 0, duplicados: 0 },
      },
    ],
    [
      'Use um conjunto (set) de ids já vistos.',
      'Trate None antes de comparar a faixa.',
      'Monte o dicionário com as três chaves.',
    ],
    'Ferramentas de testes de dados fazem estas contagens a cada execução do pipeline.',
  ),
  rec: [
    associar(
      'Associe a dimensão ao significado.',
      [
        ['Completude', 'Campo preenchido'],
        ['Validade', 'Valor dentro da regra'],
        ['Unicidade', 'Sem duplicatas'],
        ['Consistência', 'Fontes concordam'],
      ],
      'Dimensões de qualidade.',
    ),
    completar(
      'Complete: guardar ids já vistos em um conjunto.',
      'vistos = ___()',
      [{ aceitas: ['set'], feedback: 'set cria um conjunto.' }],
      'Conjunto.',
      'python',
    ),
  ],
  explique: {
    enunciado:
      'Explique por que um pipeline deve contar falhas de qualidade em vez de só descartar registros ruins.',
    modelo:
      'Contar as falhas torna o problema visível: quem mantém o pipeline sabe quando uma fonte piorou. Descartar em silêncio esconde o erro e pode levar a análises com dados incompletos. Com o número em mãos dá para definir limites e parar a carga.',
    rubrica: [
      'Disse que contar torna o problema visível',
      'Disse que descartar em silêncio esconde o erro',
      'Mencionou limite ou parar a carga',
    ],
  },
  resumo: [
    'Regras checam completude, validade e unicidade.',
    'Conte as falhas por regra.',
    'Falhe alto quando passar do limite.',
    'Dado ruim gera decisão ruim.',
  ],
  cards: [
    ['O que é qualidade de dados?', 'Conferir se o dado serve ao uso.'],
    ['O que é unicidade?', 'Sem registros repetidos.'],
    ['Por que contar falhas?', 'Para tornar o problema visível.'],
    ['O que é falhar alto?', 'Parar em vez de carregar dado quebrado.'],
  ],
  conexoes: {
    disciplinas: [
      'Python para dados: limpeza com pandas.',
      'SQL: constraints e verificação.',
      'Governança: responsabilidade pelo dado.',
    ],
    profissional: 'Testes de qualidade são rotina em equipes de dados.',
  },
});
