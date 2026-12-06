import { associar, completar, mc, montar, ordenar, prever } from '../fundamentos/montar';

export const py17 = montar({
  id: 'python.m04.a02',
  titulo: 'Python: testes com pytest e tipagem estática',
  objetivo:
    'Escrever testes com pytest, usar type hints e ferramentas de qualidade como ruff e mypy.',
  pre: ['python.m04.a01'],
  min: 30,
  diag: mc(
    'Qual é o principal benefício de testes automatizados?',
    'Detectar rapidamente quando uma mudança quebra algo que funcionava',
    [
      [
        'Eliminar a necessidade de qualquer revisão de código humana',
        'Testes complementam a revisão.',
      ],
      ['Tornar o programa mais rápido na hora de executar', 'Testes não aceleram o programa.'],
    ],
    'Testes são uma rede de segurança.',
    0,
  ),
  simples: {
    titulo: 'Confiança para mudar o código',
    texto:
      '**pytest** é o framework de testes mais usado:\n\n```\n# calculo.py\ndef dobro(x):\n    return x * 2\n\n# test_calculo.py\nfrom calculo import dobro\n\ndef test_dobro():\n    assert dobro(3) == 6\n```\n\nRode `pytest`. Dicas:\n- Um teste, uma ideia, nome descritivo.\n- Teste o **normal**, os **limites** e os **erros** (`pytest.raises`).\n- **Fixtures** preparam dados; `parametrize` repete o teste com várias entradas.\n\n**Tipagem:** `def dobro(x: int) -> int:`. Os *type hints* não são obrigatórios na execução, mas o **mypy** os verifica antes. O **ruff** aponta erros de estilo e bugs comuns.\n\n**TDD:** escreva o teste que falha, faça passar, melhore o código.',
    essencial:
      'pytest com assert testa o código; type hints e mypy pegam erros antes; ruff mantém o estilo.',
    guiado:
      'Rotina:\n1. Escreva o teste.\n2. Veja-o falhar.\n3. Implemente.\n4. Rode pytest, ruff e mypy.',
    tecnico:
      'Pirâmide de testes: muitos **unitários**, alguns de **integração** e poucos de ponta a ponta. **Mocks** isolam dependências externas. **Cobertura** mede linhas executadas, mas não a qualidade das verificações. Type hints modernos usam `list[int]`, `X | None` e `typing.Protocol`. Integre tudo em **CI** (GitHub Actions) para falhar cedo.',
  },
  analogia: {
    titulo: 'Cinto de segurança',
    texto:
      'Você não planeja bater o carro, mas o cinto está lá. Testes são o cinto do código: não impedem mudanças, mas protegem quando algo dá errado.',
    limites: 'Cinto não dispensa dirigir bem; testes não substituem bom projeto.',
  },
  demo: {
    titulo: 'Testando uma função',
    instrucoes:
      'Veja um mini-teste em JavaScript com uma função verificar, equivalente ao assert do pytest.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function dobro(x) { return x * 2; }\nfunction verificar(cond, msg) { console.log(cond ? "ok: " + msg : "FALHOU: " + msg); }\nverificar(dobro(3) === 6, "dobro(3) deveria ser 6");\nverificar(dobro(0) === 0, "dobro(0) deveria ser 0");',
    },
  },
  tecnica: {
    titulo: 'Casos para cobrir',
    texto:
      '- Valor típico.\n- Limites (0, vazio, máximo).\n- Entradas inválidas (erros).\n- Regressões já corrigidas.',
  },
  diagrama: {
    titulo: 'Ciclo TDD',
    nos: [
      { forma: 'inicio', texto: 'Escrever um teste que falha' },
      { forma: 'passo', texto: 'Implementar o mínimo para passar' },
      { forma: 'passo', texto: 'Refatorar com os testes verdes' },
      { forma: 'fim', texto: 'Repetir com o próximo caso' },
    ],
    descricao: 'Vermelho, verde, refatorar.',
  },
  exemplo: {
    titulo: 'Teste e tipo',
    codigo: {
      linguagem: 'python',
      fonte:
        'def dobro(x: int) -> int:\n    return x * 2\n\ndef test_dobro():\n    assert dobro(3) == 6\n    assert dobro(0) == 0',
    },
    comentarios: [
      { linha: 1, texto: 'Type hints dizem: recebe e devolve int.' },
      { linha: 4, texto: 'O teste verifica o caso comum.' },
      { linha: 6, texto: 'E o limite zero.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'def f(x: int) -> int:\n    return x + 1\n\nprint(f("2"))',
      ['erro', 'TypeError'],
      'Em execução, "2" + 1 falha com TypeError; o mypy já avisaria antes.',
      [{ resposta: '3', feedback: 'O Python não converte "2" sozinho.' }],
      [],
      'python',
    ),
    mc(
      'O que o mypy faz?',
      'Verifica os type hints sem executar o código',
      [
        ['Executa os testes e mede quanto tempo cada um leva', 'Isso seria o pytest.'],
        ['Formata o código automaticamente ao salvar o arquivo', 'Isso seria um formatador.'],
      ],
      'Análise estática de tipos.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código mostra?',
      'def f(x):\n    assert x > 0\n    return x\n\nprint(f(2))',
      ['2'],
      'A condição é verdadeira, então devolve 2.',
      [],
      [],
      'python',
    ),
    mc(
      'Cobertura de 100% garante que o código está correto?',
      'Não: mede linhas executadas, não a qualidade dos testes',
      [
        ['Sim: cada linha executada já prova que ela funciona', 'Executar não prova acertar.'],
        ['Sim, mas apenas para códigos com type hints', 'Os type hints não mudam isso.'],
      ],
      'Cobertura é um indicador, não uma garantia.',
      2,
    ),
  ],
  desafio: ordenar(
    'Ordene o ciclo de TDD para uma nova função.',
    [
      'Escrever um teste que falha',
      'Implementar o mínimo para o teste passar',
      'Rodar pytest e ver tudo verde',
      'Refatorar e repetir com o próximo caso',
    ],
    'Vermelho, verde e refatorar.',
  ),
  rec: [
    associar(
      'Associe a ferramenta à função.',
      [
        ['pytest', 'Executa os testes'],
        ['mypy', 'Verifica tipos'],
        ['ruff', 'Aponta erros de estilo e bugs comuns'],
        ['CI', 'Roda tudo a cada mudança'],
      ],
      'Ferramentas de qualidade.',
    ),
    completar(
      'Complete: em pytest, a verificação é feita com a palavra ___.',
      'def test_x():\n    ___ dobro(3) == 6',
      [{ aceitas: ['assert'], feedback: 'assert falha se a condição for falsa.' }],
      'É o coração dos testes.',
    ),
  ],
  explique: {
    enunciado: 'Explique como pytest, type hints e CI ajudam a manter um projeto.',
    modelo:
      'O pytest verifica o comportamento com asserts, os type hints com o mypy pegam erros de tipo antes da execução e o ruff aponta problemas de estilo. A CI roda tudo a cada mudança, então falhas aparecem cedo.',
    rubrica: ['Citou testes com pytest', 'Citou tipos ou ruff', 'Citou CI'],
  },
  resumo: [
    'pytest com assert é o padrão.',
    'Teste o normal, os limites e os erros.',
    'mypy e ruff pegam problemas antes.',
    'CI roda tudo a cada mudança.',
  ],
  cards: [
    ['O que é fixture?', 'Dados ou preparo para testes.'],
    ['O que é TDD?', 'Teste antes do código.'],
    ['Pyramid de testes?', 'Muitos unitários, poucos E2E.'],
    ['Cobertura prova correção?', 'Não.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: testes, CI e qualidade.',
      'JavaScript: Vitest e Jest.',
      'Lógica de Programação: casos de borda.',
    ],
    profissional: 'Projetos com testes e CI inspiram confiança em equipes e entrevistas.',
  },
  extra: {
    contexto:
      'Código sem testes quebra silenciosamente quando alguém altera algo. Testes automáticos e tipagem dão **confiança para mudar** e pegam erros antes do usuário. São marca de projetos profissionais.',
    fundamentos:
      '**pytest**\n- Arquivos `test_*.py` com funções `test_*`.\n- Use `assert` simples: `assert somar(2, 3) == 5`.\n- Rode com `pytest`; falhas mostram o valor esperado e o recebido.\n\n**Boas práticas de teste**\n1. **Arrange–Act–Assert:** prepare, execute, confira.\n2. Teste **casos normais, limites e erros** (lista vazia, zero, valor negativo).\n3. `pytest.raises(ValueError)` verifica que o erro certo é lançado.\n4. `@pytest.mark.parametrize` roda o mesmo teste com várias entradas.\n5. **Fixtures** preparam dados reutilizáveis.\n6. Testes **independentes e rápidos**.\n\n**Tipagem estática**\n- **Type hints:** `def somar(a: int, b: int) -> int:`; `list[str]`, `dict[str, int]`, `str | None`.\n- **Não são checados em tempo de execução**; **mypy** (ou pyright) analisa o código e acusa incoerências.\n\n**Qualidade:** **ruff** faz lint e formatação rápida. Automatize com `pre-commit` e CI.\n\n**Ordem prática:** escreva o teste de um bug antes de corrigi-lo; ele garante que não volta.',
    casos:
      '**Caso 1 — teste simples.**\n`def test_desconto(): assert aplicar_desconto(200, 10) == 180`.\n\n**Caso 2 — vários casos.**\n`@pytest.mark.parametrize("entrada,esperado", [(0, 0), (10, 9), (100, 90)])` cobre limites com um só teste.\n\n**Caso 3 — tipo errado detectado.**\n`somar("a", 1)` passa despercebido ao rodar o código, mas o `mypy` avisa que `str` não é `int`.',
  },
});
