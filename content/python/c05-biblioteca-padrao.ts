import { associar, completar, mc, montar, ordenar, prever } from '../fundamentos/montar';

export const py15 = montar({
  id: 'python.m03.a05',
  titulo: 'Python: biblioteca padrão (json, datetime, collections, re)',
  objetivo:
    'Usar módulos da biblioteca padrão para ler JSON, trabalhar com datas, contar com Counter e buscar padrões com expressões regulares.',
  pre: ['python.m03.a04', 'python.m02.a05'],
  min: 30,
  diag: mc(
    'O que significa dizer que o Python vem com "baterias incluídas"?',
    'A biblioteca padrão traz muitos módulos prontos, sem instalar nada',
    [
      ['O Python só funciona em computadores ligados na energia', 'Não é essa a ideia.'],
      [
        'Todo programa Python precisa de pacotes pagos para funcionar',
        'A biblioteca padrão é gratuita e já vem instalada.',
      ],
    ],
    'Antes de instalar um pacote, veja se a biblioteca padrão resolve.',
    0,
  ),
  simples: {
    titulo: 'Muita coisa já pronta',
    texto:
      'Alguns módulos que valem a pena conhecer:\n\n- **`json`:** `json.loads(texto)` e `json.dumps(obj)`.\n- **`datetime`:** datas e horas, diferenças entre datas (`timedelta`).\n- **`collections`:** `Counter` (contagem), `defaultdict`, `deque`.\n- **`pathlib`:** caminhos de arquivos de forma portátil.\n- **`re`:** expressões regulares para buscar e extrair padrões.\n- **`random`, `math`, `statistics`:** números e estatística básica.\n- **`itertools` e `functools`:** blocos de iteração e funções.\n\nExemplo:\n```\nfrom collections import Counter\nprint(Counter("banana"))\n```\n\n**Regra:** antes de instalar um pacote de terceiros, procure na biblioteca padrão. Menos dependências, menos risco.',
    essencial:
      'A biblioteca padrão resolve JSON, datas, contagens, caminhos e regex sem instalar nada. Consulte-a primeiro.',
    guiado:
      'Como estudar:\n1. Leia a documentação do módulo.\n2. Teste no interpretador.\n3. Use help(modulo).\n4. Só depois pense em pacotes externos.',
    tecnico:
      '`Counter` é um dicionário especializado (`most_common`). `datetime` distingue datas **ingênuas** (sem fuso) e **cientes** de fuso (`zoneinfo`). `re.compile` reaproveita padrões. `pathlib.Path` unifica caminhos entre sistemas. Para JSON grande, prefira ler em fluxo. Conhecer a biblioteca padrão reduz dependências e a superfície de ataque de **cadeia de suprimentos**.',
  },
  analogia: {
    titulo: 'Caixa de ferramentas básica',
    texto:
      'Antes de comprar uma máquina nova, olhe a caixa de ferramentas que veio com a casa: chave, martelo e alicate resolvem a maioria dos reparos.',
    limites:
      'A caixa da casa é limitada; a biblioteca padrão é muito ampla, mas nem tudo cabe nela.',
  },
  demo: {
    titulo: 'Contando e ordenando',
    instrucoes:
      'Veja em JavaScript o equivalente do Counter de Python, para contar letras. Execute e mude o texto.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// Python: Counter("banana")\nconst contagem = {};\nfor (const c of "banana") contagem[c] = (contagem[c] || 0) + 1;\nconsole.log(contagem);\n// Python: json.dumps / json.loads\nconsole.log(JSON.stringify({ a: 1 }), JSON.parse("{\\"b\\":2}"));',
    },
  },
  tecnica: {
    titulo: 'Mini-guia',
    texto:
      '- json: loads, dumps.\n- datetime: now(), timedelta.\n- Counter: most_common(n).\n- re: re.findall(padrão, texto).\n- Path: Path("a") / "b".',
  },
  diagrama: {
    titulo: 'Escolhendo o módulo',
    nos: [
      { forma: 'inicio', texto: 'Qual é a tarefa?' },
      { forma: 'decisao', texto: 'Existe na biblioteca padrão?' },
      { forma: 'passo', texto: 'Sim: importe e leia a documentação' },
      { forma: 'fim', texto: 'Não: avalie um pacote externo com cuidado' },
    ],
    descricao: 'Padrão primeiro, externo depois.',
  },
  exemplo: {
    titulo: 'Contar palavras',
    codigo: {
      linguagem: 'python',
      fonte:
        'from collections import Counter\n\ntexto = "a b a c a b"\ncontagem = Counter(texto.split())\nprint(contagem.most_common(1))',
    },
    comentarios: [
      { linha: 1, texto: 'Importa o Counter.' },
      { linha: 4, texto: 'split separa as palavras e Counter conta cada uma.' },
      { linha: 5, texto: 'Mostra [("a", 3)].' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'import json\nprint(json.loads(\'{"a": 5}\')["a"])',
      ['5'],
      'loads converte o texto JSON em dicionário.',
      [],
      [],
      'python',
    ),
    mc(
      'Para que serve collections.Counter?',
      'Contar quantas vezes cada item aparece',
      [
        ['Ordenar listas de números em ordem decrescente de valor', 'Isso seria sorted.'],
        ['Gerar números aleatórios dentro de um intervalo', 'Isso seria random.'],
      ],
      'Contagem é o seu foco.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código mostra?',
      'from collections import Counter\nprint(Counter("aab")["a"])',
      ['2'],
      'O "a" aparece duas vezes.',
      [],
      [],
      'python',
    ),
    mc(
      'Por que preferir a biblioteca padrão a um pacote externo quando ambos resolvem?',
      'Há menos dependências e menos risco de segurança',
      [
        ['Porque pacotes externos nunca funcionam no Windows ou no Linux', 'Muitos funcionam bem.'],
        ['Porque a biblioteca padrão sempre é mais rápida', 'Nem sempre é mais rápida.'],
      ],
      'Menos dependências, menos risco.',
      1,
    ),
  ],
  desafio: ordenar(
    'Ordene os passos para contar as palavras mais frequentes de um texto.',
    [
      'Importar Counter de collections',
      'Separar o texto em palavras com split()',
      'Criar Counter(palavras)',
      'Mostrar most_common(3)',
    ],
    'Importe, separe, conte e mostre.',
  ),
  rec: [
    associar(
      'Associe o módulo à função.',
      [
        ['json', 'Ler e escrever JSON'],
        ['datetime', 'Datas e horas'],
        ['collections', 'Counter, defaultdict, deque'],
        ['re', 'Expressões regulares'],
      ],
      'Módulos da biblioteca padrão.',
    ),
    completar(
      'Complete: para contar itens, importe ___ de collections.',
      'from collections import ___',
      [{ aceitas: ['Counter'], feedback: 'Dicionário especializado em contagem.' }],
      'Ótimo para frequência.',
    ),
  ],
  explique: {
    enunciado: 'Explique por que consultar a biblioteca padrão antes de instalar pacotes.',
    modelo:
      'Ela já vem com o Python, tem documentação oficial e resolve muitas tarefas como JSON, datas e contagens. Usar menos pacotes externos reduz dependências e riscos de segurança.',
    rubrica: [
      'Citou já vir instalada',
      'Citou menos dependências',
      'Citou segurança ou manutenção',
    ],
  },
  resumo: [
    'A biblioteca padrão traz json, datetime, collections, re e mais.',
    'Counter conta itens.',
    'Consulte-a antes de instalar pacotes.',
    'Menos dependências, menos risco.',
  ],
  cards: [
    ['Módulo de JSON?', 'json.'],
    ['Contar itens?', 'collections.Counter.'],
    ['Caminhos portáveis?', 'pathlib.'],
    ['Padrões em texto?', 're.'],
  ],
  conexoes: {
    disciplinas: [
      'JavaScript: JSON, Date e RegExp.',
      'Fundamentos de Cibersegurança: risco de dependências.',
      'SQL: agregações parecidas com Counter.',
    ],
    profissional:
      'Quem conhece a biblioteca padrão escreve scripts rápidos e com poucas dependências.',
  },
  extra: {
    contexto:
      'A biblioteca padrão do Python já resolve problemas comuns: ler JSON, trabalhar com datas, contar itens, buscar padrões em texto. Conhecer essas ferramentas evita reinventar a roda e instalar pacotes desnecessários.',
    fundamentos:
      '**json:** formato de troca de dados (APIs, configurações).\n- `json.loads(texto)` → objeto Python; `json.dumps(obj, indent=2)` → texto.\n- `json.load(arquivo)` / `json.dump(obj, arquivo)`.\n\n**datetime:** datas e horas.\n- `datetime.now()`, `date.today()`.\n- Formatar: `agora.strftime("%d/%m/%Y")`; ler: `datetime.strptime("25/12/2026", "%d/%m/%Y")`.\n- `timedelta(days=7)` para somar/subtrair; a diferença entre datas é um `timedelta`.\n\n**collections**\n- `Counter(lista)` conta ocorrências; `.most_common(3)`.\n- `defaultdict(list)` cria valor padrão automaticamente.\n- `deque` para filas eficientes.\n\n**re (expressões regulares):** padrões em texto.\n- `re.search(r"\\d{3}-\\d{4}", texto)` acha; `re.findall` lista todas; `re.sub` substitui.\n- Use **strings brutas** (`r"..."`) para não duplicar barras.\n\n**Outras úteis:** `pathlib`, `random`, `statistics`, `itertools`, `logging`, `argparse`.\n\n**Regra:** antes de instalar um pacote, procure se a biblioteca padrão já resolve.',
    casos:
      '**Caso 1 — contar palavras.**\n`Counter(texto.lower().split()).most_common(3)` mostra as 3 mais frequentes.\n\n**Caso 2 — prazo em 30 dias.**\n`date.today() + timedelta(days=30)`.\n\n**Caso 3 — extrair e-mails.**\n`re.findall(r"[\\w.]+@[\\w.]+", texto)` devolve os endereços do texto.',
  },
});
