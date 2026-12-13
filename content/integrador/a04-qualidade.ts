import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const ig04 = montar({
  id: 'integrador.m01.a04',
  titulo: 'Qualidade, segurança e LGPD antes de entregar',
  objetivo:
    'Montar uma lista de verificação de qualidade, segurança e proteção de dados para revisar o projeto antes de mostrá-lo.',
  pre: ['integrador.m01.a03', 'ciberseguranca.m01.a01', 'governanca.m01.a01'],
  min: 30,
  diag: mc(
    'Qual destes dados pessoais NÃO deveria estar no repositório público do projeto?',
    'Uma senha ou chave de acesso e dados reais de usuários',
    [
      ['O nome do projeto', 'Isso é público por natureza.'],
      ['A licença do código', 'A licença deve estar visível.'],
    ],
    'Segredos e dados de pessoas ficam fora.',
  ),
  simples: {
    titulo: 'Revisar antes de mostrar',
    texto:
      'Um projeto pronto para o portfólio passa por uma revisão em três frentes:\n\n1. **Qualidade:** roda do zero? Os testes passam? Há mensagens de erro claras?\n2. **Segurança:** não há senhas ou chaves no código? As entradas do usuário são validadas?\n3. **Dados pessoais (LGPD):** você coleta só o necessário, explica para que usa e usa dados de exemplo, não reais.\n\nUma **lista de verificação** (checklist) transforma isso em passos que você marca um a um.',
    essencial:
      'Antes de publicar: rode do zero, procure segredos, valide entradas e use só dados fictícios.',
    guiado:
      'Faça esta revisão:\n1. Clone o projeto em uma pasta nova e siga o README. Funcionou?\n2. Procure por senhas, tokens e chaves no código e no histórico.\n3. Teste entradas estranhas (vazio, texto enorme, caracteres especiais).\n4. Troque quaisquer dados reais por dados de exemplo.\n5. Confira a licença e os créditos de bibliotecas.',
    tecnico:
      'Boas práticas: segredos em variáveis de ambiente (arquivo `.env` fora do Git, com um `.env.example` de modelo); validar e escapar entradas; dependências atualizadas e sem vulnerabilidades conhecidas; princípio do menor privilégio. Pela LGPD, tratar dados pessoais exige finalidade, necessidade e transparência, e um projeto de portfólio deve usar dados sintéticos. Se um segredo vazou no histórico do Git, trocar a credencial é obrigatório: apagar o arquivo depois não basta.',
  },
  analogia: {
    titulo: 'Inspeção antes da inauguração',
    texto:
      'Antes de abrir um restaurante, alguém confere extintores, validade dos alimentos e se as portas abrem. Você não inspeciona por desconfiança: a inspeção é o que permite abrir com tranquilidade.',
    limites: 'Em software a inspeção deve ser contínua, não só no dia da inauguração.',
  },
  demo: {
    titulo: 'Procurando segredos no texto',
    instrucoes: 'Execute e troque a senha por outra palavra para ver o alerta continuar.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const linhas = [\n  "const url = process.env.API_URL;",\n  "const senha = \\"abc123\\";",\n  "const cor = \\"azul\\";",\n];\nconst suspeitas = linhas.filter((l) => /(senha|password|token|secret|api[_-]?key)\\s*=\\s*[\\"\']/i.test(l));\nconsole.log(suspeitas.length + " linha(s) suspeita(s):");\nsuspeitas.forEach((l) => console.log(" -", l));',
    },
  },
  tecnica: {
    titulo: 'Dados de exemplo',
    texto:
      'Gere dados **sintéticos**: nomes inventados, e-mails em `exemplo.com` e números fictícios. Assim a demonstração é rica e ninguém tem a privacidade exposta.',
  },
  diagrama: {
    titulo: 'Revisão antes de publicar',
    nos: [
      { forma: 'inicio', texto: 'Projeto funcionando' },
      { forma: 'passo', texto: 'Rodar a lista de verificação' },
      { forma: 'decisao', texto: 'Tudo marcado?' },
      { forma: 'fim', texto: 'Sim: publicar; não: corrigir' },
    ],
    descricao: 'Só publique depois que a lista estiver completa.',
  },
  exemplo: {
    titulo: 'Validar uma entrada',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'function nomeValido(nome) {\n  const t = String(nome).trim();\n  return t.length >= 2 && t.length <= 80;\n}\nconsole.log(nomeValido("Ana"), nomeValido(""));',
    },
    comentarios: [
      { linha: 2, texto: 'Tira espaços nas pontas antes de medir.' },
      { linha: 3, texto: 'Limites evitam entradas vazias ou gigantes.' },
    ],
  },
  extra: {
    contexto:
      'Projetos de portfólio são vistos por recrutadores. Uma chave de acesso esquecida no código ou dados reais de pessoas passam uma imagem de descuido, e podem causar dano de verdade.',
    fundamentos:
      '**Checklist:** lista de itens a verificar.\n\n**Segredo:** senha, token ou chave que não pode ser público.\n\n**Dados sintéticos:** dados inventados para demonstração.\n\n**LGPD:** lei de proteção de dados pessoais.\n\n**Menor privilégio:** dar só o acesso necessário.',
    casos:
      '**Caso 1: chave no Git.** Um token vai para o repositório público e é usado por terceiros em minutos.\n\n**Caso 2: demo com dados reais.** Uma planilha de clientes verdadeiros vira exemplo de tela.\n\n**Caso 3: "na minha máquina funciona".** Ninguém consegue rodar porque faltou documentar uma dependência.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'console.log(/token\\s*=/.test("const token = 1"));',
      ['true'],
      'O texto contém "token =".',
      [{ resposta: 'false', feedback: 'A expressão encontra "token =" no texto.' }],
      [],
      'javascript',
    ),
    mc(
      'Onde guardar uma chave de API?',
      'Em variável de ambiente, fora do repositório',
      [
        ['Direto no código-fonte', 'Vai para o repositório e fica exposta.'],
        ['Em um comentário do README', 'O README é público.'],
      ],
      'Fora do Git.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'console.log("  ab ".trim().length >= 2);',
      ['true'],
      'Depois de aparar, "ab" tem 2 caracteres.',
      [{ resposta: 'false', feedback: 'O trim remove só os espaços das pontas.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual tipo de dado usar em uma demonstração pública?',
      'Dados sintéticos, inventados',
      [
        ['Dados reais de clientes', 'Expõe a privacidade de pessoas.'],
        ['Dados copiados do trabalho', 'Podem ser confidenciais.'],
      ],
      'Pense em LGPD.',
    ),
  ],
  desafio: programaJs(
    'Escreva pendencias(itens): recebe uma lista de { nome, ok } e devolve a lista de nomes dos itens com ok false, na ordem original.',
    'function pendencias(itens) {\n  // seu código aqui\n}',
    'function pendencias(itens) {\n  return itens.filter((i) => !i.ok).map((i) => i.nome);\n}',
    'pendencias',
    [
      {
        argumentos: [
          [
            { nome: 'Roda do zero', ok: true },
            { nome: 'Sem segredos', ok: false },
            { nome: 'Dados de exemplo', ok: false },
          ],
        ],
        esperado: ['Sem segredos', 'Dados de exemplo'],
      },
      { argumentos: [[{ nome: 'A', ok: true }]], esperado: [] },
      { argumentos: [[]], esperado: [] },
      {
        argumentos: [
          [
            { nome: 'X', ok: false },
            { nome: 'Y', ok: true },
          ],
        ],
        esperado: ['X'],
      },
    ],
    [
      'Filtre os itens em que ok é falso.',
      'Depois transforme cada item no seu nome.',
      'filter seguido de map resolve.',
    ],
    'Uma lista de pendências mostra exatamente o que falta antes de publicar.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Segredo', 'Senha, token ou chave que não pode ser público'],
        ['Dados sintéticos', 'Dados inventados para demonstração'],
        ['LGPD', 'Lei de proteção de dados pessoais'],
        ['Menor privilégio', 'Dar só o acesso necessário'],
      ],
      'Vocabulário de qualidade e proteção.',
    ),
    completar(
      'Complete: a chave de API deve ficar em uma variável de ___.',
      '// process.env.API_URL: variável de ___',
      [{ aceitas: ['ambiente'], feedback: 'Variável de ambiente.' }],
      'Ambiente.',
      'javascript',
    ),
  ],
  explique: {
    enunciado:
      'Explique por que um projeto de portfólio deve usar dados fictícios e não ter segredos no código.',
    modelo:
      'O portfólio é público: qualquer pessoa pode ver o repositório. Segredos expostos podem ser usados por terceiros e dados reais de pessoas violam a privacidade e a LGPD. Dados sintéticos mostram o sistema sem risco, e variáveis de ambiente mantêm as chaves fora do código.',
    rubrica: [
      'Lembrou que o portfólio é público',
      'Citou o risco dos segredos ou da exposição de dados pessoais',
      'Mencionou dados sintéticos ou variáveis de ambiente',
    ],
  },
  resumo: [
    'Revise qualidade, segurança e dados pessoais antes de publicar.',
    'Segredos ficam em variáveis de ambiente, fora do Git.',
    'Use dados sintéticos nas demonstrações.',
    'Rode o projeto do zero seguindo o README.',
  ],
  cards: [
    ['Onde guardar chaves?', 'Em variáveis de ambiente, fora do repositório.'],
    ['Que dados usar na demo?', 'Sintéticos, inventados.'],
    ['O que é LGPD?', 'Lei de proteção de dados pessoais.'],
    ['Primeiro teste de qualidade?', 'Rodar do zero seguindo o README.'],
  ],
  conexoes: {
    disciplinas: [
      'Cibersegurança: segredos e validação.',
      'Governança: LGPD e conformidade.',
      'Engenharia de Software: testes.',
    ],
    profissional:
      'Revisão de segurança e privacidade é parte do trabalho de qualquer desenvolvedor e de quem atua em TI.',
  },
});
