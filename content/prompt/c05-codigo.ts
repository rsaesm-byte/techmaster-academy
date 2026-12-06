import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const pe15 = montar({
  id: 'prompt.m03.a05',
  titulo: 'Prompts para código',
  objetivo:
    'Usar IA para gerar, explicar, revisar e depurar código com segurança, sempre testando o resultado.',
  pre: ['prompt.m03.a04'],
  min: 30,
  diag: mc(
    'Um assistente gerou uma função. O que fazer antes de usá-la em um projeto real?',
    'Ler, entender e testar o código, inclusive casos de borda',
    [
      [
        'Copiar direto, pois código de IA é sempre testado antes de sair',
        'O modelo pode errar ou inventar funções; é preciso testar.',
      ],
      [
        'Apagar os comentários e subir para produção no mesmo dia',
        'Apagar comentários não valida nada.',
      ],
    ],
    'Código gerado é rascunho: você responde por ele.',
  ),
  simples: {
    titulo: 'IA como par de programação',
    texto:
      'Para código, o prompt precisa de **contexto técnico**:\n\n- **Linguagem e versão** ("Python 3.12", "JavaScript sem bibliotecas").\n- **Objetivo** e **entradas/saídas** esperadas.\n- **Restrições** (estilo, desempenho, sem dependências).\n- **Erro completo**, quando for depurar (mensagem e trecho de código).\n\n**Usos comuns:**\n- **Gerar:** "Escreva uma função que...".\n- **Explicar:** "Explique este código linha a linha".\n- **Revisar:** "Aponte bugs e problemas de segurança".\n- **Depurar:** cole o erro e o código.\n- **Testar:** "Escreva testes, inclusive casos de borda".\n\n**Regras de ouro:** entenda antes de usar, **teste sempre**, nunca cole **chaves e senhas**, e desconfie de **bibliotecas e funções que não existem** (alucinação de pacotes).',
    essencial:
      'Dê linguagem, objetivo e erro completo. Peça testes. Leia, entenda e teste antes de usar. Nunca envie segredos.',
    guiado:
      'Ao pedir código:\n1. Informe linguagem e versão.\n2. Descreva entradas, saídas e restrições.\n3. Peça testes junto.\n4. Rode e leia o resultado.\n5. Revise segurança e dependências.',
    tecnico:
      'Modelos podem gerar código plausível com **erros sutis**, **APIs inexistentes** ou **vulnerabilidades** (injeção de SQL, segredos no código). Para reduzir riscos: peça **testes primeiro** (TDD), revise com **análise estática** e **linters**, confira dependências em fontes oficiais e verifique **licenças**. Em depuração, forneça o **menor exemplo reproduzível**. Nunca envie **segredos** ou código proprietário a serviços não autorizados pela empresa.',
  },
  analogia: {
    titulo: 'Estagiário muito rápido',
    texto:
      'Imagine um estagiário que escreve código em segundos, mas nem sempre testa. Você lê, roda e revisa tudo antes de aceitar o trabalho dele.',
    limites: 'O estagiário não se cansa nem se queixa, e por isso é fácil confiar demais.',
  },
  demo: {
    titulo: 'Conferindo uma função gerada',
    instrucoes:
      'Execute: a função foi "gerada" e os testes confirmam o comportamento. Quebre a função e veja os testes falharem.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function inverter(texto) {\n  return texto.split("").reverse().join("");\n}\nconst casos = [["abc", "cba"], ["", ""], ["a", "a"]];\nfor (const [entrada, esperado] of casos) {\n  const obtido = inverter(entrada);\n  console.log(obtido === esperado ? "ok" : "falhou", JSON.stringify(entrada));\n}',
    },
  },
  tecnica: {
    titulo: 'Modelos de prompt para código',
    texto:
      '**Gerar:** "Em Python 3.12, escreva a função X. Entrada: ... Saída: ... Sem bibliotecas externas. Inclua 3 testes."\n**Depurar:** "Este código gera o erro abaixo. Explique a causa e proponha a menor correção. <codigo>...</codigo> <erro>...</erro>"\n**Revisar:** "Revise buscando bugs, casos de borda e riscos de segurança."',
  },
  diagrama: {
    titulo: 'Fluxo seguro com código de IA',
    nos: [
      { forma: 'inicio', texto: 'Prompt com contexto técnico' },
      { forma: 'passo', texto: 'Ler e entender o código gerado' },
      { forma: 'passo', texto: 'Rodar testes e revisar segurança' },
      { forma: 'fim', texto: 'Aceitar, ajustar ou descartar' },
    ],
    descricao: 'A responsabilidade final é sua.',
  },
  exemplo: {
    titulo: 'Prompt de depuração',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Estou em JavaScript (Node 22). Este código lança o erro abaixo.\nExplique a causa e mostre a menor correção.\n<codigo>const total = itens.reduce((a, b) => a + b.preco);</codigo>\n<erro>TypeError: Cannot read properties of undefined (reading preco)</erro>',
    },
    comentarios: [
      { linha: 1, texto: 'Linguagem e versão informadas.' },
      { linha: 2, texto: 'Pede causa e correção mínima.' },
      { linha: 4, texto: 'Erro completo, sem resumir.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      `function dobro(n) {\n  return n * 2;\n}\nconsole.log(dobro(dobro(2)));`,
      ['8'],
      'dobro(2) = 4 e dobro(4) = 8.',
      [],
      [],
      'javascript',
    ),
    mc(
      'O que é uma alucinação de pacote?',
      'O modelo sugere uma biblioteca ou função que não existe',
      [
        [
          'Um erro de rede que ocorre ao instalar pacotes com pouca internet',
          'É um erro de conteúdo do modelo, não de rede.',
        ],
        [
          'Um tipo de licença usada por pacotes de código aberto',
          'Não é licença: é uma sugestão inventada.',
        ],
      ],
      'Confira sempre se o pacote existe em fontes oficiais antes de instalar.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      `const testes = [[2, 4], [3, 6]];\nconst dobro = (n) => n * 2;\nconsole.log(testes.every(([e, s]) => dobro(e) === s));`,
      ['true'],
      'dobro(2) = 4 e dobro(3) = 6: os dois testes passam.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Qual informação NUNCA deve ser colada em um prompt para depurar código?',
      'Chaves de API e senhas reais',
      [
        [
          'A mensagem de erro completa que apareceu no terminal',
          'A mensagem de erro é justamente o que ajuda a depurar.',
        ],
        ['A versão da linguagem e das bibliotecas usadas', 'Versões ajudam o modelo a acertar.'],
      ],
      'Segredos nunca devem ir para serviços de terceiros.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva contarFalhas(casos): receba uma lista de pares [obtido, esperado] e devolva quantos pares têm valores diferentes. Use === para comparar.',
    'function contarFalhas(casos) {\n  // seu código aqui\n}',
    'function contarFalhas(casos) {\n  return casos.filter(([obtido, esperado]) => obtido !== esperado).length;\n}',
    'contarFalhas',
    [
      {
        argumentos: [
          [
            [1, 1],
            [2, 3],
          ],
        ],
        esperado: 1,
      },
      { argumentos: [[]], esperado: 0 },
      {
        argumentos: [
          [
            ['a', 'a'],
            ['b', 'b'],
          ],
        ],
        esperado: 0,
      },
    ],
    ['filter mantém só os pares diferentes.', 'length conta quantos sobraram.'],
    'Contar falhas é o coração de qualquer suíte de testes.',
  ),
  rec: [
    associar(
      'Associe o uso ao exemplo de pedido.',
      [
        ['Gerar', 'Escreva uma função que valide CPF, com testes'],
        ['Explicar', 'Explique este código linha a linha'],
        ['Revisar', 'Aponte bugs e riscos de segurança'],
        ['Depurar', 'Aqui está o erro completo e o código: qual a causa?'],
      ],
      'Os usos mais comuns de IA para código.',
    ),
    completar(
      'Complete: código gerado por IA deve ser sempre ___ antes de usar.',
      'Código gerado por IA precisa ser lido, entendido e ___ antes de ir para produção.',
      [{ aceitas: ['testado', 'testada'], feedback: 'Rodar casos de verdade.' }],
      'Sem testes, é só um palpite.',
    ),
  ],
  explique: {
    enunciado:
      'Liste o que incluir em um prompt para depurar um erro e dois cuidados ao usar o código gerado.',
    modelo:
      'Incluo a linguagem e a versão, o código mínimo que reproduz o problema e a mensagem de erro completa, pedindo causa e menor correção. Cuidados: testar e revisar o código antes de usar, e nunca enviar chaves, senhas ou código sigiloso; também conferir se pacotes e funções realmente existem.',
    rubrica: [
      'Citou linguagem/versão, código e erro',
      'Citou testar e revisar',
      'Citou segredos ou pacotes inexistentes',
    ],
  },
  resumo: [
    'Dê linguagem, versão, objetivo e erro completo.',
    'Peça testes junto com o código.',
    'Leia, entenda e teste antes de usar.',
    'Nunca envie segredos e desconfie de pacotes inexistentes.',
  ],
  cards: [
    [
      'O que informar ao pedir código?',
      'Linguagem, versão, objetivo, entradas, saídas e restrições.',
    ],
    ['O que é alucinação de pacote?', 'Sugestão de biblioteca ou função inexistente.'],
    ['O que fazer com código gerado?', 'Ler, testar e revisar.'],
    ['O que nunca colar no prompt?', 'Chaves, senhas e dados sigilosos.'],
  ],
  conexoes: {
    disciplinas: [
      'JavaScript: testar funções com casos de entrada e saída.',
      'Engenharia de Software: testes e revisão de código.',
      'Fundamentos de Cibersegurança: segredos e vulnerabilidades em código.',
    ],
    profissional: 'Quem usa IA para programar com método ganha velocidade sem perder qualidade.',
  },
  extra: {
    contexto:
      'Programar com IA é um dos usos de maior retorno, mas código gerado **precisa ser lido, testado e entendido**. Prompts bons para código são específicos e incluem contexto técnico.',
    fundamentos:
      '**O que informar**\n1. **Linguagem, versão e bibliotecas.**\n2. **Objetivo** e **exemplos de entrada e saída**.\n3. **Código relevante** e a **mensagem de erro completa**.\n4. **Restrições:** estilo, desempenho, sem dependências novas.\n5. **Ambiente:** sistema operacional, framework.\n\n**Padrões úteis**\n- **Gerar** funções/testes a partir de uma especificação.\n- **Explicar** código desconhecido.\n- **Depurar:** causa provável + como confirmar.\n- **Refatorar** mantendo o comportamento (peça testes).\n- **Revisar** segurança e casos de borda.\n- **Testes primeiro:** peça testes e depois a implementação.\n\n**Riscos**\n- **APIs inexistentes**/desatualizadas.\n- **Falhas de segurança** (injeção de SQL, segredos no código).\n- Código que "parece certo" e falha em bordas.\n- **Licenças**.\n\n**Verificação:** execute, rode testes, leia o diff, use linter e revisão humana. **Nunca cole segredos** (chaves, senhas).\n\n**Fluxo seguro:** passos pequenos, commits frequentes, teste a cada mudança.',
    casos:
      '**Caso 1 — função com testes.**\n"Escreva `validar_cpf` em Python 3.12 com testes pytest para casos válidos, inválidos e vazios."\n\n**Caso 2 — erro.**\nCole o traceback inteiro e o trecho que o causou.\n\n**Caso 3 — biblioteca inventada.**\nA função sugerida não existe; consulte a documentação oficial.',
  },
});
