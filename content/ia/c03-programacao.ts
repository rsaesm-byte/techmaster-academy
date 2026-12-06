import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const ia13 = montar({
  id: 'ia.m03.a03',
  titulo: 'Programação com assistentes de IA',
  objetivo:
    'Programar com apoio da IA: gerar, explicar, depurar e revisar código com testes e segurança.',
  pre: ['ia.m03.a02'],
  min: 25,
  diag: mc(
    'Um assistente gerou uma função que "parece certa". O que fazer antes de usá-la?',
    'Ler, entender e testar o código, inclusive casos de borda',
    [
      [
        'Colocar em produção, pois código gerado por IA é sempre testado',
        'Não é garantido que tenha sido testado.',
      ],
      [
        'Apagar tudo e reescrever do zero sem olhar o que ela gerou',
        'Desperdiça o que pode ser útil depois de revisado.',
      ],
    ],
    'Código de IA deve ser entendido e testado como qualquer outro.',
    0,
  ),
  simples: {
    titulo: 'Parceiro de programação, não piloto automático',
    texto:
      'Assistentes ajudam a **escrever, explicar, depurar, refatorar e testar** código.\n\n**Como pedir bem:**\n- Informe **linguagem, versão, bibliotecas** e o **objetivo**.\n- Cole o **erro completo** e o trecho relevante.\n- Peça **testes** e **casos de borda**.\n- Peça **explicações** linha a linha quando não entender.\n\n**Como revisar:**\n- Leia tudo: **entenda** antes de colar.\n- Rode **testes**; adicione os seus.\n- Procure **segurança**: injeção de SQL, segredos no código, entrada sem validação.\n- Cuidado com **funções e bibliotecas inventadas**.\n- Revise **licença** e política da empresa para colar código no assistente.\n\n**Regra de ouro:** você é o autor responsável por tudo que entra no repositório.',
    essencial:
      'Dê contexto e o erro completo, peça testes, leia e rode tudo. Você responde pelo código que entrega.',
    guiado:
      'Antes de usar um código gerado:\n1. Entendi cada parte?\n2. Rodei os testes?\n3. Há risco de segurança?\n4. As bibliotecas existem mesmo?',
    tecnico:
      'Modelos podem gerar **APIs inexistentes** (alucinação) e código desatualizado. **Testes automatizados** são a melhor rede de segurança. Em **revisão de código**, a IA pode apontar problemas, mas não substitui a revisão humana. Cuide de **segredos** (nunca cole chaves) e de **dependências**: confirme que o pacote existe e é confiável (risco de typosquatting). Agentes de código que alteram arquivos exigem **permissões mínimas** e revisão do diff.',
  },
  analogia: {
    titulo: 'Programação em par',
    texto:
      'No pair programming, o parceiro sugere e você decide; os dois leem o código. A IA é um parceiro muito rápido, mas que às vezes erra com confiança. O commit é seu.',
    limites: 'Um parceiro humano sabe do projeto; a IA só vê o que você mostra.',
  },
  demo: {
    titulo: 'Revisando mudanças',
    instrucoes: 'Execute: o código conta linhas adicionadas e removidas em um diff simples.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const diff = ["+ a", "- b", "  c", "+ d"];\nconst add = diff.filter((l) => l.startsWith("+")).length;\nconst rem = diff.filter((l) => l.startsWith("-")).length;\nconsole.log("adicionadas:", add, "removidas:", rem);',
    },
  },
  tecnica: {
    titulo: 'Pedidos de código',
    texto:
      '- Linguagem, versão e bibliotecas.\n- Objetivo e entradas/saídas.\n- Erro completo.\n- Testes e casos de borda.\n- Restrições (estilo, desempenho).',
  },
  diagrama: {
    titulo: 'Ciclo com assistente',
    nos: [
      { forma: 'inicio', texto: 'Pedir com contexto' },
      { forma: 'passo', texto: 'Ler e entender o código' },
      { forma: 'passo', texto: 'Rodar testes' },
      { forma: 'fim', texto: 'Revisar segurança e entregar' },
    ],
    descricao: 'Você fecha o ciclo.',
  },
  exemplo: {
    titulo: 'Pedido de depuração',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        '"Python 3.12. Esta função deve somar itens do carrinho,\n mas retorna None. Segue o código e o erro completo.\n Explique a causa e proponha a correção com um teste."',
    },
    comentarios: [
      { linha: 1, texto: 'Versão informada.' },
      { linha: 2, texto: 'Comportamento esperado e observado.' },
      { linha: 3, texto: 'Pede explicação, correção e teste.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'console.log("+ a".startsWith("+"));',
      ['true'],
      'O texto começa com "+".',
      [],
      [],
      'javascript',
    ),
    mc(
      'Por que conferir se uma biblioteca sugerida existe?',
      'Porque o modelo pode inventar pacotes ou APIs que não existem',
      [
        ['Porque toda biblioteca sugerida por IA exige pagamento de licença', 'Não é regra.'],
        [
          'Porque o modelo só conhece bibliotecas escritas em JavaScript',
          'Ele conhece várias linguagens.',
        ],
      ],
      'Alucinações também aparecem em código.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'console.log(["+ a", "- b"].filter((l) => l[0] === "-").length);',
      ['1'],
      'Só "- b" começa com "-".',
      [],
      [],
      'javascript',
    ),
    mc(
      'O que NÃO colar em um assistente de IA ao pedir ajuda com código?',
      'Chaves de API, senhas e dados reais de clientes',
      [
        ['Uma mensagem de erro sem dados pessoais', 'É seguro, se não tiver dados sensíveis.'],
        [
          'Um trecho pequeno de código que não é sigiloso',
          'Também é seguro, seguindo a política da empresa.',
        ],
      ],
      'Segredos nunca entram no prompt.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva revisarDiff(linhas): receba uma lista de linhas de um diff e devolva {adicionadas, removidas}, contando as que começam com "+" e com "-".',
    'function revisarDiff(linhas) {\n  // seu código aqui\n}',
    'function revisarDiff(linhas) {\n  return {\n    adicionadas: linhas.filter((l) => l.startsWith("+")).length,\n    removidas: linhas.filter((l) => l.startsWith("-")).length,\n  };\n}',
    'revisarDiff',
    [
      { argumentos: [['+ a', '- b', '  c', '+ d']], esperado: { adicionadas: 2, removidas: 1 } },
      { argumentos: [[]], esperado: { adicionadas: 0, removidas: 0 } },
      { argumentos: [['  x']], esperado: { adicionadas: 0, removidas: 0 } },
    ],
    ['startsWith confere o começo da linha.', 'Conte com filter e length.'],
    'Revisar o diff é a última defesa antes de aceitar uma mudança de IA.',
  ),
  rec: [
    associar(
      'Associe a prática ao risco que reduz.',
      [
        ['Rodar testes', 'Código que parece certo, mas falha'],
        ['Conferir dependências', 'Pacotes inexistentes ou maliciosos'],
        ['Não colar segredos', 'Vazamento de credenciais'],
        ['Revisar o diff', 'Mudanças indevidas aceitas sem olhar'],
      ],
      'Práticas e riscos do código com IA.',
    ),
    completar(
      'Complete: a melhor rede de segurança para código gerado são os ___ automatizados.',
      'A melhor rede de segurança para código gerado são os ___ automatizados.',
      [{ aceitas: ['testes', 'teste'], feedback: 'Testes mostram o que realmente funciona.' }],
      'Teste é a prova.',
    ),
  ],
  explique: {
    enunciado: 'Explique como usar um assistente para depurar uma função com segurança.',
    modelo:
      'Informo a linguagem e a versão, colo o erro e o código sem segredos, peço a causa, a correção e um teste, leio e entendo a mudança, rodo os testes e confiro bibliotecas e riscos de segurança antes de aceitar.',
    rubrica: [
      'Deu contexto sem expor segredos',
      'Pediu explicação e teste',
      'Revisou e rodou antes de aceitar',
    ],
  },
  resumo: [
    'Dê contexto e o erro completo.',
    'Entenda e teste tudo o que a IA gerar.',
    'Confira bibliotecas e segurança.',
    'Nunca cole segredos.',
  ],
  cards: [
    ['Melhor rede de segurança?', 'Testes automatizados.'],
    ['Risco de bibliotecas?', 'Podem não existir ou ser maliciosas.'],
    ['O que não colar?', 'Segredos e dados reais.'],
    ['Quem responde pelo código?', 'Quem o entrega.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: testes, revisão e controle de versão.',
      'JavaScript e Python: ler e entender o que foi gerado.',
      'Fundamentos de Cibersegurança: segredos, dependências e injeção.',
    ],
    profissional: 'Programar com IA bem feito multiplica a produtividade de quem entende o básico.',
  },
  extra: {
    contexto:
      'A IA é uma ótima parceira de programação: explica, gera, revisa e depura. Para quem está aprendendo, o risco é **colar código sem entender**; o ganho está em usá-la como mentora.',
    fundamentos:
      '**Usos**\n- **Explicar** código ou erro ("o que esta mensagem significa?").\n- **Gerar** esqueletos, funções, testes, expressões regulares, comandos.\n- **Depurar:** colar o erro **e** o código relevante.\n- **Revisar** e refatorar; **converter** entre linguagens; documentar.\n\n**Como pedir bem**\n1. **Linguagem, versão e ambiente.**\n2. **Objetivo** e entradas/saídas esperadas (com exemplos).\n3. **Erro completo** e o que já tentou.\n4. Peça **explicação** linha a linha e **testes**.\n\n**Boas práticas**\n- **Leia e entenda** antes de usar; rode e teste.\n- Código gerado pode ter **bugs, APIs inexistentes** ou falhas de segurança (SQL sem parâmetros, senhas no código).\n- Nunca cole **segredos** (chaves de API, senhas) nem código confidencial sem política clara.\n- Mude pouco por vez e use **controle de versão**.\n- Verifique **licenças** e dependências sugeridas.\n\n**Para aprender:** tente primeiro, peça **dicas** (não a resposta) e depois compare.',
    casos:
      '**Caso 1 — erro de Python.**\nCole o traceback e o trecho; peça a causa e a correção.\n\n**Caso 2 — função inventada.**\nA IA usa um método que não existe na biblioteca. Consulte a documentação.\n\n**Caso 3 — chave vazada.**\nColou a chave de API no chat: revogue-a e gere outra.',
  },
});
