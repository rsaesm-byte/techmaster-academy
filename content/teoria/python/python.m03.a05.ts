import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'python.m03.a05',
  resumo:
    'Quatro módulos da biblioteca padrão que resolvem metade dos problemas do dia a dia: json, datetime, collections (Counter, defaultdict, deque) e re (expressões regulares).',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'As "baterias incluídas"',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Antes de instalar um pacote externo, verifique se a **biblioteca padrão** já resolve: ela vem com o Python, é estável, bem testada e sempre disponível. Quatro módulos aparecem em quase todo projeto: `json` (trocar dados com APIs e arquivos), `datetime` (datas e horas), `collections` (estruturas de dados especializadas) e `re` (busca de padrões em textos).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Conhecer a biblioteca padrão é o que separa quem escreve 30 linhas de quem escreve 3. Reinventar `Counter` ou o cálculo de datas é uma fonte clássica de bugs.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'json', texto: 'Converte entre dicionários/listas e texto JSON.' },
                { termo: 'datetime', texto: 'Datas, horas, fusos e intervalos.' },
                { termo: 'collections', texto: 'Counter, defaultdict, deque, namedtuple.' },
                { termo: 're', texto: 'Expressões regulares para casar padrões em texto.' },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'conceitos',
      titulo: 'Conceitos',
      icone: '🧠',
      cor: 'verde',
      secoes: [
        {
          titulo: 'json',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import json\n\ntexto = \'{"nome": "Ana", "notas": [8, 9.5], "ativo": true}\'\ndados = json.loads(texto)          # texto -> dict\nprint(dados["notas"][1])           # 9.5\n\nsaida = json.dumps(dados, ensure_ascii=False, indent=2)   # dict -> texto\nprint(saida)',
              legenda: '`loads`/`dumps` trabalham com textos; `load`/`dump` com arquivos.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['JSON', 'Python'],
              linhas: [
                ['objeto { }', 'dict'],
                ['array [ ]', 'list'],
                ['string', 'str'],
                ['número', 'int ou float'],
                ['true / false', 'True / False'],
                ['null', 'None'],
              ],
            },
          ],
        },
        {
          titulo: 'datetime',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'from datetime import datetime, date, timedelta, timezone\n\nagora = datetime.now()\nhoje = date.today()\nprazo = hoje + timedelta(days=30)\nprint(prazo.strftime("%d/%m/%Y"))          # ex.: 29/01/2027\n\nd = datetime.strptime("25/12/2026 18:30", "%d/%m/%Y %H:%M")\nprint(d.weekday(), (d - agora).days)\n\nutc = datetime.now(timezone.utc)           # prefira datas com fuso',
              legenda:
                '`strftime` formata (data para texto); `strptime` interpreta (texto para data).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Código', 'Significa', 'Exemplo'],
              linhas: [
                ['%d / %m / %Y', 'dia / mês / ano', '25 / 12 / 2026'],
                ['%H : %M : %S', 'hora : minuto : segundo', '18:30:00'],
                ['%A / %B', 'nome do dia / do mês', 'depende do idioma do sistema'],
              ],
            },
          ],
        },
        {
          titulo: 'collections',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'from collections import Counter, defaultdict, deque\n\nc = Counter("abracadabra")\nprint(c.most_common(2))        # [("a", 5), ("b", 2)]\n\nagrupa = defaultdict(list)\nfor nome, turma in [("Ana", "A"), ("Bia", "B"), ("Caio", "A")]:\n    agrupa[turma].append(nome)\nprint(dict(agrupa))            # {"A": ["Ana", "Caio"], "B": ["Bia"]}\n\nfila = deque([1, 2, 3])\nfila.append(4); fila.popleft() # fila eficiente nas duas pontas',
              legenda:
                '`Counter` conta, `defaultdict` cria valores padrão sozinho, `deque` é a fila/pilha de verdade.',
            },
          ],
        },
        {
          titulo: 're: expressões regulares',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Símbolo', 'Significa'],
              linhas: [
                ['.', 'qualquer caractere'],
                ['\\d  \\w  \\s', 'dígito, letra/número/_, espaço'],
                ['+  *  ?', '1 ou mais, 0 ou mais, 0 ou 1'],
                ['{3}', 'exatamente 3 repetições'],
                ['[abc]  [^abc]', 'um dos caracteres / qualquer um menos esses'],
                ['^  $', 'início / fim do texto'],
                ['( )', 'grupo que se pode extrair'],
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'pratica',
      titulo: 'Na prática',
      icone: '🔬',
      cor: 'roxo',
      secoes: [
        {
          titulo: 'Extraindo dados com re',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import re\n\ntexto = "Contato: ana@exemplo.com, bia@teste.org; tel (15) 99999-1234"\nemails = re.findall(r"[\\w.]+@[\\w.]+\\.\\w+", texto)\nprint(emails)           # ["ana@exemplo.com", "bia@teste.org"]\n\nm = re.search(r"\\((\\d{2})\\) (\\d{5})-(\\d{4})", texto)\nif m:\n    print(m.group(1), m.group(2))   # 15 99999\n\nprint(re.sub(r"\\d", "#", "CPF 123"))   # CPF ###',
              legenda:
                'Use sempre **strings brutas** (`r"..."`) em regex, para que as barras invertidas não sejam interpretadas pelo Python.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Regex é ótima para padrões **simples e regulares**. Para validar e-mails de verdade, HTML, ou formatos complexos, use bibliotecas específicas (parser de HTML, `email.utils`, etc.).',
            },
          ],
        },
        {
          titulo: 'Analisando um log',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import re\nfrom collections import Counter\n\nlinhas = [\n    "2026-12-30 10:01:02 ERRO banco indisponível",\n    "2026-12-30 10:02:10 INFO login ana",\n    "2026-12-30 10:03:45 ERRO timeout api",\n]\npadrao = re.compile(r"^(\\S+) (\\S+) (\\w+) (.*)$")\nniveis = Counter()\nfor l in linhas:\n    m = padrao.match(l)\n    if m:\n        niveis[m.group(3)] += 1\nprint(niveis)        # Counter({"ERRO": 2, "INFO": 1})',
              legenda:
                '`re.compile` prepara o padrão uma vez; `Counter` agrega o resultado. Dois módulos, poucas linhas.',
            },
          ],
        },
        {
          titulo: 'Datas: armadilhas e soluções',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Necessidade', 'Solução'],
              linhas: [
                ['Somar dias, semanas', 'timedelta'],
                ['Diferença entre datas', 'subtração, que gera timedelta'],
                ['Fuso horário', 'datetime com timezone; módulo zoneinfo (3.9+)'],
                ['Guardar em banco ou API', 'texto ISO 8601: dt.isoformat()'],
                ['Ler ISO 8601', 'datetime.fromisoformat(texto)'],
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'cuidados',
      titulo: 'Erros e cuidados',
      icone: '⚠️',
      cor: 'vermelho',
      secoes: [
        {
          titulo: 'Armadilhas',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Datas sem fuso.** `datetime.now()` é "ingênuo": não sabe em qual fuso está. Em sistemas com usuários de lugares diferentes, grave em **UTC** e converta só ao exibir.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Formato de data ambíguo.** 03/04/2026 é 3 de abril ou 4 de março? Use ISO 8601 (2026-04-03) em dados e interfaces técnicas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**json.dumps com acentos.** Sem `ensure_ascii=False`, vira `\\u00e9`. Funciona, mas fica ilegível.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Regex complexa demais.** Se você não consegue explicar a expressão, ninguém conseguirá mantê-la. Quebre em passos ou comente com `re.VERBOSE`.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**ReDoS:** certas regex com repetições aninhadas (como `(a+)+$`) podem levar tempo exponencial em textos maliciosos, travando o servidor. Evite aplicar regex complexas a entradas não confiáveis sem limites de tamanho.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Prefira `pathlib`, `json`, `csv`, `datetime`, `collections` e `itertools` antes de pacotes externos.',
                'Compile regex usadas em laços (`re.compile`).',
                'Teste suas expressões regulares com exemplos que **devem** e que **não devem** casar.',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'revisao',
      titulo: 'Resumo e revisão',
      icone: '🧰',
      cor: 'ciano',
      secoes: [
        {
          titulo: 'Cola de estudo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Assunto', 'O que lembrar'],
              linhas: [
                ['json', 'loads/dumps (texto) e load/dump (arquivo)'],
                ['datetime', 'strftime formata; strptime interpreta; timedelta soma'],
                ['Counter', 'conta ocorrências; most_common'],
                ['defaultdict', 'cria o valor padrão sozinho'],
                ['deque', 'fila eficiente nas pontas'],
                ['re', 'findall, search, sub; strings brutas r"..."'],
              ],
            },
          ],
        },
        {
          titulo: 'Autoteste',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Pergunta', 'Resposta'],
              linhas: [
                ['Como transformar um dict em texto JSON?', 'json.dumps(d)'],
                ['Como somar 30 dias a uma data?', 'data + timedelta(days=30)'],
                [
                  'Qual a vantagem do defaultdict(list)?',
                  'não precisar criar a lista a cada nova chave',
                ],
                [
                  'Por que usar r"..." em regex?',
                  'evitar que as barras sejam interpretadas pelo Python',
                ],
                ['Como guardar datas com segurança?', 'em UTC e no formato ISO 8601'],
              ],
            },
          ],
        },
        {
          titulo: 'Para continuar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Faça os exercícios e os desafios.',
                'Último módulo de Python: **decoradores, testes, concorrência, dados e projeto final**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
