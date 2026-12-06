import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cz09 = montar({
  id: 'csharp.m02.a04',
  titulo: 'C#: structs, enums e records',
  objetivo:
    'Escolher entre class, struct e record e usar enums para representar conjuntos fixos de valores.',
  pre: ['csharp.m02.a03'],
  min: 30,
  diag: mc(
    'Qual tipo é ideal para dados imutáveis com comparação por valor?',
    'record',
    [
      ['class comum, que compara por referência', 'Compara por referência.'],
      ['interface, que só define contratos de membros', 'Interface não guarda dados.'],
    ],
    'record compara por valor.',
    0,
  ),
  simples: {
    titulo: 'Tipos para cada necessidade',
    texto:
      '**enum:**\n```\nenum Status { Aberto, EmAndamento, Fechado }\nStatus s = Status.Aberto;\n```\n\n**struct:** tipo de **valor**, pequeno e copiado.\n```\nstruct Ponto { public int X; public int Y; }\n```\n\n**record:** classe de dados com `ToString`, `Equals` e `with` prontos.\n```\nrecord Pessoa(string Nome, int Idade);\nvar a = new Pessoa("Ana", 20);\nvar b = a with { Idade = 21 };\nConsole.WriteLine(a == new Pessoa("Ana", 20)); // True\n```\n\n- **Desconstrução:** `var (nome, idade) = a;`\n- **record struct** para valores pequenos e imutáveis.\n- `[Flags]` permite combinar valores de enum.\n\n**Regra prática:** class para entidades com comportamento, record para dados, struct para valores pequenos, enum para opções fixas.',
    essencial:
      'enum lista opções fixas; struct é valor; record é dado imutável com igualdade por conteúdo.',
    guiado:
      'Para escolher:\n1. Opções fixas? enum.\n2. Dados só de leitura? record.\n3. Valor pequeno? struct.\n4. Comportamento rico? class.',
    tecnico:
      'Tipos de valor vivem na pilha ou dentro de outros objetos e são copiados na atribuição; tipos de referência apontam para o heap. **Structs grandes** custam cópias. **Boxing** converte valor em objeto e tem custo. Records usam **`init`** e **expressões with** para mudar sem mutação. Enums são inteiros por baixo, e `Enum.TryParse` converte texto com segurança.',
  },
  analogia: {
    titulo: 'Cardápio fixo',
    texto:
      'O enum é o cardápio do restaurante: só se pede o que está lá. O record é a comanda: dois pedidos iguais valem o mesmo.',
    limites: 'Um cardápio pode mudar, mas um enum só muda recompilando.',
  },
  demo: {
    titulo: 'Imutável com with',
    instrucoes: 'Equivale a copiar mudando um campo.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C#: var b = a with { Idade = 21 };\nconst a = Object.freeze({ nome: "Ana", idade: 20 });\nconst b = { ...a, idade: 21 };\nconsole.log(a.idade, b.idade);',
    },
  },
  tecnica: {
    titulo: 'Escolha rápida',
    texto:
      '- enum: opções fixas.\n- struct: valor pequeno.\n- record: dados imutáveis.\n- class: comportamento.',
  },
  diagrama: {
    titulo: 'Escolhendo o tipo',
    nos: [
      { forma: 'inicio', texto: 'Qual é a necessidade?' },
      { forma: 'decisao', texto: 'Opções fixas?' },
      { forma: 'decisao', texto: 'Só dados?' },
      { forma: 'fim', texto: 'Escolher enum, record ou class' },
    ],
    descricao: 'Cada tipo, um propósito.',
  },
  exemplo: {
    titulo: 'Record e with',
    codigo: {
      linguagem: 'csharp',
      fonte:
        'record Pessoa(string Nome, int Idade);\nvar a = new Pessoa("Ana", 20);\nvar b = a with { Idade = 21 };',
    },
    comentarios: [
      { linha: 1, texto: 'Uma linha define o tipo.' },
      { linha: 3, texto: 'Cria uma cópia alterando um campo.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'var a = new Pessoa("Ana", 20);\nvar b = new Pessoa("Ana", 20);\nConsole.WriteLine(a == b);',
      ['True', 'true'],
      'Records comparam por valor.',
      [{ resposta: 'False', feedback: 'Isso valeria para classes comuns.' }],
      [],
      'csharp',
    ),
    mc(
      'O que acontece ao copiar um struct para outra variável?',
      'Os dados são copiados por valor',
      [
        ['Ambas as variáveis passam a apontar para o mesmo objeto', 'Isso vale para classes.'],
        ['A cópia é bloqueada pelo compilador', 'A cópia é permitida.'],
      ],
      'Structs são copiados.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual é o valor de Status.Aberto como int?',
      'enum Status { Aberto, EmAndamento, Fechado }\n(int)Status.Aberto',
      ['0'],
      'O primeiro item vale zero.',
      [],
      [],
      'csharp',
    ),
    mc(
      'Quando usar enum?',
      'Para um conjunto fixo e conhecido de opções',
      [
        ['Para guardar textos digitados livremente pelo usuário', 'Textos livres são string.'],
        ['Para guardar listas que crescem durante a execução', 'Listas usam List<T>.'],
      ],
      'Evita valores mágicos.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva nomeDoMes(n): devolva o nome do mês em português para 1 a 12 e "inválido" para qualquer outro valor.',
    'function nomeDoMes(n) {\n  // seu código aqui\n}',
    'function nomeDoMes(n) {\n  const meses = ["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];\n  return n >= 1 && n <= 12 ? meses[n - 1] : "inválido";\n}',
    'nomeDoMes',
    [
      { argumentos: [1], esperado: 'janeiro' },
      { argumentos: [12], esperado: 'dezembro' },
      { argumentos: [0], esperado: 'inválido' },
      { argumentos: [13], esperado: 'inválido' },
    ],
    ['Use uma lista de nomes.', 'O índice é n - 1.'],
    'Enums e tabelas evitam longas cadeias de if.',
  ),
  rec: [
    associar(
      'Associe o tipo ao uso.',
      [
        ['enum', 'Opções fixas'],
        ['struct', 'Valor pequeno copiado'],
        ['record', 'Dados com igualdade por valor'],
        ['class', 'Entidade com comportamento'],
      ],
      'Escolha de tipos.',
    ),
    completar(
      'Complete a cópia com alteração.',
      'var b = a ___ { Idade = 21 };',
      [{ aceitas: ['with'], feedback: 'with copia mudando campos.' }],
      'Palavra de quatro letras.',
      'csharp',
    ),
  ],
  explique: {
    enunciado: 'Explique quando usar record em vez de class.',
    modelo:
      'Use record quando o foco é guardar dados imutáveis e a igualdade deve ser por conteúdo, pois ele gera Equals, ToString e with. Use class quando o objeto tem identidade e comportamento rico.',
    rubrica: ['Citou dados imutáveis', 'Citou igualdade por valor', 'Comparou com class'],
  },
  resumo: [
    'enum para opções fixas.',
    'struct é tipo de valor.',
    'record compara por conteúdo.',
    'class para comportamento.',
  ],
  cards: [
    ['Copiar mudando?', 'with.'],
    ['Valor pequeno?', 'struct.'],
    ['Opções fixas?', 'enum.'],
    ['Comparação por valor?', 'record.'],
  ],
  conexoes: {
    disciplinas: [
      'Estruturas de Dados: tipos.',
      'Java: records e enums.',
      'Modelagem: DTOs imutáveis.',
    ],
    profissional: 'Records são muito usados para DTOs e mensagens em APIs.',
  },
  extra: {
    contexto:
      'Nem todo tipo precisa ser uma classe. Structs, enums e records expressam dados pequenos, valores fixos e objetos imutáveis de forma mais clara, segura e com menos código.',
    fundamentos:
      '**Enum:** conjunto nomeado de valores: `enum Status { Aberto, EmAndamento, Fechado }`.\n- Mais seguro e legível que números mágicos. `Enum.Parse`, `Enum.GetValues`; `[Flags]` para combinar valores.\n\n**Struct:** tipo de **valor** (copiado na atribuição), ideal para dados **pequenos e imutáveis** (ponto, cor).\n- `readonly struct Ponto(int X, int Y)`; ficam na pilha/em linha, evitam alocação.\n- Cuidado: copiar structs grandes é caro; **mutáveis** geram bugs sutis.\n\n**Record:** tipo (classe ou struct) com **igualdade por valor**, imutável por padrão, `ToString` pronto e **`with`**.\n`public record Pessoa(string Nome, int Idade);`\n`var p2 = p1 with { Idade = 31 };` (cópia modificada)\n- `record class` (padrão, referência) e `record struct`.\n- Ótimos para **DTOs** e respostas de API.\n\n**Quando usar**\n- **class:** entidades com identidade e comportamento.\n- **record:** dados imutáveis comparados por valor.\n- **struct:** valores pequenos.\n- **enum:** opções fixas.\n\n**Igualdade:** em classes comuns, `==` compara **referência**; em records, compara **valores**.',
    casos:
      '**Caso 1 — status de tarefa.**\n`enum Status` impede valores inválidos e permite `switch` completo.\n\n**Caso 2 — DTO.**\n`record TarefaDto(int Id, string Titulo, bool Concluida);` já vem com comparação e `ToString`.\n\n**Caso 3 — alterar cópia.**\n`var nova = tarefa with { Concluida = true };` não modifica a original.',
  },
});
