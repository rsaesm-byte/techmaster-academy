import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const ap03 = montar({
  id: 'fastapi-api.m01.a03',
  titulo: 'Validação de entrada (Pydantic)',
  objetivo:
    'Declarar o formato esperado dos dados, validar o corpo do pedido e devolver mensagens de erro claras.',
  pre: ['fastapi-api.m01.a02'],
  min: 35,
  diag: mc(
    'Por que validar os dados que chegam numa API?',
    'Porque a entrada nunca é confiável',
    [
      ['Para deixar a API mais lenta', 'Validar existe para proteger o sistema.'],
      ['Porque o JSON é proibido', 'JSON é permitido e comum.'],
    ],
    'Tudo que vem de fora precisa de conferência.',
  ),
  simples: {
    titulo: 'Conferir antes de usar',
    texto:
      'O corpo de um POST chega como JSON. Antes de usar, é preciso conferir: os campos obrigatórios estão presentes? Os números estão dentro dos limites? No FastAPI, você descreve isso com um modelo **Pydantic**: `class Item(BaseModel): nome: str; preco: float`. Se algo falhar, a resposta é **422** com a lista de problemas.\n\nValidar cedo evita gravar dados quebrados e protege contra entradas maliciosas.',
    essencial:
      'Descreva o formato com um modelo; o framework recusa o inválido com 422 e explica o erro.',
    guiado:
      'Para validar à mão:\n1. Liste os campos e as regras.\n2. Para cada campo, confira presença e limites.\n3. Junte todos os erros, não pare no primeiro.\n4. Se houver erros, responda 422.',
    tecnico:
      'Pydantic valida tipos, converte quando seguro ("5" para 5 em modo padrão) e gera erros estruturados (`loc`, `msg`, `type`). `Field(gt=0, max_length=50)` adiciona restrições; `@field_validator` cobre regras personalizadas. Separe modelos de entrada e saída (response_model) para não vazar campos internos. Validação no servidor é obrigatória, mesmo que o cliente já valide.',
  },
  analogia: {
    titulo: 'Conferência na portaria',
    texto:
      'O porteiro confere documento, lista e horário antes de liberar a entrada, e anota tudo que está errado, não só o primeiro problema.',
    limites: 'A conferência no servidor não substitui as boas mensagens para o usuário.',
  },
  demo: {
    titulo: 'Validar um corpo',
    instrucoes: 'Execute e remova o preço.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const regras = [["nome", true, null], ["preco", true, 0]];\nconst dado = { nome: "Caneta", preco: -1 };\nconst erros = [];\nfor (const [c, obr, min] of regras) {\n  if (!(c in dado)) { if (obr) erros.push(c + ": campo obrigatório"); }\n  else if (min !== null && dado[c] < min) erros.push(c + ": mínimo " + min);\n}\nconsole.log(erros);',
    },
  },
  tecnica: {
    titulo: 'Reportar todos os erros',
    texto:
      'Devolva a lista completa de problemas de uma vez: o cliente corrige tudo e tenta uma única vez.',
  },
  diagrama: {
    titulo: 'Validação do corpo',
    nos: [
      { forma: 'inicio', texto: 'JSON recebido' },
      { forma: 'passo', texto: 'Conferir cada campo com as regras' },
      { forma: 'decisao', texto: 'Há erros?' },
      { forma: 'fim', texto: 'Sim: 422 com a lista. Não: seguir para a lógica' },
    ],
    descricao: 'O modelo Pydantic faz a conferência automaticamente.',
  },
  exemplo: {
    titulo: 'Modelo Pydantic',
    codigo: {
      linguagem: 'python',
      fonte:
        'from pydantic import BaseModel, Field\n\nclass Item(BaseModel):\n    nome: str\n    preco: float = Field(gt=0)',
    },
    comentarios: [
      { linha: 3, texto: 'nome é obrigatório.' },
      { linha: 4, texto: 'preco é obrigatório e deve ser maior que zero.' },
    ],
  },
  extra: {
    contexto:
      'Muitos incidentes de segurança começam com entrada não validada. Modelos declarativos tornam a validação consistente e documentada.',
    fundamentos:
      '**Modelo:** descreve campos e tipos.\n\n**Campo obrigatório:** precisa vir no corpo.\n\n**Restrição:** limite de valor ou tamanho.\n\n**422:** a entrada não passou na validação.',
    casos:
      '**Caso 1: campo ausente.** Erro de obrigatório.\n\n**Caso 2: valor fora do limite.** Erro de mínimo.\n\n**Caso 3: campo extra.** Pode ser ignorado ou proibido.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'dado = {"nome": "Ana"}\nprint("preco" in dado)',
      ['False'],
      'A chave preco não existe.',
      [{ resposta: 'True', feedback: 'Só existe nome.' }],
      [],
      'python',
    ),
    mc(
      'Qual código HTTP é usado quando o corpo é inválido no FastAPI?',
      '422',
      [
        ['200', '200 é sucesso.'],
        ['500', '500 é erro do servidor, não da entrada.'],
      ],
      'Unprocessable Entity.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'erros = []\nif -1 < 0:\n    erros.append("preco: mínimo 0")\nprint(len(erros))',
      ['1'],
      'Um erro adicionado.',
      [{ resposta: '0', feedback: 'A condição é verdadeira.' }],
      [],
      'python',
    ),
    mc(
      'Por que validar no servidor mesmo que o site já valide?',
      'Porque o cliente pode ser contornado',
      [
        ['Porque o servidor é mais bonito', 'Não é estético.'],
        ['Porque o site nunca valida', 'Pode validar, mas não basta.'],
      ],
      'Nunca confie no cliente.',
    ),
  ],
  desafio: programaPy(
    'Escreva validar(dado, regras): dado é um dicionário e regras é uma lista de [campo, obrigatorio, minimo] (minimo pode ser None). Para cada regra, em ordem: se o campo não existe e é obrigatório, adicione "campo: campo obrigatório"; se existe e minimo não é None e o valor é menor que o mínimo, adicione "campo: mínimo X" (X é o minimo). Devolva a lista de erros (vazia se tudo estiver certo).',
    'def validar(dado, regras):\n    erros = []\n    # seu código aqui\n    return erros\n',
    'def validar(dado, regras):\n    erros = []\n    for campo, obrigatorio, minimo in regras:\n        if campo not in dado:\n            if obrigatorio:\n                erros.append(f"{campo}: campo obrigatório")\n        elif minimo is not None and dado[campo] < minimo:\n            erros.append(f"{campo}: mínimo {minimo}")\n    return erros\n',
    'validar',
    [
      {
        argumentos: [
          { nome: 'Caneta', preco: 3 },
          [
            ['nome', true, null],
            ['preco', true, 0],
          ],
        ],
        esperado: [],
      },
      {
        argumentos: [
          { preco: -1 },
          [
            ['nome', true, null],
            ['preco', true, 0],
          ],
        ],
        esperado: ['nome: campo obrigatório', 'preco: mínimo 0'],
      },
      { argumentos: [{}, [['nome', false, null]]], esperado: [] },
      { argumentos: [{ qtd: 0 }, [['qtd', true, 1]]], esperado: ['qtd: mínimo 1'] },
      { argumentos: [{ nome: 'x' }, []], esperado: [] },
    ],
    [
      'Desempacote cada regra: campo, obrigatorio, minimo.',
      'Teste primeiro se o campo existe (campo not in dado).',
      'Use f-strings para montar as mensagens.',
    ],
    'Juntar todos os erros em uma lista é o que a resposta 422 do FastAPI faz com o campo detail.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['BaseModel', 'Classe que descreve o formato dos dados'],
        ['422', 'Entrada inválida'],
        ['Restrição', 'Limite de valor ou tamanho'],
        ['response_model', 'Formato da resposta'],
      ],
      'Validação com Pydantic.',
    ),
    completar(
      'Complete: o campo é obrigatório se não tiver valor ___.',
      'preco: float = ___',
      [{ aceitas: ['...', 'Field(...)'], feedback: 'Sem valor padrão, o campo é obrigatório.' }],
      'Sem padrão.',
      'python',
    ),
  ],
  explique: {
    enunciado:
      'Explique por que é importante validar a entrada no servidor e como o Pydantic ajuda.',
    modelo:
      'O cliente pode ser contornado, então a entrada nunca é confiável. Validar no servidor evita gravar dados quebrados e reduz riscos de segurança. O Pydantic descreve o formato com tipos e restrições e recusa o inválido com 422 e mensagens claras.',
    rubrica: [
      'Disse que a entrada não é confiável',
      'Citou segurança ou dados quebrados',
      'Citou modelo/tipos e o 422',
    ],
  },
  resumo: [
    'Valide sempre no servidor.',
    'Modelos Pydantic descrevem o formato.',
    'Devolva todos os erros de uma vez.',
    'Entrada inválida: 422.',
  ],
  cards: [
    ['Para que serve o Pydantic?', 'Validar e converter dados.'],
    ['422 significa?', 'Entrada inválida.'],
    ['Por que no servidor?', 'O cliente pode ser contornado.'],
    ['Reportar erros?', 'Todos de uma vez.'],
  ],
  conexoes: {
    disciplinas: [
      'Cibersegurança: validação de entrada e injeção.',
      'Python: tipos e classes.',
      'Engenharia de Software: contratos de dados.',
    ],
    profissional: 'Validação consistente é a primeira linha de defesa de qualquer API.',
  },
});
